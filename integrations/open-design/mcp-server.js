#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { randomUUID } from 'node:crypto';

const DAEMON_URL = process.env.OD_DAEMON_URL || 'http://127.0.0.1:7456';
const DAEMON_DOWN_MSG =
  'Open Design daemon not running. Start with: cd ~/01dev/open-design && node apps/daemon/dist/cli.js';

/**
 * Fetch from OD daemon. Converts ECONNREFUSED into a user-friendly error.
 * @param {string} path
 * @param {RequestInit} [options]
 * @returns {Promise<any>}
 */
async function fetchFromDaemon(path, options = {}) {
  try {
    const res = await fetch(`${DAEMON_URL}${path}`, options);
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Daemon error ${res.status}: ${body}`);
    }
    return res.json();
  } catch (err) {
    if (err instanceof TypeError || err.cause?.code === 'ECONNREFUSED') {
      throw new Error(DAEMON_DOWN_MSG);
    }
    throw err;
  }
}

/** @returns {Promise<{ok: boolean, version: string, daemonUrl: string}>} */
export async function odHealth() {
  const health = await fetchFromDaemon('/api/health');
  return { ok: health.ok === true, version: '0.1.0', daemonUrl: DAEMON_URL };
}

/** @returns {Promise<Array<{id:string, name:string, version:string, available:boolean, models:string[]}>>} */
export async function odListAgents() {
  const { agents } = await fetchFromDaemon('/api/agents');
  const filtered = agents.filter((a) => a.available);
  const list = filtered.length > 0 ? filtered : agents;
  return list.map(({ id, name, version, available, models }) => ({
    id, name, version, available,
    models: (models || []).map((m) => m.id),
  }));
}

/** @returns {Promise<Record<string, Array<{id:string, mode:string, designSystemRequired:boolean, featured:number|null}>>>} */
export async function odListSkills() {
  const { skills } = await fetchFromDaemon('/api/skills');
  return skills.reduce((acc, { id, mode, designSystemRequired, featured }) => {
    if (!acc[mode]) acc[mode] = [];
    acc[mode].push({ id, mode, designSystemRequired, featured: featured ?? null });
    return acc;
  }, {});
}

/** @returns {Promise<Array<{id:string, title:string, category:string, surface:string}>>} */
export async function odListDesignSystems() {
  const { designSystems } = await fetchFromDaemon('/api/design-systems');
  return designSystems.map(({ id, title, category, surface }) => ({ id, title, category, surface }));
}

/**
 * @param {string} [projectId]
 * @returns {Promise<Array<{runId:string, agentId:string, projectId:string|null, status:string}>>}
 */
export async function odListArtifacts(projectId) {
  const url = projectId ? `/api/runs?projectId=${encodeURIComponent(projectId)}` : '/api/runs';
  const { runs } = await fetchFromDaemon(url);
  return runs
    .filter((r) => r.status === 'succeeded')
    .map(({ id, agentId, projectId: pid, status }) => ({
      runId: id, agentId, projectId: pid ?? null, status,
    }));
}

/**
 * @param {{name?:string, skillId?:string, designSystemId?:string, metadata?:any}} params
 */
export async function odCreateProject({ name, skillId, designSystemId, metadata } = {}) {
  const id = randomUUID();
  const body = { id, name: name || 'MCP project ' + new Date().toISOString() };
  if (skillId) body.skillId = skillId;
  if (designSystemId) body.designSystemId = designSystemId;
  if (metadata) body.metadata = metadata;
  return fetchFromDaemon('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

/**
 * @param {string} projectId
 * @param {{title?:string}} params
 */
export async function odCreateConversation(projectId, { title } = {}) {
  const body = {};
  if (title) body.title = title;
  return fetchFromDaemon('/api/projects/' + encodeURIComponent(projectId) + '/conversations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

/**
 * @param {string} runId
 */
export async function odRunStatus(runId) {
  return fetchFromDaemon('/api/runs/' + encodeURIComponent(runId));
}

/**
 * @param {{brief:string, agent_id?:string, model?:string, skill_id?:string, design_system_id?:string, project_id?:string, conversation_id?:string, timeout_ms?:number}} params
 * @returns {Promise<{runId:string, status:string, project_id:string, conversation_id:string, artifact: {name:string, path:string, url:string}|null, duration_ms:number, error?:string}>}
 */
export async function odGenerate({ brief, agent_id, model, skill_id, design_system_id, project_id, conversation_id, timeout_ms = 90000 } = {}) {
  if (!brief || typeof brief !== 'string' || !brief.trim()) throw new Error('brief is required');
  const agentId = agent_id || (await odListAgents())[0]?.id;
  if (!agentId) throw new Error('No available agent');
  let projectId = project_id;
  let conversationId = conversation_id;
  if (!projectId) {
    const ts = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    const projectResp = await odCreateProject({ name: 'MCP-' + ts, skillId: skill_id, designSystemId: design_system_id });
    projectId = projectResp.project.id;
    if (!conversationId) conversationId = projectResp.conversationId;
  }
  if (!conversationId) {
    const convResp = await odCreateConversation(projectId, {});
    conversationId = convResp.conversation.id;
  }
  const payload = { agentId, message: brief, projectId, conversationId };
  if (skill_id) payload.skillId = skill_id;
  if (design_system_id) payload.designSystemId = design_system_id;
  if (model) payload.model = model;
  const { runId } = await fetchFromDaemon('/api/runs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const TERMINAL = new Set(['succeeded', 'failed', 'canceled']);
  const POLL_INTERVAL = 2000;
  const start = Date.now();
  let lastStatus = null;
  while (Date.now() - start < timeout_ms) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL));
    const statusBody = await fetchFromDaemon('/api/runs/' + encodeURIComponent(runId));
    lastStatus = statusBody.status;
    if (TERMINAL.has(lastStatus)) break;
  }
  if (!TERMINAL.has(lastStatus)) {
    try { await fetchFromDaemon('/api/runs/' + encodeURIComponent(runId) + '/cancel', { method: 'POST' }); } catch {}
    throw new Error('Run timeout after ' + timeout_ms + 'ms (status: ' + (lastStatus || 'unknown') + ')');
  }
  if (lastStatus === 'failed' || lastStatus === 'canceled') {
    return { runId, status: lastStatus, project_id: projectId, conversation_id: conversationId, error: 'Run did not succeed. Check daemon logs.' };
  }
  const filesResp = await fetchFromDaemon('/api/projects/' + encodeURIComponent(projectId) + '/files');
  const files = Array.isArray(filesResp.files) ? filesResp.files : [];
  const artifact = files.filter((f) => f.name && (f.name.endsWith('.html') || f.name.endsWith('.htm'))).sort((a, b) => (b.mtime || 0) - (a.mtime || 0))[0] || files[0] || null;
  return {
    runId,
    status: 'succeeded',
    project_id: projectId,
    conversation_id: conversationId,
    artifact: artifact ? { name: artifact.name, path: artifact.path || artifact.name, url: DAEMON_URL + '/api/projects/' + encodeURIComponent(projectId) + '/files/' + encodeURIComponent(artifact.name) } : null,
    duration_ms: Date.now() - start,
  };
}

/** @returns {Promise<{daemon_url:string, message:string}>} */
export async function odOpen() {
  return { daemon_url: DAEMON_URL, message: 'Open in browser to see Open Design UI' };
}

const TOOLS = [
  {
    name: 'od_health',
    description: 'Check Open Design daemon health. Returns ok:true/false and daemonUrl.',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'od_list_agents',
    description: 'List available Open Design agents with their supported models.',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'od_list_skills',
    description: 'List Open Design skills grouped by mode (prototype, audio, etc.).',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'od_list_design_systems',
    description: 'List available Open Design design systems (id, title, category, surface).',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'od_list_artifacts',
    description: 'List succeeded generation runs/artifacts, optionally filtered by project.',
    inputSchema: {
      type: 'object',
      properties: {
        project_id: { type: 'string', description: 'Optional project ID to filter artifacts.' },
      },
    },
  },
  {
    name: 'od_generate_prototype',
    description: 'Generate a prototype in Open Design. Waits for completion and returns artifact URL.',
    inputSchema: {
      type: 'object',
      properties: {
        brief: { type: 'string', description: 'Design brief / user message for the agent.' },
        agent_id: { type: 'string', description: 'Agent ID (defaults to first available).' },
        model: { type: 'string', description: 'Model ID override for the agent.' },
        skill_id: { type: 'string', description: 'Skill ID (e.g. landing-page, blog-post).' },
        design_system_id: { type: 'string', description: 'Design system ID to use.' },
        project_id: { type: 'string', description: 'Project ID to attach the run to.' },
        conversation_id: { type: 'string', description: 'Existing conversation ID (skips creating a new one).' },
        timeout_ms: { type: 'number', description: 'Max wait ms for run completion (default 90000).' },
      },
      required: ['brief'],
    },
  },
  {
    name: 'od_create_project',
    description: 'Create a new Open Design project. Returns project metadata and default conversationId.',
    inputSchema: { type: 'object', properties: { name: { type: 'string' }, skill_id: { type: 'string' }, design_system_id: { type: 'string' } }, required: [] },
  },
  {
    name: 'od_create_conversation',
    description: 'Create a new conversation under an existing project.',
    inputSchema: { type: 'object', properties: { project_id: { type: 'string' }, title: { type: 'string' } }, required: ['project_id'] },
  },
  {
    name: 'od_run_status',
    description: 'Get status of an Open Design run by runId.',
    inputSchema: { type: 'object', properties: { run_id: { type: 'string' } }, required: ['run_id'] },
  },
  {
    name: 'od_open',
    description: 'Get the daemon UI URL so the user can open Open Design in their browser.',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
];

const server = new Server(
  { name: 'themes-md-open-design', version: '0.1.0' },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  let result;
  switch (name) {
    case 'od_health':             result = await odHealth(); break;
    case 'od_list_agents':        result = await odListAgents(); break;
    case 'od_list_skills':        result = await odListSkills(); break;
    case 'od_list_design_systems':result = await odListDesignSystems(); break;
    case 'od_list_artifacts':     result = await odListArtifacts(args?.project_id); break;
    case 'od_generate_prototype': result = await odGenerate(args || {}); break;
    case 'od_create_project': result = await odCreateProject({ name: args?.name, skillId: args?.skill_id, designSystemId: args?.design_system_id }); break;
    case 'od_create_conversation': result = await odCreateConversation(args.project_id, { title: args?.title }); break;
    case 'od_run_status': result = await odRunStatus(args.run_id); break;
    case 'od_open':               result = await odOpen(); break;
    default: throw new Error(`Unknown tool: ${name}`);
  }
  return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error('[themes-md-od-mcp] Open Design MCP server connected via stdio.');
