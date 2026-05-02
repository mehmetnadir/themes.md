import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { execFile } from "child_process";
import { promisify } from "util";
import { mkdtemp, rm, mkdir, readFile } from "fs/promises";
import { tmpdir } from "os";
import { join, resolve, dirname } from "path";
import { fileURLToPath } from "url";

const exec = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI = resolve(__dirname, "../../index.js");

// pattern-save writes to <HOME>/.claude/canavar/remix-matrix.json
// Use HOME override per test so tests never pollute the real matrix.

describe("pattern-save command", () => {
  let fakeHome;

  beforeEach(async () => {
    fakeHome = await mkdtemp(join(tmpdir(), "pattern-save-test-"));
    // pattern-save calls writeFile but NOT mkdir — pre-create the dir
    await mkdir(join(fakeHome, ".claude", "canavar"), { recursive: true });
  });

  afterEach(async () => {
    await rm(fakeHome, { recursive: true, force: true });
  });

  const run = (args, cwd = fakeHome) =>
    exec("node", [CLI, ...args], {
      cwd,
      env: { ...process.env, HOME: fakeHome },
    });

  const matrixPath = () =>
    join(fakeHome, ".claude", "canavar", "remix-matrix.json");

  it("happy path: creates matrix file with correct schema and pattern fields", async () => {
    const { stdout } = await run([
      "pattern-save", "my-project",
      "--domain", "saas,fintech",
      "--locale", "tr",
      "--tokens", '{"primary":"#6366f1"}',
      "--outcome", "shipped",
      "--score", "8",
    ]);

    expect(stdout).toMatch(/Pattern saved/);

    const matrix = JSON.parse(await readFile(matrixPath(), "utf-8"));
    expect(matrix.schema_version).toBe("1.0");
    expect(Array.isArray(matrix.patterns)).toBe(true);
    expect(matrix.patterns).toHaveLength(1);

    const p = matrix.patterns[0];
    // ID: slugify(domains[0])-locale-slugify(project)
    expect(p.id).toBe("saas-tr-my-project");
    expect(p.project).toBe("my-project");
    expect(p.locale).toBe("tr");
    expect(p.domain).toEqual(["saas", "fintech"]);
    expect(p.outcome).toBe("shipped");
    expect(p.feedback_score).toBe(8);
    expect(p.tokens).toEqual({ primary: "#6366f1" });
    expect(p.captured_at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it("fails when --domain is missing", async () => {
    await expect(
      run(["pattern-save", "my-project"])
    ).rejects.toMatchObject({ code: 1 });

    // Matrix file must NOT have been created with a broken entry
    let fileExists = true;
    try {
      await readFile(matrixPath(), "utf-8");
    } catch {
      fileExists = false;
    }
    // Either no file or empty patterns — no partial write
    if (fileExists) {
      const matrix = JSON.parse(await readFile(matrixPath(), "utf-8"));
      expect(matrix.patterns).toHaveLength(0);
    }
  });

  it("pool prefix auto-routing: external→structure, motion→motion, awwwards→soul", async () => {
    await run([
      "pattern-save", "pool-test",
      "--domain", "ecom",
      "--pools", "external/stripe,motion/abc-123,awwwards/foo",
    ]);

    const matrix = JSON.parse(await readFile(matrixPath(), "utf-8"));
    const p = matrix.patterns[0];
    expect(p.sources.structure).toBe("external/stripe");
    expect(p.sources.motion).toBe("motion/abc-123");
    expect(p.sources.soul).toBe("awwwards/foo");
  });

  it("duplicate ID without --force exits non-zero, matrix still has 1 entry", async () => {
    const args = ["pattern-save", "dup-proj", "--domain", "saas"];
    await run(args);
    await expect(run(args)).rejects.toMatchObject({ code: 1 });

    const matrix = JSON.parse(await readFile(matrixPath(), "utf-8"));
    expect(matrix.patterns).toHaveLength(1);
  });
});
