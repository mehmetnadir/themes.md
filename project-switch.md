# themes.md - Project Switch

## Departments
- foundation (themes/, cli/, marketplace/, clones/, docs/): no .department.memory.md yet (lazy-grow)
- book (book/00-MASTER.md, book/CHANGELOG.md, book/01-ATELIER-LAYER.md, book/{layers,fazlar,referanslar}/): Tasarım Kitabı v0.3 master spec + Atelier Layer addendum
- external (themes/external/): VoltAgent/awesome-design-md submodule, 142 brand DESIGN.md files
- quality (~/.claude/skills/quality/output-discipline/SKILL.md): placeholder/TODO ban, KIREM-aware (skeleton, full wire-up in v0.4)
- motion (motion/captures/, motion/INDEX.md, cli/src/commands/motion-save.js): Pool 3 seedling — manual capture pipeline, auto-hook in v0.4
- brain (~/.claude/canavar/remix-matrix.json, cli/src/commands/pattern-save.js): Pool 4 (Brain) seedling — pattern memory, populated via pattern-save, queried by future brief flow
- od-bridge (integrations/open-design/, cli/src/commands/od-watch.js, integrations/open-design/mcp-server.js): Layer 1 capture bridge + MCP wrapper for cross-project orchestration. Layers 2-3 (theme-import, od-bridge with Brain) deferred to v0.4.

## Global Active State
[STATE: V039_BRAIN_LOOP] -> v0.3.9 just landed: Brain integration. od_brain_suggest (14. tool) queries past patterns by domain/locale; auto_pattern parameter on generate tools writes successful runs back to ~/.claude/canavar/remix-matrix.json. The MCP now learns from each generation. Layer 2/3 still deferred.

## Documentation Index
- book/00-MASTER.md (master spec, 5-layer architecture, current state + v0.4 roadmap)
- book/CHANGELOG.md (v0.3 + v0.3.1 + v0.3.2 + v0.3.3 changes log)
- book/01-ATELIER-LAYER.md (Atelier Layer vision: 3 pools + 1 brain, 90-day roadmap)
- motion/README.md (Pool 3 capture library spec)
- motion/INDEX.md (capture table, searchable)
- integrations/open-design/INTEGRATION.md (OD bridge plan: 4 layers, capture / theme-import / pre-launch / skill registry)
- integrations/open-design/MCP-SETUP.md (MCP server setup for Claude Code)
- integrations/open-design/MCP-USAGE.md (MCP usage guide: flow, error tree, scenarios, performance)
- integrations/open-design/mcp-server.js (Open Design MCP wrapper, 14 tools, v0.3.9 — Brain integration + auto_pattern)
- integrations/open-design/lib/brain.js (Brain helper module: loadMatrix/appendPattern/suggestFromBrain/buildPattern/inferDomainFromBrief)
- docs/AI-DESIGN-PROFILE-v2.md (canonical lightweight theme spec — Foundation Layer source of truth)
- docs/THEME-FORMAT.md (heavy package spec — clones/<slug>/ format)
- docs/HANDOFF-V03-CONSOLIDATION.md (this consolidation's handoff brief)
- docs/ROADMAP.md (Phase 1 MVP -> Phase 2 Growth -> Phase 3 Platform)
- docs/TAXONOMY.md (page types, industries, styles, stacks)
- VISION.md (marketplace vision, 70/30 split, $2-5 themes)
- README.md (public GitHub face)
- GEMINI.md (context-mode routing rules for this repo)
- ~/.claude/skills/quality/output-discipline/SKILL.md (Layer 5 quality skill)

## Cross-Agent Footprints
- GEMINI.md present (context-mode routing) — read before delegating to Gemini in this repo
- .claude/worktrees/determined-pare-763620 — original Antigravity worktree, work was performed in main repo per pragmatic decision (worktree is empty/divergent, can be cleaned later)

## Maintenance Notes
- VISION.md is at repo root: ALLOWED in Librarian rules (it's a recognized top-level .md alongside README/CLAUDE/CHANGELOG/etc.). No relocation needed.
- 4 themes have +420 lines of uncommitted v2 frontmatter additions. These are pre-existing work, not v0.3 output. Commit them as a separate atomic commit before or alongside v0.3.
- marketplace/public/clones is an untracked symlink/directory — out of v0.3 scope.
