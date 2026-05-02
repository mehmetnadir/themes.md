# themes.md - Project Switch

## Departments
- foundation (themes/, cli/, marketplace/, clones/, docs/): no .department.memory.md yet (lazy-grow)
- book (book/00-MASTER.md, book/CHANGELOG.md, book/01-ATELIER-LAYER.md, book/{layers,fazlar,referanslar}/): Tasarım Kitabı v0.3 master spec + Atelier Layer addendum
- external (themes/external/): VoltAgent/awesome-design-md submodule, 142 brand DESIGN.md files
- quality (~/.claude/skills/quality/output-discipline/SKILL.md): placeholder/TODO ban, KIREM-aware (skeleton, full wire-up in v0.4)

## Global Active State
[STATE: V031_ATELIER_DEFINED] -> v0.3.1 just landed: Atelier Layer addendum (book/01-ATELIER-LAYER.md) defines the "sanatsal tasarım zihni" architecture: 3 pools (corporate / artistic / motion-video) + 1 brain (remix matrix). v0.4 priorities: Havuz 2 seedling (themes/awwwards/), motion capture pipeline, remix-matrix.json schema. Bilet-alarmi Hyperframes pilot still deferred.

[TEMPORAL_STATE: UNCOMMITTED_V2_MIGRATION] -> 4 themes (modern-saas, nadir-premium-editorial, portal-clean-saas, saveday-bold-knowledge) carry uncommitted v2 frontmatter migration from a prior Claude Desktop session. README.md modified to advertise *(v2)* tags + new "Theme Formats" section. Rationale: pre-existing pending work, intentionally untouched in v0.3 scope. Do not revert.

## Documentation Index
- book/00-MASTER.md (master spec, 5-layer architecture, current state + v0.4 roadmap)
- book/CHANGELOG.md (v0.3 + v0.3.1 changes log)
- book/01-ATELIER-LAYER.md (Atelier Layer vision: 3 pools + 1 brain, 90-day roadmap)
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
