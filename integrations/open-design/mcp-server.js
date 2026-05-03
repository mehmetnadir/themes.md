#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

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
 * @param {{brief:string, agent_id?:string, model?:string, skill_id?:string, design_system_id?:string, project_id?:string}} params
 * @returns {Promise<{runId:string, status:string, poll_url:string, daemon_url:string}>}
 */
export async function odGenerate({ brief, agent_id, model, skill_id, design_system_id, project_id }) {
  let agentId = agent_id;
  if (!agentId) {
    const agents = await odListAgents();
    if (!agents.length) throw new Error('No Open Design agents available.');
    agentId = agents[0].id;
  }
  const payload = { agentId, message: brief };
  if (skill_id) payload.skillId = skill_id;
  if (design_system_id) payload.designSystemId = design_system_id;
  if (project_id) payload.projectId = project_id;
  if (model) payload.model = model;

  const { runId } = await fetchFromDaemon('/api/runs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { runId, status: 'started', poll_url: `${DAEMON_URL}/api/runs/${runId}`, daemon_url: DAEMON_URL };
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
    description: 'Start a new prototype generation in Open Design. Returns runId + poll_url to check status.',
    inputSchema: {
      type: 'object',
      properties: {
        brief: { type: 'string', description: 'Design brief / user message for the agent.' },
        agent_id: { type: 'string', description: 'Agent ID (defaults to first available).' },
        model: { type: 'string', description: 'Model ID override for the agent.' },
        skill_id: { type: 'string', description: 'Skill ID (e.g. landing-page, blog-post).' },
        design_system_id: { type: 'string', description: 'Design system ID to use.' },
        project_id: { type: 'string', description: 'Project ID to attach the run to.' },
      },
      required: ['brief'],
    },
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
    case 'od_open':               result = await odOpen(); break;
    default: throw new Error(`Unknown tool: ${name}`);
  }
  return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error('[themes-md-od-mcp] Open Design MCP server connected via stdio.');
