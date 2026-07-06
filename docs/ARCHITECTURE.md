# Architecture

## High-Level Diagram

```
┌────────────────────────────────────────────────────────────────────────┐
│                         CLI Entry Point                                 │
│                      scripts/cli.ts                                     │
│                                                                         │
│   benchmark  evaluate  capture  token-audit  prompt-audit  report  dash│
└──────┬──────────┬──────────┬──────────┬────────────┬──────────┬───────┘
       │          │          │          │            │          │
       ▼          ▼          ▼          ▼            ▼          ▼
┌──────────┐ ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ ┌─────────┐
│  Build   │ │ Evaluate│ │ Capture  │ │  Token   │ │ Prompt │ │ Report  │
│  + Lint  │ │  Engine │ │  Screens │ │  Audit   │ │ Audit  │ │ + Dash  │
│(execSync)│ │         │ │(Playwright)│ │          │ │        │ │          │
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
│ ┌──────────────┐ ┌─────────┐ ┌──────────┐ ┌──────────────────────┐  │
│ │ experiments  │ │  image  │ │   html   │ │     integrity        │  │
│ │ (paths,      │ │ (pngjs) │ │ (CSS,    │ │ (SHA256, manifest)   │  │
│ │  discovery)  │ │         │ │  badges) │ │                      │  │
│ └──────────────┘ └─────────┘ └──────────┘ └──────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        Output (results/)                               │
│                                                                       │
│ ┌─── Global ──────────────────┐  ┌─── Per-Experiment ──────────────┐ │
│ │ evaluation.json             │  │ <exp>/evaluation.json           │ │
│ │ token-audit.json            │  │ <exp>/token-audit.json          │ │
│ │ prompt-audit.json           │  │ <exp>/report.html               │ │
│ │ index.html (dashboard)      │  │ <exp>/visual-report.html        │ │
│ │ leaderboard.md              │  │ <exp>/diff.png                  │ │
│ └─────────────────────────────┘  └──────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
design-fidelity-benchmark/
│
├── shared/                     # Controlled variables — frozen across all experiments
│   ├── PRD.md                  # Product requirements
│   ├── COPY.md                 # Fixed copywriting
│   ├── PROMPT.md               # Canonical AI prompt template
│   ├── TECH_STACK.md           # Next.js 14, Tailwind v3, TypeScript strict
│   ├── COMPONENT_TREE.md       # Exact component hierarchy to generate
│   ├── METRICS.md              # 0–100 weighted scoring methodology
│   ├── EVALUATION.md           # 1–10 quick-score rubric
│   ├── DESIGN_GUIDE.md         # How to write a DESIGN.md spec
│   ├── RULES.md                # Allowed, frozen, and forbidden variables
│   └── CHANGELOG.md            # Shared file version history
│
├── experiments/                # One directory per design language
│   ├── stripe/app/             # Next.js app directory
│   ├── stripe/sections/        # Generated React components (Hero, Features, etc.)
│   ├── stripe/components/      # Shared UI primitives
│   ├── stripe/screenshots/     # reference.png + generated.png
│   ├── stripe/DESIGN.md        # Design specification (the only variable)
│   └── stripe/tailwind.config.ts  # Tailwind theme configuration
│
├── scripts/                    # Automation and evaluation
│   ├── cli.ts                  # Unified CLI entry point
│   ├── capture-screenshots.ts  # Playwright screenshot capture
│   ├── token-audit.ts          # DESIGN.md → Tailwind/CSS token verification
│   ├── prompt-audit.ts         # SHA256 hash integrity verification
│   ├── report.ts               # Per-experiment HTML reports
│   ├── dashboard.ts            # Global sortable HTML dashboard
│   ├── benchmark.ts            # Legacy lock/verify commands
│   ├── evaluate/               # Visual comparison engine
│   │   ├── index.ts            # Orchestrator
│   │   ├── pixel-diff.ts       # Pixel difference + diff image
│   │   ├── ssim.ts             # Structural Similarity Index
│   │   └── report.ts           # HTML visual comparison report
│   └── lib/                    # Shared utilities
│       ├── experiments.ts      # Experiment discovery and paths
│       ├── image.ts            # PNG load/encode (pngjs)
│       ├── html.ts             # CSS, tables, badges for reports
│       └── integrity.ts        # SHA256 hashing and manifest verification
│
├── providers/                  # Design spec parsers
│   ├── types.ts                # DesignSpec type + DesignProvider interface
│   ├── index.ts                # Provider registry
│   ├── getdesign/              # Google's YAML frontmatter spec parser
│   └── custom/                 # Custom markdown table parser
│
├── docs/                       # Documentation
├── results/                    # Generated output (gitignored)
├── package.json                # Root package (0.1.0)
└── tsconfig.json               # TypeScript config for scripts
```

## Scripts Reference

### CLI Commands

| Command | Description |
|---|---|
| `npm run benchmark` | Full pipeline: build → lint → capture → evaluate → audit → report → dashboard |
| `npm run benchmark stripe` | Full pipeline for a single experiment |
| `npm run evaluate` | Visual evaluation only (SSIM + pixel diff) |
| `npm run capture` | Screenshot capture via Playwright |
| `npm run token-audit` | DESIGN.md token fidelity audit |
| `npm run prompt-audit` | SHA256 hash integrity check |
| `npm run report` | Per-experiment HTML reports |
| `npm run dashboard` | Global sortable dashboard |

### Low-Level Commands

```bash
npx tsx scripts/cli.ts lock          # Lock shared file hashes
npx tsx scripts/cli.ts verify stripe # Verify experiment integrity
npx tsx scripts/cli.ts --help        # Show all commands
```

## Output Structure

```
results/
├── index.html                 # Global dashboard (sortable table)
├── evaluation.json            # Visual scores for all experiments
├── token-audit.json           # Token audit summary
├── prompt-audit.json          # Prompt integrity results
├── leaderboard.md             # Markdown leaderboard table
├── comparison.md              # Visual comparison report
├── stripe/
│   ├── evaluation.json        # Per-experiment visual score
│   ├── token-audit.json       # Per-experiment token detail
│   ├── report.html            # Comprehensive HTML report
│   ├── visual-report.html     # Side-by-side visual comparison
│   └── diff.png               # Pixel difference overlay
└── ... (same for each experiment)
```

## Example Output

### evaluation.json (Stripe)

```json
{
  "experiment": "stripe",
  "pixelDifference": 40.08,
  "ssim": 0.8663,
  "overallVisualScore": 75.95,
  "mse": 3234.27,
  "psnr": 13.03,
  "width": 2880,
  "height": 7026,
  "hasReference": true,
  "timestamp": "2026-07-06T08:22:00.560Z"
}
```

### evaluation.json (experiment without reference)

```json
{
  "experiment": "github",
  "pixelDifference": null,
  "ssim": null,
  "overallVisualScore": null,
  "hasReference": false,
  "timestamp": "2026-07-06T08:22:00.533Z"
}
```

### token-audit.json (excerpt)

```json
{
  "experiment": "stripe",
  "totalTokens": 41,
  "passed": 0,
  "warnings": 12,
  "failed": 29,
  "overallStatus": "FAIL"
}
```

### prompt-audit.json (excerpt)

```json
{
  "overallStatus": "PASS",
  "sharedFiles": [
    { "file": "PRD.md", "status": "PASS" },
    { "file": "COPY.md", "status": "PASS" }
  ]
}
```
