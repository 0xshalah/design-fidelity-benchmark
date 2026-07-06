#!/usr/bin/env node

/**
 * scripts/cli.ts
 *
 * Unified CLI entry point for the Design Fidelity Benchmark v2.0.
 *
 * Commands:
 *   benchmark [experiment|all]   Full pipeline: build → lint → capture → evaluate → audit → report
 *   evaluate [experiment|all]    Visual fidelity evaluation only (pixel-diff + SSIM)
 *   report                       Generate per-experiment HTML reports
 *   dashboard                    Generate global dashboard (results/index.html)
 *   token-audit                  Run token fidelity audit
 *   prompt-audit                 Run prompt integrity audit
 *   capture [experiment|all]     Capture screenshots via Playwright
 *   lock                         Lock shared file manifest (SHA256 hashes)
 *   verify [experiment]          Verify experiment integrity (shared files + structure)
 *
 * Usage:
 *   npm run benchmark              # full pipeline, all experiments
 *   npm run benchmark stripe       # full pipeline, one experiment
 *   npm run evaluate stripe        # evaluate one experiment
 *   npm run evaluate all           # evaluate all experiments
 *   npm run report                 # generate all reports
 *
 * Direct:
 *   npx tsx scripts/cli.ts benchmark stripe
 *   npx tsx scripts/cli.ts evaluate all
 *   npx tsx scripts/cli.ts dashboard
 */

import { execSync } from "child_process";
import { existsSync } from "fs";
import { join } from "path";
import {
  listExperiments,
  experimentDir,
  ALL_EXPERIMENTS,
} from "./lib/experiments";

// ── Console helpers ────────────────────────────────────────────────────

function heading(title: string): void {
  console.log(`\n\x1b[1m${title}\x1b[0m\n`);
}

function info(msg: string): void {
  console.log(`  \x1b[36m→\x1b[0m ${msg}`);
}

function ok(msg: string): void {
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
}

function fail(msg: string): void {
  console.log(`  \x1b[31m✗\x1b[0m ${msg}`);
}

function warn(msg: string): void {
  console.log(`  \x1b[33m⚠\x1b[0m ${msg}`);
}

// ── Command: benchmark ────────────────────────────────────────────────

/**
 * Full benchmark pipeline for one or all experiments.
 * Runs: build → lint → capture → evaluate → token-audit → prompt-audit → report → dashboard
 */
async function cmdBenchmark(target: string): Promise<void> {
  const experiments = target === "all" || !target
    ? listExperiments()
    : [target];

  heading(`Benchmark Pipeline — ${experiments.length} experiment(s)`);

  // Phase 1: Build & Lint
  heading("Phase 1: Build & Lint");
  for (const name of experiments) {
    const dir = experimentDir(name);
    if (!existsSync(join(dir, "package.json"))) {
      fail(`${name}: no package.json found`);
      continue;
    }

    info(`Building ${name}...`);
    try {
      execSync("npm run build", { cwd: dir, stdio: "pipe", timeout: 120000 });
      ok(`${name}: build passed`);
    } catch {
      fail(`${name}: build failed`);
      continue;
    }

    try {
      execSync("npm run lint", { cwd: dir, stdio: "pipe", timeout: 60000 });
      ok(`${name}: lint passed`);
    } catch {
      warn(`${name}: lint warnings/errors`);
    }
  }

  // Phase 2: Capture screenshots
  heading("Phase 2: Capture Screenshots");
  const { captureScreenshots } = await import("./capture-screenshots");
  try {
    await captureScreenshots(experiments);
  } catch (err: any) {
    warn(`Screenshot capture failed: ${err.message}`);
    warn("Continuing with existing screenshots...");
  }

  // Phase 3: Evaluate visual fidelity
  heading("Phase 3: Visual Evaluation");
  const { evaluateExperiment, evaluateAll } = await import("./evaluate");
  if (target && target !== "all") {
    await evaluateExperiment(target);
  } else {
    await evaluateAll();
  }

  // Phase 4: Token audit
  heading("Phase 4: Token Fidelity Audit");
  const { auditExperiment, auditAll } = await import("./token-audit");
  if (target && target !== "all") {
    await auditExperiment(target);
  } else {
    await auditAll();
  }

  // Phase 5: Prompt audit
  heading("Phase 5: Prompt Integrity Audit");
  const { auditPromptIntegrity } = await import("./prompt-audit");
  await auditPromptIntegrity();

  // Phase 6: Generate reports
  heading("Phase 6: Reports");
  const { generateExperimentReport, generateAllReports } = await import("./report");
  if (target && target !== "all") {
    await generateExperimentReport(target);
  } else {
    await generateAllReports();
  }

  // Phase 7: Dashboard
  heading("Phase 7: Dashboard");
  const { generateDashboard } = await import("./dashboard");
  await generateDashboard();

  heading("Pipeline Complete ✓");
}

// ── Command: evaluate ─────────────────────────────────────────────────

async function cmdEvaluate(target: string): Promise<void> {
  const { evaluateExperiment, evaluateAll } = await import("./evaluate");
  if (target && target !== "all") {
    await evaluateExperiment(target);
  } else {
    await evaluateAll();
  }
}

