import { stat } from "fs/promises";
import { join, resolve } from "path";
import { execSync } from "child_process";
import chalk from "chalk";
import ora from "ora";

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

export async function generatePreview(path, opts) {
  const dir = resolve(path || ".");
  const meta = JSON.parse(await (await import("fs/promises")).readFile(join(dir, "meta.json"), "utf-8"));
  const entrypoint = join(dir, meta.entrypoint);

  if (!await exists(entrypoint)) {
    console.log(chalk.red(`Entrypoint not found: ${meta.entrypoint}`));
    process.exit(1);
  }

  const fileUrl = `file://${entrypoint}`;

  // Screenshot
  if (opts.screenshot !== false) {
    const spinner = ora("Generating screenshots...").start();
    try {
      const screenshotScript = `
        const { chromium } = require('playwright');
        (async () => {
          const browser = await chromium.launch({ headless: true });
          // Desktop
          let page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
          await page.goto('${fileUrl}', { waitUntil: 'networkidle', timeout: 15000 });
          await page.waitForTimeout(1500);
          await page.screenshot({ path: '${join(dir, "thumbnail.webp")}', type: 'png' });
          // Mobile
          page = await browser.newPage({ viewport: { width: 390, height: 844 } });
          await page.goto('${fileUrl}', { waitUntil: 'networkidle', timeout: 15000 });
          await page.waitForTimeout(1000);
          await page.screenshot({ path: '${join(dir, "thumbnail-mobile.webp")}', type: 'png' });
          await browser.close();
        })();
      `;
      execSync(`node -e "${screenshotScript.replace(/"/g, '\\"').replace(/\n/g, " ")}"`, { timeout: 30000 });
      spinner.succeed(chalk.green("Screenshots generated: thumbnail.webp, thumbnail-mobile.webp"));
    } catch (err) {
      spinner.fail(chalk.yellow("Screenshot failed — ensure Playwright is installed (npx playwright install chromium)"));
    }
  }

  // Video
  if (opts.video !== false) {
    const spinner = ora("Recording scroll video...").start();
    try {
      const videoScript = `
        const { chromium } = require('playwright');
        (async () => {
          const browser = await chromium.launch({ headless: true });
          const context = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            recordVideo: { dir: '${dir}', size: { width: 1440, height: 900 } }
          });
          const page = await context.newPage();
          await page.goto('${fileUrl}', { waitUntil: 'networkidle', timeout: 15000 });
          await page.waitForTimeout(2000);
          await page.evaluate(async () => {
            const maxScroll = Math.min(document.documentElement.scrollHeight, window.innerHeight * 4);
            for (let pos = 0; pos < maxScroll; pos += 2) {
              window.scrollTo(0, pos);
              await new Promise(r => setTimeout(r, 16));
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            await new Promise(r => setTimeout(r, 1500));
          });
          const videoPath = await page.video().path();
          await context.close();
          await browser.close();
          // Rename to preview.webm
          require('fs').renameSync(videoPath, '${join(dir, "preview.webm")}');
        })();
      `;
      execSync(`node -e "${videoScript.replace(/"/g, '\\"').replace(/\n/g, " ")}"`, { timeout: 60000 });

      // Optimize with ffmpeg if available
      try {
        const rawSize = (await stat(join(dir, "preview.webm"))).size;
        if (rawSize > 1024 * 1024) { // > 1MB, optimize
          execSync(`ffmpeg -i "${join(dir, "preview.webm")}" -c:v libvpx-vp9 -b:v 400k -an -t 8 "${join(dir, "preview-opt.webm")}" -y 2>/dev/null`);
          execSync(`mv "${join(dir, "preview-opt.webm")}" "${join(dir, "preview.webm")}"`);
        }
      } catch {} // ffmpeg not available, use raw

      spinner.succeed(chalk.green("Video recorded: preview.webm"));
    } catch (err) {
      spinner.fail(chalk.yellow("Video recording failed — ensure Playwright is installed"));
    }
  }

  console.log(chalk.cyan("\nPreview files ready for gallery upload."));
}
