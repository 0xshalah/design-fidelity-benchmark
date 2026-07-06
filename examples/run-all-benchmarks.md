# How to Run All Benchmarks

This guide walks through running the full benchmark pipeline for all 10 experiments.

## Prerequisites

```bash
# Install root dependencies
npm install

# Install Playwright Chromium
npx playwright install chromium
```

## Step 1: Lock Shared File Hashes

Before running, lock the shared file hashes to ensure reproducibility:

```bash
npx tsx scripts/cli.ts lock
```

This generates `scripts/manifest.json` with SHA256 hashes of all shared files.

## Step 2: Run All Experiments

```bash
npm run benchmark
```

This runs the full pipeline for all 10 experiments sequentially:

1. For each experiment: install → build → lint → capture screenshot
2. Visual evaluation (SSIM + pixel diff) for all experiments
3. Token audit for all experiments
4. Prompt integrity audit
5. Per-experiment HTML reports
6. Global dashboard

## Step 3: Generate Reports

If you only need to regenerate reports from existing data:

```bash
npm run report
npm run dashboard
```

## Step 4: View Results

```bash
# Global dashboard (sortable table of all experiments)
open results/index.html

# Per-experiment reports
open results/stripe/report.html
open results/github/report.html
# ... etc.

# Leaderboard (markdown)
cat results/leaderboard.md
```

## Step 5: Run Audits Separately

```bash
# Token fidelity audit (all experiments)
npm run token-audit

# Prompt integrity audit (shared files)
npm run prompt-audit
```

## Estimated Time

| Step | Time |
|---|---|
| npm install (10 experiments) | ~2–3 min |
| npm run build (10 experiments) | ~2–3 min |
| npm run lint (10 experiments) | ~1 min |
| Screenshot capture | ~2 min |
| Visual evaluation | ~30 sec |
| Token audit | ~10 sec |
| Reports + dashboard | ~10 sec |
| **Total** | **~8–10 min** |
