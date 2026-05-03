import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import path from "path";

// Fix HOME to a predictable temp dir before module import
const MOCKED_HOME = "/tmp/od-watch-test-home";
process.env.HOME = MOCKED_HOME;

const expectedPidDir = path.resolve(MOCKED_HOME, ".themes-md");
const expectedPidFile = path.join(expectedPidDir, "od-watch.pid");

vi.mock("fs", () => ({
  existsSync: vi.fn(),
}));

vi.mock("fs/promises", () => ({
  writeFile: vi.fn().mockResolvedValue(undefined),
  mkdir: vi.fn().mockResolvedValue(undefined),
  readFile: vi.fn(),
  rm: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("child_process", () => ({
  spawn: vi.fn(),
}));

// Import AFTER mocks
const { odWatch } = await import("../od-watch.js");

describe("odWatch", () => {
  let logSpy;

  beforeEach(() => {
    vi.resetAllMocks();
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("status: logs 'not running' when no PID file exists", async () => {
    const { existsSync } = await import("fs");
    existsSync.mockReturnValue(false);

    await odWatch("status");

    expect(existsSync).toHaveBeenCalledWith(expectedPidFile);
    const allCalls = logSpy.mock.calls.flat().join(" ");
    expect(allCalls).toMatch(/not running/i);
  });

  it("stop: logs 'not running' when no PID file exists", async () => {
    const { existsSync } = await import("fs");
    existsSync.mockReturnValue(false);

    // process.exit is called — mock it to prevent actual exit
    const exitSpy = vi.spyOn(process, "exit").mockImplementation((_code) => {
      throw new Error("process.exit:" + _code);
    });

    try {
      await odWatch("stop");
    } catch (e) {
      expect(e.message).toBe("process.exit:0");
    }

    const allCalls = logSpy.mock.calls.flat().join(" ");
    expect(allCalls).toMatch(/not running/i);
    exitSpy.mockRestore();
  });

  it("start: spawns watcher, writes PID file", async () => {
    const { existsSync } = await import("fs");
    existsSync.mockReturnValue(false);

    const { spawn } = await import("child_process");
    const mockChild = { pid: 12345, unref: vi.fn() };
    spawn.mockReturnValue(mockChild);

    const { writeFile, mkdir } = await import("fs/promises");

    await odWatch("start");

    expect(spawn).toHaveBeenCalledWith(
      "node",
      [expect.stringContaining("watcher.js")],
      expect.objectContaining({ detached: true, stdio: "ignore" })
    );
    expect(mockChild.unref).toHaveBeenCalledTimes(1);
    expect(mkdir).toHaveBeenCalledWith(expectedPidDir, { recursive: true });
    expect(writeFile).toHaveBeenCalledWith(expectedPidFile, "12345");
    const allCalls = logSpy.mock.calls.flat().join(" ");
    expect(allCalls).toMatch(/started pid 12345/i);
  });
});
