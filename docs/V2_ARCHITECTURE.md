# Design Fidelity Benchmark v2.0 — Architecture

## 1. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLI Entry Point                                  │
│                      scripts/cli.ts                                      │
│                                                                          │
│   benchmark  evaluate  capture  token-audit  prompt-audit  report  dash │
└──────┬──────────┬──────────┬──────────┬────────────┬──────────┬───────┘
       │          │          │          │            │          │
       ▼          ▼          ▼          ▼            ▼          ▼
┌──────────┐ ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ ┌─────────┐
│  Build   │ │ Evaluate│ │ Capture  │ │  Token   │ │ Prompt │ │ Report  │
│  + Lint  │ │  Engine │ │  Screens │ │  Audit   │ │ Audit  │ │ + Dash  │
│ (execSync)│ │         │ │(Playwright)│ │          │ │        │ │          │
└────┬─────┘ └────┬────┘ └────┬─────┘ └────┬─────┘ └───┬────┘ └────┬────┘
     │            │           │            │           │           │
     │            ▼           │            │           │           │
     │     ┌──────────┐      │            │           │           │
     │     │pixel-diff│      │            │           │           │
     │     │  ssim    │      │            │           │           │
     │     │  report  │      │            │           │           │
     │     └────┬─────┘      │            │           │           │
     │          │            │            │           │           │
     ▼          ▼            ▼            ▼           ▼           ▼
┌──────────────────────────────────────────────────────────────────────┐
│                          Shared Library                                │
│  ┌──────────────┐ ┌─────────┐ ┌──────────┐ ┌──────────────────────┐ │
│  │ experiments  │ │  image  │ │   html   │ │     integrity        │ │
│  │  (paths,     │ │ (pngjs) │ │ (CSS,    │ │ (SHA256, manifest)   │ │
│  │   discovery) │ │         │ │  badges) │ │                      │ │
│  └──────────────┘ └─────────┘ └──────────┘ └──────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        Output (results/)                               │
│                                                                       │
│  ┌─── Global ──────────────────┐  ┌─── Per-Experiment ──────────────┐│
│  │ evaluation.json             │  │ <exp>/evaluation.json           ││
│  │ token-audit.json            │  │ <exp>/token-audit.json          ││
│  │ prompt-audit.json           │  │ <exp>/report.html               ││
│  │ index.html (dashboard)      │  │ <exp>/visual-report.html        ││
│  │ leaderboard.md              │  │ <exp>/diff.png                  ││
│  │ comparison.md               │  │                                 ││
│  │ final-audit.md              │  │                                 ││
│  └─────────────────────────────┘  └─────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────────┘
```

## 2. New Folder Tree

```
design-fidelity-benchmark/
├── .github/
│   └── workflows/
│       └── benchmark.yml              # CI pipeline (install→build→evaluate→report)
├── scripts/
│   ├── cli.ts                         # Unified CLI (all commands)
│   ├── benchmark.ts                   # Legacy CLI (lock, run, verify)
│   ├── capture-screenshots.ts         # Playwright screenshot capture
│   ├── token-audit.ts                 # DESIGN.md vs Tailwind/CSS token audit
│   ├── prompt-audit.ts                # Shared file hash integrity
│   ├── report.ts                      # Per-experiment HTML report
│   ├── dashboard.ts                   # Global sortable dashboard
│   ├── evaluate/
│   │   ├── index.ts                   # Evaluation orchestrator
│   │   ├── pixel-diff.ts              # Pixel difference + diff image
│   │   ├── ssim.ts                    # SSIM (Wang et al. 2004)
│   │   └── report.ts                  # HTML visual comparison report
│   ├── lib/
│   │   ├── experiments.ts             # Experiment discovery, paths, metadata
│   │   ├── image.ts                   # PNG load/encode (pngjs)
│   │   ├── html.ts                    # Shared CSS, tables, badges
│   │   └── integrity.ts               # SHA256 hashing, manifest
│   ├── manifest.json                  # Locked shared file hashes
│   ├── validate.cjs                   # Legacy v1 validation
│   ├── capture-all.cjs                # Legacy v1 capture
│   └── README.md                      # Script documentation
├── shared/                            # Controlled variables (frozen)
│   ├── PRD.md
│   ├── COPY.md
│   ├── COMPONENT_TREE.md
│   ├── TECH_STACK.md
│   ├── PROMPT.md
│   └── ... (other shared specs)
├── experiments/                       # 10 experiments (frozen, read-only)
│   ├── linear/
│   ├── stripe/
│   ├── vercel/
│   ├── apple/
│   ├── notion/
│   ├── raycast/
│   ├── supabase/
│   ├── github/
│   ├── airbnb/
│   └── arc/
├── results/                           # Generated output
│   ├── index.html                     # Global dashboard
│   ├── evaluation.json                # Global visual scores
│   ├── token-audit.json               # Global token audit
│   ├── prompt-audit.json              # Prompt integrity
│   ├── leaderboard.md                 # Markdown leaderboard
│   ├── comparison.md                  # Visual comparison report
│   ├── final-audit.md                 # Final audit report
│   └── <experiment>/
│       ├── evaluation.json            # Per-experiment visual score
│       ├── token-audit.json           # Per-experiment token detail
│       ├── report.html                # Comprehensive experiment report
│       ├── visual-report.html         # Visual comparison (ref vs gen)
│       └── diff.png                   # Pixel diff overlay (if reference)
├── docs/                              # Documentation
├── package.json                       # Root package (v2.0.0)
├── tsconfig.json                      # TypeScript config for scripts
└── README.md
```

## 3. CLI Usage

```bash
# ── Full Pipeline ───────────────────────────────────────────
npm run benchmark                    # All experiments
npm run benchmark stripe             # Single experiment
npm run benchmark all                # Explicit "all"

