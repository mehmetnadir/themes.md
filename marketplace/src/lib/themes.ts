// ===== TYPES =====

export interface ThemeMeta {
  name: string;
  slug: string;
  source: string;
  description: string;
  category: ThemeCategory;
  industry: ThemeIndustry;
  stack: ThemeStack;
  style: string[];
  fonts: { display: string; accent?: string; mono?: string };
  colors: { primary: string; accent: string; bg: string; [key: string]: string };
  radius: { [key: string]: string };
  entrypoint: string;
  pages: string[];
  video?: string;
  price: number;
  credits: number;
  status: "free" | "premium" | "coming-soon";
  version: string;
  createdAt: string;
}

export type ThemeCategory =
  | "landing"
  | "pricing"
  | "dashboard"
  | "portfolio"
  | "blog"
  | "about"
  | "docs"
  | "e-commerce"
  | "changelog"
  | "404";

export type ThemeIndustry =
  | "saas"
  | "ai"
  | "productivity"
  | "finance"
  | "e-commerce"
  | "creative"
  | "education"
  | "health"
  | "developer-tools"
  | "marketing"
  | "social"
  | "other";

export type ThemeStack =
  | "nextjs"
  | "webflow"
  | "framer"
  | "astro"
  | "wordpress"
  | "svelte"
  | "vue"
  | "html"
  | "other";

// ===== FILTER CONFIG =====

export const CATEGORIES: { value: ThemeCategory | "all"; label: string; count?: number }[] = [
  { value: "all", label: "All" },
  { value: "landing", label: "Landing" },
  { value: "pricing", label: "Pricing" },
  { value: "dashboard", label: "Dashboard" },
  { value: "portfolio", label: "Portfolio" },
  { value: "blog", label: "Blog" },
  { value: "about", label: "About" },
  { value: "docs", label: "Docs" },
  { value: "e-commerce", label: "E-Commerce" },
  { value: "changelog", label: "Changelog" },
  { value: "404", label: "404" },
];

export const INDUSTRIES: { value: ThemeIndustry | "all"; label: string }[] = [
  { value: "all", label: "All Industries" },
  { value: "saas", label: "SaaS" },
  { value: "ai", label: "AI" },
  { value: "productivity", label: "Productivity" },
  { value: "finance", label: "Finance" },
  { value: "e-commerce", label: "E-Commerce" },
  { value: "creative", label: "Creative" },
  { value: "education", label: "Education" },
  { value: "health", label: "Health" },
  { value: "developer-tools", label: "Dev Tools" },
  { value: "marketing", label: "Marketing" },
];

export const STACKS: { value: ThemeStack | "all"; label: string }[] = [
  { value: "all", label: "All Stacks" },
  { value: "nextjs", label: "Next.js" },
  { value: "webflow", label: "Webflow" },
  { value: "framer", label: "Framer" },
  { value: "astro", label: "Astro" },
  { value: "wordpress", label: "WordPress" },
  { value: "html", label: "HTML/CSS" },
];

export const STYLES: { value: string; label: string }[] = [
  { value: "all", label: "All Styles" },
  { value: "dark-mode", label: "Dark Mode" },
  { value: "minimalist", label: "Minimalist" },
  { value: "glassmorphism", label: "Glassmorphism" },
  { value: "bold-typography", label: "Bold Typography" },
  { value: "gradient", label: "Gradients" },
  { value: "brutalist", label: "Brutalist" },
  { value: "editorial", label: "Editorial" },
  { value: "bento", label: "Bento Grid" },
  { value: "animated", label: "Animated" },
  { value: "high-contrast", label: "High Contrast" },
];

// ===== THEME DATA =====

