import { stat, writeFile, mkdir, copyFile, readFile } from "fs/promises";
import { join, resolve, relative, dirname } from "path";
import chalk from "chalk";

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function findRepoRoot(startDir) {
  let current = resolve(startDir);
  for (let i = 0; i < 10; i++) {
    if (await exists(join(current, "book"))) return current;
    const parent = dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return null;
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

const INDEX_TEMPLATE =
  "# Motion & Visual Capture Index\n\n" +
  "> **Atelier Layer — Pool 3 (Motion & Video Library)**\n" +
  "> Real production outputs from landing-factory, frontend-design, and Hyperframes runs. Each entry can be referenced or remixed in future briefs.\n\n" +
  "## Usage\n\n" +
  "```bash\n" +
  "themes-md motion-save <input.html> --project <slug> --scene <name> [--effect <type>] [--tags <list>]\n" +
  "```\n\n" +
  "See [README.md](./README.md) for the full pipeline spec and [`book/01-ATELIER-LAYER.md`](../book/01-ATELIER-LAYER.md) Section 4 for the Pool 3 vision.\n\n" +
  "## Captures\n\n" +
  "| Date | Project | Scene | Effect | Tags | Notes |\n" +
  "|------|---------|-------|--------|------|-------|\n";

async function updateIndex(indexPath, row) {
  let content;
  try {
    content = await readFile(indexPath, "utf-8");
  } catch (err) {
    if (err.code === "ENOENT") {
      content = INDEX_TEMPLATE;
    } else {
      throw err;
    }
  }

  const lines = content.split("\n");
  // Find separator line index (starts with |---)
  const sepIdx = lines.findIndex((l) => l.startsWith("|---"));
  if (sepIdx === -1) {
    // Append table if missing separator somehow
    content = content.trimEnd() + "\n" + row + "\n";
  } else {
    lines.splice(sepIdx + 1, 0, row);
    content = lines.join("\n");
  }

  await writeFile(indexPath, content, "utf-8");
}

export async function motionSave(inputHtml, opts) {
  // 1. Validate input file
  const inputPath = resolve(inputHtml);
  if (!(await exists(inputPath))) {
    console.error(chalk.red(`✗ Input file not found: ${inputPath}`));
    process.exit(1);
  }

  // 2. Find repo root
  const repoRoot = await findRepoRoot(process.cwd());
  if (!repoRoot) {
    console.error(
      chalk.red(
        "✗ Could not find repo root (no book/ directory found walking up from CWD)"
      )
    );
    process.exit(1);
  }

  // 3. Compute ID
  const date = new Date().toISOString().slice(0, 10);
  const slugProject = slugify(opts.project);
  const slugScene = slugify(opts.scene);
  const id = `${date}-${slugProject}-${slugScene}`.replace(/-{2,}/g, "-");

  // 4. mkdir -p motion/captures
  const capturesDir = join(repoRoot, "motion", "captures");
  try {
    await mkdir(capturesDir, { recursive: true });
  } catch (err) {
    console.error(chalk.red(`✗ Failed to create captures directory: ${err.message}`));
    process.exit(1);
  }

  // 5. Check for existing capture
  const captureHtmlPath = join(capturesDir, `${id}.html`);
  if ((await exists(captureHtmlPath)) && !opts.force) {
    console.error(
      chalk.red(`✗ Capture already exists: ${captureHtmlPath}`) +
        "\n" +
        chalk.dim("  Use --force to overwrite")
    );
    process.exit(1);
  }

  // 6. Copy input -> capture
  try {
    await copyFile(inputPath, captureHtmlPath);
  } catch (err) {
    console.error(chalk.red(`✗ Failed to copy HTML file: ${err.message}`));
    process.exit(1);
  }

  // 7. Get file size
  let fileSize;
  try {
    const s = await stat(captureHtmlPath);
    fileSize = s.size;
  } catch (err) {
    console.error(chalk.red(`✗ Failed to stat captured file: ${err.message}`));
    process.exit(1);
  }

  // 8. Compute source_file relative to repo root
  const sourceFile = relative(repoRoot, inputPath);

  // 9. Build and write meta.json
  const meta = {
    id,
    captured_at: new Date().toISOString(),
    project: opts.project,
    scene: opts.scene,
    effect_type: opts.effect || null,
    source_file: sourceFile,
    preview_path: `motion/captures/${id}.html`,
    tags: opts.tags
      ? opts.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [],
    notes: opts.notes || "",
    size_bytes: fileSize,
    schema_version: "1.0",
  };

  const metaPath = join(capturesDir, `${id}.meta.json`);
  try {
    await writeFile(metaPath, JSON.stringify(meta, null, 2), "utf-8");
  } catch (err) {
    console.error(chalk.red(`✗ Failed to write meta.json: ${err.message}`));
    process.exit(1);
  }

  // 10. Update INDEX.md
  const indexPath = join(repoRoot, "motion", "INDEX.md");
  const effectCell = opts.effect || "—";
  const tagsCell = meta.tags.length ? meta.tags.join(", ") : "—";
  const rawNotes = meta.notes;
  const notesCell = rawNotes
    ? rawNotes.length > 60
      ? rawNotes.slice(0, 57) + "..."
      : rawNotes
    : "—";
  const row = `| ${date} | ${opts.project} | ${opts.scene} | ${effectCell} | ${tagsCell} | ${notesCell} |`;

  try {
    await updateIndex(indexPath, row);
  } catch (err) {
    console.error(chalk.red(`✗ Failed to update INDEX.md: ${err.message}`));
    process.exit(1);
  }

  // 11. Console output
  console.log(chalk.green(`✓ Captured: ${id}`));
  console.log(chalk.dim(`  html  → ${relative(process.cwd(), captureHtmlPath)}`));
  console.log(chalk.dim(`  meta  → ${relative(process.cwd(), metaPath)}`));
  console.log(chalk.dim(`  index → ${relative(process.cwd(), indexPath)}`));
  if (!opts.notes) {
    console.log(
      chalk.yellow("  Tip: add --notes to document this capture for future remixes")
    );
  }
}
