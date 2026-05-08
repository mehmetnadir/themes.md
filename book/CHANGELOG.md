# Tasarım Kitabı Changelog

## v0.3.9 — 2026-05-08

OD MCP öğrenme döngüsü: Brain entegrasyonu. Her başarılı üretim otomatik pattern'e dönüşür, gelecekteki brief'ler matrix'ten geçmiş kararları çağırır.

### Eklenen
- 14. tool: `od_brain_suggest` — `~/.claude/canavar/remix-matrix.json`'dan domain/locale eşleşmeli + feedback-score sıralı top-N pattern öner
- `od_generate_prototype` ve `od_run_native` için `auto_pattern: true` parametresi — başarı sonrası otomatik pattern-save (best-effort, fail MCP akışını bozmaz)
- `integrations/open-design/lib/brain.js` — Brain helper module: `loadMatrix`, `appendPattern`, `suggestFromBrain`, `buildPattern`, `inferDomainFromBrief`

### Yeni davranış
- Pattern ID auto-generate: `<first-domain>-<locale>-<project-slug>` (slugified)
- Domain inference: brief'ten anahtar kelime ile (saas, fintech, b2b, tr, landing, dashboard, ...)
- Sources: `motion: artifact.path`, `structure: skill/<id>`, `soul: design-system/<id>`

### v0.4 hedefleri
- Layer 2 (theme-import): OD DS çıktısı → themes/<slug>.md
- Layer 3 deepening: brain matrix'in kendi iyileşme loop'u (feedback_score collection, pattern decay)

---
## v0.3.8b — 2026-05-07

OD MCP otomatik düzeltme katmanı: native runner fallback. Daemon broken olduğunda MCP agent'ı doğrudan spawn eder, capability-probe ile args üretir, `<artifact>` HTML'i parse eder, motion/captures/'a yazar. Kullanıcı broken kombinasyona düşmeden otomatik recover olur.

### Eklenen
- 13. tool: `od_run_native` — daemon bypass, agent CLI doğrudan spawn, capability-probe args, output parse, save to motion/captures/
- `od_generate_prototype({ ..., auto_fallback: true })` — daemon dene, broken ise native'e otomatik düş

