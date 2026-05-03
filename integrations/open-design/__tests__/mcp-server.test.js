import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { odHealth, odListAgents, odGenerate } from '../mcp-server.js';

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
});
