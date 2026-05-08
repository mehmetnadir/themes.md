#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { randomUUID } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import * as brain from './lib/brain.js';

const execFileAsync = promisify(execFile);
const __dir = dirname(fileURLToPath(import.meta.url));
let _compat = null;
function loadCompat() {
  if (_compat) return _compat;
  try { _compat = JSON.parse(readFileSync(join(__dir, 'compatibility.json'), 'utf8')); }
  catch { _compat = { agents: {} }; }
  return _compat;
}
export function classifyVersion(agentId, ver) {
  if (!ver) return { compatibility: 'unknown', notes: null };
  const e = loadCompat().agents?.[agentId];
  if (!e) return { compatibility: 'unknown', notes: null };
  const mk = ver.split('.').slice(0, 2).join('.') + '.x';
  const bucket = e.known_broken?.includes(mk) ? 'known_broken' : e.tested?.includes(mk) ? 'tested' : e.untested?.includes(mk) ? 'untested' : 'unknown';
  return { compatibility: bucket, notes: e.notes ?? null };
}
export class OdError extends Error {
  constructor({ code, message, hint, retry_safe = false, http_status, daemon_url }) {
    super(message);
    this.name = 'OdError';
    this.code = code;
    this.hint = hint;
    this.retry_safe = retry_safe;
    if (http_status !== undefined) this.http_status = http_status;
    if (daemon_url !== undefined) this.daemon_url = daemon_url;
  }
  toPayload() {
    const e = { code: this.code, message: this.message };
    if (this.hint) e.hint = this.hint;
    if (this.retry_safe !== undefined) e.retry_safe = this.retry_safe;
    if (this.http_status !== undefined) e.http_status = this.http_status;
    if (this.daemon_url !== undefined) e.daemon_url = this.daemon_url;
    return { ok: false, error: e };
  }
}

const DAEMON_URL = process.env.OD_DAEMON_URL || 'http://127.0.0.1:7456';
const DAEMON_DOWN_HINT = 'Daemon ayakta değil. Başlat: cd ~/01dev/open-design && OD_STATIC_DIR=apps/web/out node apps/daemon/dist/cli.js &';

async function fetchFromDaemon(path, options = {}) {
  try {
    const res = await fetch(`${DAEMON_URL}${path}`, options);
    if (!res.ok) {
      const body = await res.text();
      throw new OdError({ code: 'OD_NETWORK_ERROR', message: `Daemon error ${res.status}: ${body}`, hint: 'lsof -i :7456 ile port; daemon process check', retry_safe: true, http_status: res.status, daemon_url: DAEMON_URL });
    }
    return res.json();
  } catch (err) {
    if (err instanceof TypeError || err.cause?.code === 'ECONNREFUSED') {
      throw new OdError({ code: 'OD_DAEMON_DOWN', message: 'Open Design daemon is not running.', hint: DAEMON_DOWN_HINT, retry_safe: false, daemon_url: DAEMON_URL });
    }
    throw err;
  }
}

export async function odHealth() {
  const health = await fetchFromDaemon('/api/health');
  let agents = [];
  try {
    const raw = await fetchFromDaemon('/api/agents');
    agents = (raw.agents || []).map(({ id, name, version, available }) => ({ id, name, version, available, ...classifyVersion(id, version) }));
  } catch { /* non-fatal */ }
  return { ok: health.ok === true, version: '0.3.9', daemonUrl: DAEMON_URL, agents };
}

export async function odListAgents() {
  const { agents } = await fetchFromDaemon('/api/agents');
  const filtered = agents.filter((a) => a.available);
  const list = filtered.length > 0 ? filtered : agents;
  return list.map(({ id, name, version, available, models }) => ({
    id, name, version, available,
    models: (models || []).map((m) => m.id),
    ...classifyVersion(id, version),
  }));
}

export async function odListSkills() {
  const { skills } = await fetchFromDaemon('/api/skills');
  return skills.reduce((acc, { id, mode, designSystemRequired, featured }) => {
    if (!acc[mode]) acc[mode] = [];
    acc[mode].push({ id, mode, designSystemRequired, featured: featured ?? null });
    return acc;
  }, {});
}

export async function odListDesignSystems() {
  const { designSystems } = await fetchFromDaemon('/api/design-systems');
  return designSystems.map(({ id, title, category, surface }) => ({ id, title, category, surface }));
}

