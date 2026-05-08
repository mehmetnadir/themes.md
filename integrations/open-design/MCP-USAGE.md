# OD MCP — Usage Guide

> AI agent reference for the themes-md-od MCP server. Read once on first use; revisit on errors.

## When to use this MCP

This MCP wraps the Open Design daemon, a local-first HTML design generator. Use it when the user wants HTML prototypes, design system mockups, or component variants based on a text brief. Do NOT use it for plain code editing, writing tests, or modifying non-design source files.

## Recommended call sequence

1. `od_help` — read this guide (cached)
2. `od_health` — confirm daemon is up
3. `od_list_agents` — see installed CLIs (Claude Code, Gemini, Codex) and their models
4. `od_generate_prototype` — generate (handles project + conversation + run + polling automatically)
5. Result: `{ ok: true, runId, project_id, conversation_id, artifact: { name, path, url } }` — fetch the URL or pass the path to motion-save

Skip steps 2-3 after the first call within a session.

## Tool reference (14 tools)

| Tool | Purpose | Required args | Returns |
|---|---|---|---|
| `od_help` | This guide | none | guide JSON |
| `od_health` | Daemon status | none | `{ ok, version, daemonUrl }` |
| `od_list_agents` | CLIs + models | none | `[{ id, name, version, available, models }]` |
| `od_list_skills` | 30+ skills grouped by mode | none | `{ prototype: [...], audio: [...] }` |
| `od_list_design_systems` | 137 brand entries | none | `[{ id, title, category, surface }]` |
| `od_list_artifacts` | Past succeeded runs | `project_id?` | `[{ runId, agentId, projectId, status }]` |
| `od_create_project` | Manual project creation | none (auto-name) | `{ project: { id, ... }, conversationId }` |
| `od_create_conversation` | New conversation under project | `project_id` | `{ conversation: { id, ... } }` |
| `od_generate_prototype` | Full flow: project + conversation + run + artifact | `brief` | `{ runId, status, project_id, conversation_id, artifact: { name, path, url }, duration_ms }` |
| `od_run_status` | Poll a specific run | `run_id` | `{ id, status, ... }` |
| `od_open` | Get daemon UI URL | none | `{ daemon_url, message }` |
| `od_smoke_agent` | CLI sanity check: --help parse + ping + verdict | `agent_id` | `{ agent_id, version, compatibility, notes, help_parsed, ping, verdict }` |
| `od_run_native` | Bypass daemon: capability-probe CLI, spawn agent, parse `<artifact>` from stdout, save to motion/captures/ | `brief` | `{ artifact: { name, path, full_path }, agent_invocation: { args, exit_code, duration_ms }, native: true }` |
| `od_brain_suggest` | Query Brain matrix for past patterns matching brief (domain/locale/feedback ranked top-N) | `brief` | `{ suggestions: [...], domain_inferred: [...], matrix_total: N }` |

Every tool returns `{ ok: true, ...payload }` or `{ ok: false, error: { code, message, hint, retry_safe } }`. The MCP `isError` flag is set when ok is false.

## Error codes — decision tree

### OD_DAEMON_DOWN
**Meaning:** No TCP connection to daemon at `http://127.0.0.1:7456` (ECONNREFUSED).
**First action:** `lsof -i :7456` — check if any process is listening.
**Escalation:** Start daemon: `cd ~/01dev/open-design && OD_STATIC_DIR=apps/web/out node apps/daemon/dist/cli.js &`. Then re-call `od_health`.

### OD_DAEMON_UNHEALTHY
**Meaning:** Daemon responded but `/api/health` returned non-OK or 5xx.
**First action:** Read `/tmp/od-daemon.log` for the most recent error.
**Escalation:** Kill and relaunch daemon (same command as above).

### OD_INVALID_BRIEF
**Meaning:** `brief` is empty, not a string, or contains only whitespace.
**First action:** Send a multi-sentence brief (minimum ~20 meaningful characters).
**Escalation:** None — this is a client-side validation error, no retry needed until brief is fixed.

### OD_AGENT_UNAVAILABLE
**Meaning:** The requested `agent_id` is not installed or its `available` field is false.
**First action:** Call `od_list_agents`; pick an entry where `available: true`.
**Escalation:** If no agents are available, install one: `npm install -g @google/gemini-cli` (Gemini) or `npm install -g @anthropic-ai/claude-code` (Claude Code), then restart daemon.

### OD_AGENT_BROKEN
**Meaning:** Agent version is in the `known_broken` list of `compatibility.json` or smoke ping failed.
**First action:** `od_list_agents` to see compatibility for all installed CLIs.
**Escalation:** Switch agent or downgrade. Notes for each agent are in `compatibility.json`.

### OD_PROJECT_CREATE_FAILED
**Meaning:** `POST /api/projects` returned non-2xx or response missing `project.id`.
**First action:** Re-call `od_create_project` with no args (auto-name). Check daemon log if still failing.
**Escalation:** Read `/tmp/od-daemon.log` for DB or validation errors.

