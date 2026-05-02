# AI DESIGN PROFILE — Lightweight Theme Format v2

> **Not:** Bu spec, `themes/*.md` altındaki **lightweight** AI Design Profile dosyalarını tanımlar.  
> Tam paket formatı için (meta.json + design-tokens.json + USE-THIS-THEME.md + HTML pages + assets) ayrı doküman: [`THEME-FORMAT.md`](./THEME-FORMAT.md).
>
> İki format birbirini tamamlar:
> - **Lightweight `.md`** — AI prompt'a copy-paste için, hızlı, tek dosya
> - **Heavy paket** (`clones/<slug>/`) — marketplace yayını için, schema-validated, MCP-uyumlu

---

## 0. v1 vs v2 Farkı

| Özellik | v1 (mevcut) | v2 (bu spec) |
|---|---|---|
| Markdown body (philosophy, colors, typography, components, vs.) | ✅ | ✅ (aynen korunuyor) |
| `> **AI INSTRUCTION:** ...` blockquote | ✅ | ✅ (zorunlu) |
| Numbered sections (`## 1. CORE PHILOSOPHY` vs.) | ✅ | ✅ (korunuyor) |
| YAML frontmatter (machine-readable token özeti) | ❌ | ✅ (opsiyonel ama önerilen) |
| `extends:` ile global 3-dial preset bağlama | ❌ | ✅ (opsiyonel) |
| Token reference syntax `{colors.accent}` body içinde | ❌ | ✅ (opsiyonel) |
| Marketplace import zenginleştirme | ❌ | ✅ |
| Linting | yok | `npx @google/design.md lint` ile uyumlu |

**Geri uyumluluk garantisi:** v1 dosyalar (mevcut 5 tema) **dokunulmadan** çalışır. v2'ye geçmek için sadece YAML frontmatter eklenir; markdown body aynen kalır.

---

## 1. Dosya Yapısı

```markdown
---                                  ← OPSİYONEL YAML frontmatter
name: portal-clean-saas
slug: portal-clean-saas               ← THEME-FORMAT.md ile uyumlu (heavy paket bağlantısı)
version: "2.0"
extends: brand-marketing              ← global 3-dial preset
description: Illustrated SaaS, dreamy gradient hero, minimal content sections.
heavy_package: clones/portal-clean-saas    ← (eğer varsa) heavy paket konumu
colors:
  background: "#F7F7F7"
  ...
typography:
  ...
spacing:
  ...
rounded:
  ...
motion:
  feel: calm-premium
  ...
components:
  ...
---

# AI DESIGN PROFILE: PORTAL CLEAN SAAS    ← MEVCUT BAŞLIK KORUNUYOR

> **AI INSTRUCTION:** ...                  ← MEVCUT INSTRUCTION KORUNUYOR

## 1. CORE PHILOSOPHY                       ← MEVCUT BÖLÜMLEME KORUNUYOR
... (mevcut markdown — body aynen kalır)

## 2. COLOR SYSTEM
...

## 3. TYPOGRAPHY
...

## 4. UI COMPONENTS
... (opsiyonel: token reference `{colors.accent-primary}` kullanılabilir)

## 5. SPACING & LAYOUT SYSTEM
...

## 6. ANIMATIONS & INTERACTIONS              ← v2'de korundu, Google spec'inde yok ama bizim için kritik
...

## 7. DEVELOPER IMPLEMENTATION RULES
...

## 8. ASSET REFERENCE (IMAGE URLs)           ← v2'de korundu
...

## 9. DO's and DON'Ts                        ← OPSİYONEL YENİ — v2'de eklendi (Google spec'inden)
**DO:** ...
**DON'T:** ...
```

---

## 2. YAML Frontmatter Schema

### Zorunlu (frontmatter eklenirse)

```yaml
name: <string>          # tema kimliği, dosya adı ile aynı olmalı (modern-saas.md → name: modern-saas)
version: "2.0"          # spec versiyonu
description: <string>   # 1-2 cümle özet
```

### Opsiyonel — paket bağlantısı

```yaml
slug: <string>                       # heavy paket varsa onun slug'ı (THEME-FORMAT.md ile uyumlu)
heavy_package: <path>                # clones/<slug> ise bu kısa yol
```