export async function odListArtifacts(projectId) {
  const url = projectId ? `/api/runs?projectId=${encodeURIComponent(projectId)}` : '/api/runs';
  const { runs } = await fetchFromDaemon(url);
  return runs
    .filter((r) => r.status === 'succeeded')
    .map(({ id, agentId, projectId: pid, status }) => ({
      runId: id, agentId, projectId: pid ?? null, status,
    }));
}

export async function odCreateProject({ name, skillId, designSystemId, metadata } = {}) {
  const id = randomUUID();
  const body = { id, name: name || 'MCP project ' + new Date().toISOString() };
  if (skillId) body.skillId = skillId;
  if (designSystemId) body.designSystemId = designSystemId;
  if (metadata) body.metadata = metadata;
  const projectResp = await fetchFromDaemon('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!projectResp?.project?.id) {
    throw new OdError({ code: 'OD_PROJECT_CREATE_FAILED', message: 'Project creation response missing project.id', hint: 'Daemon log + body shape kontrol; id field UUID olmalı', retry_safe: false });
  }
  return projectResp;
}

export async function odCreateConversation(projectId, { title } = {}) {
  const body = {};
  if (title) body.title = title;
  const convResp = await fetchFromDaemon('/api/projects/' + encodeURIComponent(projectId) + '/conversations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!convResp?.conversation?.id) {
    throw new OdError({ code: 'OD_CONVERSATION_CREATE_FAILED', message: 'Conversation creation response missing conversation.id', hint: 'Project ID geçerli mi? (od_create_project ile yenile)', retry_safe: false });
  }
  return convResp;
}

export async function odRunStatus(runId) {
  return fetchFromDaemon('/api/runs/' + encodeURIComponent(runId));
}

export async function odGenerate({ brief, agent_id, model, skill_id, design_system_id, project_id, conversation_id, timeout_ms = 90000, strict = false, auto_fallback = false, auto_pattern = false } = {}) {
  if (!brief || typeof brief !== 'string' || !brief.trim()) {
    throw new OdError({ code: 'OD_INVALID_BRIEF', message: 'brief is required and must be a non-empty string', hint: 'En az birkaç cümlelik string brief gönder', retry_safe: false });
  }
  const agentId = agent_id || (await odListAgents())[0]?.id;
  if (!agentId) {
    throw new OdError({ code: 'OD_AGENT_UNAVAILABLE', message: 'No available agent found', hint: 'od_list_agents ile mevcutları listele', retry_safe: false });
  }
  if (auto_fallback) {
    const smoke = await odSmoke({ agent_id: agentId, timeout_ms: 8000 }).catch(() => ({ verdict: 'broken' }));
    if (smoke.verdict === 'broken') {
      const nativeResult = await runAgentNative({ agentId, brief, skill_id, design_system_id, model, timeout_ms });
      return { ...nativeResult, fallback_used: 'native', status: 'succeeded' };
    }
  }
  if (strict) {
    const smoke = await odSmoke({ agent_id: agentId, timeout_ms: 8000 });
    if (smoke.verdict === 'broken') throw new OdError({ code: 'OD_AGENT_BROKEN', message: `Agent '${agentId}' v${smoke.version || 'unknown'} is in the known_broken list or failed smoke ping.`, hint: 'Try a different agent (od_list_agents) or downgrade. See compatibility.json for details.', retry_safe: false });
  }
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
    try { await fetchFromDaemon('/api/runs/' + encodeURIComponent(runId) + '/cancel', { method: 'POST' }); } catch (e) { /* ignore cancel errors */ }
    throw new OdError({ code: 'OD_RUN_TIMEOUT', message: 'Run timeout after ' + timeout_ms + 'ms (status: ' + (lastStatus || 'unknown') + ')', hint: 'timeout_ms parametresi yükseltilebilir; ya da od_run_status ile manuel takip', retry_safe: true });
  }
  if (lastStatus === 'failed') {
    if (auto_fallback) {
      const nativeResult = await runAgentNative({ agentId, brief, skill_id, design_system_id, model, timeout_ms });
      return { ...nativeResult, fallback_used: 'native', status: 'succeeded' };
    }
    throw new OdError({ code: 'OD_RUN_FAILED', message: 'Run failed. Check daemon logs.', hint: 'od_run_status veya GET /api/runs/:id/events ile detay', retry_safe: false });
  }
  if (lastStatus === 'canceled') {
    throw new OdError({ code: 'OD_RUN_CANCELED', message: 'Run was canceled.', hint: 'Run iptal edildi. Yeni çağrı dene.', retry_safe: true });
  }

  const filesResp = await fetchFromDaemon('/api/projects/' + encodeURIComponent(projectId) + '/files');
  const files = Array.isArray(filesResp.files) ? filesResp.files : [];
  const artifact = files.filter((f) => f.name && (f.name.endsWith('.html') || f.name.endsWith('.htm'))).sort((a, b) => (b.mtime || 0) - (a.mtime || 0))[0] || files[0] || null;

  if (!artifact) {
    if (auto_fallback) {
      const nativeResult = await runAgentNative({ agentId, brief, skill_id, design_system_id, model, timeout_ms });
      return { ...nativeResult, fallback_used: 'native', status: 'succeeded' };
    }
    throw new OdError({ code: 'OD_NO_ARTIFACT', message: 'Run succeeded but no artifact files found', hint: 'Brief\'i daha somut yap; agent çıktı üretmedi', retry_safe: false });
  }

  const response = {
    runId,
    status: 'succeeded',
    fallback_used: 'daemon',
    project_id: projectId,
    conversation_id: conversationId,
    artifact: artifact ? { name: artifact.name, path: artifact.path || artifact.name, url: DAEMON_URL + '/api/projects/' + encodeURIComponent(projectId) + '/files/' + encodeURIComponent(artifact.name) } : null,
    duration_ms: Date.now() - start,
  };
  if (auto_pattern) {
    try {
      const inferredDomain = brain.inferDomainFromBrief(brief);
      const pattern = brain.buildPattern({
        project: project_id || projectId,
        domain: inferredDomain.length ? inferredDomain : ['unknown'],
        locale: 'en',
        sources: {
          structure: skill_id ? `skill/${skill_id}` : null,
          soul: design_system_id ? `design-system/${design_system_id}` : null,
          motion: response.artifact?.path ?? null,
        },
        tokens: {},
        outcome: 'shipped',
        feedback_score: null,
        notes: brief.slice(0, 120),
      });
      const result = brain.appendPattern(pattern);
      response.brain = { auto_saved: true, pattern_id: pattern.id, ...result };
    } catch (err) {
      response.brain = { auto_saved: false, error: err.message };
    }
  }
  return response;
}

