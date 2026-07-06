/**
 * scripts/evaluate/index.ts
 *
 * Visual evaluation orchestrator.
 *
 * This module ties together pixel-diff and SSIM, producing:
 *   - results/evaluation.json     (global results for all experiments)
 *   - results/<experiment>/evaluation.json  (per-experiment)
 *   - results/<experiment>/visual-report.html
 *   - results/<experiment>/diff.png  (pixel diff overlay)
 *
 * Usage:
 *   const { evaluateExperiment, evaluateAll } = await import("./evaluate");
 *   await evaluateExperiment("stripe");
 *   await evaluateAll();
 *
 * Exports:
 *   - evaluateExperiment(name: string): Promise<EvaluationResult | null>
 *   - evaluateAll(): Promise<EvaluationResult[]>
 */

import { loadImage } from "../lib/image";
import { pixelDiff } from "./pixel-diff";
import { computeSSIM } from "./ssim";
import {
  EvaluationResult,
  computeOverallScore,
  generateVisualReport,
} from "./report";
import {
  experimentFile,
  resultsDir,
  listExperiments,
} from "../lib/experiments";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import { RESULTS } from "../lib/experiments";

/**
 * Evaluate visual fidelity for a single experiment.
 * Requires both reference.png and generated.png to exist.
 * Returns null if either is missing.
 */
export async function evaluateExperiment(
  name: string
): Promise<EvaluationResult | null> {
  const refPath = experimentFile(name, "screenshots", "reference.png");
  const genPath = experimentFile(name, "screenshots", "generated.png");

  const hasRef = existsSync(refPath);
  const hasGen = existsSync(genPath);

  if (!hasGen) {
    console.warn(`  ⚠ ${name}: generated.png not found, skipping`);
    return null;
  }

  const timestamp = new Date().toISOString();

  if (!hasRef) {
    // No reference — can't compute visual fidelity
    const result: EvaluationResult = {
      experiment: name,
      pixelDifference: null,
      ssim: null,
      overallVisualScore: null,
      mse: null,
      psnr: null,
      width: null,
      height: null,
      hasReference: false,
      timestamp,
    };

    await writeEvaluationResult(name, result);
    await generateVisualReport(name, result, undefined, genPath, undefined);
    console.log(`  ℹ ${name}: no reference.png — visual score N/A`);
    return result;
  }

  // Load both images
  const ref = await loadImage(refPath);
  const gen = await loadImage(genPath);

  // Compute pixel diff
  const diff = await pixelDiff(ref, gen);

  // Compute SSIM
  const ssim = computeSSIM(ref, gen);

  // Overall score
  const overall = computeOverallScore(ssim, diff.pixelDifference);

  const result: EvaluationResult = {
    experiment: name,
    pixelDifference: diff.pixelDifference,
    ssim,
    overallVisualScore: overall,
    mse: diff.mse,
    psnr: diff.psnr,
    width: diff.width,
    height: diff.height,
    hasReference: true,
    timestamp,
  };

  // Save diff image
  const dir = resultsDir(name);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(join(dir, "diff.png"), diff.diffBuffer);

  // Generate report
  await generateVisualReport(name, result, refPath, genPath, diff.diffBuffer);

  // Save evaluation JSON
  await writeEvaluationResult(name, result);

  console.log(
    `  ✓ ${name}: SSIM=${ssim.toFixed(4)}, pixelDiff=${diff.pixelDifference.toFixed(1)}%, score=${overall.toFixed(1)}`
  );

  return result;
}

/**
 * Evaluate all experiments.
 * Writes results/evaluation.json with all results.
 */
export async function evaluateAll(): Promise<EvaluationResult[]> {
  const experiments = listExperiments();
  const results: EvaluationResult[] = [];

  console.log("\n\x1b[1mVisual Evaluation\x1b[0m\n");

  for (const name of experiments) {
    const result = await evaluateExperiment(name);
    if (result) results.push(result);
  }

  // Write global evaluation.json
  const summary = {
    timestamp: new Date().toISOString(),
    experiments: results,
  };

  if (!existsSync(RESULTS)) {
    await mkdir(RESULTS, { recursive: true });
  }
  await writeFile(
    join(RESULTS, "evaluation.json"),
    JSON.stringify(summary, null, 2) + "\n"
  );

  console.log(`\n  Wrote results/evaluation.json (${results.length} experiments)\n`);

  return results;
}

async function writeEvaluationResult(
  name: string,
  result: EvaluationResult
): Promise<void> {
  const dir = resultsDir(name);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(
    join(dir, "evaluation.json"),
    JSON.stringify(result, null, 2) + "\n"
  );
}
