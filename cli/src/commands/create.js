import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import chalk from "chalk";
import ora from "ora";

const META_TEMPLATE = (name, slug, opts) => JSON.stringify({
  "$schema": "https://themes.md/schema/meta.v1.json",
  name,
  slug,
  version: "1.0.0",
  description: `${name} — AI-ready theme for ${opts.industry} ${opts.category} pages.`,
  author: { name: "", url: "", email: "" },
  category: opts.category,
  industry: opts.industry,
  stack: opts.stack,
  style: [],
  fonts: { display: "Inter", body: "Inter", mono: "JetBrains Mono" },
  colors: { primary: "#18181b", accent: "#6366f1", bg: "#ffffff" },
  radius: { sm: "6px", md: "12px", lg: "16px", pill: "9999px" },
  spacing: { unit: "4px" },
  pages: [{ file: "index.html", label: "Home", type: opts.category }],
  entrypoint: "pages/index.html",
  price: 0,
  credits: 0,
  status: "free",
  license: "MIT",
  tags: [opts.industry, opts.category, opts.stack],
  compatibility: { ai: ["claude", "cursor", "v0", "bolt"], frameworks: [opts.stack] },
  createdAt: new Date().toISOString().split("T")[0],
  updatedAt: new Date().toISOString().split("T")[0],
}, null, 2);