export async function odSmoke({ agent_id, timeout_ms = 5000 } = {}) {
  if (!agent_id) throw new OdError({ code: 'OD_INVALID_BRIEF', message: 'agent_id required', hint: 'Pass agent_id e.g. "gemini"', retry_safe: false });
  let agentVersion = null;
  try { agentVersion = (await odListAgents()).find((a) => a.id === agent_id)?.version || null; } catch { /**/ }
  const helpParsed = { flags_detected: [] };
  try {
    const h = (await execFileAsync(agent_id, ['--help'], { timeout: 2000 }).catch(() => ({ stdout: '' }))).stdout || '';
    if (h.includes('-p') || h.includes('--prompt')) helpParsed.flags_detected.push('-p/--prompt');
    if (h.includes('--yolo')) helpParsed.flags_detected.push('--yolo'); if (h.includes('--model')) helpParsed.flags_detected.push('--model'); if (h.includes('--output-format') || h.includes('-o')) helpParsed.flags_detected.push('--output-format/-o');
  } catch { /**/ }
  const ping = await odSmokePing(agent_id, timeout_ms); const { compatibility, notes } = classifyVersion(agent_id, agentVersion); const verdict = (compatibility === 'known_broken' || !ping.success) ? 'broken' : compatibility === 'untested' ? 'untested' : compatibility === 'unknown' ? 'degraded' : 'ok'; return { agent_id, version: agentVersion, compatibility, notes, help_parsed: helpParsed, ping, verdict };
}
async function odSmokePing(agent_id, timeout_ms) {
  const token = 'OK_REPLY_' + Math.random().toString(36).slice(2, 8).toUpperCase();
  const t0 = Date.now();
  try {
    const { stdout } = await execFileAsync(agent_id, ['-p', `Reply with exactly: ${token}`], { timeout: timeout_ms });
    return { success: stdout.includes(token), response_time_ms: Date.now() - t0, output_sample: stdout.slice(0, 120).trim() };
  } catch (err) {
    return { success: false, response_time_ms: Date.now() - t0, output_sample: String(err.message || err).slice(0, 120) };
  }
}
export async function runAgentNative({ agentId, brief, skill_id, design_system_id, model, timeout_ms = 120000, auto_pattern = false } = {}) {
  if (!brief || typeof brief !== 'string' || !brief.trim()) {
    throw new OdError({ code: 'OD_INVALID_BRIEF', message: 'brief is required', hint: 'Provide a non-empty brief string', retry_safe: false });
  }
  const startTime = Date.now();
  const binName = agentId || 'gemini';
  const pathSep = process.platform === 'win32' ? ';' : ':';
  const pathDirs = (process.env.PATH || '').split(pathSep);
  let resolvedBin = null;
  for (const dir of pathDirs) {
    const fp = join(dir, binName);
    if (fp && existsSync(fp)) { resolvedBin = fp; break; }
  }
  if (!resolvedBin) {
    throw new OdError({ code: 'OD_AGENT_UNAVAILABLE', message: `Agent binary "${binName}" not found in PATH`, hint: 'Install the CLI or check PATH', retry_safe: false });
  }
  let caps = { hasPromptFlag: false, hasOutputFormat: false, hasStreamJson: false, hasYolo: false, hasApprovalMode: false, hasSkipTrust: false };
  try {
    const { stdout: h } = await execFileAsync(resolvedBin, ['--help'], { timeout: 2000 }).catch(() => ({ stdout: '' }));
    caps = {
      hasPromptFlag: h.includes('--prompt') || h.includes('-p'),
      hasOutputFormat: h.includes('--output-format') || h.includes('-o'),
      hasStreamJson: h.includes('stream-json'),
      hasYolo: h.includes('--yolo'),
      hasApprovalMode: h.includes('--approval-mode'),
      hasSkipTrust: h.includes('--skip-trust') || h.includes('--respect-workspace-trust'),
    };
  } catch { /* probe failed, caps stay false */ }
  const composedPrompt = `You are a design generator. Output a complete, standalone HTML file in a <artifact> tag.\n\nSkill context: ${skill_id || 'general web prototype'}\nDesign system: ${design_system_id || 'none'}\n\nBrief:\n${brief}\n\nRespond with the complete HTML wrapped in <artifact name="index.html">...</artifact>`;
  const args = [];
  if (caps.hasOutputFormat && caps.hasStreamJson) args.push('--output-format', 'stream-json');
  else if (caps.hasOutputFormat) args.push('--output-format', 'text');
  if (caps.hasYolo) args.push('--yolo');
  else if (caps.hasApprovalMode) args.push('--approval-mode', 'yolo');
  if (model) args.push('--model', model);
  const usePromptFlag = caps.hasPromptFlag;
  if (usePromptFlag) args.push('-p', composedPrompt);
  const child = spawn(resolvedBin, args, {
    stdio: [usePromptFlag ? 'ignore' : 'pipe', 'pipe', 'pipe'],
    env: { ...process.env, FORCE_COLOR: '0' },
  });
  let stdoutAccum = '';
  let stderrAccum = '';
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.stdout.on('data', (c) => { stdoutAccum += c; });
  child.stderr.on('data', (c) => { stderrAccum += c; });
  if (!usePromptFlag && child.stdin) { child.stdin.write(composedPrompt); child.stdin.end(); }
  const exitCode = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill('SIGTERM');
      reject(new OdError({ code: 'OD_RUN_TIMEOUT', message: `Agent timed out after ${timeout_ms}ms`, hint: 'Increase timeout_ms or simplify brief', retry_safe: true }));
    }, timeout_ms);
    child.on('error', (err) => { clearTimeout(timer); reject(err); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0) reject(new OdError({ code: 'OD_RUN_FAILED', message: `Agent exited ${code}: ${stderrAccum.slice(0, 200)}`, hint: 'Check agent auth/config', retry_safe: false }));
      else resolve(code ?? 0);
    });
  });
  const elapsed = Date.now() - startTime;
  let combinedText = '';
  if (caps.hasStreamJson) {
    for (const line of stdoutAccum.split('\n')) {
      if (!line.trim()) continue;
      try {
        const p = JSON.parse(line);
        // claude-stream-json: { type: 'text', text: '...' }
        if (p.type === 'text' && typeof p.text === 'string') combinedText += p.text;
        // gemini stream-json: { type: 'message', role: 'assistant', content: '...' }
        else if (p.type === 'message' && p.role === 'assistant' && typeof p.content === 'string') combinedText += p.content;
        // generic content field (other CLIs)
        else if (p.role !== 'user' && typeof p.content === 'string') combinedText += p.content;
      } catch { /* skip */ }
    }
  }
  const artifactRe = /<artifact[^>]*>([\s\S]*?)<\/artifact>/s;
  const match = combinedText.match(artifactRe) || stdoutAccum.match(artifactRe);
  if (!match) throw new OdError({ code: 'OD_NO_ARTIFACT', message: 'No <artifact> tag found in agent output', hint: 'Make the brief more specific', retry_safe: false });
  const htmlContent = match[1].trim();
  const capturesDir = join(process.env.HOME || process.env.USERPROFILE || '~', '01dev', 'themes.md', 'motion', 'captures');
  mkdirSync(capturesDir, { recursive: true });
  const slug = brief.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
  const filename = `native-${Date.now()}-${slug}.html`;
  const fullPath = join(capturesDir, filename);
  writeFileSync(fullPath, htmlContent, 'utf8');
  writeFileSync(fullPath.replace('.html', '.meta.json'), JSON.stringify({ source: 'native', agent_id: agentId, version: null, brief, captured_at: new Date().toISOString(), exit_code: exitCode, duration_ms: elapsed }, null, 2), 'utf8');
  const nativeResponse = { artifact: { name: filename, path: `motion/captures/${filename}`, full_path: fullPath }, agent_invocation: { args, exit_code: exitCode, duration_ms: elapsed }, native: true };
  if (auto_pattern) {
    try {
      const inferredDomain = brain.inferDomainFromBrief(brief);
      const pattern = brain.buildPattern({
        project: agentId || 'native',
        domain: inferredDomain.length ? inferredDomain : ['unknown'],
        locale: 'en',
        sources: {
          structure: skill_id ? `skill/${skill_id}` : null,
          soul: design_system_id ? `design-system/${design_system_id}` : null,
          motion: nativeResponse.artifact.path,
        },
        tokens: {},
        outcome: 'shipped',
        feedback_score: null,
        notes: brief.slice(0, 120),
      });
      const result = brain.appendPattern(pattern);
      nativeResponse.brain = { auto_saved: true, pattern_id: pattern.id, ...result };
    } catch (err) {
      nativeResponse.brain = { auto_saved: false, error: err.message };
    }
  }
  return nativeResponse;
}

