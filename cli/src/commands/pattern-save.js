import { stat, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { homedir } from "os";
import chalk from "chalk";

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

const MATRIX_TEMPLATE = () => ({
  schema_version: "1.0",
  created_at: new Date().toISOString(),
  description:
    "Atelier Layer Brain — cross-pool design pattern memory. Each entry records what worked in a project, sourced from pools (corporate / artistic / motion). Read by AI agents during brief consolidation to suggest proven combinations.",
  patterns: [],
});

async function loadMatrix(matrixPath) {
  if (!(await exists(matrixPath))) return MATRIX_TEMPLATE();
  try {
    return JSON.parse(await readFile(matrixPath, "utf-8"));
  } catch (err) {
    console.error(chalk.red(`✗ Failed to parse matrix file: ${err.message}`));
    process.exit(1);
  }
}

function categorizePools(poolsStr) {
  const sources = { structure: null, soul: null, motion: null };
  if (!poolsStr) return sources;
  const pools = poolsStr.split(",").map((p) => p.trim()).filter(Boolean);
  for (const pool of pools) {
    if (pool.startsWith("external/")) {
      sources.structure = pool;
    } else if (
      pool.startsWith("awwwards/") ||
      pool.startsWith("codrops/") ||
      pool.startsWith("dribbble/")
    ) {
      sources.soul = pool;
    } else if (pool.startsWith("motion/")) {
      sources.motion = pool;
    }
  }
  return sources;
}

export async function patternSave(projectSlug, opts) {
  // 1. Validate required inputs
  if (!projectSlug || !projectSlug.trim()) {
    console.error(chalk.red("✗ <project-slug> is required and must be non-empty"));
    process.exit(1);
  }
  if (!opts.domain || !opts.domain.trim()) {
    console.error(chalk.red("✗ --domain is required and must be non-empty"));
    process.exit(1);
  }

  // 2. Resolve matrix path
  const matrixPath = join(homedir(), ".claude", "canavar", "remix-matrix.json");

  // 3. Load or init matrix
  const matrix = await loadMatrix(matrixPath);

  // 4. Compute pattern ID
  const domains = opts.domain.split(",").map((d) => d.trim()).filter(Boolean);
  const locale = opts.locale || "en";
  const id = `${slugify(domains[0])}-${locale}-${slugify(projectSlug)}`;

  // 5. Duplicate check
  const duplicate = matrix.patterns.some((p) => p.id === id);
  if (duplicate && !opts.force) {
    console.error(chalk.red(`✗ Pattern already exists: ${id}`));
    console.error(chalk.dim("  Use --force to overwrite"));
    process.exit(1);
  }

  // 6. Parse tokens
  let tokens = {};
  if (opts.tokens) {
    try {
      tokens = JSON.parse(opts.tokens);
    } catch {
      console.error(chalk.red(`✗ --tokens is not valid JSON: ${opts.tokens}`));
      process.exit(1);
    }
  }

  // 7. Categorize pools into sources
  const sources = categorizePools(opts.pools);

  // 8. Build entry
  const entry = {
    id,
    captured_at: new Date().toISOString(),
    domain: domains,
    locale,
    project: projectSlug,
    sources,
    tokens,
    outcome: opts.outcome || "shipped",
    feedback_score: opts.score ? parseInt(opts.score, 10) : null,
    notes: opts.notes || "",
  };

  // 9. Append (replace if force)
  if (duplicate && opts.force) {
    const idx = matrix.patterns.findIndex((p) => p.id === id);
    matrix.patterns[idx] = entry;
  } else {
    matrix.patterns.push(entry);
  }

  // 10. Write matrix
  try {
    await writeFile(matrixPath, JSON.stringify(matrix, null, 2), "utf-8");
  } catch (err) {
    console.error(chalk.red(`✗ Failed to write matrix file: ${err.message}`));
    process.exit(1);
  }

  // 11. Output
  console.log(chalk.green(`✓ Pattern saved: ${id}`));
  console.log(
    chalk.dim(
      `  Matrix: ~/.claude/canavar/remix-matrix.json (${matrix.patterns.length} total patterns)`
    )
  );
  if (!opts.score) {
    console.log(chalk.yellow("  Tip: add --score 1-10 to feed pattern matching"));
  }
}
