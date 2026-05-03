import chalk from "chalk";
import { spawn } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { readFile, writeFile, mkdir, rm } from "fs/promises";
import { existsSync } from "fs";

const PID_FILE = resolve(process.env.HOME || "", ".themes-md", "od-watch.pid");
const WATCHER_SCRIPT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..", "..", "..", "integrations", "open-design", "watcher.js"
);

export async function odWatch(action) {
  switch (action) {
    case "start": {
      if (existsSync(PID_FILE)) {
        const pid = (await readFile(PID_FILE, "utf8")).trim();
        console.log(chalk.yellow(`[od-watch] already running pid ${pid}`));
        process.exit(0);
      }
      console.log(chalk.dim(`[od-watch] starting ${WATCHER_SCRIPT}`));
      const child = spawn("node", [WATCHER_SCRIPT], {
        detached: true,
        stdio: "ignore",
      });
      child.unref();
      await mkdir(dirname(PID_FILE), { recursive: true });
      await writeFile(PID_FILE, String(child.pid));
      console.log(chalk.green(`✓ od-watch started pid ${child.pid}`));
      break;
    }
    case "stop": {
      if (!existsSync(PID_FILE)) {
        console.log(chalk.yellow("[od-watch] not running"));
        process.exit(0);
      }
      const pid = parseInt((await readFile(PID_FILE, "utf8")).trim(), 10);
      try {
        process.kill(pid, "SIGTERM");
        await rm(PID_FILE);
        console.log(chalk.green(`✓ od-watch stopped (pid ${pid})`));
      } catch (err) {
        if (err.code === "ESRCH") {
          console.log(chalk.yellow(`[od-watch] pid ${pid} not found, removing stale PID file`));
          await rm(PID_FILE, { force: true });
        } else {
          console.error(chalk.red(`✗ failed to stop: ${err.message}`));
          process.exit(1);
        }
      }
      break;
    }
    case "status": {
      if (!existsSync(PID_FILE)) {
        console.log(chalk.yellow("[od-watch] not running"));
        return;
      }
      const pid = parseInt((await readFile(PID_FILE, "utf8")).trim(), 10);
      try {
        process.kill(pid, 0);
        console.log(chalk.green(`✓ od-watch running pid ${pid}`));
      } catch {
        console.log(chalk.yellow(`[od-watch] not running (stale pid ${pid})`));
      }
      break;
    }
    default: {
      console.error(chalk.red(`✗ unknown action: ${action}. Use start|stop|status`));
      process.exit(1);
    }
  }
}