export async function odBrainSuggest({ brief, domain, locale, limit = 3 } = {}) {
  if (!brief || typeof brief !== 'string' || !brief.trim()) {
    throw new OdError({ code: 'OD_INVALID_BRIEF', message: 'brief is required for od_brain_suggest', hint: 'Pass a non-empty brief string', retry_safe: false });
  }
  const domainArr = domain && domain.length ? domain : brain.inferDomainFromBrief(brief);
  const suggestions = brain.suggestFromBrain({ brief, domain: domainArr, locale: locale || null, limit });
  const matrix = brain.loadMatrix();
  return { suggestions, domain_inferred: domainArr, matrix_total: matrix.patterns.length };
}

export async function odOpen() {
  return { daemon_url: DAEMON_URL, message: 'Open in browser to see Open Design UI' };
}

export async function odHelp() {
  return {
    version: '0.3.9',
    daemon_url: DAEMON_URL,
    quickstart: [
      '1. od_health — verify daemon is up (now includes per-agent compatibility)',
      '2. od_list_agents — see installed CLIs, models, and compatibility status',
      '3. od_smoke_agent({ agent_id }) — optional 3s sanity ping before generate',
      '4. od_list_skills + od_list_design_systems — pick skill+brand',
      '5. od_generate_prototype({ brief, agent_id, skill_id, design_system_id, model }) — generate',
      '6. Result includes artifact.path (relative) and artifact.url (full daemon URL)',
    ],
    examples: [
      {
        scenario: 'Quick SaaS landing — zero cost',
        calls: [
          { tool: 'od_health' },
          { tool: 'od_list_agents' },
          { tool: 'od_generate_prototype', args: { brief: 'B2B fintech landing, dark red accent, 3 text rows + CTA', agent_id: 'gemini', model: 'gemini-2.5-flash', skill_id: 'saas-landing', design_system_id: 'linear' } },
        ],
        expected_time_s: 30,
        cost: 'free (Gemini OAuth)',
      },
      {
        scenario: 'Brand-driven design — Stripe aesthetic',
        calls: [
          { tool: 'od_list_design_systems' },
          { tool: 'od_generate_prototype', args: { brief: 'Pricing page, 3 tiers', agent_id: 'gemini', skill_id: 'pricing-page', design_system_id: 'stripe' } },
        ],
        expected_time_s: 45,
        cost: 'free',
      },
      {
        scenario: 'A/B comparison — Gemini Flash vs Pro',
        calls: [
          { tool: 'od_generate_prototype', args: { brief: 'X', agent_id: 'gemini', model: 'gemini-2.5-flash' } },
          { tool: 'od_generate_prototype', args: { brief: 'X', agent_id: 'gemini', model: 'gemini-2.5-pro' } },
        ],
        expected_time_s: 60,
        cost: 'free',
      },
      {
        scenario: 'List past artifacts',
        calls: [{ tool: 'od_list_artifacts' }],
        expected_time_s: 1,
        cost: 'free',
      },
      {
        scenario: 'Manual project + conversation control',
        calls: [
          { tool: 'od_create_project', args: { name: 'mastershop-checkout', skill_id: 'web-prototype' } },
          { tool: 'od_create_conversation', args: { project_id: '<from-prev>', title: 'Step 1' } },
          { tool: 'od_generate_prototype', args: { project_id: '<>', conversation_id: '<>', brief: '...', agent_id: 'gemini' } },
        ],
        expected_time_s: 35,
        cost: 'free',
      },
      {
        scenario: 'Auto-fallback: try daemon, fall back to native if broken',
        calls: [
          { tool: 'od_generate_prototype', args: { brief: 'Dark hero landing page with CTA button', agent_id: 'gemini', auto_fallback: true } },
        ],
        expected_time_s: 60,
        cost: 'free',
      },
      {
        scenario: 'Pre-flight: smoke check before generate (catch version drift early)',
        calls: [
          { tool: 'od_smoke_agent', args: { agent_id: 'gemini' } },
          { tool: 'od_generate_prototype', args: { brief: 'SaaS landing page with dark theme', agent_id: 'gemini', strict: true } },
        ],
        expected_time_s: 35,
        cost: 'free',
      },
      {
        scenario: 'Brain-aware generation: ask the matrix first, then generate with auto-save',
        calls: [
          { tool: 'od_brain_suggest', args: { brief: 'B2B Turkish fintech landing', domain: ['fintech', 'b2b'] } },
          { tool: 'od_generate_prototype', args: { brief: 'B2B Turkish fintech landing, dark red accent, 3 text rows + CTA', agent_id: 'gemini', auto_pattern: true, auto_fallback: true } },
        ],
        expected_time_s: 35,
        cost: 'free',
      },
    ],
    error_codes: {
      OD_DAEMON_DOWN: { description: 'Daemon is not reachable at the configured URL', hint: DAEMON_DOWN_HINT },
      OD_DAEMON_UNHEALTHY: { description: '/api/health returned 5xx or ok:false', hint: 'Daemon log: /tmp/od-daemon.log' },
      OD_INVALID_BRIEF: { description: 'brief field is empty or wrong type', hint: 'En az birkaç cümlelik string brief gönder' },
      OD_AGENT_UNAVAILABLE: { description: 'Requested agentId not found or available:false', hint: 'od_list_agents ile mevcutları listele' },
      OD_AGENT_BROKEN: { description: 'Agent version is in the known_broken list or smoke ping failed', hint: 'Try a different agent (od_list_agents) or downgrade. See compatibility.json for details.' },
      OD_PROJECT_CREATE_FAILED: { description: 'POST /api/projects returned 4xx/5xx or missing project.id', hint: 'Daemon log + body shape kontrol; id field UUID olmalı' },
      OD_CONVERSATION_CREATE_FAILED: { description: 'POST /api/projects/:id/conversations failed or missing conversation.id', hint: 'Project ID geçerli mi? (od_create_project ile yenile)' },
      OD_RUN_TIMEOUT: { description: 'Polling exceeded timeout_ms', hint: 'timeout_ms parametresi yükseltilebilir; ya da od_run_status ile manuel takip' },
      OD_RUN_FAILED: { description: 'Run reached terminal status: failed', hint: 'od_run_status veya GET /api/runs/:id/events ile detay' },
      OD_RUN_CANCELED: { description: 'Run reached terminal status: canceled', hint: 'Run iptal edildi. Yeni çağrı dene.' },
      OD_NO_ARTIFACT: { description: 'Run succeeded but no output files found', hint: 'Brief\'i daha somut yap; agent çıktı üretmedi' },
      OD_NETWORK_ERROR: { description: 'Unexpected fetch/network error', hint: 'lsof -i :7456 ile port; daemon process check' },
    },
    limits: {
      default_timeout_ms: 90000,
      poll_interval_ms: 2000,
      daemon_url: DAEMON_URL,
      artifact_format: 'HTML files served at /api/projects/:id/files/<name>',
    },
    tools: [
      { name: 'od_health', summary: 'Daemon status + per-agent compatibility' },
      { name: 'od_list_agents', summary: 'Installed CLIs + models + compatibility status' },
      { name: 'od_list_skills', summary: '30+ skills grouped by mode' },
      { name: 'od_list_design_systems', summary: '137 brand DESIGN.md entries' },
      { name: 'od_list_artifacts', summary: 'Past prototypes from .od/artifacts/' },
      { name: 'od_create_project', summary: 'Ad-hoc project; returns project + conversationId' },
      { name: 'od_create_conversation', summary: 'Explicit conversation under project' },
      { name: 'od_generate_prototype', summary: 'Full flow: project + conversation + run + artifact. strict:true adds smoke pre-flight.' },
      { name: 'od_run_status', summary: 'Poll a run' },
      { name: 'od_open', summary: 'Daemon URL for browser open' },
      { name: 'od_smoke_agent', summary: 'Quick CLI sanity check: --help parse + ping + compatibility verdict' },
      { name: 'od_run_native', summary: 'Bypass daemon: capability-probe CLI, build args, spawn agent, parse <artifact> from stdout, save to motion/captures/' },
      { name: 'od_brain_suggest', summary: 'Query Brain matrix for past patterns matching brief (domain/locale/feedback-score ranked top-N)' },
      { name: 'od_help', summary: 'This guide' },
    ],
    see_also: 'integrations/open-design/MCP-USAGE.md (extended scenarios + decision tree)',
  };
}

