import { readFile, writeFile, readdir, mkdir } from "fs/promises";
import { join, resolve } from "path";
import chalk from "chalk";
import ora from "ora";

// CSS color name → hex map (common ones)
const CSS_COLORS = { black: "#000000", white: "#ffffff", transparent: "transparent" };

function extractColorsFromCSS(css) {
  const colors = new Set();
  // Hex colors
  const hexMatches = css.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  hexMatches.forEach(c => colors.add(c.toLowerCase()));
  // RGB/RGBA
  const rgbMatches = css.match(/rgba?\([^)]+\)/g) || [];
  rgbMatches.forEach(c => colors.add(c));
  // HSL
  const hslMatches = css.match(/hsla?\([^)]+\)/g) || [];
  hslMatches.forEach(c => colors.add(c));
  return [...colors];
}

function extractFontsFromCSS(css) {
  const fonts = new Set();
  const matches = css.match(/font-family\s*:\s*([^;]+)/g) || [];
  matches.forEach(m => {
    const value = m.replace(/font-family\s*:\s*/, "").trim();
    const primary = value.split(",")[0].replace(/['"]/g, "").trim();
    if (primary && !primary.startsWith("var(") && !["inherit", "initial", "unset", "system-ui", "sans-serif", "serif", "monospace"].includes(primary)) {
      fonts.add(primary);
    }
  });
  return [...fonts];
}

function extractFontSizesFromCSS(css) {
  const sizes = new Set();
  const matches = css.match(/font-size\s*:\s*([^;]+)/g) || [];
  matches.forEach(m => {
    const value = m.replace(/font-size\s*:\s*/, "").trim();
    if (!value.startsWith("var(") && !["inherit", "initial", "unset"].includes(value)) {
      sizes.add(value);
    }
  });
  return [...sizes].sort((a, b) => parseFloat(a) - parseFloat(b));
}

function extractRadiiFromCSS(css) {
  const radii = new Set();
  const matches = css.match(/border-radius\s*:\s*([^;]+)/g) || [];
  matches.forEach(m => {
    const value = m.replace(/border-radius\s*:\s*/, "").trim();
    if (!value.startsWith("var(")) radii.add(value);
  });
  return [...radii];
}

function extractShadowsFromCSS(css) {
  const shadows = new Set();
  const matches = css.match(/box-shadow\s*:\s*([^;]+)/g) || [];
  matches.forEach(m => {
    const value = m.replace(/box-shadow\s*:\s*/, "").trim();
    if (value !== "none" && !value.startsWith("var(")) shadows.add(value);
  });
  return [...shadows];
}

function extractCustomPropsFromCSS(css) {
  const props = {};
  const matches = css.match(/--[\w-]+\s*:\s*[^;]+/g) || [];
  matches.forEach(m => {
    const [name, ...valueParts] = m.split(":");
    const value = valueParts.join(":").trim();
    props[name.trim()] = value;
  });
  return props;
}

function extractTransitionsFromCSS(css) {
  const durations = new Set();
  const easings = new Set();
  const durationMatches = css.match(/(?:transition-duration|animation-duration)\s*:\s*([^;]+)/g) || [];
  durationMatches.forEach(m => {
    const val = m.split(":")[1].trim();
    if (!val.startsWith("var(")) durations.add(val);
  });
  const transitionMatches = css.match(/transition\s*:\s*([^;]+)/g) || [];
  transitionMatches.forEach(m => {
    const val = m.split(":")[1].trim();
    const dMatch = val.match(/(\d+m?s)/);
    if (dMatch) durations.add(dMatch[1]);
    const eMatch = val.match(/(cubic-bezier\([^)]+\)|ease(?:-in|-out|-in-out)?|linear)/);
    if (eMatch) easings.add(eMatch[1]);
  });
  return { durations: [...durations], easings: [...easings] };
}

function buildTokens(cssData) {
  const allColors = extractColorsFromCSS(cssData);
  const fonts = extractFontsFromCSS(cssData);
  const fontSizes = extractFontSizesFromCSS(cssData);
  const radii = extractRadiiFromCSS(cssData);
  const shadows = extractShadowsFromCSS(cssData);
  const customProps = extractCustomPropsFromCSS(cssData);
  const motion = extractTransitionsFromCSS(cssData);

  // Categorize colors
  const darkColors = allColors.filter(c => {
    if (c.startsWith("#")) {
      const hex = c.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16) || 0;
      const g = parseInt(hex.substring(2, 4), 16) || 0;
      const b = parseInt(hex.substring(4, 6), 16) || 0;
      return (r + g + b) / 3 < 80;
    }
    return false;
  });
  const lightColors = allColors.filter(c => {
    if (c.startsWith("#")) {
      const hex = c.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16) || 0;
      const g = parseInt(hex.substring(2, 4), 16) || 0;
      const b = parseInt(hex.substring(4, 6), 16) || 0;
      return (r + g + b) / 3 > 200;
    }
    return false;
  });
  const accentColors = allColors.filter(c => !darkColors.includes(c) && !lightColors.includes(c) && !c.includes("rgba"));

  return {
    $schema: "https://themes.md/schema/tokens.v1.json",
    version: "1.0.0",
    _extracted: true,
    _source: "css-analysis",
    colors: {
      primitive: Object.fromEntries(allColors.slice(0, 20).map((c, i) => [`color-${i}`, c])),
      semantic: {
        "text-primary": darkColors[0] || "#000000",
        "text-muted": darkColors[1] || "#666666",
        "bg-page": lightColors[0] || "#ffffff",
        "bg-surface": lightColors[1] || "#f5f5f5",
        accent: accentColors[0] || "#6366f1",
        border: lightColors[2] || "#e5e5e5",
      },
      ...(customProps["--color-primary"] ? { _customProperties: customProps } : {}),
    },
    typography: {
      fontFamilies: {
        display: fonts[0] || "system-ui",
        body: fonts[1] || fonts[0] || "system-ui",
        ...(fonts[2] ? { mono: fonts[2] } : {}),
      },
      fontSizes: Object.fromEntries(fontSizes.map((s, i) => [`size-${i}`, s])),
      fontWeights: { normal: 400, medium: 500, semibold: 600, bold: 700 },
    },
    spacing: { unit: "4px" },
    radius: Object.fromEntries(radii.map((r, i) => [`radius-${i}`, r])),
    shadows: Object.fromEntries(shadows.map((s, i) => [`shadow-${i}`, s])),
    motion: {
      duration: Object.fromEntries(motion.durations.map((d, i) => [`duration-${i}`, d])),
      easing: Object.fromEntries(motion.easings.map((e, i) => [`easing-${i}`, e])),
    },
    components: {},
  };
}

