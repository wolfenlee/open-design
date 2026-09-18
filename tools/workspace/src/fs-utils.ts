import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

export interface FileToWrite {
  path: string;
  content: string;
}

export function ensureDir(dirPath: string): void {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
  }
}

export function writeFiles(rootDir: string, files: FileToWrite[]): string[] {
  const written: string[] = [];
  for (const file of files) {
    const fullPath = path.join(rootDir, file.path);
    ensureDir(path.dirname(fullPath));
    writeFileSync(fullPath, file.content, "utf-8");
    written.push(file.path);
  }
  return written;
}

export function assertTargetEmpty(targetDir: string, force: boolean): void {
  if (existsSync(targetDir) && !force) {
    throw new Error(`Target already exists: ${targetDir}. Use --force to overwrite.`);
  }
}
