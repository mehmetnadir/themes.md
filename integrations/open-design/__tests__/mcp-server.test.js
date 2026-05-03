import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { odHealth, odListAgents, odGenerate, odCreateProject, odCreateConversation } from '../mcp-server.js';

const DAEMON_URL = 'http://127.0.0.1:7456';
let daemonUp = false;

describe('MCP Server helpers', () => {
  beforeAll(async () => {
    try {
      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${DAEMON_URL}/api/health`, { signal: controller.signal });
      clearTimeout(tid);
      daemonUp = res.ok;
    } catch {
      daemonUp = false;
    }
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // Scenario 1: odHealth() against live daemon
  it('odHealth() returns ok:true against live daemon', async () => {
    if (!daemonUp) {
      console.log('[skip] Daemon not reachable — skipping odHealth live test.');
      return;
    }
    const result = await odHealth();
    expect(result.ok).toBe(true);
    expect(typeof result.daemonUrl).toBe('string');
    expect(result.daemonUrl).toBe(DAEMON_URL);
  });

  // Scenario 2: odListAgents() shape check
  it('odListAgents() returns array with id and available fields', async () => {
    if (!daemonUp) {
      console.log('[skip] Daemon not reachable — skipping odListAgents live test.');
      return;
    }
    const result = await odListAgents();
    expect(Array.isArray(result)).toBe(true);
    if (result.length > 0) {
      const agent = result[0];
      expect(typeof agent.id).toBe('string');
      expect(typeof agent.available).toBe('boolean');
      expect(Array.isArray(agent.models)).toBe(true);
    }
  });

  // Scenario 3: odGenerate graceful error when daemon unreachable
  it('odGenerate() throws friendly error when daemon is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));
    await expect(odGenerate({ brief: 'test brief' })).rejects.toThrow(/not running/i);
  });

  // Scenario 4: odCreateProject creates project and returns id + conversationId
  it('odCreateProject creates and returns id', async () => {
    if (!daemonUp) {
      console.log('[skip] Daemon not reachable — skipping odCreateProject live test.');
      return;
    }
    const result = await odCreateProject({ name: 'mcp-test-project-' + Date.now() });
    expect(result).toHaveProperty('project');
    expect(typeof result.project.id).toBe('string');
    expect(result.project.id.length).toBeGreaterThan(0);
    expect(typeof result.conversationId).toBe('string');
    expect(result.conversationId.length).toBeGreaterThan(0);
  });

  // Scenario 5: odGenerate full flow — integration test (skipped if daemon or gemini not available)
  it('odGenerate full flow with default project/conversation completes within timeout', async () => {
    if (!daemonUp) {
      console.log('[skip] Daemon not reachable — skipping odGenerate integration test.');
      return;
    }
    const agents = await odListAgents();
    const geminiAgent = agents.find((a) => a.id === 'gemini');
    if (!geminiAgent) {
      console.log('[skip] Gemini agent not available — skipping integration test.');
      return;
    }
    const result = await odGenerate({
      brief: 'Output a minimal HTML page that says "hello world" in an h1 tag.',
      agent_id: 'gemini',
      timeout_ms: 120000,
    });
    expect(result).toHaveProperty('runId');
    expect(typeof result.runId).toBe('string');
    expect(result).toHaveProperty('status');
    expect(['succeeded', 'failed', 'canceled']).toContain(result.status);
    expect(typeof result.project_id).toBe('string');
    expect(typeof result.conversation_id).toBe('string');
    if (result.status === 'succeeded' && result.artifact) {
      expect(typeof result.artifact.name).toBe('string');
      expect(typeof result.artifact.url).toBe('string');
      expect(result.artifact.url).toContain('/api/projects/');
    }
  }, 120000);
});
