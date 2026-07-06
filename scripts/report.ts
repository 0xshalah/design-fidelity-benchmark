/**
 * scripts/report.ts
 *
 * Per-experiment HTML report generator.
 *
 * Aggregates all audit data for a single experiment into a comprehensive,
 * self-contained HTML report:
 *   - Visual fidelity score (from evaluation.json)
 *   - Token fidelity (from token-audit.json)
 *   - Prompt integrity (from prompt-audit.json)
 *   - Build & lint status (from results.json)
 *   - Model & timestamp metadata
 *
 * Output: results/<experiment>/report.html
 *
 * Exports:
 *   - generateExperimentReport(name: string): Promise<string>
 *   - generateAllReports(): Promise<void>
 */

import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import {
  experimentFile,
  resultsDir,
  listExperiments,
  readResults,
  readModel,
  RESULTS,
} from "./lib/experiments";
import { htmlDocument, scoreBadge, statusBadge, table } from "./lib/html";
import { toDataURL } from "./lib/image";

interface ReportData {
  experiment: string;
  visualScore: number | null;
  ssim: number | null;
  pixelDifference: number | null;
  hasReference: boolean;
  tokenStatus: string;
  tokenPassed: number;
  tokenTotal: number;
  tokenFailed: number;
  promptStatus: string;
  promptMessage: string;
  build: boolean;
  lint: boolean;
  model: string;
  timestamp: string;
}

async function loadReportData(name: string): Promise<ReportData> {
  // Load evaluation.json
  let visualScore: number | null = null;
  let ssim: number | null = null;
  let pixelDifference: number | null = null;
  let hasReference = false;
  const evalPath = join(resultsDir(name), "evaluation.json");
  if (existsSync(evalPath)) {
    try {
      const evalData = JSON.parse(await readFile(evalPath, "utf-8"));
      visualScore = evalData.overallVisualScore ?? null;
      ssim = evalData.ssim ?? null;
      pixelDifference = evalData.pixelDifference ?? null;
      hasReference = evalData.hasReference ?? false;
    } catch {}
  }

  // Load token-audit.json
  let tokenStatus = "N/A";
  let tokenPassed = 0;
  let tokenTotal = 0;
  let tokenFailed = 0;
  const tokenPath = join(resultsDir(name), "token-audit.json");
  if (existsSync(tokenPath)) {
    try {
      const tokenData = JSON.parse(await readFile(tokenPath, "utf-8"));
      tokenStatus = tokenData.overallStatus ?? "N/A";
      tokenPassed = tokenData.passed ?? 0;
      tokenTotal = tokenData.totalTokens ?? 0;
      tokenFailed = tokenData.failed ?? 0;
    } catch {}
  }

  // Load prompt-audit.json (global, extract per-experiment)
  let promptStatus = "N/A";
  let promptMessage = "Not audited";
  const promptPath = join(RESULTS, "prompt-audit.json");
  if (existsSync(promptPath)) {
    try {
      const promptData = JSON.parse(await readFile(promptPath, "utf-8"));
      const expPrompt = promptData.experimentPrompts?.find(
        (p: any) => p.experiment === name
      );
      if (expPrompt) {
        promptStatus = expPrompt.status;
        promptMessage = expPrompt.message;
      }
    } catch {}
  }

  // Load results.json (build/lint/metadata)
  const results = readResults(name) || {};
  const build = results.build !== false;
  const lint = results.lint !== false;
  const model = readModel(name) || (results.model as string) || "unknown";
  const timestamp = (results.timestamp as string) || new Date().toISOString();

  return {
    experiment: name,
    visualScore,
    ssim,
    pixelDifference,
    hasReference,
    tokenStatus,
    tokenPassed,
    tokenTotal,
    tokenFailed,
    promptStatus,
    promptMessage,
    build,
    lint,
    model,
    timestamp,
  };
}

/**
 * Generate a comprehensive HTML report for a single experiment.
 */