### Opsiyonel — global 3-dial preset

```yaml
extends: <preset>
# brand-marketing | saas-dashboard | editorial | awwwards | mobile-app

overrides:
  DESIGN_VARIANCE: <1-10>
  MOTION_INTENSITY: <1-10>
  VISUAL_DENSITY: <1-10>
```

### Opsiyonel — token blokları

```yaml
colors:
  <token-name>: <Color>              # hex (sRGB) veya rgba()

typography:
  <token-name>:
    fontFamily: <string>
    fontSize: <Dimension>
    fontWeight: <number>             # 100-900
    lineHeight: <number | string>
    letterSpacing: <Dimension>

spacing:
  <token-name>: <Dimension>

rounded:
  <token-name>: <Dimension>

motion:                              # Nadir-spesifik genişletme (Google spec'inde yok)
  feel: <string>                     # "calm" | "energetic" | "calm-premium" | "energetic-confident" | "playful"
  default-duration: <ms>
  default-easing: <string>

components:
  <component-name>:
    backgroundColor: <Color | TokenRef>
    textColor: <Color | TokenRef>
    rounded: <Dimension | TokenRef>
    padding: <string>

assets:                              # Nadir-spesifik genişletme (URL referansları)
  hero: <URL>
  og-image: <URL>
```

### Token Reference Syntax

`{<section>.<token-name>}` — başka token'a referans

Geçerli örnekler:
- `{colors.accent-primary}` → `#007AFF`
- `{rounded.button}` → `50px`
- `{components.button-primary.backgroundColor}` → `{colors.accent-primary}` → `#007AFF` (zincirleme)

---

## 3. Markdown Body Bölümleri

v2 spec'in zorunlu kıldığı sıra (eksik bölümler atlanabilir, ama varsa bu sırada olmalı):

| # | Bölüm | Aliases | Zorunlu? |
|---|---|---|---|
| 1 | CORE PHILOSOPHY | Overview, Brand & Style | ✅ ZORUNLU |
| 2 | COLOR SYSTEM | Colors | ✅ ZORUNLU |
| 3 | TYPOGRAPHY | — | ✅ ZORUNLU |
| 4 | UI COMPONENTS | Components | ⚪ Opsiyonel |
| 5 | SPACING & LAYOUT SYSTEM | Layout, Spacing | ⚪ Opsiyonel |
| 6 | ANIMATIONS & INTERACTIONS | Motion, Animation | ⚪ Önerilen |
| 7 | DEVELOPER IMPLEMENTATION RULES | Developer Rules | ⚪ Opsiyonel |
| 8 | ASSET REFERENCE | Assets | ⚪ Opsiyonel |
| 9 | DO's and DON'Ts | Do's, Don'ts | ⚪ Opsiyonel — v2'de eklendi |

`> **AI INSTRUCTION:** ...` blockquote'u (başlığın hemen altındaki) v2'de **zorunlu** kalır — themes.md'nin imzası.

---

## 4. Linting Kuralları

`themes.md/cli/lint.js` (gelecekte yazılacak) `@google/design.md` linter'ını wrapper olarak çağırır + Nadir-spesifik kuralları kontrol eder.

### Wrap edilen Google kuralları

| Rule | Severity | Açıklama |
|---|---|---|
| `broken-ref` | error | `{colors.foo}` tanımlı değilse |
| `contrast-ratio` | warning | Component bg/text WCAG AA altında ise |
| `orphaned-tokens` | warning | Tanımlı ama kullanılmayan token |
| `section-order` | warning | Bölümler 1-9 sırasında değilse |

### Nadir-spesifik kurallar

| Rule | Severity | Açıklama |
|---|---|---|
| `missing-ai-instruction` | error | `> **AI INSTRUCTION:** ...` bloğu yoksa |
| `missing-philosophy` | error | `## 1. CORE PHILOSOPHY` (veya alias) yoksa |
| `purple-ban` | warning | Tema purple/violet (`#8B5CF6`, `#A855F7`) accent kullanıyorsa — Nadir global kuralı |
| `non-pure-white-bg` | info | Page bg `#FFFFFF` ise (Nadir editorial pattern: `#F9F9F7` veya `#FCFCFC` tercih) |
| `motion-feel-set` | info | `motion.feel` tanımlı değilse — HIS framework eşlemesi atlanmış |
| `dial-coverage` | info | `extends` veya `overrides` yoksa, hangi 3-dial profilinde belirsiz |
| `slug-mismatch` | error | `slug` ile dosya adı eşleşmiyorsa |