// ── Command: report ───────────────────────────────────────────────────

async function cmdReport(): Promise<void> {
  const { generateAllReports } = await import("./report");
  await generateAllReports();
}

// ── Command: dashboard ────────────────────────────────────────────────

async function cmdDashboard(): Promise<void> {
  const { generateDashboard } = await import("./dashboard");
  await generateDashboard();
}

// ── Command: token-audit ──────────────────────────────────────────────

async function cmdTokenAudit(): Promise<void> {
  const { auditAll } = await import("./token-audit");
  await auditAll();
}

// ── Command: prompt-audit ─────────────────────────────────────────────

async function cmdPromptAudit(): Promise<void> {
  const { auditPromptIntegrity } = await import("./prompt-audit");
  await auditPromptIntegrity();
}

// ── Command: capture ──────────────────────────────────────────────────

async function cmdCapture(target: string): Promise<void> {
  const { captureScreenshots } = await import("./capture-screenshots");
  const experiments = target && target !== "all" ? [target] : undefined;
  await captureScreenshots(experiments);
}

// ── Command: lock (delegates to existing benchmark.ts) ────────────────

async function cmdLock(): Promise<void> {
  const { computeHashes } = await import("./lib/integrity");
  const { writeFile } = await import("fs/promises");
  const { SHARED, SCRIPTS } = await import("./lib/experiments");
  const hashes = await computeHashes(SHARED);
  const manifest = {
    version: 1,
    locked_at: new Date().toISOString(),
    files: hashes,
  };
  await writeFile(join(SCRIPTS, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  ok("Manifest locked");
  for (const [file, hash] of Object.entries(hashes)) {
    info(`${file}: ${hash.slice(0, 16)}...`);
  }
}

// ── Command: verify (delegates to existing benchmark.ts) ──────────────

async function cmdVerify(target: string): Promise<void> {
  // Delegate to existing benchmark.ts verify command
  if (!target) {
    fail("Usage: verify <experiment>");
    process.exit(1);
  }
  execSync(`npx tsx scripts/benchmark.ts verify ${target}`, {
    stdio: "inherit",
  });
}

// ── Help ──────────────────────────────────────────────────────────────

function showHelp(): void {
  console.log(`
\x1b[1mDesign Fidelity Benchmark v0.1.0 — CLI\x1b[0m

Usage:
  npm run benchmark [experiment|all]    Full pipeline
  npm run evaluate [experiment|all]     Visual evaluation only
  npm run report                        Generate experiment reports
  npm run dashboard                     Generate global dashboard
  npm run token-audit                   Token fidelity audit
  npm run prompt-audit                  Prompt integrity audit
  npm run capture [experiment|all]      Capture screenshots

Direct:
  npx tsx scripts/cli.ts <command> [args]

Commands:
  benchmark    Full pipeline: build → lint → capture → evaluate → audit → report → dashboard
  evaluate     Visual fidelity: pixel-diff + SSIM + HTML report
  report       Generate per-experiment HTML reports (results/<exp>/report.html)
  dashboard    Generate global sortable dashboard (results/index.html)
  token-audit  Compare DESIGN.md tokens vs Tailwind config + CSS variables
  prompt-audit Verify shared file hashes against locked manifest
  capture      Capture screenshots via Playwright (1440×900, 2x, fullPage)
  lock         Lock shared file manifest (SHA256 hashes)
  verify       Verify experiment integrity (shared files + structure)

Examples:
  npm run benchmark                      # all experiments
  npm run benchmark stripe               # one experiment
  npm run evaluate stripe                # evaluate one
  npm run evaluate all                   # evaluate all
  npm run report                         # generate all reports
  npm run dashboard                      # generate dashboard
  npx tsx scripts/cli.ts capture linear  # capture one screenshot
`);
}

// ── Main ──────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0]?.toLowerCase();
  const target = args[1];

  if (!command || command === "--help" || command === "help" || command === "-h") {
    showHelp();
    return;
  }

  // Handle "benchmark help" etc.
  if (target && (target === "--help" || target === "help" || target === "-h")) {
    showHelp();
    return;
  }

  // Validate experiment name if provided
  if (target && target !== "all" && !ALL_EXPERIMENTS.includes(target)) {
    // Check if it exists on disk
    const onDisk = listExperiments();
    if (!onDisk.includes(target)) {
      fail(`Unknown experiment: "${target}"`);
      info(`Available: ${onDisk.join(", ")}`);
      process.exit(1);
    }
  }

  switch (command) {
    case "benchmark":
      await cmdBenchmark(target || "all");
      break;
    case "evaluate":
      await cmdEvaluate(target || "all");
      break;
    case "report":
      await cmdReport();
      break;
    case "dashboard":
      await cmdDashboard();
      break;
    case "token-audit":
      await cmdTokenAudit();
      break;
    case "prompt-audit":
      await cmdPromptAudit();
      break;
    case "capture":
      await cmdCapture(target || "all");
      break;
    case "lock":
      await cmdLock();
      break;
    case "verify":
      await cmdVerify(target);
      break;
    default:
      fail(`Unknown command: ${command}`);
      showHelp();
      process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
