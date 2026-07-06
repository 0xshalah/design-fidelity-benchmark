/**
 * scripts/prompt-audit.ts
 *
 * Prompt Integrity Auditor.
 *
 * Verifies that the shared input files have not been modified since the
 * manifest was locked. This is the reproducibility guarantee: if any shared
 * file changes, the benchmark is no longer comparable across runs.
 *
 * Files verified:
 *   - shared/PROMPT.md
 *   - shared/PRD.md
 *   - shared/COPY.md
 *   - shared/COMPONENT_TREE.md
 *   - shared/TECH_STACK.md
 *   (plus all other files in shared/)
 *
 * Method:
 *   1. Load scripts/manifest.json (locked SHA256 hashes)
 *   2. Compute current SHA256 of each shared file
 *   3. Compare against manifest
 *   4. Report PASS (unchanged) / FAIL (modified or missing)
 *
 * Additionally checks that per-experiment PROMPT.md (if present) matches
 * the shared PROMPT.md, flagging stubs or divergences.
 *
 * Output:
 *   - results/prompt-audit.json
 *
 * Exports:
 *   - auditPromptIntegrity(): Promise<PromptAuditResult>
 *   - auditExperimentPrompt(name: string): Promise<ExperimentPromptCheck>
 */

import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import {
  SHARED,
  SCRIPTS,
  RESULTS,
  experimentFile,
  listExperiments,
} from "./lib/experiments";
import {
  computeHashes,
  loadManifest,
  verifyHashes,
} from "./lib/integrity";
import { createHash } from "crypto";

// ── Types ──────────────────────────────────────────────────────────────

export type IntegrityStatus = "PASS" | "FAIL";

export interface FileCheck {
  file: string;
  expectedHash: string;
  actualHash: string;
  status: IntegrityStatus;
}

export interface ExperimentPromptCheck {
  experiment: string;
  hasPromptMd: boolean;
  matchesShared: boolean;
  isStub: boolean;
  status: IntegrityStatus;
  message: string;
}

export interface PromptAuditResult {
  timestamp: string;
  manifestVersion: number;
  manifestLockedAt: string;
  sharedFiles: FileCheck[];
  experimentPrompts: ExperimentPromptCheck[];
  overallStatus: IntegrityStatus;
}

// ── Core Audit ─────────────────────────────────────────────────────────

const MANIFEST_PATH = join(SCRIPTS, "manifest.json");

/**
 * Audit the integrity of all shared files against the locked manifest.
 * Also checks per-experiment PROMPT.md files.
 */
export async function auditPromptIntegrity(): Promise<PromptAuditResult> {
  console.log("\n\x1b[1mPrompt Integrity Audit\x1b[0m\n");

  // Load manifest
  if (!existsSync(MANIFEST_PATH)) {
    console.error("  ✗ No manifest found. Run `npm run benchmark lock` first.");
    throw new Error("Manifest not found");
  }

  const manifest = await loadManifest(MANIFEST_PATH);

  // Compute current hashes
  const currentHashes = await computeHashes(SHARED);
  const result = verifyHashes(currentHashes, manifest.files);

  // Build file checks
  const sharedFiles: FileCheck[] = [];

  for (const [file, expectedHash] of Object.entries(manifest.files)) {
    const actualHash = currentHashes[file] || "";
    const status: IntegrityStatus = actualHash === expectedHash ? "PASS" : "FAIL";
    sharedFiles.push({ file, expectedHash, actualHash, status });

    if (status === "PASS") {
      console.log(`  ✓ ${file}`);
    } else {
      console.log(`  ✗ ${file} — ${actualHash ? "HASH MISMATCH" : "FILE MISSING"}`);
    }
  }

  // Flag extra files (not in manifest but present in shared/)
  for (const file of Object.keys(currentHashes)) {
    if (!(file in manifest.files)) {
      sharedFiles.push({
        file,
        expectedHash: "(not in manifest)",
        actualHash: currentHashes[file],
        status: "FAIL",
      });
      console.log(`  ⚠ ${file} — NEW FILE (not in manifest)`);
    }
  }

  // Check per-experiment PROMPT.md files
  const experimentPrompts: ExperimentPromptCheck[] = [];
  const experiments = listExperiments();
  const sharedPromptHash = manifest.files["PROMPT.md"];

  for (const name of experiments) {
    const check = await auditExperimentPrompt(name, sharedPromptHash);
    experimentPrompts.push(check);
  }

  // Overall status
  const sharedOk = sharedFiles.every((f) => f.status === "PASS");
  const overallStatus: IntegrityStatus = sharedOk ? "PASS" : "FAIL";

  console.log(
    `\n  Overall: ${overallStatus === "PASS" ? "✓ All shared files intact" : "✗ Shared files have been modified"}\n`
  );

  const auditResult: PromptAuditResult = {
    timestamp: new Date().toISOString(),
    manifestVersion: manifest.version,
    manifestLockedAt: manifest.locked_at,
    sharedFiles,
    experimentPrompts,
    overallStatus,
  };

  // Write results
  if (!existsSync(RESULTS)) {
    await mkdir(RESULTS, { recursive: true });
  }
  await writeFile(
    join(RESULTS, "prompt-audit.json"),
    JSON.stringify(auditResult, null, 2) + "\n"
  );

  console.log(`  Wrote results/prompt-audit.json\n`);

  return auditResult;
}

/**
 * Check a single experiment's PROMPT.md against the shared version.
 */
export async function auditExperimentPrompt(
  name: string,
  sharedPromptHash?: string
): Promise<ExperimentPromptCheck> {
  const promptPath = experimentFile(name, "PROMPT.md");

  if (!existsSync(promptPath)) {
    const check: ExperimentPromptCheck = {
      experiment: name,
      hasPromptMd: false,
      matchesShared: false,
      isStub: false,
      status: "FAIL",
      message: "PROMPT.md missing",
    };
    console.log(`  ⚠ ${name}: PROMPT.md missing`);
    return check;
  }

  const content = await readFile(promptPath, "utf-8");
  const hash = createHash("sha256").update(content).digest("hex");

  // Check if it's a stub (placeholder, not the real prompt)
  const isStub =
    content.includes("Paste the exact prompt") ||
    content.includes("canonical prompt lives in") ||
    content.trim().length < 100;

  const matchesShared = sharedPromptHash ? hash === sharedPromptHash : false;
  const status: IntegrityStatus = isStub ? "FAIL" : matchesShared ? "PASS" : "WARNING" as any;

  let message: string;
  if (isStub) {
    message = "PROMPT.md is a stub (placeholder not filled in)";
  } else if (matchesShared) {
    message = "Matches shared/PROMPT.md";
  } else {
    message = "PROMPT.md diverges from shared/PROMPT.md";
  }

  console.log(`  ${isStub ? "⚠" : matchesShared ? "✓" : "⚠"} ${name}: ${message}`);

  return {
    experiment: name,
    hasPromptMd: true,
    matchesShared,
    isStub,
    status: isStub ? "FAIL" : "PASS",
    message,
  };
}