### v0.4 hedefleri
- Layer 2 (theme-import) MCP tool'larına dahil
- Layer 3 (od-bridge with Brain matrix)
- SSE streaming (uzun render'larda progress)

---
## v0.3.8a — 2026-05-04

OD MCP defansif katman: kurulu CLI sürümleri için compatibility matrix + erken-tespit smoke testi. Kullanıcı broken kombinasyona düşmeden uyarılır, gereksiz 90s timeout beklemez.

### Eklenen
- `integrations/open-design/compatibility.json` — schema v1.0, agent başına `tested` / `untested` / `known_broken` semver-minor listesi + workaround notu
- 12. tool: `od_smoke_agent` — agent CLI `--help` parse + 3s "OK" ping + verdict (`ok` / `degraded` / `broken` / `untested`)
- 13. error code: `OD_AGENT_BROKEN` — strict mode'da broken agent yakalandığında erken throw
- `od_generate_prototype({ ..., strict: true })` — pre-flight smoke ile fail-fast

### Zenginleşen
- `od_health` ve `od_list_agents` her agent için `compatibility` + `notes` field
- `od_help`: 12 tool + 13 error code + yeni "pre-flight" örnek senaryo
- `MCP-USAGE.md`: tool reference + error tree + version drift handling section

### v0.3.8b hedefleri (sıradaki adım)
- `od_run_native` tool: OD daemon bypass, agent'ı doğrudan spawn et, capability-probe args, motion/captures/'a yaz
- `strict: true` veya `auto_fallback: true` modunda broken agent yakalandığında otomatik native'e düş
- Daemon sadece skill prompt + DS metadata için sorgulanır (asıl run bizde)

---

## v0.3.7 — 2026-05-04

OD MCP UX katmanı: structured error codes + `od_help` tool + `MCP-USAGE.md` rehberi. AI agent'ları artık MCP'yi nasıl kullanacağını biliyor, hata durumlarında ne yapacağını net görebiliyor.

### Eklenen
- `OdError` class — 11 yapılandırılmış error code (OD_DAEMON_DOWN, OD_AGENT_UNAVAILABLE, OD_RUN_TIMEOUT, OD_RUN_FAILED, OD_RUN_CANCELED, OD_NO_ARTIFACT, OD_NETWORK_ERROR, ...)
- Tüm tool dispatch artık `{ ok: true, ... }` veya `{ ok: false, error: { code, message, hint, retry_safe, ... } }` döndürür. MCP `isError` flag'i fail durumunda set edilir.
- `od_help` tool — quickstart, 5 örnek senaryo, error code tablosu, limits, tool listesi
- `integrations/open-design/MCP-USAGE.md` — Türkçe uzun-form rehber: flow + error decision tree + 8 senaryo + performans tablosu + cross-project akışı + sorun giderme

### v0.4 hedefleri
- Layer 2/3 MCP tool'larına dahil
- SSE streaming for od_generate (uzun render'larda progress notification)

---

## v0.3.6 — 2026-05-04

OD MCP üretim hatası düzeltildi: conversation flow + auto-project + polling. `od_generate_prototype` artık gerçek üretim yapıyor.

### Düzeltilen
- **Sessiz fail bug:** OD daemon `/api/runs` çağrısı conversation context yokken subprocess spawn etmiyordu (run "succeeded" görünürdü ama hiç çıktı yoktu). MCP artık önce project + conversation hazırlıyor, sonra run başlatıyor.
- 10 tool toplam (önceki 7 + yeni 3): `od_create_project`, `od_create_conversation`, `od_run_status` eklendi.
- `od_generate_prototype` full flow: brief validate → ad-hoc proje (yoksa) → conversation (yoksa) → POST /api/runs → 2s polling (90s timeout) → terminal status → /api/projects/:id/files → en yeni .html artifact döndür.

### Eklenen
- `integrations/open-design/mcp-server.js` (268 satır, refactor).
- `integrations/open-design/__tests__/mcp-server.test.js` (5 senaryo, integration test gerçek Gemini agent ile 17.5s'de end-to-end run yaptı).

### Doğrulanan API shape
- `POST /api/projects` → `{ project: {id, name, skillId, designSystemId, metadata, createdAt, updatedAt}, conversationId }` (daemon zaten conversation döndürüyor — ek conversation oluşturma opsiyonel).
- `GET /api/projects/:id/files` → `{ files: [{name, path, type, size, mtime, kind, mime}] }`.

### v0.4 hedefleri
- v0.3.7 (sonraki): structured error codes + `od_help` tool + `MCP-USAGE.md` (UX/dokümantasyon)
- Layer 2/3 (theme-import, od-bridge with Brain) MCP tool'larına dahil
- SSE streaming for od_generate_prototype (uzun render'larda progress notification)

---

## v0.3.5 — 2026-05-03

OD Bridge Bonus: MCP server wrapper (cross-project orchestration).

### Eklenen
- `integrations/open-design/mcp-server.js` — Claude Code MCP server (`@modelcontextprotocol/sdk` v1.0+)
- `integrations/open-design/package.json` — yeni alt-paket
- `integrations/open-design/__tests__/mcp-server.test.js` — Vitest unit testleri (3 senaryo)
- `integrations/open-design/MCP-SETUP.md` — Claude Code config + kullanım rehberi
- 7 MCP tool: `od_health`, `od_list_agents`, `od_list_skills`, `od_list_design_systems`, `od_list_artifacts`, `od_generate_prototype`, `od_open`

### v0.4 hedefleri
- Layer 2/3 (theme-import, od-bridge with Brain matrix) MCP tool'larına dahil
- Stream support for od_generate_prototype (SSE chunks → MCP progress notifications)

---

## v0.3.4 — 2026-05-03

Open Design bridge Layer 1: capture köprüsü. OD artifacts otomatik `motion/captures/`'a düşer.

### Eklenen
- `integrations/open-design/INTEGRATION.md` — 4 katmanlı bridge planı (Capture / Theme Import / Brain Pre-launch / Skill Registry)
- `integrations/open-design/watcher.js` — chokidar tabanlı OD `.od/artifacts/` watcher
- `cli/src/commands/od-watch.js` — yeni CLI komutu, PID tabanlı daemon (start/stop/status)
- `cli/src/commands/__tests__/od-watch.test.js` — Vitest integration testleri (3 senaryo, 11/11 pass)
- `cli/package.json` — `chokidar ^4.0.3` dependency
- README.md — "Open Design Bridge" referansı

### v0.4 hedefleri (Bridge derinleşmesi)
- Layer 2: `themes-md theme-import <od-slug>` — Design System mode `DESIGN.md` → `themes/<slug>.md` veya `clones/<slug>/`
- Layer 3: `themes-md od-bridge "<brief>"` — Brain (remix-matrix) → agent+skill+DS önerisi → OD pre-launch
- Layer 4: Skill ortak registry (`themes.md/skills.json` + OD'nin 31 skill loader birleşmesi)
- MCP wrapper: `integrations/open-design/mcp-server.js` — Claude Code'un cross-project OD çağırması

---

## v0.3.3 — 2026-05-02

Atelier Layer Brain (Remix Matrix) seedling: pattern memory tohumu atıldı.

### Eklenen
- `cli/src/commands/pattern-save.js` — yeni CLI komutu, proje sonu kararını `~/.claude/canavar/remix-matrix.json`'a kaydeder
- `cli/src/commands/__tests__/pattern-save.test.js` — Vitest integration testleri (4 senaryo, izole HOME env ile matrix kirletmiyor)
- `~/.claude/canavar/remix-matrix.json` — Brain'in pattern hafızası (schema v1.0)
- İlk seed pattern: `demo-en-demo-saas` — v0.3.2 motion capture'ına bağlı

### v0.4 hedefleri (Brain derinleşmesi)
- `pattern-list` ve `pattern-search` komutları (mevcut pattern'leri sorgulama)
- Brief flow entegrasyonu: yeni proje briefinde matrix taranarak proaktif öneri
- 5 gerçek proje retrospektifi sonrası ilk pattern emergence analizi

---

## v0.3.2 — 2026-05-02

Atelier Layer Pool 3 (Motion & Video Library) seedling: manual capture pipeline.

### Eklenen
- `cli/src/commands/motion-save.js` — yeni CLI komutu, HTML çıktıyı `motion/captures/`'a kaydeder + meta.json + INDEX güncelleme
- `cli/vitest.config.js` + `cli/package.json` test script — Vitest entegrasyon altyapısı
- `cli/src/commands/__tests__/motion-save.test.js` — Vitest integration testleri (4 senaryo)
- `motion/captures/` — capture deposu
- `motion/INDEX.md` — capture tablosu (newest-on-top)
- `motion/README.md` — pipeline ve schema dokümanı
- İlk referans capture: `2026-05-02-demo-ai-ads-landing-full` (`demos/ai-ads-landing.html` üzerinden)

### v0.4 hedefleri (Pool 3 derinleşmesi)
- Auto-capture hook: landing-factory ve frontend-design output'ları otomatik kaydetsin
- Remix Matrix entegrasyonu: captures `remix-matrix.json` patterns ile referanslı
- `video/` library iskeleti (Seedance/Veo çıktıları)

---

## v0.3.1 — 2026-05-02

Atelier Layer vizyonu eklendi (sanatsal tasarım zihni). Master kitap derinleşti, kod değişikliği yok.

### Eklenen
- `book/01-ATELIER-LAYER.md` — 3 havuz + 1 beyin mimarisi, 90 günlük yol haritası
- `book/00-MASTER.md` — yeni "## 10. Atelier Layer" referans bölümü

### v0.4 hedefleri (Atelier Layer için)
- Havuz 2 tohumu: `themes/awwwards/` 30 SOTM/SOTY (visual-forensics batch ile)
- Motion capture pipeline: `cli/src/commands/motion-save.js`
- Remix matrix şeması: `~/.claude/canavar/remix-matrix.json`
- Retrospektif komutu: `cli projects retro`

---

## v0.3 — 2026-05-02

İlk konsolide yayın. Tasarım Kitabı resmi olarak `themes.md/book/` altına taşındı.

### Eklenen
- `book/00-MASTER.md` — 5-katmanlı mimariyi (Foundation → Process → Craft → Platform → Quality) tanımlayan master doküman
- `book/CHANGELOG.md` — bu dosya
- `themes/external/` — VoltAgent/awesome-design-md submodule (140+ brand DESIGN.md: Apple, Airbnb, Binance, BMW, Cursor, Cohere, Coinbase, ElevenLabs, Figma, Framer, Stripe, Vercel, Notion, Linear, Spotify, NVIDIA vb.)
- `~/.claude/skills/quality/output-discipline/SKILL.md` — placeholder/TODO yasağı skill iskeleti (Faz B'nin başlangıcı)
- README.md ve VISION.md'ye Tasarım Kitabı bölümü/referansı

### Onaylanan (mevcut, dokunulmadı)
- 4 tema v2 frontmatter migrate edilmiş (modern-saas, nadir-premium-editorial, portal-clean-saas, saveday-bold-knowledge)
- 5/5 aktif proje DESIGN.md tamam: ads-ai, yds-digital, crm-impark, kok-aktivasyon-kodu, mastershop
- CLI 4 komut çalışıyor: validate, create, extract-tokens, preview
- Marketplace MVP 7 tema hardcoded array (2 free: SaveDay + Optimus; 5 coming-soon)
- clones/save-day, clones/optimus heavy paketler

### Atlandı / Ertelendi
- Faz C — Bilet Alarmı Hyperframes pilotu sonraki sprint'e ertelendi
- Marketplace v2 frontmatter import v0.4'e ertelendi (kapsam dışı)

### v0.4 Sonraki Sprint
- Faz B tam kurulum: output-discipline'ı `~/.gemini/skills/canavar-aware/` üzerinden Gemini delegasyonlarına inject
- Faz C: Bilet Alarmı Hyperframes pilotu
- Faz E: `/grill-me`, `/redesign-audit`, `/handoff` slash komutları
- Marketplace v2 frontmatter import (gray-matter veya js-yaml)
- `themes/external/` brand'leri marketplace'te "Public Brand Bank" galerisi
- Antigravity 11-role katman mapping (`docs/ANTIGRAVITY-MAPPING.md`)
- anti-slop-detector skill (purple/TCDD-red/transition:all/scale(0) detection)
- CLI v2 lint kuralları (`cli/src/commands/lint.js`)
