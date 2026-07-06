/**
 * scripts/evaluate/report.ts
 *
 * HTML report generator for visual fidelity evaluation results.
 *
 * Given an experiment name and evaluation results, produces a self-contained
 * HTML page showing:
 *   - Reference screenshot
 *   - Generated screenshot
 *   - Diff overlay
 *   - Visual score breakdown
 *
 * Images are embedded as base64 data URLs so the report is portable.
 *
 * Exports:
 *   - generateVisualReport(experiment, result): Promise<string>
 *   - EvaluationResult interface
 */

import { htmlDocument, imageBlock, scoreBadge, table } from "../lib/html";
import { toDataURL } from "../lib/image";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import { resultsDir } from "../lib/experiments";

export interface EvaluationResult {
  experiment: string;
  pixelDifference: number | null;
  ssim: number | null;
  /** Overall visual fidelity score (0–100). Weighted: 60% SSIM + 40% pixel similarity. Null if no reference. */
  overallVisualScore: number | null;
  mse: number | null;
  psnr: number | null;
  width: number | null;
  height: number | null;
  hasReference: boolean;
  timestamp: string;
}

/**
 * Compute the overall visual score from SSIM and pixel difference.
 * Weighting: 60% SSIM, 40% pixel similarity (100 - pixelDifference, clamped).
 */
export function computeOverallScore(ssim: number, pixelDifference: number): number {
  const ssimScore = ssim * 100;
  const pixelScore = Math.max(0, 100 - pixelDifference);
  const overall = ssimScore * 0.6 + pixelScore * 0.4;
  return Math.round(overall * 100) / 100;
}

/**
 * Generate a self-contained HTML visual report for one experiment.
 * Returns the HTML string and also writes it to results/<experiment>/visual-report.html.
 */
export async function generateVisualReport(
  experiment: string,
  result: EvaluationResult,
  referencePath?: string,
  generatedPath?: string,
  diffBuffer?: Buffer
): Promise<string> {
  // Build image data URLs
  const refDataURL =
    referencePath && existsSync(referencePath)
      ? await toDataURL(referencePath)
      : "";

  const genDataURL =
    generatedPath && existsSync(generatedPath)
      ? await toDataURL(generatedPath)
      : "";

  const diffDataURL = diffBuffer
    ? "data:image/png;base64," + diffBuffer.toString("base64")
    : "";

  // Image grid
  const imageSection = result.hasReference
    ? `<div class="image-grid">
        ${imageBlock("Reference", refDataURL, "Reference screenshot")}
        ${imageBlock("Generated", genDataURL, "Generated screenshot")}
        <div class="full">
          ${imageBlock("Pixel Diff (red = different)", diffDataURL, "Pixel difference overlay")}
        </div>
      </div>`
    : `<div class="image-grid">
        ${imageBlock("Generated (no reference available)", genDataURL, "Generated screenshot")}
      </div>
      <p>⚠️ No <code>reference.png</code> found for this experiment. Visual comparison skipped. Add a reference screenshot to <code>experiments/${experiment}/screenshots/reference.png</code> to enable visual scoring.</p>`;

  // Score metrics
  const score = result.overallVisualScore;
  const metricsSection = `
    <div class="card">
      <div class="card-title">Visual Fidelity Score</div>
      <div class="score-display" style="color: ${score !== null ? scoreColor(score) : "#64748b"}">
        ${score !== null ? score.toFixed(2) : "N/A"}
        <span style="font-size:16px;color:var(--text-muted)"> / 100</span>
      </div>
      <div style="margin-top:8px">${score !== null ? scoreBadge(score) : '<span class="badge badge-muted">N/A</span>'}</div>
    </div>
    <div class="card">
      <div class="card-title">Metrics</div>
      ${table(
        ["Metric", "Value", "Description"],
        [
          ["SSIM", result.ssim !== null ? result.ssim.toFixed(4) : "N/A", "Structural similarity (1.0 = identical)"],
          ["Pixel Difference", result.pixelDifference !== null ? `${result.pixelDifference.toFixed(2)}%` : "N/A", "Percentage of differing pixels"],
          ["MSE", result.mse !== null ? result.mse.toFixed(2) : "N/A", "Mean squared error"],
          ["PSNR", result.psnr !== null ? (result.psnr === Infinity ? "∞" : `${result.psnr.toFixed(2)} dB`) : "N/A", "Peak signal-to-noise ratio"],
          ["Dimensions", result.width !== null ? `${result.width} × ${result.height}` : "N/A", "Comparison canvas size"],
        ]
      )}
    </div>`;

  const body = `
    <div class="header">
      <h1>Visual Fidelity Report — ${experiment}</h1>
      <div class="subtitle">Generated ${result.timestamp}</div>
    </div>
    <div class="grid-2">
      ${metricsSection}
    </div>
    ${imageSection}
    <div class="footer">Design Fidelity Benchmark v2.0 — Visual Evaluation Engine</div>
  `;

  const html = htmlDocument(`Visual Report — ${experiment}`, body);

  // Write to results/<experiment>/visual-report.html
  const dir = resultsDir(experiment);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(join(dir, "visual-report.html"), html, "utf-8");

  return html;
}

function scoreColor(score: number): string {
  if (score >= 80) return "var(--green)";
  if (score >= 50) return "var(--amber)";
  return "var(--red)";
}
