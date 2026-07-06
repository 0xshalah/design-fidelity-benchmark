#!/usr/bin/env node

import { readFile, writeFile } from "fs/promises";
import { existsSync } from "fs";
import { join, resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";
import { loadManifest, computeHashes, verifyHashes } from "./lib/integrity";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const SHARED = join(ROOT, "shared");
const EXPERIMENTS = join(ROOT, "experiments");
const MANIFEST_PATH = join(ROOT, "scripts", "manifest.json");

const REQUIRED_EXPERIMENT_FILES = [
  "DESIGN.md",
  "MODEL.md",
  "PROMPT.md",
  "notes.md",
  "results.json",
];

const REQUIRED_PROJECT_STRUCTURE = [
  "app/layout.tsx",
  "app/page.tsx",
  "app/globals.css",
  "components/ui/Button.tsx",
  "components/ui/Container.tsx",
  "components/ui/SectionHeader.tsx",
  "sections/Header.tsx",
  "sections/Hero.tsx",
  "sections/Features.tsx",
  "sections/CtaSection.tsx",
  "sections/Footer.tsx",
  "package.json",
];

function info(msg: string) {
  console.log(`  \x1b[36m→\x1b[0m ${msg}`);
}

function ok(msg: string) {
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
}

function warn(msg: string) {
  console.log(`  \x1b[33m⚠\x1b[0m ${msg}`);
}

function fail(msg: string) {
  console.log(`  \x1b[31m✗\x1b[0m ${msg}`);
}

function heading(title: string) {
  console.log(`\n\x1b[1m${title}\x1b[0m`);
}

async function cmdLock() {
  heading("Locking shared file manifest");

  const hashes = await computeHashes(SHARED);
  const manifest = {
    version: 1,
    locked_at: new Date().toISOString(),
    files: hashes,
  };

  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
  ok(`Manifest written to scripts/manifest.json`);

  for (const [file, hash] of Object.entries(hashes)) {
    info(`${file}: ${hash.slice(0, 16)}...`);
  }
}

async function cmdRun(design: string) {
  const experimentDir = join(EXPERIMENTS, design);

  heading(`Benchmark: ${design}`);

  // ── Phase 1: Validate shared file integrity ──
  heading("Phase 1: Shared file integrity");

  if (!existsSync(MANIFEST_PATH)) {
    fail("No manifest found. Run `benchmark lock` first.");
    process.exit(1);
  }

  const manifest = await loadManifest(MANIFEST_PATH);
  const currentHashes = await computeHashes(SHARED);
  const result = verifyHashes(currentHashes, manifest.files);

  if (result.valid) {
    ok("All shared files match manifest");
  } else {
    for (const f of result.mismatches) fail(`${f} has been modified`);
    for (const f of result.missing) fail(`${f} is missing from shared/`);
    for (const f of result.extra) warn(`${f} is new in shared/ (not in manifest)`);
    if (result.mismatches.length > 0 || result.missing.length > 0) {
      fail("Shared files have changed — benchmark is no longer reproducible");
      process.exit(1);
    }
  }

  // ── Phase 2: Validate experiment ──
  heading("Phase 2: Experiment validation");

  if (!existsSync(experimentDir)) {
    fail(`Experiment "${design}" not found at experiments/${design}`);
    process.exit(1);
  }

  for (const file of REQUIRED_EXPERIMENT_FILES) {
    const fpath = join(experimentDir, file);
    if (existsSync(fpath)) {
      ok(`${file} present`);
    } else {
      fail(`${file} missing`);
      process.exit(1);
    }
  }

  const designPath = join(experimentDir, "DESIGN.md");
  const designContent = await readFile(designPath, "utf-8");

  if (designContent.trim().length < 100) {
    fail("DESIGN.md appears to be empty or a placeholder (< 100 chars)");
    process.exit(1);
  }

  if (designContent.includes("Placeholder") || designContent.includes("Replace this file")) {
    fail("DESIGN.md still contains placeholder text — replace it with a real design spec first");
    process.exit(1);
  }

  ok("DESIGN.md is populated");

  if (!existsSync(join(experimentDir, "screenshots"))) {
    warn("screenshots/ directory missing — creating it");
  }

  // ── Phase 3: Record generation metadata ──
  heading("Phase 3: Generation metadata");

  const timestamp = new Date().toISOString();
  const modelPath = join(experimentDir, "MODEL.md");
  let modelContent = await readFile(modelPath, "utf-8");

  if (modelContent.includes("| Provider    |           |")) {
    warn("MODEL.md is not yet filled in");
  }

  const resultsPath = join(experimentDir, "results.json");
  const results = JSON.parse(await readFile(resultsPath, "utf-8"));
  results.generation_time = timestamp;

  // Read model info if filled
  const modelMatch = modelContent.match(/\| Model\s+\|\s*(.+?)\s*\|/);
  if (modelMatch && modelMatch[1] && !modelMatch[1].includes("|")) {
    results.model = modelMatch[1].trim();
  }

  await writeFile(resultsPath, JSON.stringify(results, null, 2) + "\n");
  ok(`Generation timestamp recorded: ${timestamp}`);
  if (results.model) ok(`Model: ${results.model}`);

  // ── Phase 4: Compile prompt ──
  heading("Phase 4: Prompt recipe");

  const promptContent = await readFile(join(ROOT, "shared", "PROMPT.md"), "utf-8");

  console.log(`\n  Send the following to your AI tool:\n`);
  console.log(`  ┌──────────────────────────────────────────────────`);
  console.log(`  │ Attach these files as context:`);
  console.log(`  │   shared/PRD.md`);
  console.log(`  │   shared/COPY.md`);
  console.log(`  │   shared/TECH_STACK.md`);
  console.log(`  │   shared/COMPONENT_TREE.md`);
  console.log(`  │   experiments/${design}/DESIGN.md`);
  console.log(`  │ `);
  console.log(`  │ Then paste the prompt block from shared/PROMPT.md`);
  console.log(`  └──────────────────────────────────────────────────`);

  info(`Prompt is in shared/PROMPT.md`);
  info(`Copy it to experiments/${design}/PROMPT.md after sending`);

  // ── Phase 5: Check if project exists and validate ──
  heading("Phase 5: Project validation");

  const hasProject = existsSync(join(experimentDir, "app/layout.tsx"));

  if (hasProject) {
    ok("Next.js project found");

    for (const file of REQUIRED_PROJECT_STRUCTURE) {
      if (existsSync(join(experimentDir, file))) {
        ok(`  ${file}`);
      } else {
        warn(`  ${file} missing`);
      }
    }

    // Build
    heading("Phase 6: Build verification");
    try {
      execSync("npm run build", {
        cwd: experimentDir,
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 120_000,
      });
      ok("Build succeeded");
    } catch (e: any) {
      fail("Build failed");
      console.log(e.stdout?.toString() || e.message);
      process.exit(1);
    }

    // Lint
    try {
      execSync("npm run lint", {
        cwd: experimentDir,
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 60_000,
      });
      ok("Lint passed");
    } catch (e: any) {
      warn("Lint produced warnings or errors");
      console.log(e.stdout?.toString() || e.message);
    }
  } else {
    warn("No Next.js project found in experiment directory");
    info("Generate the code using the prompt above, then run `benchmark verify`");
  }

  heading("Done");
}

async function cmdVerify(design: string) {
  const experimentDir = join(EXPERIMENTS, design);

  heading(`Verify: ${design}`);

  if (!existsSync(experimentDir)) {
    fail(`Experiment "${design}" not found`);
    process.exit(1);
  }

  let allOk = true;

  // Check shared files
  if (existsSync(MANIFEST_PATH)) {
    const manifest = await loadManifest(MANIFEST_PATH);
    const currentHashes = await computeHashes(SHARED);
    const result = verifyHashes(currentHashes, manifest.files);

    if (result.valid) {
      ok("Shared files intact");
    } else {
      for (const f of result.mismatches) fail(`${f} modified`);
      for (const f of result.missing) fail(`${f} missing`);
      allOk = false;
    }
  } else {
    warn("No manifest to verify against");
  }

  // Check experiment files
  for (const file of REQUIRED_EXPERIMENT_FILES) {
    if (existsSync(join(experimentDir, file))) {
      ok(`experiments/${design}/${file}`);
    } else {
      fail(`experiments/${design}/${file} missing`);
      allOk = false;
    }
  }

  // Check project structure
  for (const file of REQUIRED_PROJECT_STRUCTURE) {
    if (existsSync(join(experimentDir, file))) {
      ok(`experiments/${design}/${file}`);
    } else {
      warn(`experiments/${design}/${file} missing`);
    }
  }

  if (allOk) {
    heading("All checks passed");
  } else {
    heading("Some checks failed");
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0]?.toLowerCase();

  if (!command || command === "--help" || command === "help") {
    console.log(`
\x1b[1mDesign Fidelity Benchmark Runner\x1b[0m

Usage:
  npx tsx scripts/benchmark.ts lock                  Lock shared file hashes
  npx tsx scripts/benchmark.ts run <experiment>      Run full benchmark pipeline
  npx tsx scripts/benchmark.ts verify <experiment>   Verify experiment integrity

Commands:
  lock        Generate SHA256 manifest of all files in shared/
  run         Full pipeline: verify → record → prompt → build → lint
  verify      Check shared files + experiment structure

Examples:
  npx tsx scripts/benchmark.ts lock
  npx tsx scripts/benchmark.ts run linear
  npx tsx scripts/benchmark.ts verify stripe
`);
    return;
  }

  switch (command) {
    case "lock":
      await cmdLock();
      break;
    case "run":
      if (!args[1]) {
        fail("Usage: benchmark run <experiment>");
        process.exit(1);
      }
      await cmdRun(args[1]);
      break;
    case "verify":
      if (!args[1]) {
        fail("Usage: benchmark verify <experiment>");
        process.exit(1);
      }
      await cmdVerify(args[1]);
      break;
    default:
      fail(`Unknown command: ${command}`);
      process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
