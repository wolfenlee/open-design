import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const WORKSPACE_MARKER = "pnpm-workspace.yaml";
const CONFIG_FILE = ".od-config.json";
const GLOBAL_CONFIG_DIR = path.join(process.env.HOME ?? "~", ".config", "open-design");

export interface WorkspaceConfig {
  [key: string]: string | number | boolean | null;
}

export function findWorkspaceRoot(startDir: string = process.cwd()): string {
  let dir = startDir;
  while (dir !== path.dirname(dir)) {
    if (existsSync(path.join(dir, WORKSPACE_MARKER))) return dir;
    dir = path.dirname(dir);
  }
  throw new Error("Not inside an Open Design workspace (no pnpm-workspace.yaml found)");
}

export function loadConfig(rootDir: string, global = false): WorkspaceConfig {
  const configPath = global ? getGlobalConfigPath() : getLocalConfigPath(rootDir);
  if (!existsSync(configPath)) return {};
  return JSON.parse(readFileSync(configPath, "utf-8"));
}

export function saveConfig(rootDir: string, config: WorkspaceConfig, global = false): void {
  const configPath = global ? getGlobalConfigPath() : getLocalConfigPath(rootDir);
  const dir = path.dirname(configPath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n", "utf-8");
}

export function getLocalConfigPath(rootDir: string): string {
  return path.join(rootDir, CONFIG_FILE);
}

export function getGlobalConfigPath(): string {
  return path.join(GLOBAL_CONFIG_DIR, "config.json");
}
