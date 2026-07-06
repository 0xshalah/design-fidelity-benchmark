import { readFile, readdir } from "fs/promises";
import { createHash } from "crypto";
import { join } from "path";

export type FileMap = Record<string, string>;

export interface Manifest {
  version: number;
  locked_at: string;
  files: FileMap;
}

export async function loadManifest(path: string): Promise<Manifest> {
  const raw = await readFile(path, "utf-8");
  return JSON.parse(raw);
}

export async function computeHashes(dir: string): Promise<FileMap> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort();

  const result: FileMap = {};

  for (const file of files) {
    const content = await readFile(join(dir, file));
    const hash = createHash("sha256").update(content).digest("hex");
    result[file] = hash;
  }

  return result;
}

export function verifyHashes(
  actual: FileMap,
  expected: FileMap
): { valid: boolean; mismatches: string[]; missing: string[]; extra: string[] } {
  const mismatches: string[] = [];
  const missing: string[] = [];
  const extra: string[] = [];

  for (const [file, expectedHash] of Object.entries(expected)) {
    if (!(file in actual)) {
      missing.push(file);
    } else if (actual[file] !== expectedHash) {
      mismatches.push(file);
    }
  }

  for (const file of Object.keys(actual)) {
    if (!(file in expected)) {
      extra.push(file);
    }
  }

  return {
    valid: mismatches.length === 0 && missing.length === 0 && extra.length === 0,
    mismatches,
    missing,
    extra,
  };
}
