# Scripts — Design Fidelity Benchmark v2.0

Reproducible benchmarking infrastructure for AI-generated landing pages.

## Quick Start

```bash
# Full pipeline (build → lint → capture → evaluate → audit → report → dashboard)
npm run benchmark

# Single experiment
npm run benchmark stripe

# Just evaluate visual fidelity
npm run evaluate all

# Generate reports and dashboard
npm run report
npm run dashboard
```

## Architecture

```
scripts/
├── cli.ts                    # Unified CLI entry point
├── benchmark.ts              # Legacy CLI (lock, run, verify)
├── capture-screenshots.ts    # Playwright screenshot capture
├── token-audit.ts            # DESIGN.md vs implementation token comparison
├── prompt-audit.ts           # Shared file hash integrity verification
├── report.ts                 # Per-experiment HTML report generator
├── dashboard.ts              # Global sortable dashboard generator
├── evaluate/                 # Visual fidelity engine
│   ├── index.ts              # Orchestrator
│   ├── pixel-diff.ts         # Pixel-level difference + diff image
│   ├── ssim.ts               # Structural Similarity Index (Wang et al.)
│   └── report.ts             # HTML visual comparison report
├── lib/                      # Shared library
│   ├── experiments.ts        # Experiment discovery, paths, metadata
│   ├── image.ts              # PNG loading/encoding (pngjs)
│   ├── html.ts               # Shared CSS, table/badge helpers
│   └── integrity.ts          # SHA256 hash computation/verification
├── manifest.json             # Locked SHA256 hashes of shared files
├── validate.cjs              # Legacy validation script (v1)
├── capture-all.cjs           # Legacy capture script (v1)
└── README.md                 # This file
```

## Pipeline Stages

| Stage | Module | Output |
|-------|--------|--------|
| Build & Lint | `cli.ts` → `execSync` | `results.json` per experiment |
| Screenshots | `capture-screenshots.ts` | `screenshots/generated.png` |
| Visual Evaluation | `evaluate/` | `results/evaluation.json`, `results/<exp>/visual-report.html` |
| Token Audit | `token-audit.ts` | `results/token-audit.json`, `results/<exp>/token-audit.json` |
| Prompt Audit | `prompt-audit.ts` | `results/prompt-audit.json` |
| Reports | `report.ts` | `results/<exp>/report.html` |
| Dashboard | `dashboard.ts` | `results/index.html` |

## CLI Commands

| Command | Description |
|---------|-------------|
| `npm run benchmark [exp\|all]` | Full pipeline |
| `npm run evaluate [exp\|all]` | Visual evaluation only |
| `npm run capture [exp\|all]` | Screenshot capture only |
| `npm run token-audit` | Token fidelity audit |
| `npm run prompt-audit` | Prompt integrity audit |
| `npm run report` | Generate experiment reports |
| `npm run dashboard` | Generate global dashboard |

## Dependencies

| Package | Purpose |
|---------|---------|
| `pngjs` | PNG image decoding/encoding (pure JS, no native compilation) |
| `tsx` | TypeScript execution without compilation step |
| `playwright` | Headless browser for screenshots (installed globally via npx) |
