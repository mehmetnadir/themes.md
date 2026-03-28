/**
 * Çıkarılan tasarım token'larını AI Design Profile (.md) formatına dönüştürür.
 * Çıktı formatı: themes/*.md dosyalarıyla uyumlu Markdown.
 */

export function rgbToHex(rgb) {
  if (!rgb || typeof rgb !== "string") return null;
  if (rgb.startsWith("#")) return rgb;
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;
  const [, r, g, b] = match.map(Number);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}

export function getLuminance(hex) {
  if (!hex || !hex.startsWith("#")) return 0.5;
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function categorizeColors(rawColors) {
  const backgrounds = (rawColors.backgrounds || []).map(rgbToHex).filter(Boolean);
  const texts = (rawColors.text || []).map(rgbToHex).filter(Boolean);
  const borders = (rawColors.borders || []).map(rgbToHex).filter(Boolean);

  const unique = [...new Set([...backgrounds, ...texts, ...borders])];
  const dark = unique.filter(c => getLuminance(c) < 0.3);
  const light = unique.filter(c => getLuminance(c) > 0.7);
  const accent = unique.filter(c => {
    const l = getLuminance(c);
    return l >= 0.3 && l <= 0.7;
  });

  return {
    pageBg: light[0] || "#FFFFFF",
    surfaceBg: light[1] || "#F5F5F5",
    textPrimary: dark[0] || "#000000",
    textSecondary: dark[1] || "#666666",
    accent: accent[0] || "#6366F1",
    accentAlt: accent[1] || null,
    border: borders[0] ? rgbToHex(borders[0]) || "#E5E5E5" : "#E5E5E5",
    allBackgrounds: [...new Set(backgrounds)].slice(0, 8),
    allText: [...new Set(texts)].slice(0, 8),
    allAccents: accent.slice(0, 5),
  };
}

export function categorizeFonts(typography) {
  const families = (typography.families || []).filter(f =>
    f && !["system-ui", "sans-serif", "serif", "monospace", "inherit", "initial"].includes(f)
  );

  return {
    display: families[0] || "system-ui",
    body: families[1] || families[0] || "system-ui",
    mono: families.find(f => /mono|code|consol/i.test(f)) || null,
    all: families,
    fontLinks: typography.fontLinks || [],
  };
}

export function categorizeSizes(sizes) {
  const px = sizes
    .map(s => parseFloat(s))
    .filter(n => !isNaN(n) && n > 0)
    .sort((a, b) => a - b);

  const unique = [...new Set(px)];
  if (unique.length === 0) return { scale: [], hero: "48px", body: "16px", small: "12px" };

  return {
    scale: unique.map(n => `${n}px`),
    hero: `${unique[unique.length - 1]}px`,
    body: `${unique.find(n => n >= 14 && n <= 18) || 16}px`,
    small: `${unique[0]}px`,
  };
}

/**
 * Token verilerini AI Design Profile Markdown'a dönüştür.
 */
export function generateThemeMd({ meta, colors, typography, radius, shadows, customProperties, slug }) {
  const c = categorizeColors(colors);
  const f = categorizeFonts(typography);
  const s = categorizeSizes(typography.sizes || []);

  const name = meta.title || slug || "Untitled Theme";
  const desc = meta.description || `Design theme extracted from ${slug}`;

  let md = `# AI DESIGN PROFILE: ${name.toUpperCase()}

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules.

## 1. CORE PHILOSOPHY
- **Source:** Extracted from live website via CDPilot
- **Aesthetic:** ${desc}

## 2. COLOR SYSTEM

### Primary Palette
- **Page Background:** \`${c.pageBg}\`
- **Surface/Card:** \`${c.surfaceBg}\`
- **Primary Text:** \`${c.textPrimary}\`
- **Secondary Text:** \`${c.textSecondary}\`
- **Accent:** \`${c.accent}\`${c.accentAlt ? `\n- **Accent Alt:** \`${c.accentAlt}\`` : ""}
- **Border:** \`${c.border}\`
`;

  if (c.allBackgrounds.length > 2) {
    md += `
### All Backgrounds
${c.allBackgrounds.map(bg => `- \`${bg}\``).join("\n")}
`;
  }

  if (c.allAccents.length > 1) {
    md += `
### Accent Colors
${c.allAccents.map(a => `- \`${a}\``).join("\n")}
`;
  }

  md += `
## 3. TYPOGRAPHY
- **Display Font:** '${f.display}'${f.display !== "system-ui" ? ` — Fallback: system-ui, sans-serif` : ""}
- **Body Font:** '${f.body}'${f.body !== "system-ui" ? ` — Fallback: system-ui, sans-serif` : ""}${f.mono ? `\n- **Monospace Font:** '${f.mono}'` : ""}
- **Size Scale:**
  - Hero: \`${s.hero}\`
  - Body: \`${s.body}\`
  - Small: \`${s.small}\`
`;

  if (s.scale.length > 3) {
    md += `  - Full scale: ${s.scale.join(", ")}\n`;
  }

  if (f.fontLinks.length > 0) {
    md += `- **Font Sources:**\n${f.fontLinks.map(l => `  - ${l}`).join("\n")}\n`;
  }

  if (radius.length > 0) {
    md += `
## 4. BORDER RADIUS
${radius.slice(0, 8).map(r => `- \`${r}\``).join("\n")}
`;
  }

  if (shadows.length > 0) {
    md += `
## 5. SHADOWS
${shadows.slice(0, 6).map(sh => `- \`${sh}\``).join("\n")}
`;
  }

  if (customProperties && Object.keys(customProperties).length > 0) {
    const props = Object.entries(customProperties).slice(0, 30);
    md += `
## 6. CSS CUSTOM PROPERTIES
${props.map(([k, v]) => `- \`${k}\`: \`${v}\``).join("\n")}
`;
  }

  md += `
---
_Extracted: ${new Date().toISOString().split("T")[0]}_
_Source: ${slug || "unknown"}_
_Tool: themes-md extract-url + CDPilot_
`;

  return md;
}

/**
 * Token verilerini JSON formatında döndür (tokens.json uyumlu).
 */
export function generateTokensJson({ colors, typography, radius, shadows, customProperties }) {
  const c = categorizeColors(colors);
  const f = categorizeFonts(typography);

  return {
    $schema: "https://themes.md/schema/tokens.v1.json",
    version: "1.0.0",
    _extracted: true,
    _source: "cdpilot-live",
    colors: {
      semantic: {
        "text-primary": c.textPrimary,
        "text-secondary": c.textSecondary,
        "bg-page": c.pageBg,
        "bg-surface": c.surfaceBg,
        accent: c.accent,
        border: c.border,
      },
      primitive: Object.fromEntries(
        [...new Set([...c.allBackgrounds, ...c.allText, ...c.allAccents])]
          .slice(0, 20)
          .map((col, i) => [`color-${i}`, col])
      ),
    },
    typography: {
      fontFamilies: {
        display: f.display,
        body: f.body,
        ...(f.mono ? { mono: f.mono } : {}),
      },
    },
    radius: Object.fromEntries(radius.slice(0, 8).map((r, i) => [`radius-${i}`, r])),
    shadows: Object.fromEntries(shadows.slice(0, 6).map((s, i) => [`shadow-${i}`, s])),
    customProperties: customProperties || {},
  };
}
