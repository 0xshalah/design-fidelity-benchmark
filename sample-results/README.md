# Sample Results

These are **example outputs** from running the benchmark pipeline. They are committed to the repository so you can see what the benchmark produces without running it yourself.

**These are NOT canonical results.** To generate fresh results, run:

```bash
npm run benchmark
```

## What's here

| File | Description |
|---|---|
| `dashboard.html` | Global sortable dashboard — open in a browser to see all 10 experiments |
| `evaluation.json` | Visual evaluation scores for all 10 experiments (Stripe has a score, others are null) |
| `token-audit.json` | Token fidelity audit summary for all 10 experiments |
| `stripe/report.html` | Per-experiment HTML report for Stripe (visual + token + prompt scores) |
| `stripe/visual-report.html` | Side-by-side visual comparison for Stripe (reference vs generated + diff) |
| `stripe/evaluation.json` | Per-experiment visual evaluation for Stripe |
| `stripe/token-audit.json` | Per-experiment token audit detail for Stripe |

## How to view

Open `dashboard.html` or `stripe/report.html` in any web browser. Reports are self-contained HTML (images embedded as base64).

## Generating fresh results

```bash
npm install
npx playwright install chromium
npm run benchmark
```

Results will be written to `results/` (gitignored). The `sample-results/` directory is for reference only.