const TOOLS = [
  { name: 'od_health', description: 'Check Open Design daemon health. Returns ok:true/false and daemonUrl.', inputSchema: { type: 'object', properties: {}, required: [] } },
  { name: 'od_list_agents', description: 'List available Open Design agents with their supported models.', inputSchema: { type: 'object', properties: {}, required: [] } },
  { name: 'od_list_skills', description: 'List Open Design skills grouped by mode (prototype, audio, etc.).', inputSchema: { type: 'object', properties: {}, required: [] } },
  { name: 'od_list_design_systems', description: 'List available Open Design design systems (id, title, category, surface).', inputSchema: { type: 'object', properties: {}, required: [] } },
  { name: 'od_list_artifacts', description: 'List succeeded generation runs/artifacts, optionally filtered by project.', inputSchema: { type: 'object', properties: { project_id: { type: 'string', description: 'Optional project ID to filter artifacts.' } } } },
  { name: 'od_generate_prototype', description: 'Generate a prototype in Open Design. Waits for completion and returns artifact URL. Pass strict:true to run smoke pre-flight first.', inputSchema: { type: 'object', properties: { brief: { type: 'string', description: 'Design brief / user message for the agent.' }, agent_id: { type: 'string', description: 'Agent ID (defaults to first available).' }, model: { type: 'string', description: 'Model ID override for the agent.' }, skill_id: { type: 'string', description: 'Skill ID (e.g. landing-page, blog-post).' }, design_system_id: { type: 'string', description: 'Design system ID to use.' }, project_id: { type: 'string', description: 'Project ID to attach the run to.' }, conversation_id: { type: 'string', description: 'Existing conversation ID (skips creating a new one).' }, timeout_ms: { type: 'number', description: 'Max wait ms for run completion (default 90000).' }, strict: { type: 'boolean', description: 'If true, run od_smoke_agent pre-flight and fail early if agent is broken (default false).' }, auto_pattern: { type: 'boolean', description: 'If true, auto-save successful run as a Brain pattern to ~/.claude/canavar/remix-matrix.json (best-effort, does not break on failure).' }, auto_fallback: { type: 'boolean', description: 'If true, fall back to native runner when daemon is broken.' } }, required: ['brief'] } },
  { name: 'od_create_project', description: 'Create a new Open Design project. Returns project metadata and default conversationId.', inputSchema: { type: 'object', properties: { name: { type: 'string' }, skill_id: { type: 'string' }, design_system_id: { type: 'string' } }, required: [] } },
  { name: 'od_create_conversation', description: 'Create a new conversation under an existing project.', inputSchema: { type: 'object', properties: { project_id: { type: 'string' }, title: { type: 'string' } }, required: ['project_id'] } },
  { name: 'od_run_status', description: 'Get status of an Open Design run by runId.', inputSchema: { type: 'object', properties: { run_id: { type: 'string' } }, required: ['run_id'] } },
  { name: 'od_open', description: 'Get the daemon UI URL so the user can open Open Design in their browser.', inputSchema: { type: 'object', properties: {}, required: [] } },
  {
    name: 'od_smoke_agent',
    description: 'Quick sanity check on an installed CLI: parse --help for capabilities, run a 3s "OK" ping, verify output shape. Use before od_generate_prototype to detect version drift early.',
    inputSchema: { type: 'object', properties: { agent_id: { type: 'string', description: 'Agent ID (e.g. gemini, claude). Required.' }, timeout_ms: { type: 'integer', description: 'Max wait for the smoke ping (default 5000).' } }, required: ['agent_id'] },
  },
  { name: 'od_run_native', description: 'Run a generation directly via agent CLI, bypassing the OD daemon. Useful when the daemon is broken or out of sync (e.g. Gemini 0.40.x output drift). Capability-probes the CLI for current flags, builds args dynamically, parses output for <artifact> HTML, and saves to motion/captures/.', inputSchema: { type: 'object', properties: { brief: { type: 'string', description: 'Design brief / user message for the agent. Required.' }, agent_id: { type: 'string', description: 'Agent ID (defaults to gemini).' }, model: { type: 'string', description: 'Model ID override.' }, skill_id: { type: 'string', description: 'Skill ID for context.' }, design_system_id: { type: 'string', description: 'DS ID for context.' }, timeout_ms: { type: 'integer', description: 'Max wait for the agent (default 120000).' } }, required: ['brief'] } },
  {
    name: 'od_brain_suggest',
    description: 'Query the Brain (~/.claude/canavar/remix-matrix.json) for past patterns matching a brief. Returns top-N suggestions ranked by domain/locale overlap + feedback score. Use before od_generate_prototype to learn from past production decisions.',
    inputSchema: {
      type: 'object',
      properties: {
        brief: { type: 'string', description: 'Design brief or description (used for keyword matching).' },
        domain: { type: 'array', items: { type: 'string' }, description: 'Optional domain tags (e.g. ["saas","fintech"]). If omitted, inferred from brief.' },
        locale: { type: 'string', description: 'Locale code (e.g. "tr", "en"). Optional.' },
        limit: { type: 'integer', description: 'Max suggestions to return (default 3).' },
      },
      required: ['brief'],
    },
  },
  { name: 'od_help',
    description: 'Quick reference: recommended call sequence, examples, error codes, limits. AI agents should call this on first use to learn the MCP.',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
];

const server = new Server(
  { name: 'themes-md-open-design', version: '0.3.9' },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  let result;
  try {
    switch (name) {
      case 'od_health': result = await odHealth(); break;
      case 'od_list_agents': result = await odListAgents(); break;
      case 'od_list_skills': result = await odListSkills(); break;
      case 'od_list_design_systems': result = await odListDesignSystems(); break;
      case 'od_list_artifacts': result = await odListArtifacts(args?.project_id); break;
      case 'od_generate_prototype': result = await odGenerate(args || {}); break;
      case 'od_create_project': result = await odCreateProject({ name: args?.name, skillId: args?.skill_id, designSystemId: args?.design_system_id }); break;
      case 'od_create_conversation': result = await odCreateConversation(args.project_id, { title: args?.title }); break;
      case 'od_run_status': result = await odRunStatus(args.run_id); break;
      case 'od_open': result = await odOpen(); break;
      case 'od_smoke_agent': result = await odSmoke(args || {}); break;
      case 'od_run_native': result = await runAgentNative(args || {}); break;
      case 'od_brain_suggest': result = await odBrainSuggest(args || {}); break;
      case 'od_help': result = await odHelp(); break;
      default: throw new OdError({ code: 'OD_UNKNOWN', message: 'Unknown tool: ' + name, hint: 'od_help ile mevcut tool listesini gör', retry_safe: false });
    }
    return { content: [{ type: 'text', text: JSON.stringify({ ok: true, ...result }, null, 2) }] };
  } catch (err) {
    const payload = err instanceof OdError
      ? err.toPayload()
      : { ok: false, error: { code: 'OD_UNKNOWN', message: err.message, retry_safe: false } };
    return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }], isError: true };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error('[themes-md-od-mcp] Open Design MCP server v0.3.9 connected via stdio.');
