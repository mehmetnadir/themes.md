import { readFile, stat, readdir } from "fs/promises";
import { join, resolve } from "path";
import chalk from "chalk";

const REQUIRED_FILES = ["meta.json", "USE-THIS-THEME.md"];
const REQUIRED_DIRS = ["tokens"];
const REQUIRED_META_FIELDS = ["name", "slug", "version", "description", "category", "industry", "stack", "fonts", "colors", "pages", "entrypoint", "status"];
const VALID_CATEGORIES = ["landing", "pricing", "dashboard", "portfolio", "blog", "about", "docs", "e-commerce", "changelog", "404"];
const VALID_INDUSTRIES = ["saas", "ai", "productivity", "finance", "e-commerce", "creative", "education", "health", "developer-tools", "marketing", "social", "other"];
const VALID_STACKS = ["nextjs", "webflow", "framer", "astro", "wordpress", "svelte", "vue", "html", "other"];
const VALID_STATUSES = ["free", "premium", "coming-soon"];
const MAX_PACKAGE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

async function dirSize(dir) {
  let total = 0;
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  for (const entry of entries) {
    if (entry.isFile()) {
      const s = await stat(join(entry.parentPath || dir, entry.name));
      total += s.size;
    }
  }
  return total;
}

export async function validate(path, opts) {
  const dir = resolve(path || ".");
  const results = { pass: 0, fail: 0, warn: 0, messages: [] };

  function pass(msg) { results.pass++; results.messages.push({ type: "pass", msg }); }
  function fail(msg) { results.fail++; results.messages.push({ type: "fail", msg }); }
  function warn(msg) { results.warn++; results.messages.push({ type: "warn", msg }); }

  console.log(chalk.bold(`\nValidating theme: ${chalk.cyan(dir)}\n`));

  // 1. Required files
  for (const f of REQUIRED_FILES) {
    if (await exists(join(dir, f))) pass(`${f} exists`);
    else fail(`${f} is missing`);
  }

  // 2. Required directories
  for (const d of REQUIRED_DIRS) {
    if (await exists(join(dir, d))) pass(`${d}/ directory exists`);
    else fail(`${d}/ directory is missing`);
  }

  // 3. design-tokens.json
  const tokensPath = join(dir, "tokens", "design-tokens.json");
  if (await exists(tokensPath)) {
    try {
      const tokens = JSON.parse(await readFile(tokensPath, "utf-8"));
      pass("design-tokens.json is valid JSON");
      if (tokens.colors?.semantic) pass("tokens.colors.semantic defined");
      else fail("tokens.colors.semantic is missing");
      if (tokens.typography?.fontFamilies) pass("tokens.typography.fontFamilies defined");
      else fail("tokens.typography.fontFamilies is missing");
      if (tokens.components && Object.keys(tokens.components).length > 0) pass("tokens.components has entries");
      else warn("tokens.components is empty — add component tokens for better AI compatibility");
    } catch (e) {
      fail(`design-tokens.json parse error: ${e.message}`);
    }
  } else {
    fail("tokens/design-tokens.json is missing");
  }

  // 4. meta.json validation
  const metaPath = join(dir, "meta.json");
  if (await exists(metaPath)) {
    try {
      const meta = JSON.parse(await readFile(metaPath, "utf-8"));
      pass("meta.json is valid JSON");

      for (const field of REQUIRED_META_FIELDS) {
        if (meta[field] !== undefined && meta[field] !== null && meta[field] !== "") pass(`meta.${field} is set`);
        else fail(`meta.${field} is missing or empty`);
      }

      if (meta.category && VALID_CATEGORIES.includes(meta.category)) pass(`meta.category "${meta.category}" is valid`);
      else if (meta.category) fail(`meta.category "${meta.category}" is not a valid category`);

      if (meta.industry && VALID_INDUSTRIES.includes(meta.industry)) pass(`meta.industry "${meta.industry}" is valid`);
      else if (meta.industry) fail(`meta.industry "${meta.industry}" is not a valid industry`);

      if (meta.stack && VALID_STACKS.includes(meta.stack)) pass(`meta.stack "${meta.stack}" is valid`);
      else if (meta.stack) fail(`meta.stack "${meta.stack}" is not a valid stack`);

      if (meta.status && VALID_STATUSES.includes(meta.status)) pass(`meta.status "${meta.status}" is valid`);
      else if (meta.status) fail(`meta.status "${meta.status}" is not a valid status`);

      if (meta.name && meta.name.length >= 2 && meta.name.length <= 60) pass("meta.name length OK");
      else warn("meta.name should be 2-60 characters");

      if (meta.description && meta.description.length >= 50 && meta.description.length <= 300) pass("meta.description length OK");
      else warn("meta.description should be 50-300 characters");

      // Check entrypoint exists
      if (meta.entrypoint) {
        if (await exists(join(dir, meta.entrypoint))) pass(`entrypoint ${meta.entrypoint} exists`);
        else fail(`entrypoint ${meta.entrypoint} does not exist`);
      }

      // Check pages exist
      if (meta.pages && Array.isArray(meta.pages)) {
        for (const page of meta.pages) {
          const pagePath = join(dir, "pages", page.file || page);
          if (await exists(pagePath)) pass(`page ${page.file || page} exists`);
          else fail(`page ${page.file || page} does not exist`);
        }
      }

      // Colors check
      if (meta.colors) {
        if (meta.colors.primary && meta.colors.accent && meta.colors.bg) pass("meta.colors has primary, accent, bg");
        else warn("meta.colors should have primary, accent, bg");
      }

      // Author check
      if (meta.author?.name) pass("meta.author.name is set");
      else warn("meta.author.name is empty — set before publishing");

    } catch (e) {
      fail(`meta.json parse error: ${e.message}`);
    }
  }

  // 5. HTML pages check
  const pagesDir = join(dir, "pages");
  if (await exists(pagesDir)) {
    const files = await readdir(pagesDir);
    const htmlFiles = files.filter(f => f.endsWith(".html"));
    if (htmlFiles.length > 0) pass(`${htmlFiles.length} HTML page(s) found`);
    else fail("No HTML pages in pages/ directory");

    for (const f of htmlFiles) {
      const content = await readFile(join(pagesDir, f), "utf-8");
      if (content.includes("<!DOCTYPE html>") || content.includes("<!doctype html>")) pass(`${f} has DOCTYPE`);
      else warn(`${f} missing DOCTYPE declaration`);
      if (content.includes("google-analytics") || content.includes("googletagmanager") || content.includes("gtag(")) {
        fail(`${f} contains analytics/tracking code — remove before publishing`);
      }
      // Check for absolute URLs to external domains
      const absoluteUrls = content.match(/(?:src|href)="https?:\/\/(?!fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr)/g);
      if (absoluteUrls && absoluteUrls.length > 0) {
        warn(`${f} has ${absoluteUrls.length} external URL(s) — ensure assets are local`);
      }
    }
  } else {
    fail("pages/ directory is missing");
  }

  // 6. Package size
  try {
    const size = await dirSize(dir);
    if (size < MAX_PACKAGE_SIZE) pass(`Package size: ${(size / 1024 / 1024).toFixed(1)}MB (< 50MB limit)`);
    else fail(`Package too large: ${(size / 1024 / 1024).toFixed(1)}MB (> 50MB limit)`);
  } catch {}

  // 7. USE-THIS-THEME.md content check
  const usePath = join(dir, "USE-THIS-THEME.md");
  if (await exists(usePath)) {
    const content = await readFile(usePath, "utf-8");
    if (content.length > 100) pass("USE-THIS-THEME.md has content");
    else warn("USE-THIS-THEME.md is too short — add usage instructions for AI agents");
    if (content.includes("design-tokens") || content.includes("tokens")) pass("USE-THIS-THEME.md references tokens");
    else warn("USE-THIS-THEME.md should reference design-tokens.json");
  }

  // Print results
  console.log(chalk.bold("Results:\n"));
  for (const r of results.messages) {
    if (r.type === "pass") console.log(chalk.green("  ✓ ") + chalk.dim(r.msg));
    else if (r.type === "fail") console.log(chalk.red("  ✗ ") + r.msg);
    else console.log(chalk.yellow("  ⚠ ") + chalk.dim(r.msg));
  }

  console.log("");
  console.log(chalk.bold("Summary: ") +
    chalk.green(`${results.pass} passed`) + ", " +
    chalk.red(`${results.fail} failed`) + ", " +
    chalk.yellow(`${results.warn} warnings`));

  if (results.fail === 0) {
    console.log(chalk.green("\n  ✓ Theme is valid and ready for publishing!\n"));
  } else {
    console.log(chalk.red(`\n  ✗ Fix ${results.fail} issue(s) before publishing.\n`));
    process.exit(1);
  }
}
