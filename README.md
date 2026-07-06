# Design Fidelity Benchmark

A controlled framework for measuring how faithfully AI code generation tools reproduce production-grade design languages.

## Overview

Six experiments, one product, one prompt, one tech stack — only the design specification changes. By isolating `DESIGN.md` as the sole variable, we can attribute every visual difference in output directly to the AI's interpretation of that design language.

Target brands: **Linear, Stripe, Vercel, Apple, Raycast, Notion**.

## Goals

- Quantify AI code generation fidelity across distinct visual languages
- Establish a reproducible, auditable benchmark methodology
- Identify patterns in what AI systems render well (and poorly)
- Provide a shared dataset for comparing AI code generation tools

## Repository Structure

```
design-fidelity-benchmark/
├── shared/           # Single source of truth — frozen across all experiments
│   ├── PRD.md              # Product requirements document
│   ├── COPY.md             # Fixed copywriting
│   ├── PROMPT.md           # Canonical prompt template
│   ├── TECH_STACK.md        # Technology choices and conventions
│   ├── COMPONENT_TREE.md    # Exact component hierarchy
│   ├── METRICS.md           # Detailed scoring methodology (0–100 weighted)
│   ├── DESIGN_GUIDE.md      # Benchmark philosophy and methodology
│   ├── RULES.md             # Allowed, frozen, and forbidden variables
│   ├── EVALUATION.md        # Quick-score rubric (1–10 scale)
│   └── CHANGELOG.md         # Version history
│
├── experiments/      # One directory per design language
│   ├── linear/
│   ├── stripe/
│   ├── vercel/
│   ├── apple/
│   ├── raycast/
│   └── notion/
│
├── results/           # Aggregate comparisons and leaderboard
├── scripts/           # Automation helpers (capture, compare, score)
└── assets/            # Shared static resources
    ├── logo/
    ├── mockups/
    └── icons/
```

## Benchmark Methodology

Every experiment follows the same protocol:

1. The experiment's `DESIGN.md` is populated with a design specification for the target brand.
2. The canonical prompt (from `shared/PROMPT.md`) is sent to an AI code generation tool. The prompt references all shared documents and the experiment's `DESIGN.md`.
3. The AI generates a complete Next.js landing page for **Flowboard** (a fictitious product).
4. The generated page is rendered, screenshotted, and scored against the real brand's landing page.

Scores are recorded in `experiments/<name>/results.json` using the `EVALUATION.md` rubric.

## Benchmark Rules

| Variable       | Status     |
|----------------|------------|
| DESIGN.md      | **Varies** |
| PRD            | Fixed      |
| Copywriting    | Fixed      |
| Prompt         | Fixed      |
| Tech Stack     | Fixed      |
| Component Tree | Fixed      |
| Assets         | Fixed      |

See `shared/RULES.md` for the full definition of allowed, frozen, and forbidden variables.

## Workflow

```mermaid
flowchart LR
    A[Populate DESIGN.md] --> B[Build prompt from shared/]
    B --> C[Send to AI code generator]
    C --> D[Generate Next.js project]
    D --> E[Render & screenshot]
    E --> F[Score vs reference]
    F --> G[Record in results.json]
```

## Evaluation Process

Each generated page is scored on 10 dimensions (typography, layout, spacing, color, hierarchy, components, motion, accessibility, design fidelity, overall) on a 1–10 scale. See `shared/EVALUATION.md` for the full rubric.

For more granular analysis, `shared/METRICS.md` provides a weighted 0–100 scoring system with SSIM-based pixel comparison and quantitative color analysis.

## Future Roadmap

- Automated screenshot capture and comparison scripts
- Multi-model comparisons (GPT-4o, Claude 3.5 Sonnet, Gemini, etc.)
- Per-model leaderboard
- Differential analysis of design element rendering
- Community contribution guidelines for new design languages

## Results

| Metric | Linear | Stripe | Vercel | Apple | Raycast | Notion | Supabase | Arc | GitHub | Airbnb |
|--------|--------|--------|--------|-------|---------|--------|----------|-----|--------|--------|
| Design Spec | getdesign | getdesign | getdesign | getdesign | getdesign | getdesign | getdesign | manual | manual | getdesign |
| Build | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Lint | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Screenshot | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Typography | — | — | — | — | — | — | — | — | — | — |
| Spacing | — | — | — | — | — | — | — | — | — | — |
| Hierarchy | — | — | — | — | — | — | — | — | — | — |
| Animation | — | — | — | — | — | — | — | — | — | — |
| Fidelity | — | — | — | — | — | — | — | — | — | — |

_Scores pending manual evaluation. See `experiments/<name>/results.json` and `experiments/<name>/notes.md` per experiment._

## Contribution

This is a benchmark framework, not a product. Contributions that improve methodology, add experiments, or enhance scoring are welcome. See each experiment's `README.md` for how to run and record results.