export async function extractTokens(path, opts) {
  const dir = resolve(path || ".");
  const outputFile = join(dir, opts.output);
  const spinner = ora("Extracting design tokens from CSS...").start();

  try {
    // Collect all CSS content
    let allCSS = "";

    // Read CSS files
    const cssDir = join(dir, "assets", "css");
    try {
      const files = await readdir(cssDir);
      for (const f of files.filter(f => f.endsWith(".css"))) {
        allCSS += await readFile(join(cssDir, f), "utf-8") + "\n";
      }
    } catch {}

    // Read inline styles from HTML
    const pagesDir = join(dir, "pages");
    try {
      const files = await readdir(pagesDir);
      for (const f of files.filter(f => f.endsWith(".html"))) {
        const html = await readFile(join(pagesDir, f), "utf-8");
        const styleMatches = html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || [];
        styleMatches.forEach(m => { allCSS += m.replace(/<\/?style[^>]*>/gi, "") + "\n"; });
      }
    } catch {}

    if (!allCSS.trim()) {
      spinner.fail("No CSS found. Add CSS files to assets/css/ or inline styles in HTML.");
      return;
    }

    const tokens = buildTokens(allCSS);

    await mkdir(join(dir, "tokens"), { recursive: true });
    await writeFile(outputFile, JSON.stringify(tokens, null, 2));

    spinner.succeed(chalk.green(`Tokens extracted → ${opts.output}`));
    console.log(chalk.dim(`  Colors: ${Object.keys(tokens.colors.primitive).length}`));
    console.log(chalk.dim(`  Fonts: ${Object.values(tokens.typography.fontFamilies).join(", ")}`));
    console.log(chalk.dim(`  Font sizes: ${Object.keys(tokens.typography.fontSizes).length}`));
    console.log(chalk.dim(`  Radii: ${Object.keys(tokens.radius).length}`));
    console.log(chalk.dim(`  Shadows: ${Object.keys(tokens.shadows).length}`));
    console.log(chalk.dim(`  Motion: ${Object.keys(tokens.motion.duration).length} durations, ${Object.keys(tokens.motion.easing).length} easings`));
  } catch (err) {
    spinner.fail(chalk.red(`Failed: ${err.message}`));
  }
}
