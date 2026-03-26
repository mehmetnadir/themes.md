# themes.md — AI-Ready Tema Format Standardı (v1)

> Bu belge, themes.md marketplace'inde yayınlanan temaların uyması gereken format standardını tanımlar.
> Hem klon temalar hem de topluluk temaları bu formata uymalıdır.

## Paket Yapısı

```
my-theme/
├── pages/                    ← HTML sayfalar (ZORUNLU, en az 1)
│   ├── index.html            ← Ana sayfa (ZORUNLU)
│   ├── pricing.html
│   ├── about.html
│   └── blog.html
├── assets/                   ← Statik dosyalar
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── fonts/
│   │   └── Inter-Display.woff2
│   └── images/
│       └── hero.webp
├── tokens/                   ← Tasarım token'ları (ZORUNLU)
│   └── design-tokens.json
├── meta.json                 ← Tema metadata (ZORUNLU)
├── USE-THIS-THEME.md         ← AI kullanım talimatı (ZORUNLU)
├── preview.webm              ← Scroll video (opsiyonel, CLI üretir)
├── thumbnail.webp            ← Galeri görseli (opsiyonel, CLI üretir)
└── LICENSE                   ← Lisans (opsiyonel)
```

## meta.json (ZORUNLU)

```json
{
  "$schema": "https://themes.md/schema/meta.v1.json",
  "name": "Modern SaaS Landing",
  "slug": "modern-saas-landing",
  "version": "1.0.0",
  "description": "Clean, minimalist SaaS landing page with gradient hero, bento grid features, and pricing table.",
  "author": {
    "name": "Nadir",
    "url": "https://github.com/nadir",
    "email": "nadir@example.com"
  },
  "category": "landing",
  "industry": "saas",
  "stack": "html",
  "style": ["minimalist", "gradient", "dark-mode"],
  "fonts": {
    "display": "Inter Display",
    "body": "Inter",
    "mono": "JetBrains Mono"
  },
  "colors": {
    "primary": "#18181b",
    "accent": "#6366f1",
    "bg": "#ffffff",
    "surface": "#f4f4f5",
    "muted": "#71717a"
  },
  "radius": {
    "sm": "6px",
    "md": "12px",
    "lg": "16px",
    "pill": "9999px"
  },
  "spacing": {
    "unit": "4px",
    "scale": [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128]
  },
  "breakpoints": {
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px"
  },
  "pages": [
    { "file": "index.html", "label": "Home", "type": "landing" },
    { "file": "pricing.html", "label": "Pricing", "type": "pricing" }
  ],
  "entrypoint": "pages/index.html",
  "price": 0,
  "credits": 0,
  "status": "free",
  "license": "MIT",
  "tags": ["saas", "startup", "modern", "tailwind"],
  "compatibility": {
    "ai": ["claude", "cursor", "v0", "bolt"],
    "frameworks": ["nextjs", "astro", "html"]
  },
  "createdAt": "2026-03-26",
  "updatedAt": "2026-03-26"
}
```

### meta.json Alan Açıklamaları

| Alan | Zorunlu | Tip | Açıklama |
|------|---------|-----|----------|
| name | ✅ | string | Tema adı (2-60 karakter) |
| slug | ✅ | string | URL-safe tanımlayıcı (a-z, 0-9, -) |
| version | ✅ | string | Semver (1.0.0) |
| description | ✅ | string | Tek paragraf açıklama (50-300 karakter) |
| author | ✅ | object | Yaratıcı bilgisi |
| category | ✅ | enum | landing, pricing, dashboard, portfolio, blog, about, docs, e-commerce, changelog, 404 |
| industry | ✅ | enum | saas, ai, productivity, finance, e-commerce, creative, education, health, developer-tools, marketing, social, other |
| stack | ✅ | enum | nextjs, webflow, framer, astro, wordpress, svelte, vue, html, other |
| style | ✅ | string[] | En az 1, en fazla 6 stil etiketi |
| fonts | ✅ | object | display (zorunlu), body, mono, accent |
| colors | ✅ | object | primary, accent, bg (zorunlu) + ek renkler |
| pages | ✅ | array | Sayfa listesi (en az 1) |
| entrypoint | ✅ | string | Ana sayfa dosya yolu |
| price | ✅ | number | 0 = ücretsiz |
| status | ✅ | enum | free, premium, coming-soon |
| radius | ❌ | object | Border radius token'ları |
| spacing | ❌ | object | Spacing sistemi |
| tags | ❌ | string[] | Arama etiketleri |
| compatibility.ai | ❌ | string[] | Uyumlu AI araçları |
| license | ❌ | string | MIT, Apache-2.0, proprietary |