---

## 5. 3-Dial Preset Tanımları

Global tasarım kitabı default'ları. Kullanım: `extends: <preset-adı>` veya `overrides: {...}`.

```yaml
presets:
  brand-marketing:
    description: "Landing pages, ürün tanıtımları, conversion-focused"
    variance: 9
    motion: 7
    density: 3
    typical-themes: [portal-clean-saas, saveday-bold-knowledge]
    
  saas-dashboard:
    description: "Admin panels, data-dense UIs, productivity tools"
    variance: 3
    motion: 3
    density: 8
    typical-themes: [modern-saas]
    
  editorial:
    description: "Content-heavy, magazine-style, premium reading"
    variance: 5
    motion: 4
    density: 5
    typical-themes: [nadir-premium-editorial]
    
  awwwards:
    description: "Showcase, portfolio, maximum visual impact"
    variance: 10
    motion: 9
    density: 4
    typical-themes: []
    
  mobile-app:
    description: "Mobile-first, App Store preview, simplified hierarchy"
    variance: 4
    motion: 5
    density: 6
    typical-themes: []
```

---

## 6. Marketplace MVP Entegrasyonu

`themes.md/marketplace/`'in import logic'i v2 spec'i şu şekilde tüketir:

```typescript
// themes.md/marketplace/src/lib/theme-import.ts (pseudocode)
import { parseFrontmatter } from '@/lib/yaml';

interface ThemeMetadata {
  name: string;
  slug?: string;
  version?: '1.0' | '2.0';
  extends?: 'brand-marketing' | 'saas-dashboard' | 'editorial' | 'awwwards' | 'mobile-app';
  description: string;
  heavy_package?: string;
  colors?: Record<string, string>;
  // ... v2 fields
}

function importTheme(filepath: string) {
  const { frontmatter, body } = parseFrontmatter(filepath);
  
  if (!frontmatter || frontmatter.version !== '2.0') {
    // v1 mode — markdown'dan parse et (regex-based, mevcut logic)
    return parseV1Theme(body);
  }
  
  // v2 mode — frontmatter'dan zenginleştirilmiş metadata
  return {
    metadata: frontmatter as ThemeMetadata,
    body,
    preview: generatePreviewFromTokens(frontmatter.colors, frontmatter.typography),
    heavyPackageLink: frontmatter.heavy_package,
    // ... marketplace-spesifik enrichment
  };
}
```

---

## 7. Migration Path — Mevcut 5 Temayı v2'ye Geçirme

Aceleci olmaya gerek yok. Adımlar:

### Adım 1: Bir tema seç ve test et (önerilen: `portal-clean-saas` çünkü en zengin)
```bash
cp themes/portal-clean-saas.md themes/portal-clean-saas.v2-test.md
# Frontmatter ekle, sonra:
# npx @google/design.md lint themes/portal-clean-saas.v2-test.md
```

### Adım 2: Linter'dan geçtikten sonra original'i replace et
```bash
mv themes/portal-clean-saas.v2-test.md themes/portal-clean-saas.md
```

### Adım 3: Diğer 4 temayı sırayla migrate et

Her migration için:
1. Mevcut markdown'dan `## 2. COLOR SYSTEM`'deki tüm hex'leri YAML'a çıkart
2. `## 3. TYPOGRAPHY`'den font'ları çıkart
3. `## 5. SPACING & LAYOUT SYSTEM`'den ölçüleri çıkart
4. `extends:` field'ı doldur (hangi 3-dial preset'e en yakın?)
5. `slug:` field'ı `clones/<slug>/` ile eşleştir (varsa)
6. Linter çalıştır
7. Marketplace'te preview'da görsel kontrol

---

## 8. v1 vs Heavy Package vs v2 — İlişki Diyagramı