### OD_CONVERSATION_CREATE_FAILED
**Meaning:** `POST /api/projects/:id/conversations` failed or missing `conversation.id`.
**First action:** Re-call `od_create_project` to get a fresh `project_id` with a valid conversation.
**Escalation:** Read `/tmp/od-daemon.log`.

### OD_RUN_TIMEOUT
**Meaning:** Polling exceeded `timeout_ms` (default 90000ms) without reaching a terminal state.
**First action:** Call `od_run_status({ run_id })` — the run may have completed since timeout.
**Escalation:** Retry with higher timeout: `od_generate_prototype({ ..., timeout_ms: 180000 })`. If still failing, simplify the brief or try a different agent.

### OD_RUN_FAILED
**Meaning:** Run reached terminal `failed` state.
**First action:** Call `od_run_status({ run_id })` or fetch `GET http://127.0.0.1:7456/api/runs/<runId>/events` for the SSE error log.
**Escalation:** Try a different agent or model, or simplify the brief.

### OD_RUN_CANCELED
**Meaning:** Run was canceled (manual or post-timeout auto-cancel).
**First action:** Re-call `od_generate_prototype` with the same args (`retry_safe: true`).
**Escalation:** None — straightforward retry.

### OD_NO_ARTIFACT
**Meaning:** Run completed with `succeeded` status but no HTML file was produced.
**First action:** Make the brief more concrete — add verbs, entity names, and constraints.
**Escalation:** Try a different `skill_id` (e.g., switch from `web-prototype` to `saas-landing`).

### OD_NETWORK_ERROR
**Meaning:** `fetch` rejected due to DNS failure, connection refused, or TLS error.
**First action:** `lsof -i :7456` then `curl http://127.0.0.1:7456/api/health`.
**Escalation:** Verify `OD_DAEMON_URL` env override is correct if set.

### OD_UNKNOWN
**Meaning:** Unhandled exception inside the MCP server (should not occur in stable paths).
**First action:** Read the `message` field — it is the raw exception text.
**Escalation:** File a bug with the full request payload; this code indicates an MCP wrapper bug.

## Version drift handling

The MCP keeps a compatibility matrix at `compatibility.json` mapping CLI versions to `tested` / `untested` / `known_broken` buckets. `od_health` and `od_list_agents` surface this per-agent. Call `od_smoke_agent({ agent_id })` for a 3-second sanity ping before a real generate; pass `strict: true` to `od_generate_prototype` to auto-fail early when the configured agent is in the broken list.

## Brain integration (learning loop)

The MCP can write back to the Brain (`~/.claude/canavar/remix-matrix.json`) automatically on every successful generation. Pass `auto_pattern: true` to `od_generate_prototype` or `od_run_native`; on success the result is appended as a pattern (id derived from inferred domain + locale + project, sources pointing to skill/DS/motion path).

Before generating, call `od_brain_suggest({ brief, domain?, locale? })` to retrieve top-N past patterns ranked by domain/locale overlap + feedback score. Use the suggestions as inputs to your next `od_generate_prototype` (e.g. reuse the design_system from a high-scoring pattern).

The matrix grows organically: every shipped artifact becomes a future suggestion candidate. After ~5 patterns the suggestions become useful; after ~20 the Brain starts proposing combinations the user hasn't tried yet.

## Auto-recovery (native fallback)

When the OD daemon's agent runner can't produce artifacts (e.g. due to a
CLI version mismatch like Gemini 0.40.x), the MCP can spawn the agent CLI
directly. Pass `auto_fallback: true` to `od_generate_prototype` to enable.
The MCP capability-probes the CLI's --help, builds compatible args
dynamically, parses `<artifact>` HTML out of stdout, and saves to
motion/captures/. Daemon is bypassed entirely for that run. Use
`od_run_native` to invoke this path explicitly.

## Scenarios

### Scenario 1 — Quick SaaS landing (zero cost)

```
od_health
od_list_agents → pick { id: 'gemini' }
od_generate_prototype({
  brief: "B2B Turkish fintech landing page, dark red accent, 3 text rows + CTA",
  agent_id: "gemini",
  model: "gemini-2.5-flash",
  skill_id: "saas-landing",
  design_system_id: "linear"
})
```
Time: ~30s. Cost: Free (Gemini OAuth).

### Scenario 2 — Brand-driven design

```
od_list_design_systems → pick { id: 'stripe' }
od_generate_prototype({
  brief: "Pricing page, 3 tiers (Starter / Pro / Enterprise), 'Most Popular' badge on Pro",
  agent_id: "gemini",
  skill_id: "pricing-page",
  design_system_id: "stripe"
})
```
Time: ~45s. Cost: Free.

### Scenario 3 — A/B comparison (Flash vs Pro)

