/**
 * scripts/dashboard.ts
 *
 * Global Dashboard Generator.
 *
 * Generates results/index.html — a self-contained, sortable dashboard
 * aggregating all benchmark data across all experiments.
 *
 * Sections:
 *   1. Leaderboard table (sortable by any column)
 *   2. Visual score comparison
 *   3. Token fidelity summary
 *   4. Prompt integrity status
 *   5. Build & lint status
 *
 * The table is client-side sortable using vanilla JavaScript (no dependencies).
 *
 * Exports:
 *   - generateDashboard(): Promise<string>
 */

import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import {
  listExperiments,
  readResults,
  readModel,
  RESULTS,
  resultsDir,
} from "./lib/experiments";
import { baseCSS, htmlDocument, statusBadge } from "./lib/html";

interface DashboardRow {
  experiment: string;
  brand: string;
  build: boolean;
  lint: boolean;
  visualScore: number | null;
  ssim: number | null;
  pixelDiff: number | null;
  tokenStatus: string;
  tokenPassed: number;
  tokenTotal: number;
  promptStatus: string;
  model: string;
  reportLink: string;
}

async function loadDashboardData(): Promise<DashboardRow[]> {
  const experiments = listExperiments();
  const rows: DashboardRow[] = [];

  for (const name of experiments) {
    // results.json
    const results = readResults(name) || {};
    const build = results.build !== false;
    const lint = results.lint !== false;
    const model = readModel(name) || (results.model as string) || "unknown";

    // evaluation.json
    let visualScore: number | null = null;
    let ssim: number | null = null;
    let pixelDiff: number | null = null;
    const evalPath = join(resultsDir(name), "evaluation.json");
    if (existsSync(evalPath)) {
      try {
        const d = JSON.parse(await readFile(evalPath, "utf-8"));
        visualScore = d.overallVisualScore ?? null;
        ssim = d.ssim ?? null;
        pixelDiff = d.pixelDifference ?? null;
      } catch {}
    }

    // token-audit.json
    let tokenStatus = "N/A";
    let tokenPassed = 0;
    let tokenTotal = 0;
    const tokenPath = join(resultsDir(name), "token-audit.json");
    if (existsSync(tokenPath)) {
      try {
        const d = JSON.parse(await readFile(tokenPath, "utf-8"));
        tokenStatus = d.overallStatus ?? "N/A";
        tokenPassed = d.passed ?? 0;
        tokenTotal = d.totalTokens ?? 0;
      } catch {}
    }

    // prompt-audit.json
    let promptStatus = "N/A";
    const promptPath = join(RESULTS, "prompt-audit.json");
    if (existsSync(promptPath)) {
      try {
        const d = JSON.parse(await readFile(promptPath, "utf-8"));
        const exp = d.experimentPrompts?.find((p: any) => p.experiment === name);
        if (exp) promptStatus = exp.status;
      } catch {}
    }

    rows.push({
      experiment: name,
      brand: capitalize(name),
      build,
      lint,
      visualScore,
      ssim,
      pixelDiff,
      tokenStatus,
      tokenPassed,
      tokenTotal,
      promptStatus,
      model,
      reportLink: `${name}/report.html`,
    });
  }

  return rows;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function scoreCell(score: number | null): string {
  if (score === null) return `<td class="metric-value" style="color:var(--text-muted)">N/A</td>`;
  const color = score >= 80 ? "var(--green)" : score >= 50 ? "var(--amber)" : "var(--red)";
  return `<td class="metric-value" style="color:${color}">${score.toFixed(1)}</td>`;
}

function tokenCell(status: string, passed: number, total: number): string {
  if (status === "N/A") return `<td style="color:var(--text-muted)">N/A</td>`;
  const color = status === "PASS" ? "var(--green)" : status === "WARNING" ? "var(--amber)" : "var(--red)";
  return `<td class="metric-value" style="color:${color}">${passed}/${total}</td>`;
}

/**
 * Generate the global dashboard HTML and write to results/index.html.
 */
export async function generateDashboard(): Promise<string> {
  console.log("\n\x1b[1mGlobal Dashboard\x1b[0m\n");

  const rows = await loadDashboardData();

  // Build table rows
  const tableRows = rows
    .map(
      (r) => `<tr>
        <td><a href="${r.reportLink}">${r.brand}</a></td>
        <td>${statusBadge(r.build)}</td>
        <td>${statusBadge(r.lint)}</td>
        ${scoreCell(r.visualScore)}
        <td class="metric-value">${r.ssim !== null ? r.ssim.toFixed(4) : "N/A"}</td>
        <td class="metric-value">${r.pixelDiff !== null ? r.pixelDiff.toFixed(1) + "%" : "N/A"}</td>
        ${tokenCell(r.tokenStatus, r.tokenPassed, r.tokenTotal)}
        <td>${statusBadge(r.promptStatus === "PASS" ? true : r.promptStatus === "FAIL" ? false : null)}</td>
        <td><code>${r.model}</code></td>
        <td><a href="${r.reportLink}">View →</a></td>
      </tr>`
    )
    .join("\n");

  // Summary stats
  const totalExp = rows.length;
  const buildOk = rows.filter((r) => r.build).length;
  const lintOk = rows.filter((r) => r.lint).length;
  const visualOk = rows.filter((r) => r.visualScore !== null && r.visualScore >= 80).length;
  const tokenOk = rows.filter((r) => r.tokenStatus === "PASS").length;
  const promptOk = rows.filter((r) => r.promptStatus === "PASS").length;

  // Sortable table script (vanilla JS, no deps)
  const sortScript = `
    <script>
      document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
          const table = th.closest('table');
          const tbody = table.querySelector('tbody');
          const idx = Array.from(th.parentNode.children).indexOf(th);
          const dir = th.dataset.dir === 'asc' ? 'desc' : 'asc';
          th.dataset.dir = dir;
          const rows = Array.from(tbody.querySelectorAll('tr'));
          rows.sort((a, b) => {
            let av = a.children[idx].innerText.trim().replace('%','').replace('N/A','-1');
            let bv = b.children[idx].innerText.trim().replace('%','').replace('N/A','-1');
            const an = parseFloat(av); const bn = parseFloat(bv);
            if (!isNaN(an) && !isNaN(bn)) return dir === 'asc' ? an - bn : bn - an;
            return dir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
          });
          rows.forEach(r => tbody.appendChild(r));
        });
      });
    </script>
  `;

  const body = `
    <div class="header">
      <h1>Design Fidelity Benchmark — Dashboard</h1>
      <div class="subtitle">Generated ${new Date().toISOString()} · v2.0</div>
    </div>

    <div class="grid-3" style="margin-bottom: 32px">
      <div class="card">
        <div class="card-title">Experiments</div>
        <div class="score-display">${totalExp}</div>
      </div>
      <div class="card">
        <div class="card-title">Build & Lint</div>
        <div class="score-display" style="color:var(--green)">${buildOk}/${totalExp}</div>
      </div>
      <div class="card">
        <div class="card-title">Token Fidelity</div>
        <div class="score-display" style="color:${tokenOk === totalExp ? "var(--green)" : "var(--amber)"}">${tokenOk}/${totalExp}</div>
      </div>
    </div>

    <h2>Leaderboard</h2>
    <table id="leaderboard">
      <thead>
        <tr>
          <th data-sort>Experiment</th>
          <th data-sort>Build</th>
          <th data-sort>Lint</th>
          <th data-sort>Visual Score</th>
          <th data-sort>SSIM</th>
          <th data-sort>Pixel Diff</th>
          <th data-sort>Token Fidelity</th>
          <th data-sort>Prompt Integrity</th>
          <th data-sort>Model</th>
          <th>Report</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
    </table>
    ${sortScript}

    <div class="footer">
      Design Fidelity Benchmark v2.0 — Click column headers to sort.
      &nbsp;|&nbsp;
      <a href="leaderboard.md">Markdown Leaderboard</a>
      &nbsp;|&nbsp;
      <a href="comparison.md">Comparison Report</a>
      &nbsp;|&nbsp;
      <a href="final-audit.md">Final Audit</a>
    </div>
  `;

  const html = htmlDocument("Design Fidelity Benchmark — Dashboard", body);

  // Write to results/index.html
  if (!existsSync(RESULTS)) {
    await mkdir(RESULTS, { recursive: true });
  }
  await writeFile(join(RESULTS, "index.html"), html, "utf-8");

  console.log(`  ✓ results/index.html (${rows.length} experiments)\n`);

  return html;
}