export async function generateExperimentReport(name: string): Promise<string> {
  const data = await loadReportData(name);

  // Load generated screenshot
  const genPath = experimentFile(name, "screenshots", "generated.png");
  const genDataURL = existsSync(genPath) ? await toDataURL(genPath) : "";

  // Load diff image
  const diffPath = join(resultsDir(name), "diff.png");
  const diffDataURL = existsSync(diffPath) ? await toDataURL(diffPath) : "";

  // Summary cards
  const scoreCards = `
    <div class="grid-3">
      <div class="card">
        <div class="card-title">Visual Fidelity</div>
        <div class="score-display" style="color: ${scoreColor(data.visualScore)}">
          ${data.visualScore !== null ? data.visualScore.toFixed(1) : "N/A"}
        </div>
        <div style="margin-top:6px">
          ${data.visualScore !== null ? scoreBadge(data.visualScore) : statusBadge(null)}
        </div>
      </div>
      <div class="card">
        <div class="card-title">Token Fidelity</div>
        <div class="score-display" style="color: ${tokenColor(data.tokenStatus)}">
          ${data.tokenPassed}/${data.tokenTotal}
        </div>
        <div style="margin-top:6px">${statusBadge(data.tokenStatus === "PASS" ? true : data.tokenStatus === "WARNING" ? null : false)}</div>
      </div>
      <div class="card">
        <div class="card-title">Prompt Integrity</div>
        <div class="score-display" style="color: ${data.promptStatus === "PASS" ? "var(--green)" : "var(--red)"}">
          ${data.promptStatus === "PASS" ? "✓" : data.promptStatus === "FAIL" ? "✗" : "?"}
        </div>
        <div style="margin-top:6px">${statusBadge(data.promptStatus === "PASS" ? true : false)}</div>
      </div>
    </div>`;

  // Metadata table
  const metadataSection = `
    <div class="card">
      <div class="card-title">Experiment Metadata</div>
      ${table(
        ["Field", "Value"],
        [
          ["Experiment", data.experiment],
          ["Model", `<code>${data.model}</code>`],
          ["Build", statusBadge(data.build)],
          ["Lint", statusBadge(data.lint)],
          ["Timestamp", data.timestamp],
          ["Has Reference", data.hasReference ? "✓ Yes" : "✗ No"],
          ["Prompt", data.promptMessage],
        ]
      )}
    </div>`;

  // Visual metrics
  const visualSection = data.visualScore !== null ? `
    <div class="card">
      <div class="card-title">Visual Metrics</div>
      ${table(
        ["Metric", "Value", "Description"],
        [
          ["Overall Score", data.visualScore!.toFixed(2), "Weighted: 60% SSIM + 40% pixel similarity"],
          ["SSIM", data.ssim!.toFixed(4), "Structural similarity index (1.0 = identical)"],
          ["Pixel Diff", `${data.pixelDifference!.toFixed(2)}%`, "Percentage of differing pixels"],
        ]
      )}
    </div>` : "";

  // Screenshots
  const screenshotSection = `
    <div class="card">
      <div class="card-title">Screenshots</div>
      <div class="image-grid">
        ${genDataURL ? `<div>${imageBlockHtml("Generated", genDataURL)}</div>` : ""}
        ${diffDataURL ? `<div>${imageBlockHtml("Pixel Diff", diffDataURL)}</div>` : ""}
      </div>
    </div>`;

  // Token checks detail
  const tokenPath = join(resultsDir(name), "token-audit.json");
  let tokenDetail = "";
  if (existsSync(tokenPath)) {
    try {
      const tokenData = JSON.parse(await readFile(tokenPath, "utf-8"));
      if (tokenData.checks && tokenData.checks.length > 0) {
        const failedChecks = tokenData.checks.filter((c: any) => c.status === "FAIL");
        const warnChecks = tokenData.checks.filter((c: any) => c.status === "WARNING");
        if (failedChecks.length > 0 || warnChecks.length > 0) {
          const rows = [...failedChecks, ...warnChecks].map((c: any) => [
            c.category,
            c.token,
            `<code>${c.designValue}</code>`,
            c.status,
            c.message,
          ]);
          tokenDetail = `
            <div class="card">
              <div class="card-title">Token Issues (${failedChecks.length} failed, ${warnChecks.length} warnings)</div>
              ${table(["Category", "Token", "Design Value", "Status", "Message"], rows)}
            </div>`;
        }
      }
    } catch {}
  }

  const body = `
    <div class="header">
      <h1>Experiment Report — ${data.experiment}</h1>
      <div class="subtitle">Design Fidelity Benchmark v2.0 — ${new Date().toISOString()}</div>
    </div>
    ${scoreCards}
    <h2>Metadata</h2>
    ${metadataSection}
    ${visualSection}
    <h2>Screenshots</h2>
    ${screenshotSection}
    ${tokenDetail ? `<h2>Token Audit Issues</h2>${tokenDetail}` : ""}
    <div class="footer">
      <a href="../index.html">← Back to Dashboard</a>
      &nbsp;|&nbsp;
      <a href="visual-report.html">Visual Report</a>
      &nbsp;|&nbsp;
      Design Fidelity Benchmark v2.0
    </div>
  `;

  const html = htmlDocument(`Report — ${data.experiment}`, body);

  // Write to results/<experiment>/report.html
  const dir = resultsDir(name);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(join(dir, "report.html"), html, "utf-8");

  console.log(`  ✓ ${name}: report.html`);

  return html;
}

/**
 * Generate reports for all experiments.
 */
export async function generateAllReports(): Promise<void> {
  const experiments = listExperiments();

  console.log("\n\x1b[1mExperiment Reports\x1b[0m\n");

  for (const name of experiments) {
    await generateExperimentReport(name);
  }

  console.log(`\n  Generated ${experiments.length} reports\n`);
}

function scoreColor(score: number | null): string {
  if (score === null) return "var(--text-muted)";
  if (score >= 80) return "var(--green)";
  if (score >= 50) return "var(--amber)";
  return "var(--red)";
}

function tokenColor(status: string): string {
  if (status === "PASS") return "var(--green)";
  if (status === "WARNING") return "var(--amber)";
  return "var(--red)";
}

function imageBlockHtml(label: string, dataURL: string): string {
  return `<div class="image-label">${label}</div><img class="screenshot" src="${dataURL}" alt="${label}" />`;
}
