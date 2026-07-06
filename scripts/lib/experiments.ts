/**
 * scripts/lib/experiments.ts
 *
 * Experiment discovery and path helpers.
 * Centralizes all file-path logic so scripts don't hardcode paths.
 *
 * Exports:
 *   - ROOT, SHARED, EXPERIMENTS, RESULTS, SCRIPTS
 *   - ALL_EXPERIMENTS: string[] (the 10 experiment names)
 *   - experimentDir(name): string
 *   - experimentFile(name, ...parts): string
 *   - resultsDir(name): string  (results/<name>/)
 *   - sharedFile(name): string
 *   - listExperiments(): string[]  (reads from filesystem)
 *   - getExperimentMeta(name): ExperimentMeta
 */

import { resolve, join } from "path";
import { existsSync, readdirSync, readFileSync } from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, "..", "..");

export const ROOT = resolve(__dirname, "..");
export const SCRIPTS = join(ROOT, "scripts");
export const SHARED = join(ROOT, "shared");
export const EXPERIMENTS = join(ROOT, "experiments");
export const RESULTS = join(ROOT, "results");

/** The canonical 10 experiments in alphabetical order. */
export const ALL_EXPERIMENTS: string[] = [
  "airbnb",
  "apple",
  "arc",
  "github",
  "linear",
  "notion",
  "raycast",
  "stripe",
  "supabase",
  "vercel",
];

export interface ExperimentMeta {
  name: string;
  brand: string;
  dir: string;
  hasDesign: boolean;
  hasModel: boolean;
  hasResults: boolean;
  hasReference: boolean;
  hasGenerated: boolean;
}

/**
 * Get the directory path for an experiment.
 */
export function experimentDir(name: string): string {
  return join(EXPERIMENTS, name);
}

/**
 * Get a file path inside an experiment directory.
 */
export function experimentFile(name: string, ...parts: string[]): string {
  return join(experimentDir(name), ...parts);
}

/**
 * Get the per-experiment results directory (results/<name>/).
 */
export function resultsDir(name: string): string {
  return join(RESULTS, name);
}

/**
 * Get a path inside the shared/ directory.
 */
export function sharedFile(name: string): string {
  return join(SHARED, name);
}

/**
 * Discover all experiment directories on disk.
 * Returns names sorted alphabetically.
 */
export function listExperiments(): string[] {
  if (!existsSync(EXPERIMENTS)) return [];
  return readdirSync(EXPERIMENTS, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .filter((e) => existsSync(join(EXPERIMENTS, e.name, "package.json")))
    .map((e) => e.name)
    .sort();
}

/**
 * Read experiment metadata: which key files exist.
 */
export function getExperimentMeta(name: string): ExperimentMeta {
  const dir = experimentDir(name);
  const designPath = join(dir, "DESIGN.md");
  const modelPath = join(dir, "MODEL.md");
  const resultsPath = join(dir, "results.json");
  const refPath = join(dir, "screenshots", "reference.png");
  const genPath = join(dir, "screenshots", "generated.png");

  return {
    name,
    brand: capitalize(name),
    dir,
    hasDesign: existsSync(designPath),
    hasModel: existsSync(modelPath),
    hasResults: existsSync(resultsPath),
    hasReference: existsSync(refPath),
    hasGenerated: existsSync(genPath),
  };
}

/**
 * Read and parse an experiment's results.json.
 */
export function readResults(name: string): Record<string, unknown> | null {
  const p = experimentFile(name, "results.json");
  if (!existsSync(p)) return null;
  try {
    return JSON.parse(readFileSync(p, "utf-8"));
  } catch {
    return null;
  }
}

/**
 * Read an experiment's MODEL.md and extract the model name.
 * Looks for a table row like: | Model | gpt-4o |
 */
export function readModel(name: string): string {
  const p = experimentFile(name, "MODEL.md");
  if (!existsSync(p)) return "unknown";
  const content = readFileSync(p, "utf-8");
  const match = content.match(/\|\s*Model\s*\|\s*(.+?)\s*\|/);
  return match && match[1] ? match[1].trim() : "unknown";
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
