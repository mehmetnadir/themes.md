# 🤝 Handoff: Tasarım Kitabı v0.3 Konsolidasyonu

**Tarih:** 2026-05-02  
**Önceki ev sahibi:** Claude Desktop (3 oturum)  
**Şimdiki ev sahibi:** Claude Code (Antigravity IDE)  
**Konum:** `/Users/nadir/01dev/themes.md/`  
**Hedef:** Tasarım Kitabı'nı `themes.md` içine konsolide et, Faz C ve D'nin kalan adımlarını tamamla.

---

## 0. Bağlam (Önceki Oturumların Kararları)

Nadir 3 Claude Desktop oturumu boyunca ekosistemini haritaladı: 13+ dış tasarım skill'i (Taste Skill, Owl-Listener, Oczkowski, Vercel agent-skills, Hyperframes, vs.) topladı. Sonra mevcut altyapısının zaten gelişmiş olduğunu fark ettik:

- **`themes.md` ekosistemi** — 4 tema v2 spec'te, marketplace MVP, CLI (validate/create/extract-tokens/preview), clones/save-day + clones/optimus heavy paketleri
- **`landing-factory/`** — `/landing-factory` slash + 12-soruluk brief + outputs (ads-ai, cognix-clone)
- **Antigravity 11-role** — frontend-architect, game-mechanic, vs. (`~/.antigravity/skills/`)
- **KİREM** — error-ledger, skill-matrix, hooks (`~/.claude/canavar/`)
- **Global CLAUDE.md** — OPUS orchestrator-only override (2026-04-16), GLM-FIRST 30-parallel pipeline
- **5/5 aktif proje DESIGN.md tamam** — ads-ai, yds-digital, crm-impark, kok-aktivasyon-kodu, mastershop

**Yeni mimari prensibi (v0.2):** Yeni şey yaratma — mevcut omurgaları üst üste hizala. 5-katmanlı yapı:

```
LAYER 5 — QUALITY        ← Antigravity qa-engineer + project-guardian + 
                            yeni: output-discipline, anti-slop-detector
LAYER 4 — PLATFORM       ← landing-factory + frontend-design + 
                            yeni: hyperframes-bundle (motion/video)
LAYER 3 — CRAFT          ← Antigravity frontend-architect + game-mechanic + 
                            HIS framework + 3-dial config
LAYER 2 — PROCESS        ← landing-factory'nin /brief flow'u + 
                            yeni: /grill-me, /redesign-audit, /handoff
LAYER 1 — FOUNDATION     ← themes.md ekosistemi (sen burdaydin) + 
                            ui-design-master + brand-library
```

---

## 1. Mevcut Durum (`themes.md` İçinde)

```
themes.md/
├── README.md                          # public, GitHub için
├── VISION.md                          # marketplace planı (70/30 komisyon, $2-5)
├── CONTRIBUTING.md                    # tema gönderim rehberi
├── GEMINI.md                          # context-mode routing rules
├── docs/
│   ├── AI-DESIGN-PROFILE-v2.md        # lightweight tema spec (4 tema migrate edilmiş)
│   ├── THEME-FORMAT.md                # heavy paket formatı (clones/ marketplace)
│   ├── ROADMAP.md                     # Faz 1 (MVP) → 2 (Büyüme) → 3 (Platform)
│   ├── TAXONOMY.md                    # page types, industries, styles, stacks
│   └── HANDOFF-V03-CONSOLIDATION.md   ⭐ BU DOSYA
├── themes/                            # 4 tema, hepsi v2 frontmatter'lı
│   ├── portal-clean-saas.md           (extends: brand-marketing)
│   ├── modern-saas.md                 (extends: saas-dashboard)
│   ├── saveday-bold-knowledge.md      (extends: brand-marketing, heavy: clones/save-day)
│   └── nadir-premium-editorial.md     (extends: editorial)
├── clones/                            # heavy paketler (gitignore'da)
│   ├── save-day/
│   └── optimus/
├── cli/                               # Node.js CLI
│   ├── package.json                   (themes-md, v0.1.0, MIT)
│   └── src/
│       ├── index.js
│       ├── commands/
│       │   ├── create.js
│       │   ├── validate.js
│       │   ├── extract-tokens.js
│       │   └── preview.js
│       ├── lib/
│       ├── templates/
│       └── utils/
├── marketplace/                       # Next.js MVP — themes.ndr.ist hedef
│   ├── package.json
│   └── src/lib/themes.ts              # 7 tema hard-coded array (3 hazır + 4 coming-soon)
└── demos/
    ├── ai-ads-landing.html
    └── notehive-from-theme.html
```

