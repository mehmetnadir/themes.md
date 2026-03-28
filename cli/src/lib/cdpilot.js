import { execFile } from "child_process";
import { resolve } from "path";

const CDPILOT_BIN = resolve(
  import.meta.dirname, "../../../../cdpilot/bin/cdpilot.js"
);

/**
 * CDPilot CLI wrapper — subprocess üzerinden tarayıcı kontrol.
 * Her metod Promise döndürür.
 */

function run(args, { timeout = 30000 } = {}) {
  return new Promise((resolve, reject) => {
    execFile("node", [CDPILOT_BIN, ...args], { timeout }, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(`cdpilot ${args[0]} failed: ${err.message}\n${stderr}`));
        return;
      }
      resolve(stdout.trim());
    });
  });
}

export async function navigate(url) {
  return run(["go", url]);
}

export async function screenshot(outputPath) {
  return run(["shot", outputPath]);
}

export async function getHTML() {
  return run(["html"], { timeout: 15000 });
}

export async function evaluate(jsCode) {
  return run(["eval", jsCode], { timeout: 15000 });
}

export async function status() {
  try {
    const out = await run(["status"], { timeout: 5000 });
    return out.includes("Connected") || out.includes("connected");
  } catch {
    return false;
  }
}

export async function launch() {
  return run(["launch"], { timeout: 15000 });
}

/**
 * Sayfadaki tüm tasarım token'larını tek seferde çıkar.
 * getComputedStyle + DOM analizi ile renk, font, spacing, radius, shadow toplar.
 */
export async function extractDesignTokens() {
  const js = `
    (function() {
      const body = document.body;
      const cs = window.getComputedStyle;
      const allEls = document.querySelectorAll('*');
      const colors = new Set();
      const fonts = new Set();
      const fontSizes = new Set();
      const radii = new Set();
      const shadows = new Set();
      const bgColors = new Set();
      const textColors = new Set();
      const borderColors = new Set();
      const customProps = {};

      // CSS custom properties from :root
      const rootStyles = cs(document.documentElement);
      for (let i = 0; i < rootStyles.length; i++) {
        const prop = rootStyles[i];
        if (prop.startsWith('--')) {
          customProps[prop] = rootStyles.getPropertyValue(prop).trim();
        }
      }

      // Sample up to 200 elements
      const sample = [...allEls].slice(0, 200);
      sample.forEach(el => {
        try {
          const s = cs(el);
          const bg = s.backgroundColor;
          const fg = s.color;
          const ff = s.fontFamily;
          const fs = s.fontSize;
          const br = s.borderRadius;
          const bs = s.boxShadow;
          const bc = s.borderColor;

          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') bgColors.add(bg);
          if (fg) textColors.add(fg);
          if (ff) fonts.add(ff.split(',')[0].replace(/['"]/g, '').trim());
          if (fs) fontSizes.add(fs);
          if (br && br !== '0px') radii.add(br);
          if (bs && bs !== 'none') shadows.add(bs);
          if (bc && bc !== 'rgb(0, 0, 0)') borderColors.add(bc);
        } catch {}
      });

      // Page meta
      const title = document.title || '';
      const desc = document.querySelector('meta[name="description"]')?.content || '';
      const favicon = document.querySelector('link[rel*="icon"]')?.href || '';
      const ogImage = document.querySelector('meta[property="og:image"]')?.content || '';

      // Font links
      const fontLinks = [...document.querySelectorAll('link[href*="fonts"]')]
        .map(l => l.href);

      return JSON.stringify({
        meta: { title, description: desc, favicon, ogImage },
        colors: {
          backgrounds: [...bgColors],
          text: [...textColors],
          borders: [...borderColors]
        },
        typography: {
          families: [...fonts].filter(f => f && f !== 'inherit'),
          sizes: [...fontSizes],
          fontLinks
        },
        radius: [...radii],
        shadows: [...shadows],
        customProperties: customProps
      });
    })()
  `;
  const result = await evaluate(js);
  try {
    return JSON.parse(result);
  } catch {
    // cdpilot eval bazen prefix/suffix ekleyebilir
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    throw new Error("Token extraction failed: invalid JSON output");
  }
}

/**
 * Sayfadaki görsellerin URL'lerini topla.
 */
export async function extractAssetURLs() {
  const js = `
    (function() {
      const images = [...document.querySelectorAll('img[src]')]
        .map(img => ({ src: img.src, alt: img.alt || '' }))
        .filter(i => i.src && !i.src.startsWith('data:'));

      const stylesheets = [...document.querySelectorAll('link[rel="stylesheet"]')]
        .map(l => l.href)
        .filter(Boolean);

      const scripts = [...document.querySelectorAll('script[src]')]
        .map(s => s.src)
        .filter(Boolean);

      return JSON.stringify({ images, stylesheets, scripts });
    })()
  `;
  const result = await evaluate(js);
  try {
    return JSON.parse(result);
  } catch {
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    throw new Error("Asset extraction failed: invalid JSON output");
  }
}