```
themes.md/
├── themes/                                # LIGHTWEIGHT (.md tek-dosya)
│   ├── portal-clean-saas.md               # v2 (YAML frontmatter'lı)
│   ├── modern-saas.md                     # v1 mode (frontmatter henüz yok)
│   └── ... (5 tema)
│        │
│        │  slug: portal-clean-saas
│        │  heavy_package: clones/portal-clean-saas
│        ▼
├── clones/                                # HEAVY PACKAGE (paket format)
│   ├── save-day/                          # tam paket (meta.json + USE-THIS-THEME + assets)
│   │   ├── meta.json                      # THEME-FORMAT.md spec
│   │   ├── USE-THIS-THEME.md
│   │   ├── www.save.day/                  # HTML pages
│   │   └── ... assets
│   └── ...
│
└── marketplace/                           # Next.js MVP — ikisini de import eder
                                            # v2 frontmatter varsa zenginleştirilmiş preview
                                            # heavy_package varsa link gösterir
```

**Kullanıcı senaryosu:**

1. **Hızlı bir prompt'a yapıştırma istenir** → `themes/<slug>.md` kullanılır (v2 frontmatter'lı, ~5KB)
2. **Detaylı clone, gerçek HTML referansı istenir** → `clones/<slug>/` kullanılır (~10MB+)
3. **Marketplace'te tema arar** → v2 frontmatter'dan zenginleştirilmiş kart gösterilir + heavy_package link'i

---

## 9. Yeni Tema Ekleme Şablonu

Yeni bir tema yazarken şu şablon başlangıç noktası:

```markdown
---
name: <slug>
slug: <slug>
version: "2.0"
extends: <preset>           # brand-marketing | saas-dashboard | editorial | awwwards | mobile-app
description: <1-2 cümle>
heavy_package: clones/<slug>  # opsiyonel, eğer paket varsa

colors:
  background: ""
  surface: ""
  text-primary: ""
  text-secondary: ""
  accent-primary: ""        # tek accent — Nadir kuralı
  border: ""
  
typography:
  display:
    fontFamily: ""
    fontSize: 48px
    lineHeight: 1.1
    letterSpacing: -0.02em
  body:
    fontFamily: ""
    fontSize: 16px
  mono:
    fontFamily: ""
    
spacing:
  section: 100px
  card-internal: 24px
  
rounded:
  card: 24px
  button: 50px

motion:
  feel: ""                  # calm | energetic | premium | playful | calm-premium | energetic-confident
  default-duration: 300ms
  default-easing: cubic-bezier(0.44, 0, 0.56, 1)

components:
  button-primary:
    backgroundColor: "{colors.accent-primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
---

# AI DESIGN PROFILE: <THEME NAME>

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules.

## 1. CORE PHILOSOPHY
- **Aesthetic:** ...
- **Brand Feel:** ...
- **Layout Rule:** ...

## 2. COLOR SYSTEM
... (frontmatter token'larını referans ederek detaylı anlat)

## 3. TYPOGRAPHY
...

## 4. UI COMPONENTS
...

## 5. SPACING & LAYOUT SYSTEM
...

## 6. ANIMATIONS & INTERACTIONS
- **Motion Feel:** {motion.feel}
- ... (HIS framework eşlemesi: feel="calm" → soft easing, longer durations)

## 7. DEVELOPER IMPLEMENTATION RULES
...

## 8. ASSET REFERENCE
...

## 9. DO's and DON'Ts
**DO:** ...
**DON'T:** ...
```

---

## 10. v3 İçin Notlar (Gelecek)

Bunlar şimdilik kapsam dışı:

- **Component variants** (hover, active, disabled, loading) — Google spec component patterns
- **Responsive breakpoints** — frontmatter'da `breakpoints:` bloğu (heavy paket'te zaten var)
- **Theme inheritance** — `extends: <başka tema dosyası>` (preset değil, full tema)
- **Dark mode pair** — `darkVariant: <tema dosyası>` ile light/dark eşleştirme
- **AI Instruction templating** — `aiInstruction.frameworks: [react, vue, svelte]` ile framework-spesifik talimat varyantları

---

## Versiyon

| Versiyon | Tarih | Değişiklik |
|---|---|---|
| v2.0 | 2026-05-01 | İlk yayın — Lightweight `.md` formatına opsiyonel YAML frontmatter, 3-dial preset bağlama, token reference syntax, 9 markdown bölümü standart sıra, 11 linting kuralı |