**Eksik (bu oturumda eklenecek):**
- `book/` klasörü — Tasarım Kitabı'nın master dokümanları
- `themes/external/` — VoltAgent/awesome-design-md submodule (30+ brand)
- v0.2 dokümanlarının `themes.md/book/`'a taşınması (şu an sadece /mnt/user-data/outputs/'ta var)

---

## 2. Yapacakların — Sırayla

### Adım 1: Mevcut yapıyı oku ve kafa kontrolü

Önce şu 4 dosyayı oku, mevcut durumu içselleştir:
- `docs/AI-DESIGN-PROFILE-v2.md` — sen tema spec'ini bilmen lazım
- `docs/THEME-FORMAT.md` — heavy paket nasıl yapılıyor
- `cli/src/commands/validate.js` — CLI ne kadar gelişmiş, ne eksik
- `marketplace/src/lib/themes.ts` — marketplace v2 frontmatter'ı henüz tüketmiyor (hard-coded array)

**Kural:** Mevcut yapıya saygılı ol. `docs/AI-DESIGN-PROFILE-v2.md` ZATEN sen daha önce yazmıştın — onu yeniden tanımlamaya çalışma, üstüne inşa et.

### Adım 2: `themes.md/book/` klasörünü oluştur ve master dokümanları yerleştir

```bash
cd /Users/nadir/01dev/themes.md
mkdir -p book/{layers,fazlar,referanslar}
```

Sonra Tasarım Kitabı v0.2 paketinin 5 dosyasını **`book/`'a taşı**:

