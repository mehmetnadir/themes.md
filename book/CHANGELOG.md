# Tasarım Kitabı Changelog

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
