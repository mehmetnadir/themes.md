// OD artifacts → themes.md motion/captures/ köprü.
// chokidar yeni .od/artifacts/<slug>/index.html'i izler ve themes-md motion-save'i tetikler.

import chokidar from "chokidar";
import { execFile } from "child_process";
import { promisify } from "util";
import { resolve, basename, dirname } from "path";
import { existsSync } from "fs";
import { fileURLToPath } from "url";

const exec = promisify(execFile);

const OD_REPO_DEFAULT = resolve(process.env.HOME || "", "01dev/open-design");
const THEMES_MD_DEFAULT = resolve(process.env.HOME || "", "01dev/themes.md");

export function startWatcher({
  odRepo = OD_REPO_DEFAULT,
  themesMd = THEMES_MD_DEFAULT,
  project = "open-design",
} = {}) {
  const artifactsDir = resolve(odRepo, ".od", "artifacts");
  const cliPath = resolve(themesMd, "cli", "src", "index.js");

  if (!existsSync(cliPath)) {
    throw new Error(`[od-watch] themes-md CLI not found: ${cliPath}`);
  }

  console.log(`[od-watch] watching ${artifactsDir}/*/index.html`);
  console.log(`[od-watch] cli: ${cliPath}`);

  const watcher = chokidar.watch(`${artifactsDir}/*/index.html`, {
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 1500, pollInterval: 200 },
  });

  watcher.on("add", async (path) => {
    const slug = basename(dirname(path));
    console.log(`[od-watch] capture detected: ${slug}`);
    try {
      const { stdout, stderr } = await exec("node", [
        cliPath,
        "motion-save",
        path,
        "--project", project,
        "--scene", slug,
        "--effect", "od-prototype",
        "--tags", "open-design,prototype,auto",
        "--notes", `Auto-captured from Open Design at ${new Date().toISOString()}`,
      ]);
      if (stdout) console.log(`[od-watch] ${stdout.trim()}`);
      if (stderr) console.error(`[od-watch] stderr: ${stderr.trim()}`);
      console.log(`[od-watch] saved: ${slug}`);
    } catch (e) {
      console.error(`[od-watch] motion-save failed for ${slug}:`, e.message);
    }
  });

  watcher.on("error", (err) => console.error("[od-watch] watcher error:", err));

  return {
    stop: async () => {
      await watcher.close();
      console.log("[od-watch] stopped");
    },
  };
}

// CLI entry: node watcher.js
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let instance;
  try {
    instance = startWatcher();
  } catch (err) {
    console.error(`[od-watch] failed to start: ${err.message}`);
    process.exit(1);
  }
  process.on("SIGINT", async () => {
    if (instance) await instance.stop();
    process.exit(0);
  });
}
