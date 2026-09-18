import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { findWorkspaceRoot, loadConfig, saveConfig } from "../src/config.js";

describe("config", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "tools-workspace-test-"));
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
  });

  describe("findWorkspaceRoot", () => {
    it("finds workspace root by pnpm-workspace.yaml", () => {
      writeFileSync(join(tempDir, "pnpm-workspace.yaml"), "packages:\n  - apps/*\n", "utf-8");
      expect(findWorkspaceRoot(tempDir)).toBe(tempDir);
    });

    it("throws when not in a workspace", () => {
      expect(() => findWorkspaceRoot(tempDir)).toThrow(/no pnpm-workspace.yaml found/i);
    });
  });

  describe("loadConfig / saveConfig", () => {
    it("round-trips config to file", () => {
      const rootDir = tempDir;
      saveConfig(rootDir, { "dev.namespace": "test", count: 42 });
      const config = loadConfig(rootDir);
      expect(config["dev.namespace"]).toBe("test");
      expect(config.count).toBe(42);
    });

    it("returns empty config when file does not exist", () => {
      const config = loadConfig(tempDir);
      expect(config).toEqual({});
    });
  });
});
