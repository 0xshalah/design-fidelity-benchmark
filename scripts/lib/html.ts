/**
 * scripts/lib/html.ts
 *
 * Shared HTML generation utilities used by report.ts, report generators,
 * and dashboard.ts. Provides CSS, layout primitives, and helpers for
 * embedding images and rendering tables.
 *
 * Exports:
 *   - baseCSS: string  (shared stylesheet for all generated HTML)
 *   - htmlDocument(title, bodyContent): string
 *   - scoreBadge(score): string  (colored badge: green/amber/red)
 *   - statusBadge(passed): string
 *   - table(headers, rows): string
 *   - imageBlock(label, dataURL, alt): string
 */

/** Shared CSS for all generated HTML reports and dashboards. */
export const baseCSS = `
  :root {
    --bg: #0d1117;
    --surface: #161b22;
    --surface-alt: #1c2330;
    --border: #30363d;
    --text: #e6edf3;
    --text-muted: #8b949e;
    --accent: #2f81f7;
    --green: #3fb950;
    --amber: #d29922;
    --red: #f85149;
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    --mono: 'SF Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  h1 { font-size: 28px; font-weight: 700; margin: 32px 0 8px; }
  h2 { font-size: 20px; font-weight: 600; margin: 32px 0 12px; color: var(--text); }
  h3 { font-size: 16px; font-weight: 600; margin: 24px 0 8px; color: var(--text-muted); }
  p { color: var(--text-muted); margin-bottom: 12px; }
  .header {
    border-bottom: 1px solid var(--border);
    padding: 20px 0;
    margin-bottom: 32px;
  }
  .header h1 { margin: 0; }
  .header .subtitle { color: var(--text-muted); font-size: 14px; margin-top: 4px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 16px;
  }
  .card-title {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
    margin-bottom: 12px;
  }
  .score-display {
    font-size: 36px;
    font-weight: 700;
    font-family: var(--mono);
  }
  .metric-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
  }
  .metric-row:last-child { border-bottom: none; }
  .metric-label { color: var(--text-muted); font-size: 14px; }
  .metric-value { font-family: var(--mono); font-weight: 600; }
  table { width: 100%; border-collapse: collapse; }
  th {
    text-align: left;
    padding: 10px 12px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
    border-bottom: 1px solid var(--border);
    cursor: pointer;
  }
  th:hover { color: var(--accent); }
  td {
    padding: 10px 12px;
    font-size: 14px;
    border-bottom: 1px solid var(--border);
  }
  tr:hover { background: var(--surface-alt); }
  .badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
  }
  .badge-green { background: rgba(63,185,80,0.15); color: var(--green); border: 1px solid rgba(63,185,80,0.3); }
  .badge-amber { background: rgba(210,153,34,0.15); color: var(--amber); border: 1px solid rgba(210,153,34,0.3); }
  .badge-red { background: rgba(248,81,73,0.15); color: var(--red); border: 1px solid rgba(248,81,73,0.3); }
  .badge-muted { background: rgba(139,148,158,0.15); color: var(--text-muted); border: 1px solid var(--border); }
  img.screenshot {
    width: 100%;
    border-radius: 8px;
    border: 1px solid var(--border);
    display: block;
  }
  .image-label {
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .image-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
  .image-grid .full { grid-column: 1 / -1; }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  .footer { border-top: 1px solid var(--border); padding: 24px 0; margin-top: 40px; text-align: center; color: var(--text-muted); font-size: 13px; }
  .pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px; border-radius: 9999px; font-size: 13px; }
`;

/**
 * Wrap body content in a full HTML document with shared CSS.
 */
export function htmlDocument(title: string, bodyContent: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>${baseCSS}</style>
</head>
<body>
  <div class="container">
    ${bodyContent}
  </div>
</body>
</html>`;
}

/**
 * Render a colored score badge based on a 0–100 score.
 */
export function scoreBadge(score: number): string {
  const cls = score >= 80 ? "badge-green" : score >= 50 ? "badge-amber" : "badge-red";
  const text = score >= 80 ? "PASS" : score >= 50 ? "WARN" : "FAIL";
  return `<span class="badge ${cls}">${text}</span>`;
}

/**
 * Render a green/red status badge for boolean values.
 */
export function statusBadge(passed: boolean | null): string {
  if (passed === null) return `<span class="badge badge-muted">N/A</span>`;
  return passed
    ? `<span class="badge badge-green">PASS</span>`
    : `<span class="badge badge-red">FAIL</span>`;
}

/**
 * Render an HTML table from headers and row arrays.
 */
export function table(headers: string[], rows: (string | number)[][]): string {
  const th = headers.map((h) => `<th>${h}</th>`).join("");
  const tr = rows
    .map((row) => {
      const tds = row.map((c) => `<td>${c}</td>`).join("");
      return `<tr>${tds}</tr>`;
    })
    .join("");
  return `<table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
}

/**
 * Render an image block with label, used in visual comparison reports.
 */
export function imageBlock(label: string, dataURL: string, alt: string): string {
  return `<div>
    <div class="image-label">${label}</div>
    <img class="screenshot" src="${dataURL}" alt="${alt}" />
  </div>`;
}