Fire two parallel calls with the same brief, different models. Compare artifact URLs. Use the faster output for iteration; promote the better one to motion-save.

```
od_generate_prototype({ brief: "SaaS hero section", agent_id: "gemini", model: "gemini-2.5-flash" })
od_generate_prototype({ brief: "SaaS hero section", agent_id: "gemini", model: "gemini-2.5-pro" })
```
Time: ~60s (parallel). Cost: Free.

### Scenario 4 — Cross-project orchestration

User is in `~/01dev/mastershop`: "design a 3-step checkout, Notion-tier minimal, accent #C16E5A".

```
od_health
od_list_design_systems → notion
od_generate_prototype({
  brief: "3-step checkout: cart → payment → confirmation. Minimal, accent #C16E5A.",
  agent_id: "gemini",
  design_system_id: "notion"
})
```
Save the artifact path; continue coding in mastershop with the file reference.

### Scenario 5 — Manual project + multi-conversation

For long iteration cycles, create the project once, spawn many conversations.

```
od_create_project({ name: "mastershop-checkout-v3" })
→ { project: { id: P }, conversationId: C1 }
od_generate_prototype({ project_id: P, conversation_id: C1, brief: "Step 1 form" })
od_create_conversation({ project_id: P, title: "Step 2" })
→ { conversation: { id: C2 } }
od_generate_prototype({ project_id: P, conversation_id: C2, brief: "Step 2 confirmation" })
```

### Scenario 6 — Resume a long-running run

```
result = od_generate_prototype(...)   // returns OD_RUN_TIMEOUT
od_run_status({ run_id: result.runId })  // check if it finished after timeout
```
If still running, wait and poll again. If failed, retry with simpler brief.

### Scenario 7 — Browse past artifacts

```
od_list_artifacts()         // all succeeded runs
od_list_artifacts({ project_id: "<uuid>" })  // filter by project
```
Open `artifact.url` in browser or pass `artifact.path` to downstream tools.

### Scenario 8 — Just open the UI

```
od_open()  // returns { daemon_url: "http://127.0.0.1:7456", message: "..." }
```
User opens the URL in their browser for the full Open Design visual interface.

## Performance + cost

| Agent + Model | Typical run | Cost |
|---|---|---|
| Gemini 2.5 Flash | 25-35s | Free (OAuth) |
| Gemini 2.5 Pro | 50-70s | Free (OAuth) |
| Gemini 3.1 Flash Lite (preview) | 20-30s | Free (OAuth) |
| Claude Sonnet 4.5 | 35-50s | Max plan quota |
| Codex GPT-5 | 40-60s | OpenAI billing |
| Native fallback (any agent) | ~5-10s slower than daemon (no SSE buffering) | Free |
| Brain query (od_brain_suggest) | <100ms | Free (local file) |

Rule of thumb: use Flash for iteration, Pro for final polish, Sonnet when you need MCP tool calls inside the generated design agent.

## Cross-project flow

When the user is in another project and wants OD output:

1. Confirm daemon is up: `od_health`.
2. Generate via `od_generate_prototype` — no project switching needed; the MCP is global via `~/.claude/settings.json`.
3. The artifact lives at `~/01dev/open-design/<project>/...` and auto-flows to `~/01dev/themes.md/motion/captures/` if `themes-md od-watch start` is running (Layer 1 capture bridge).
4. Reference the local file path back in the user's project conversation.

## Troubleshooting (5 common situations)

1. **Daemon was up, now all calls fail silently** — daemon may have crashed; restart it and check `/tmp/od-daemon.log`.
2. **Agent reports `available: false` after install** — restart daemon so it re-scans `PATH` for newly installed CLIs.
3. **`OD_NO_ARTIFACT` repeatedly with same agent** — try a different `skill_id` or write a more concrete brief (include specific HTML elements, layout, colors).
4. **Timeout on simple briefs** — the first run after daemon restart can be slow (cold start); retry once before increasing `timeout_ms`.
5. **`OD_UNKNOWN` fires** — this is a bug in the MCP wrapper; capture the full tool call payload and file a report.

## v0.4 roadmap

- Layer 2: `theme-import` MCP tool — OD Design System mode output → `themes/` or `clones/`
- Layer 3: `od-bridge` MCP tool — Brain matrix maps brief → agent + skill + design system suggestion
- SSE streaming: progress notifications during long runs instead of silent polling
- `od_remix_artifact`: slug + change description → variant generation

## See also

- [`MCP-SETUP.md`](./MCP-SETUP.md) — Claude Code config + install
- [`INTEGRATION.md`](./INTEGRATION.md) — 4-layer bridge plan (Capture / Theme Import / Brain Pre-launch / Skill Registry)
- [`book/00-MASTER.md`](../../book/00-MASTER.md) — themes.md 5-layer architecture
- [`book/01-ATELIER-LAYER.md`](../../book/01-ATELIER-LAYER.md) — Atelier Layer vision, Pool 3 spec
