# Motion & Video Library — Pool 3

> Atelier Layer, Pool 3: the archive of real production HTML outputs ready for reference and remixing.

## Purpose

This directory stores captured HTML outputs from landing-factory runs, frontend-design sprints, and Hyperframes sessions. Each capture is a self-contained snapshot — a living reference that future briefs can pull from when composing new visuals.

## What Goes Here

- Full-page landing HTML exports from any project
- Hyperframes visual outputs (effects, transitions, motion sequences)
- Frontend-design sprint outputs worth preserving
- Any HTML file considered a "reference quality" production output

## What Does NOT Go Here

- Work-in-progress drafts (commit to the source project instead)
- Non-HTML assets (images, videos — use `video/` when created in v0.5)
- Anything that contains API keys, tokens, or personal data

## Schema

Each capture consists of two files in `captures/`:

```
motion/captures/<id>.html         — the HTML snapshot
motion/captures/<id>.meta.json    — capture metadata
```

### ID Format

```
YYYY-MM-DD-<project-slug>-<scene-slug>
```

Example: `2026-05-02-demo-ai-ads-landing-full`

### meta.json Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Capture ID (matches filename stem) |
| `captured_at` | string | ISO 8601 UTC timestamp |
| `project` | string | Project slug as provided |
| `scene` | string | Scene name as provided |
| `effect_type` | string \| null | Effect/animation category |
| `source_file` | string | Path relative to repo root |
| `preview_path` | string | Path relative to repo root |
| `tags` | string[] | Comma-split tags for search |
| `notes` | string | Free-form notes (can be empty) |
| `size_bytes` | number | HTML file size in bytes |
| `schema_version` | string | Always `"1.0"` in v0.3.2 |

## CLI

```bash
themes-md motion-save <input.html> \
  --project <slug> \
  --scene <name> \
  [--effect <type>] \
  [--tags "tag1,tag2"] \
  [--notes "description"] \
  [--force]
```

## Roadmap

**v0.3.2 (current) — Manual capture pipeline**
- `themes-md motion-save` command
- `motion/captures/` storage with `.html` + `.meta.json` pairs
- `motion/INDEX.md` auto-updated (newest on top)

**v0.4 — Auto-hook + Remix Matrix**
- Auto-capture hook: landing-factory and frontend-design outputs are captured automatically on completion
- `remix-matrix.json` integration: captures linked to pattern references for guided remixing
- Search/filter captures by project, effect, tags

**v0.5 — Video Library**
- `video/` subdirectory skeleton for Seedance/Veo outputs
- Video metadata schema (duration, fps, source_capture link)
- Index page includes video previews

## Related

- [`book/01-ATELIER-LAYER.md`](../book/01-ATELIER-LAYER.md) — Pool 3 vision and 90-day roadmap
- [`book/00-MASTER.md`](../book/00-MASTER.md) — Full Atelier Layer architecture
- `~/.claude/skills/motion-*` — Motion capture and remix skills (v0.4)
