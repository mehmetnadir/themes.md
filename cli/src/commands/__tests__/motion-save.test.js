import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { execFile } from "child_process";
import { promisify } from "util";
import { mkdtemp, rm, mkdir, writeFile, readFile, readdir } from "fs/promises";
import { tmpdir } from "os";
import { join, resolve, dirname } from "path";
import { fileURLToPath } from "url";

const exec = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI = resolve(__dirname, "../../index.js");

describe("motion-save command", () => {
  let workDir;

  beforeEach(async () => {
    workDir = await mkdtemp(join(tmpdir(), "motion-save-test-"));
    // book/ dir satisfies findRepoRoot walk-up
    await mkdir(join(workDir, "book"), { recursive: true });
    await writeFile(join(workDir, "input.html"), "<html><body>test</body></html>");
  });

  afterEach(async () => {
    await rm(workDir, { recursive: true, force: true });
  });

  it("captures HTML to motion/captures/ with valid meta.json", async () => {
    const { stdout } = await exec(
      "node",
      [
        CLI,
        "motion-save",
        "input.html",
        "--project", "test-proj",
        "--scene", "hero-scene",
        "--effect", "blob",
        "--tags", "test,demo",
      ],
      { cwd: workDir }
    );

    expect(stdout).toMatch(/Captured/);

    const capturesDir = join(workDir, "motion", "captures");
    const captures = await readdir(capturesDir);
    const htmlFile = captures.find((f) => f.endsWith(".html"));
    const metaFile = captures.find((f) => f.endsWith(".meta.json"));

    expect(htmlFile).toBeDefined();
    expect(metaFile).toBeDefined();
    expect(htmlFile).toMatch(/^\d{4}-\d{2}-\d{2}-test-proj-hero-scene\.html$/);

    const meta = JSON.parse(
      await readFile(join(capturesDir, metaFile), "utf-8")
    );
    expect(meta.schema_version).toBe("1.0");
    expect(meta.project).toBe("test-proj");
    expect(meta.scene).toBe("hero-scene");
    expect(meta.effect_type).toBe("blob");
    expect(meta.tags).toEqual(["test", "demo"]);
    expect(meta.size_bytes).toBeGreaterThan(0);
    expect(meta.captured_at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it("fails when input file does not exist", async () => {
    await expect(
      exec(
        "node",
        [CLI, "motion-save", "missing.html", "--project", "test", "--scene", "x"],
        { cwd: workDir }
      )
    ).rejects.toMatchObject({ code: 1 });
  });

  it("fails on duplicate ID without --force", async () => {
    const args = [
      "motion-save", "input.html",
      "--project", "test",
      "--scene", "dup",
    ];
    await exec("node", [CLI, ...args], { cwd: workDir });
    await expect(
      exec("node", [CLI, ...args], { cwd: workDir })
    ).rejects.toMatchObject({ code: 1 });
  });

  it("overwrites with --force flag", async () => {
    const args = [
      "motion-save", "input.html",
      "--project", "test",
      "--scene", "force",
    ];
    await exec("node", [CLI, ...args], { cwd: workDir });
    const result = await exec("node", [CLI, ...args, "--force"], { cwd: workDir });
    expect(result.stdout).toMatch(/Captured/);
  });
});