## design-tokens.json (ZORUNLU)

AI ajanlarının temayı anlaması için yapılandırılmış tasarım token'ları.

```json
{
  "$schema": "https://themes.md/schema/tokens.v1.json",
  "version": "1.0.0",

  "colors": {
    "primitive": {
      "zinc-50": "#fafafa",
      "zinc-900": "#18181b",
      "indigo-500": "#6366f1",
      "indigo-600": "#4f46e5"
    },
    "semantic": {
      "text-primary": "{colors.primitive.zinc-900}",
      "text-muted": "#71717a",
      "bg-page": "#ffffff",
      "bg-surface": "#f4f4f5",
      "bg-elevated": "#ffffff",
      "accent": "{colors.primitive.indigo-500}",
      "accent-hover": "{colors.primitive.indigo-600}",
      "border": "#e4e4e7",
      "border-subtle": "#f4f4f5"
    },
    "dark": {
      "text-primary": "#fafafa",
      "text-muted": "#a1a1aa",
      "bg-page": "#09090b",
      "bg-surface": "#18181b",
      "bg-elevated": "#27272a",
      "accent": "{colors.primitive.indigo-500}",
      "border": "#27272a",
      "border-subtle": "#18181b"
    }
  },

  "typography": {
    "fontFamilies": {
      "display": "Inter Display, system-ui, sans-serif",
      "body": "Inter, system-ui, sans-serif",
      "mono": "JetBrains Mono, monospace"
    },
    "fontSizes": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "3.75rem"
    },
    "fontWeights": {
      "normal": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 700,
      "black": 900
    },
    "lineHeights": {
      "tight": 1.1,
      "snug": 1.25,
      "normal": 1.5,
      "relaxed": 1.75
    },
    "letterSpacing": {
      "tighter": "-0.05em",
      "tight": "-0.025em",
      "normal": "0em",
      "wide": "0.025em"
    }
  },

  "spacing": {
    "unit": "4px",
    "scale": {
      "0": "0",
      "1": "4px",
      "2": "8px",
      "3": "12px",
      "4": "16px",
      "5": "20px",
      "6": "24px",
      "8": "32px",
      "10": "40px",
      "12": "48px",
      "16": "64px",
      "20": "80px",
      "24": "96px"
    },
    "section": {
      "sm": "48px",
      "md": "80px",
      "lg": "128px"
    }
  },

  "radius": {
    "none": "0",
    "sm": "6px",
    "md": "12px",
    "lg": "16px",
    "xl": "24px",
    "pill": "9999px"
  },

  "shadows": {
    "sm": "0 1px 2px rgba(0,0,0,0.05)",
    "md": "0 4px 6px rgba(0,0,0,0.07)",
    "lg": "0 10px 15px rgba(0,0,0,0.1)",
    "xl": "0 20px 25px rgba(0,0,0,0.1)"
  },

  "motion": {
    "duration": {
      "fast": "150ms",
      "normal": "300ms",
      "slow": "500ms"
    },
    "easing": {
      "default": "cubic-bezier(0.4, 0, 0.2, 1)",
      "in": "cubic-bezier(0.4, 0, 1, 1)",
      "out": "cubic-bezier(0, 0, 0.2, 1)",
      "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)"
    },
    "patterns": [
      { "name": "fade-in", "trigger": "scroll", "duration": "500ms", "easing": "out" },
      { "name": "slide-up", "trigger": "scroll", "duration": "600ms", "delay": "100ms" },
      { "name": "hover-lift", "trigger": "hover", "transform": "translateY(-2px)", "shadow": "lg" }
    ]
  },

  "layout": {
    "maxWidth": "1280px",
    "columns": 12,
    "gutter": "24px",
    "containerPadding": {
      "mobile": "16px",
      "tablet": "24px",
      "desktop": "32px"
    }
  },

  "components": {
    "button": {
      "primary": {
        "bg": "{colors.semantic.accent}",
        "text": "#ffffff",
        "radius": "{radius.pill}",
        "padding": "12px 24px",
        "fontSize": "{typography.fontSizes.sm}",
        "fontWeight": "{typography.fontWeights.semibold}"
      },
      "outline": {
        "bg": "transparent",
        "text": "{colors.semantic.text-primary}",
        "border": "{colors.semantic.border}",
        "radius": "{radius.pill}",
        "padding": "12px 24px"
      }
    },
    "card": {
      "bg": "{colors.semantic.bg-surface}",
      "border": "{colors.semantic.border-subtle}",
      "radius": "{radius.lg}",
      "padding": "24px",
      "shadow": "{shadows.sm}"
    },
    "badge": {
      "bg": "{colors.semantic.bg-surface}",
      "text": "{colors.semantic.text-muted}",
      "radius": "{radius.pill}",
      "padding": "4px 12px",
      "fontSize": "{typography.fontSizes.xs}"
    },
    "input": {
      "bg": "{colors.semantic.bg-page}",
      "border": "{colors.semantic.border}",
      "radius": "{radius.md}",
      "padding": "10px 16px",
      "fontSize": "{typography.fontSizes.sm}"
    }
  }
}
```