const TOKENS_TEMPLATE = JSON.stringify({
  "$schema": "https://themes.md/schema/tokens.v1.json",
  version: "1.0.0",
  colors: {
    primitive: { "zinc-50": "#fafafa", "zinc-900": "#18181b", "indigo-500": "#6366f1" },
    semantic: {
      "text-primary": "#18181b", "text-muted": "#71717a",
      "bg-page": "#ffffff", "bg-surface": "#f4f4f5",
      accent: "#6366f1", border: "#e4e4e7"
    },
    dark: {
      "text-primary": "#fafafa", "text-muted": "#a1a1aa",
      "bg-page": "#09090b", "bg-surface": "#18181b",
      accent: "#6366f1", border: "#27272a"
    }
  },
  typography: {
    fontFamilies: { display: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif", mono: "JetBrains Mono, monospace" },
    fontSizes: { xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem", xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem", "5xl": "3rem" },
    fontWeights: { normal: 400, medium: 500, semibold: 600, bold: 700, black: 900 },
    lineHeights: { tight: 1.1, snug: 1.25, normal: 1.5, relaxed: 1.75 }
  },
  spacing: {
    scale: { "0": "0", "1": "4px", "2": "8px", "3": "12px", "4": "16px", "6": "24px", "8": "32px", "12": "48px", "16": "64px", "24": "96px" }
  },
  radius: { none: "0", sm: "6px", md: "12px", lg: "16px", pill: "9999px" },
  shadows: { sm: "0 1px 2px rgba(0,0,0,0.05)", md: "0 4px 6px rgba(0,0,0,0.07)", lg: "0 10px 15px rgba(0,0,0,0.1)" },
  motion: {
    duration: { fast: "150ms", normal: "300ms", slow: "500ms" },
    easing: { default: "cubic-bezier(0.4, 0, 0.2, 1)", spring: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
  },
  components: {
    button: { primary: { bg: "#6366f1", text: "#ffffff", radius: "9999px", padding: "12px 24px" } },
    card: { bg: "#f4f4f5", border: "#e4e4e7", radius: "16px", padding: "24px" }
  }
}, null, 2);

const INDEX_HTML = (name) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="../assets/css/styles.css">
</head>
<body>
  <!-- Hero Section -->
  <section class="hero">
    <nav class="nav">
      <a href="/" class="logo">${name}</a>
      <div class="nav-links">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#" class="btn btn-primary">Get Started</a>
      </div>
    </nav>
    <div class="hero-content">
      <h1>Your headline here</h1>
      <p>A compelling description of your product or service.</p>
      <div class="hero-actions">
        <a href="#" class="btn btn-primary">Start Free Trial</a>
        <a href="#" class="btn btn-outline">Watch Demo</a>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section id="features" class="section">
    <h2>Features</h2>
    <div class="grid-3">
      <div class="card">
        <h3>Feature One</h3>
        <p>Description of the first feature.</p>
      </div>
      <div class="card">
        <h3>Feature Two</h3>
        <p>Description of the second feature.</p>
      </div>
      <div class="card">
        <h3>Feature Three</h3>
        <p>Description of the third feature.</p>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="section cta">
    <h2>Ready to get started?</h2>
    <a href="#" class="btn btn-primary">Start Free Trial</a>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <p>&copy; 2026 ${name}. All rights reserved.</p>
  </footer>

  <script src="../assets/js/main.js"></script>
</body>
</html>`;

const STYLES_CSS = `/* ===== Design Tokens (from design-tokens.json) ===== */
:root {
  --color-primary: #18181b;
  --color-accent: #6366f1;
  --color-bg: #ffffff;
  --color-surface: #f4f4f5;
  --color-muted: #71717a;
  --color-border: #e4e4e7;

  --font-display: 'Inter', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;

  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.07);

  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --easing-default: cubic-bezier(0.4, 0, 0.2, 1);
}

/* ===== Reset ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; scroll-behavior: smooth; }
body {
  font-family: var(--font-body);
  color: var(--color-primary);
  background: var(--color-bg);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* ===== Layout ===== */
.section { max-width: 1280px; margin: 0 auto; padding: 80px 32px; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }

/* ===== Nav ===== */
.nav {
  display: flex; align-items: center; justify-content: space-between;
  max-width: 1280px; margin: 0 auto; padding: 16px 32px;
}
.logo { font-weight: 700; font-size: 1.25rem; text-decoration: none; color: var(--color-primary); }
.nav-links { display: flex; align-items: center; gap: 24px; }
.nav-links a { text-decoration: none; color: var(--color-muted); font-size: 0.875rem; transition: color var(--duration-fast) var(--easing-default); }
.nav-links a:hover { color: var(--color-primary); }

/* ===== Hero ===== */
.hero { padding: 0 0 80px; }
.hero-content { max-width: 1280px; margin: 0 auto; padding: 80px 32px 0; text-align: center; }
.hero-content h1 { font-family: var(--font-display); font-size: 3.75rem; font-weight: 900; letter-spacing: -0.025em; line-height: 1.1; margin-bottom: 16px; }
.hero-content p { font-size: 1.125rem; color: var(--color-muted); max-width: 600px; margin: 0 auto 32px; }
.hero-actions { display: flex; gap: 12px; justify-content: center; }

/* ===== Buttons ===== */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px; border-radius: var(--radius-pill);
  font-size: 0.875rem; font-weight: 600; text-decoration: none;
  transition: all var(--duration-fast) var(--easing-default);
  cursor: pointer; border: none;
}
.btn-primary { background: var(--color-accent); color: #fff; }
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
.btn-outline { background: transparent; color: var(--color-primary); border: 1px solid var(--color-border); }
.btn-outline:hover { border-color: var(--color-primary); }

/* ===== Cards ===== */
.card {
  background: var(--color-surface); border: 1px solid var(--color-border);
  border-radius: var(--radius-lg); padding: 24px;
  transition: transform var(--duration-normal) var(--easing-default), box-shadow var(--duration-normal) var(--easing-default);
}
.card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.card h3 { font-size: 1.125rem; font-weight: 600; margin-bottom: 8px; }
.card p { color: var(--color-muted); font-size: 0.875rem; }

/* ===== CTA ===== */
.cta { text-align: center; }
.cta h2 { font-family: var(--font-display); font-size: 2.25rem; font-weight: 700; margin-bottom: 24px; }

/* ===== Footer ===== */
.footer { text-align: center; padding: 32px; color: var(--color-muted); font-size: 0.875rem; border-top: 1px solid var(--color-border); }

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .hero-content h1 { font-size: 2.25rem; }
  .hero-actions { flex-direction: column; align-items: center; }
  .nav-links { display: none; }
  .section { padding: 48px 16px; }
}
`;

const MAIN_JS = `// Theme interactions
document.addEventListener('DOMContentLoaded', () => {
  // Scroll reveal animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .section h2').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
`;

const USE_THIS_THEME = (name) => `# ${name} — AI Usage Guide

## Quick Start

To create a new page using this theme:

1. Read \`tokens/design-tokens.json\` for all design tokens (colors, fonts, spacing, components)
2. Reference \`pages/index.html\` for layout structure and component patterns
3. Apply tokens as CSS custom properties or Tailwind config

## Design Language

- **Tone:** Minimalist, clean, professional
- **Color strategy:** Neutral base (zinc) with vibrant accent (indigo)
- **Typography:** Inter for display and body, JetBrains Mono for code
- **Spacing:** 4px base unit, consistent scale
- **Motion:** Subtle — fade-in on scroll, hover lift on cards

## Page Structure

| Section | Description | File |
|---------|-------------|------|
| Nav | Logo + links + CTA button | pages/index.html |
| Hero | Centered headline + description + dual CTA | pages/index.html |
| Features | 3-column grid of cards | pages/index.html |
| CTA | Centered call-to-action | pages/index.html |
| Footer | Copyright | pages/index.html |

## Components

- **Button (primary):** \`tokens.components.button.primary\` — pill shape, accent color
- **Button (outline):** border only, hover darkens
- **Card:** surface background, subtle border, hover lift + shadow

## Framework Conversion

### Next.js + Tailwind
\`\`\`js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: { accent: '#6366f1' },
      fontFamily: { display: ['Inter', 'system-ui'] },
      borderRadius: { pill: '9999px' }
    }
  }
}
\`\`\`

### Vanilla HTML
Copy \`assets/css/styles.css\` and use CSS custom properties directly.
`;

function toSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function create(name, opts) {
  const slug = toSlug(name);
  const dir = join(process.cwd(), slug);
  const spinner = ora(`Creating theme: ${chalk.cyan(name)}`).start();

  try {
    // Create directory structure
    await mkdir(join(dir, "pages"), { recursive: true });
    await mkdir(join(dir, "assets", "css"), { recursive: true });
    await mkdir(join(dir, "assets", "js"), { recursive: true });
    await mkdir(join(dir, "assets", "fonts"), { recursive: true });
    await mkdir(join(dir, "assets", "images"), { recursive: true });
    await mkdir(join(dir, "tokens"), { recursive: true });

    // Write files
    await writeFile(join(dir, "meta.json"), META_TEMPLATE(name, slug, opts));
    await writeFile(join(dir, "tokens", "design-tokens.json"), TOKENS_TEMPLATE);
    await writeFile(join(dir, "pages", "index.html"), INDEX_HTML(name));
    await writeFile(join(dir, "assets", "css", "styles.css"), STYLES_CSS);
    await writeFile(join(dir, "assets", "js", "main.js"), MAIN_JS);
    await writeFile(join(dir, "USE-THIS-THEME.md"), USE_THIS_THEME(name));

    spinner.succeed(chalk.green(`Theme "${name}" created at ./${slug}/`));

    console.log("");
    console.log(chalk.dim("  Files created:"));
    console.log(chalk.dim("  ├── meta.json"));
    console.log(chalk.dim("  ├── tokens/design-tokens.json"));
    console.log(chalk.dim("  ├── pages/index.html"));
    console.log(chalk.dim("  ├── assets/css/styles.css"));
    console.log(chalk.dim("  ├── assets/js/main.js"));
    console.log(chalk.dim("  └── USE-THIS-THEME.md"));
    console.log("");
    console.log(chalk.cyan("  Next steps:"));
    console.log(chalk.dim(`  1. cd ${slug}`));
    console.log(chalk.dim("  2. Edit pages/index.html with your design"));
    console.log(chalk.dim("  3. Update meta.json with your info"));
    console.log(chalk.dim("  4. Run: themes-md validate"));
    console.log(chalk.dim("  5. Run: themes-md preview"));
  } catch (err) {
    spinner.fail(chalk.red(`Failed: ${err.message}`));
    process.exit(1);
  }
}