export const THEMES: ThemeMeta[] = [
  {
    name: "SaveDay Bold Knowledge",
    slug: "save-day",
    source: "https://www.save.day",
    description:
      "Bold & clean bookmark manager. High contrast black/white with signature gold accent, ultra-bold Inter Display typography, super-pill buttons.",
    category: "landing",
    industry: "productivity",
    stack: "webflow",
    style: ["dark-sections", "bold-typography", "gold-accent", "high-contrast"],
    fonts: { display: "Inter Display", accent: "Phudu", mono: "Inconsolata" },
    colors: { primary: "#0D0D0D", accent: "#FBDA5F", bg: "#FCFCFC" },
    radius: { pill: "160px", card: "32px" },
    entrypoint: "www.save.day/index.html",
    pages: ["index.html", "pricing.html", "about.html", "blog.html"],
    video: "/videos/save-day/preview.webm",
    price: 0,
    credits: 0,
    status: "free",
    version: "1.0.0",
    createdAt: "2026-03-25",
  },
  {
    name: "Optimus Modern Platform",
    slug: "optimus",
    source: "https://v0-optimus-delta.vercel.app",
    description:
      "Dark, cinematic SaaS platform landing. Animated text effects, gradient orbs, bento grid features, enterprise trust bar. Next.js + Vercel aesthetic.",
    category: "landing",
    industry: "developer-tools",
    stack: "nextjs",
    style: ["dark-mode", "animated", "gradient", "bento"],
    fonts: { display: "Geist Sans", mono: "Geist Mono" },
    colors: { primary: "#ffffff", accent: "#8b5cf6", bg: "#000000" },
    radius: { pill: "9999px", card: "16px" },
    entrypoint: "v0-optimus-delta.vercel.app/index.html",
    pages: ["index.html"],
    video: "/videos/optimus/preview.webm",
    price: 0,
    credits: 0,
    status: "free",
    version: "1.0.0",
    createdAt: "2026-03-25",
  },
  {
    name: "Portal Clean SaaS",
    slug: "portal-clean-saas",
    source: "https://useportal.net",
    description:
      "Illustrated hero with gradient sky, minimal content sections. Apple-inspired precision with glassmorphism cards and iOS blue accent.",
    category: "landing",
    industry: "saas",
    stack: "framer",
    style: ["gradient", "glassmorphism", "minimalist", "animated"],
    fonts: { display: "Perfectly Nineties", mono: "IBM Plex Mono" },
    colors: { primary: "#000000", accent: "#007AFF", bg: "#F7F7F7" },
    radius: { pill: "50px", card: "24px" },
    entrypoint: "index.html",
    pages: ["index.html"],
    price: 0,
    credits: 0,
    status: "coming-soon",
    version: "0.1.0",
    createdAt: "2026-03-25",
  },
  {
    name: "Minimal SaaS",
    slug: "minimal-saas",
    source: "#",
    description:
      "Clean, minimalist design for modern SaaS. Focus on usability and clarity with a light, airy feel and soft indigo accent.",
    category: "landing",
    industry: "saas",
    stack: "nextjs",
    style: ["minimalist", "clean", "light-mode", "soft-shadows"],
    fonts: { display: "Inter", mono: "JetBrains Mono" },
    colors: { primary: "#18181b", accent: "#6366f1", bg: "#ffffff" },
    radius: { pill: "9999px", card: "12px" },
    entrypoint: "index.html",
    pages: ["index.html", "features.html", "pricing.html"],
    price: 0,
    credits: 0,
    status: "coming-soon",
    version: "0.1.0",
    createdAt: "2026-04-01",
  },
  {
    name: "Neo Brutalist",
    slug: "neo-brutalist",
    source: "#",
    description:
      "Bold, raw, unapologetic design with strong typography and geometric shapes. No border-radius, sharp edges, neon accents.",
    category: "portfolio",
    industry: "creative",
    stack: "nextjs",
    style: ["brutalist", "bold-colors", "geometric", "no-radius"],
    fonts: { display: "Space Grotesk", mono: "Space Mono" },
    colors: { primary: "#FF005C", accent: "#00FFC0", bg: "#F8F8F8" },
    radius: { pill: "4px", card: "0px" },
    entrypoint: "index.html",
    pages: ["index.html", "work.html", "about.html"],
    price: 5,
    credits: 5,
    status: "coming-soon",
    version: "0.1.0",
    createdAt: "2026-04-15",
  },
  {
    name: "Dark Dashboard",
    slug: "dark-dashboard",
    source: "#",
    description:
      "Linear/Raycast-inspired dark dashboard with sidebar nav, data tables, charts, and command palette. Deep blacks with blue accent.",
    category: "dashboard",
    industry: "developer-tools",
    stack: "nextjs",
    style: ["dark-mode", "data-dense", "sidebar-nav", "command-palette"],
    fonts: { display: "Inter", mono: "JetBrains Mono" },
    colors: { primary: "#ffffff", accent: "#3B82F6", bg: "#09090b" },
    radius: { pill: "8px", card: "8px" },
    entrypoint: "index.html",
    pages: ["index.html", "settings.html"],
    price: 5,
    credits: 5,
    status: "coming-soon",
    version: "0.1.0",
    createdAt: "2026-04-20",
  },
  {
    name: "Editorial Blog",
    slug: "editorial-blog",
    source: "#",
    description:
      "Premium editorial aesthetic with serif typography, generous whitespace, and asymmetric layouts. Magazine-quality reading experience.",
    category: "blog",
    industry: "creative",
    stack: "astro",
    style: ["editorial", "serif", "whitespace", "asymmetric"],
    fonts: { display: "Playfair Display", accent: "Cormorant Garamond" },
    colors: { primary: "#121212", accent: "#C16E5A", bg: "#F9F9F7" },
    radius: { pill: "0px", card: "0px" },
    entrypoint: "index.html",
    pages: ["index.html", "post.html"],
    price: 5,
    credits: 5,
    status: "coming-soon",
    version: "0.1.0",
    createdAt: "2026-05-01",
  },
];

// ===== HELPERS =====

export function getAllThemes(): ThemeMeta[] {
  return THEMES;
}

export function getThemeBySlug(slug: string): ThemeMeta | undefined {
  return THEMES.find((theme) => theme.slug === slug);
}

export function getThemesByCategory(category: string): ThemeMeta[] {
  if (category === "all") return THEMES;
  return THEMES.filter((t) => t.category === category);
}

export function getThemesByIndustry(industry: string): ThemeMeta[] {
  if (industry === "all") return THEMES;
  return THEMES.filter((t) => t.industry === industry);
}

export function getThemesByStack(stack: string): ThemeMeta[] {
  if (stack === "all") return THEMES;
  return THEMES.filter((t) => t.stack === stack);
}

export function getThemesByStyle(style: string): ThemeMeta[] {
  if (style === "all") return THEMES;
  return THEMES.filter((t) => t.style.includes(style));
}

export function filterThemes(filters: {
  category?: string;
  industry?: string;
  stack?: string;
  style?: string;
  search?: string;
}): ThemeMeta[] {
  return THEMES.filter((t) => {
    if (filters.category && filters.category !== "all" && t.category !== filters.category) return false;
    if (filters.industry && filters.industry !== "all" && t.industry !== filters.industry) return false;
    if (filters.stack && filters.stack !== "all" && t.stack !== filters.stack) return false;
    if (filters.style && filters.style !== "all" && !t.style.includes(filters.style)) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.style.some((s) => s.includes(q)) ||
        t.industry.includes(q)
      );
    }
    return true;
  });
}