# ── Visual Evaluation ──────────────────────────────────────
npm run evaluate all                 # Evaluate all experiments
npm run evaluate stripe              # Evaluate one experiment

# ── Screenshot Capture ─────────────────────────────────────
npm run capture all                  # Capture all screenshots
npm run capture linear               # Capture one screenshot

# ── Audits ─────────────────────────────────────────────────
npm run token-audit                  # Token fidelity (all experiments)
npm run prompt-audit                 # Prompt integrity (shared files)

# ── Reports ────────────────────────────────────────────────
npm run report                       # Generate per-experiment reports
npm run dashboard                    # Generate global dashboard

# ── Manifest ───────────────────────────────────────────────
npx tsx scripts/cli.ts lock          # Lock shared file hashes
npx tsx scripts/cli.ts verify stripe # Verify experiment integrity

# ── Help ───────────────────────────────────────────────────
npm run benchmark --help             # Show CLI help
```

## 4. Example Generated Output

### results/evaluation.json (Stripe)
```json
{
  "experiment": "stripe",
  "pixelDifference": 40.1,
  "ssim": 0.8663,
  "overallVisualScore": 76.0,
  "mse": 1234.56,
  "psnr": 17.22,
  "width": 1440,
  "height": 3520,
  "hasReference": true,
  "timestamp": "2026-07-06T08:30:00.000Z"
}
```

### results/stripe/token-audit.json (excerpt)
```json
{
  "experiment": "stripe",
  "totalTokens": 29,
  "passed": 0,
  "warnings": 0,
  "failed": 29,
  "overallStatus": "FAIL",
  "checks": [
    {
      "category": "color",
      "token": "Primary",
      "designValue": "#635BFF",
      "tailwindFound": false,
      "cssFound": false,
      "status": "FAIL",
      "message": "Not found in Tailwind config or CSS variables"
    }
  ]
}
```

### results/prompt-audit.json (excerpt)
```json
{
  "timestamp": "2026-07-06T08:35:00.000Z",
  "manifestVersion": 1,
  "overallStatus": "PASS",
  "sharedFiles": [
    { "file": "PRD.md", "status": "PASS" },
    { "file": "COPY.md", "status": "PASS" }
  ],
  "experimentPrompts": [
    { "experiment": "stripe", "hasPromptMd": true, "isStub": true, "status": "FAIL" }
  ]
}
```

### results/index.html
A dark-themed dashboard with:
- Summary cards (experiments count, build/lint pass rate, token fidelity)
- Sortable leaderboard table (click headers to sort)
- Links to per-experiment reports

### results/stripe/report.html
A comprehensive report with:
- Score cards (Visual, Token, Prompt)
- Metadata table (model, build, lint, timestamp)
- Visual metrics (SSIM, pixel diff, overall score)
- Embedded screenshots (generated + diff)
- Token audit issues (if any)

## 5. Future Extension Points

### 5.1. Color Histogram Distance
Add a color distribution comparison metric to `scripts/evaluate/`:
```
scripts/evaluate/color-histogram.ts
```
Compare the RGB histogram of reference vs generated to catch color palette drift.

### 5.2. Layout Alignment Score
Add a DOM-structure comparison that uses Playwright to extract the box model
of both pages and compare element positions:
```
scripts/evaluate/layout-alignment.ts
```

### 5.3. Multi-Viewport Testing
Extend `capture-screenshots.ts` to capture at multiple viewport sizes
(mobile 375px, tablet 768px, desktop 1440px) and evaluate each.

### 5.4. Automated Reference Capture
Add a script to automatically capture reference screenshots from live
brand websites (requires network access and brand URL list):
```
scripts/capture-references.ts
```

### 5.5. Scoring Weights Configuration
Add a `benchmark.config.json` that allows customizing metric weights:
```json
{
  "weights": {
    "ssim": 0.6,
    "pixelDiff": 0.4,
    "tokenFidelity": 0.3
  },
  "thresholds": {
    "pass": 80,
    "warn": 50
  }
}
```

### 5.6. Trend Tracking
Store evaluation results over time (git-tagged) to track whether
design fidelity improves or regresses across benchmark iterations.

### 5.7. New Experiment Bootstrap
Add a `create` command that scaffolds a new experiment directory
with the standard structure and placeholders:
```
npx tsx scripts/cli.ts create mybrand
```

### 5.8. Provider Integration
Add a `generate` command that sends the prompt to an AI provider
API (OpenAI, Anthropic, etc.) and saves the generated code:
```
npx tsx scripts/cli.ts generate mybrand --provider openai --model gpt-4o
```
