# How to Run One Benchmark

This guide walks through running the full benchmark pipeline for a single experiment.

## Prerequisites

```bash
# Install root dependencies
npm install

# Install Playwright Chromium (for screenshot capture)
npx playwright install chromium
```

## Step 1: Run the Full Pipeline

```bash
npm run benchmark stripe
```

This runs:
1. `npm install` in the experiment directory
2. `npm run build` — verifies the project compiles
3. `npm run lint` — checks for lint errors
4. Screenshot capture via Playwright
5. Visual evaluation (SSIM + pixel diff against reference.png)
6. Token audit (DESIGN.md vs Tailwind/CSS)
7. HTML report generation
8. Dashboard update

## Step 2: Check the Results

```bash
# Open the per-experiment report
open results/stripe/report.html

# Check the visual comparison
open results/stripe/visual-report.html

# View the diff image
open results/stripe/diff.png
```

## Step 3: Check the JSON Scores

```bash
# Visual scores
cat results/stripe/evaluation.json

# Token audit details
cat results/stripe/token-audit.json
```

## Example Output

```json
// results/stripe/evaluation.json
{
  "experiment": "stripe",
  "pixelDifference": 40.1,
  "ssim": 0.8663,
  "overallVisualScore": 76.0,
  "hasReference": true
}
```

## Available Experiments

```bash
npm run benchmark stripe      # Stripe (has reference screenshot)
npm run benchmark github      # GitHub
npm run benchmark apple       # Apple
npm run benchmark arc         # Arc
npm run benchmark linear      # Linear
npm run benchmark notion      # Notion
npm run benchmark raycast     # Raycast
npm run benchmark supabase    # Supabase
npm run benchmark vercel      # Vercel
npm run benchmark airbnb      # Airbnb
```

## Run a Single Step

```bash
# Visual evaluation only
npm run evaluate stripe

# Screenshot capture only
npm run capture stripe

# Token audit only
npm run token-audit

# Report generation only
npm run report
```