| Eski yer (Claude Desktop'ta üretildi) | Yeni yer (`themes.md/book/`) |
|---|---|
| `TASARIM-KITABI.md` | `book/00-MASTER.md` |
| `KAYNAKLAR.md` | `book/referanslar/00-INDEX.md` |
| `SETUP-PLAN.md` | `book/fazlar/00-SETUP.md` |
| `HYPERFRAMES-PILOT-bilet-alarmi.md` | `book/fazlar/03-HYPERFRAMES-PILOT.md` |
| `NADIR-THEME-SPEC-v2.md` | (atla — `docs/AI-DESIGN-PROFILE-v2.md` zaten var, **onu okuyarak v2 spec'i kanonik yer yap**) |

Bu dosyalar Nadir'in bilgisayarında **henüz yok** — sadece chat'teki Claude Desktop oturumunda /mnt/user-data/outputs/'a yazıldı. Bu yüzden Nadir sana bu dosyaları paste edecek (download linkleri ile indirip içeriklerini sana verecek). 

**Alternatif:** Eğer Nadir paste etmek istemezse, sen v0.2 master kitabını `themes.md`'in mevcut durumuna göre **sıfırdan v0.3 olarak** yeniden yaz. v0.3 kitabı şunu yansıtmalı:

- `docs/AI-DESIGN-PROFILE-v2.md` Foundation Layer'ın kanonik spec'i (yeniden tanımlamaya çalışma)
- 4 tema zaten migrate (gerçek durum, eski v0.1'in kapsam tahmini değil)
- CLI gelişmiş (validate/create/extract-tokens/preview komutları çalışıyor)
- Marketplace MVP başlamış ama v2 frontmatter'ı tüketmiyor (sıradaki sprint)
- 5/5 aktif proje DESIGN.md tamam (ads-ai, yds-digital, crm-impark, kok-aktivasyon-kodu, mastershop)

### Adım 3: Brand library submodule (Faz D'nin kalanı)

```bash
cd /Users/nadir/01dev/themes.md
git submodule add https://github.com/VoltAgent/awesome-design-md themes/external
git commit -m "feat: add awesome-design-md as external brand library submodule"
```

Sonuç: `themes/external/` altında 30+ brand DESIGN.md (Stripe, Vercel, Notion, Linear, Cursor, Spotify, BMW, NVIDIA vs.). Bu dosyalar marketplace'te "Public Brand Bank" olarak gösterilebilir (sıradaki sprint).

### Adım 4: Faz C — Bilet Alarmı Hyperframes Pilotu

Bu pilotun tam handoff'u burada: `/Users/nadir/01dev/bilet-alarmi-app/HANDOFF-CLAUDE-CODE.md`

Özetle yapılacaklar (oradaki Bölüm 2'yi takip et):
1. `cd /Users/nadir/01dev/bilet-alarmi-app && mkdir -p motion/{compositions,output,assets}`
2. `mv MOTION-DESIGN.md motion/DESIGN.md`
3. `cd motion && npx skills add heygen-com/hyperframes`
4. `motion/compositions/01-app-intro-9x16.html` yaz (Solari split-flap, 4 sahne, 30s, 1080×1920 — DESIGN.md'yi okuyup oradan üret)
5. `motion/README.md` yaz (HANDOFF Bölüm 5'te içerik var)
6. `npx hyperframes render compositions/01-app-intro-9x16.html --output output/... --width 1080 --height 1920 --fps 30 --duration 30`
7. Test: ffprobe duration/resolution + md5 deterministic + Türkçe karakter check + anti-slop check (purple yok, TCDD kırmızısı yok, transition: all yok, scale(0) yok)

**KİREM routing notu:** Composition HTML ~25KB. Opus yazmasın — DeepSeek V3.2'ye delege et (KİREM kuralı: Opus üretim yapmaz, sadece review). README ve diğer kısa dosyalar GLM-5.1 ile yaz. Final review Sonnet 4.6.

### Adım 5: Faz B'nin temellerini at — `output-discipline` skill iskeleti

Bu, kitabın v0.4 hedefinde tam olarak kurulacak ama iskeletini şimdiden çıkar:

```bash
mkdir -p ~/.claude/skills/quality/output-discipline
```

`~/.claude/skills/quality/output-discipline/SKILL.md` dosyası — `book/00-MASTER.md` Faz B bölümünde template var (Layer 5). İçerik özet:

```yaml
---
name: output-discipline
description: Kod üretirken placeholder, TODO, stub, "rest of code unchanged" yazma yasağı. UI/CSS/HTML/JSX/TSX ürettiğinde her output complete ve runnable olmalı.
---
# Çıktı Disiplini — Mutlak Kural
## Yasaklı Patternler: // TODO, // rest of code remains the same, // ..., /* placeholder */, ...
## İzinli: tam runnable kod, gerçek belirsizlik için [BELİRSİZ: ...] formatı
## Pipeline Bağlamı: 30-parallel agent pipeline'da prompt seviyesinde injekte
## KİREM Entegrasyonu: ~/.claude/canavar/error-ledger.jsonl placeholder pattern → must-load
```

Bu skill aktif olduğunda `~/.gemini/skills/canavar-aware/SKILL.md`'ye reference eklenmeli — Gemini delegasyonlarında otomatik yüklenir.

### Adım 6: v0.3 Changelog'unu Yaz

`book/CHANGELOG.md` oluştur. v0.3'te ne değişti:

- v0.2 dokümanları `book/`'a konsolide
- 5/5 aktif proje DESIGN.md tamam (yeni: crm-impark, kok-aktivasyon-kodu, mastershop)
- Brand library submodule eklendi (30+ brand)
- Faz C: Bilet Alarmı Hyperframes pilot tamamlandı (link: bilet-alarmi-app/motion/output/)
- Faz B: output-discipline iskeleti çıkarıldı
- Tasarım Kitabı kanonik yeri: `themes.md/book/` (artık /mnt/outputs'ta değil)
- Marketplace v2 frontmatter import'u v0.4'e ertelendi (kapsam dışı — ayrı sprint)

### Adım 7: README ve VISION'a kitap referansı ekle

`themes.md/README.md`'e Tasarım Kitabı bölümü ekle (kısa):

```markdown
## Tasarım Kitabı

themes.md sadece bir tema kütüphanesi değil — kapsamlı bir AI-readable design ecosystem'in kalbidir. 
Master dokümantasyon: [`book/`](./book/)

5-katmanlı mimari: Foundation (themes.md) → Process (briefs) → Craft (subskills) → Platform (HTML/MP4) → Quality (review).
```

`VISION.md`'ye kitap referansı ekle (mevcut "Roadmap" bölümünün sonuna):

```markdown
### Tasarım Kitabı Entegrasyonu
themes.md, Nadir'in 13+ dış tasarım skill'inden konsolide edilmiş "Tasarım Kitabı"nın
Foundation Layer'ıdır. Marketplace MVP'si bu mimarinin yayın çıktısıdır.
Detay: [`book/00-MASTER.md`](./book/00-MASTER.md)
```

---

## 3. KİREM Routing — Bu Görevde Nasıl Çalışmalı

Bu pilot Claude Code'da KİREM ile şöyle akmalı (global `~/.claude/CLAUDE.md`'deki override korunur):

```
Sen → Claude Code: "@docs/HANDOFF-V03-CONSOLIDATION.md oku ve uygula"
↓
Opus 4.6 (orchestrator) — bu dosyayı + mevcut docs/'u + cli/'yi okur, plan kurar
↓
Opus delegates → Gemini Flash (analiz):
  cli/src/commands/validate.js → ne kadar gelişmiş? Eksik kurallar var mı?
↓
Opus delegates → DeepSeek V3.2 (büyük HTML — Hyperframes composition):
  bilet-alarmi-app/motion/compositions/01-app-intro-9x16.html yaz
↓
Opus delegates → GLM-5.1 (kısa kod, paralel ×3):
  - book/00-MASTER.md yaz (v0.3 sürümü, mevcut altyapıya saygılı)
  - book/CHANGELOG.md yaz
  - bilet-alarmi-app/motion/README.md yaz
↓
Opus delegates → bash subprocess (deterministic, model değil):
  git submodule add VoltAgent/awesome-design-md themes/external
  npx hyperframes render ...
↓
Opus delegates → Sonnet 4.6 (review):
  - Composition anti-slop check (purple/TCDD-red/transition-all/scale(0))
  - book/00-MASTER.md tutarlılık check (mevcut docs/ ile çakışma yok)
  - README/CHANGELOG dil/format check
↓
Opus → Sen (Türkçe): "✅ v0.3 konsolide edildi, Hyperframes MP4'ü output/'da, 
  brand library 30 brand ile submodule, output-discipline iskeleti hazır.
  Sıradaki: v0.4 (Faz B tam kurulum + marketplace v2 import + Process Layer komutları)"
```

**Token tasarrufu kuralları:**
- Composition HTML (~25KB) → DeepSeek V3.2 (büyük dosya specialist)
- Kitap master doc (~36KB) → DeepSeek V3.2
- Kısa README/CHANGELOG → GLM-5.1 (paralel ×3)
- Analiz/araştırma → Gemini Flash
- Review → Sonnet 4.6 (toplu, tek geçiş)
- Opus sadece orchestrate + final imza (KURAL #0)

---

## 4. Tamamlandığında — Self-Check

- [ ] `themes.md/book/` klasörü var, içinde 00-MASTER.md + CHANGELOG.md + fazlar/ + referanslar/
- [ ] `themes.md/book/00-MASTER.md` v0.3 sürümünde — mevcut `docs/AI-DESIGN-PROFILE-v2.md`'i kanonik referans alıyor, çakışma yok
- [ ] `themes.md/themes/external/` 30+ brand DESIGN.md ile dolu (submodule)
- [ ] `themes.md/README.md` ve `VISION.md` kitaba referans veriyor
- [ ] `bilet-alarmi-app/motion/` tam kurulu (DESIGN.md doğru yerde, compositions/, output/, assets/)
- [ ] `bilet-alarmi-app/motion/output/` içinde en az 1 başarılı render var
- [ ] `~/.claude/skills/quality/output-discipline/SKILL.md` iskeleti yazılmış
- [ ] Mevcut `docs/`, `cli/`, `marketplace/`, `themes/` (4 tema), `clones/` HİÇ DOKUNULMAMIŞ — sadece üzerine eklendi

**Bozmadan büyütme prensibi:** v0.3 hiçbir mevcut dosyayı silmez veya yeniden yazmaz. Sadece `book/` klasörünü, `themes/external/` submodule'ünü ve `bilet-alarmi-app/motion/`'ı ekler. README ve VISION'a 1-2 satır referans ekler.

---

## 5. Sıradaki Sprint (v0.4 — Bu Oturumda Değil)

- Faz B tam kurulum: `output-discipline` skill'i KİREM canavar-aware'a inject
- Faz E: Process Layer slash command'ları (`/grill-me`, `/redesign-audit`, `/handoff`)
- Marketplace v2 frontmatter import'u (gray-matter veya js-yaml ile)
- `themes/external/` brand'lerin marketplace'te "Public Brand Bank" gallery'si
- Antigravity 11-role'ün katmanlara formal mapping (~/.antigravity/skills/ içeriklerini oku ve docs/ANTIGRAVITY-MAPPING.md yaz)

---

**Hazırlayan:** Claude Desktop oturumu (3 oturumun konsolidasyonu)  
**Sonraki ev sahibi:** Claude Code (Antigravity IDE)  
**Başlama komutu:** `cd /Users/nadir/01dev/themes.md && claude` veya Antigravity'de bu klasörü aç