## USE-THIS-THEME.md (ZORUNLU)

AI ajanlarına temayı nasıl kullanacaklarını anlatan belge.

```markdown
# [Tema Adı] — AI Kullanım Kılavuzu

## Hızlı Başlangıç

Bu temayı kullanarak yeni bir sayfa oluşturmak için:

1. `design-tokens.json` dosyasını oku — tüm renk, font, spacing ve component token'ları burada
2. `pages/index.html` dosyasını referans al — layout yapısı ve component kullanımı
3. Token'ları CSS custom property veya Tailwind config olarak uygula

## Tasarım Dili

- **Ton:** [Minimalist / Bold / Playful / Corporate / ...]
- **Renk stratejisi:** [Açıklama]
- **Tipografi:** [Display font] başlıklar, [Body font] metin
- **Boşluk:** [Spacing açıklaması]
- **Animasyon:** [Motion pattern açıklaması]

## Sayfa Yapısı

| Bölüm | Açıklama | Dosya/Satır |
|-------|----------|-------------|
| Hero | [Açıklama] | index.html:1-50 |
| Features | [Açıklama] | index.html:51-120 |
| ... | ... | ... |

## Component'ler

Temada kullanılan temel component'ler ve token referansları:

- **Button (primary):** `tokens.components.button.primary`
- **Card:** `tokens.components.card`
- **Badge:** `tokens.components.badge`

## Dikkat Edilecekler

- [Önemli tasarım kararları]
- [Dark mode notları]
- [Responsive breakpoint'ler]

## Framework Dönüşüm İpuçları

### Next.js + Tailwind
[Tailwind config'e token ekleme talimatı]

### Astro
[Astro'da kullanım talimatı]

### Vanilla HTML
[Doğrudan kullanım talimatı]
```

## Doğrulama Kuralları

Bir tema paketinin geçerli sayılması için:

### Zorunlu Dosyalar
- [ ] `meta.json` mevcut ve schema'ya uygun
- [ ] `tokens/design-tokens.json` mevcut
- [ ] `USE-THIS-THEME.md` mevcut
- [ ] En az 1 HTML sayfa (`pages/` altında)
- [ ] `meta.json.entrypoint` dosyası mevcut

### İçerik Kontrolleri
- [ ] HTML sayfalar tarayıcıda açılıyor (syntax hatası yok)
- [ ] Tüm asset referansları relative path (absolute URL yok)
- [ ] Font dosyaları pakete dahil (Google Fonts CDN link'i değil, dosya olarak)
- [ ] Görseller optimize edilmiş (WebP/AVIF tercih, max 500KB/görsel)
- [ ] Analytics/tracking kodu yok
- [ ] Telif hakları temizlenmiş (logo, marka adı, kişisel veri)

### Token Kontrolleri
- [ ] `colors.semantic` en az primary, accent, bg içeriyor
- [ ] `typography.fontFamilies.display` tanımlı
- [ ] `components` en az 1 component tanımı içeriyor

### Boyut Limitleri
- [ ] Toplam paket boyutu < 50MB
- [ ] Tek HTML dosyası < 5MB
- [ ] Tek görsel < 2MB
- [ ] Toplam font dosyaları < 10MB
