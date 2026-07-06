# Design Fidelity Benchmark

[![CI](https://github.com/0xshalah/design-fidelity-benchmark/actions/workflows/benchmark.yml/badge.svg)](https://github.com/0xshalah/design-fidelity-benchmark/actions/workflows/benchmark.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A benchmark framework for measuring how faithfully AI code generation tools reproduce production-grade design languages.

---

## 1. What is this?

10 AI-generated landing pages for the same fictitious product ("Flowboard"), each targeting a different brand's visual language: Stripe, GitHub, Apple, Arc, Linear, Notion, Raycast, Supabase, Vercel, and Airbnb.

Every experiment uses the **same prompt, same product requirements, same copy, same tech stack, and same component hierarchy**. The only variable is `DESIGN.md` — the design specification for each brand.

The benchmark evaluates each experiment on:
- **Visual fidelity** — SSIM + pixel difference vs the real brand's landing page
- **Token fidelity** — design tokens from `DESIGN.md` checked against Tailwind config and CSS variables
- **Prompt integrity** — SHA256 hash verification that shared files are unmodified
- **Copy integrity** — all COPY.md strings verified present in generated code

---

## 2. Why does it exist?

AI code generators can produce working landing pages, but there is no standard way to measure **design fidelity** — how closely the output matches the intended visual language.

This benchmark provides a **hash-verified protocol** with controlled variables, automated evaluation, and a shared dataset of 10 experiments across diverse design languages.

---

## 3. How does it work?

```
DESIGN.md ──┐
             ├──► Prompt ──► AI generates code ──► Build & lint
shared/ ────┘                                         │
                                                      ▼
                                               Capture screenshot
                                                      │
                                    ┌─────────────────┴──────────────────┐
                                    │  Visual eval (SSIM + pixel diff)   │
                                    │  Token audit (DESIGN.md vs config)  │
                                    │  Prompt audit (SHA256 hash check)   │
                                    │  Copy audit (COPY.md vs sections/)  │
                                    └────────────────────────────────────┘
                                                      │
                                                      ▼
                                           Reports + dashboard
```

1. A single prompt references all shared files + the experiment's `DESIGN.md`
2. The AI generates a complete Next.js 14 project
3. The project is built, linted, and screenshotted
4. Visual evaluation compares the screenshot against the real brand's reference
5. Token audit checks that DESIGN.md values appear in the implementation
6. SHA256 hashing verifies shared files haven't been modified

---

## 4. Quick Start

```bash
git clone https://github.com/0xshalah/design-fidelity-benchmark.git
cd design-fidelity-benchmark
npm install
npm test                  # Run unit tests (28 tests, ~1 second)
npm run benchmark stripe  # Run the full pipeline for one experiment
```

**Prerequisites:** Node.js 18+, npm, [Playwright Chromium](https://playwright.dev/) (`npx playwright install chromium`).

**Other commands:**

```bash
npm run benchmark         # All 10 experiments
npm run evaluate          # Visual evaluation only
npm run token-audit       # Token fidelity audit
npm run prompt-audit      # SHA256 hash integrity check
npm run validate          # Copy + section + component integrity
npm run report            # Generate HTML reports
npm run dashboard         # Generate sortable dashboard
```

**Example outputs:** See `sample-results/` for pre-generated reports and scores.

---

## 5. Methodology

### Controlled Variables

| Variable | Status |
|---|---|
| `DESIGN.md` | **Varies** (the sole independent variable) |
| `PRD.md` | Fixed (hash-verified) |
| `COPY.md` | Fixed (hash-verified) |
| `PROMPT.md` | Fixed (hash-verified) |
| `TECH_STACK.md` | Fixed (hash-verified) |
| `COMPONENT_TREE.md` | Fixed (hash-verified) |
| `RULES.md` | Fixed (hash-verified) |

### Scoring

| Metric | Formula | Range |
|---|---|---|
| Visual fidelity | `SSIM × 100 × 0.6 + (100 − pixelDiff) × 0.4` | 0–100 |
| Token fidelity | `passed / total` | 0–100% |
| Prompt integrity | SHA256 match | PASS/FAIL |
| Copy integrity | COPY.md strings present | PASS/FAIL |

See `docs/METHODOLOGY.md` for details.

### Experiments

The "Design Spec" column indicates how `DESIGN.md` was produced: `getdesign` = YAML frontmatter format, `manual` = markdown table format.

| Experiment | Design Spec | Build | Lint | Visual Score | Token Fidelity | Reference |
|---|---|---|---|---|---|---|
| Stripe | getdesign | ✅ | ✅ | 75.95 | 15/68 | ✅ |
| GitHub | getdesign | ✅ | ✅ | — | 27/36 | ❌ |
| Apple | getdesign | ✅ | ✅ | — | 22/76 | ❌ |
| Arc | manual | ✅ | ✅ | — | 13/81 | ❌ |
| Linear | getdesign | ✅ | ✅ | — | 10/26 | ❌ |
| Notion | getdesign | ✅ | ✅ | — | 15/89 | ❌ |
| Raycast | getdesign | ✅ | ✅ | — | 13/84 | ❌ |
| Supabase | manual | ✅ | ✅ | — | 17/72 | ❌ |
| Vercel | getdesign | ✅ | ✅ | — | 26/82 | ❌ |
| Airbnb | getdesign | ✅ | ✅ | — | 37/66 | ❌ |

*Visual Score "—" means no reference screenshot exists — `overallVisualScore` is `null` in the JSON, not 0.*

---

## 6. Repository Structure

```
design-fidelity-benchmark/
├── shared/                 # Controlled variables (hash-verified)
│   ├── PRD.md              # Product requirements
│   ├── COPY.md             # Fixed copywriting
│   ├── PROMPT.md           # Canonical AI prompt
│   ├── TECH_STACK.md       # Next.js 14, Tailwind v3, TypeScript
│   ├── COMPONENT_TREE.md   # Component hierarchy
│   ├── METRICS.md          # Scoring methodology
│   ├── EVALUATION.md       # Quick-score rubric
│   ├── DESIGN_GUIDE.md     # How to write DESIGN.md
│   └── RULES.md            # Allowed/frozen/forbidden variables
│
├── experiments/            # 10 experiments (one per brand)
│   └── stripe/             # Each has: DESIGN.md, app/, sections/, screenshots/
│
├── scripts/                # CLI + evaluation engine
│   ├── cli.ts              # Unified entry point
│   ├── token-audit.ts      # Token fidelity audit
│   ├── prompt-audit.ts     # SHA256 hash verification
│   ├── capture-screenshots.ts
│   ├── report.ts           # HTML report generator
│   ├── dashboard.ts        # Sortable dashboard
│   ├── validate.cjs        # Copy + section + component integrity
│   ├── evaluate/           # SSIM + pixel diff engine
│   └── lib/                # Shared utilities (image, html, integrity)
│
├── providers/              # DESIGN.md parsers
│   ├── getdesign/          # YAML frontmatter parser
│   └── custom/             # Markdown table parser
│
├── tests/                  # Unit tests (vitest)
├── docs/                   # Documentation
├── sample-results/         # Example outputs (committed)
└── results/                # Generated output (gitignored)
```

---

## 7. Current Limitations

- **Visual evaluation works for 1/10 experiments** — only Stripe has a reference screenshot. 9/10 report `null` for visual scores.
- **Token audit checks config files, not component code** — 80%+ of token usage lives as arbitrary Tailwind values (`text-[56px]`) in `sections/*.tsx`, not in `tailwind.config.ts`.
- **Model provenance not recorded** — provider, model, version, temperature, and prompt delivery mechanism are all UNKNOWN.
- **Single run, no variance data** — each experiment was generated once. Score differences could be noise.
- **DESIGN.md format is a confound** — 9 experiments use YAML, 1 uses markdown tables. This affects token audit scores.
- **No DOM structure comparison** — two pages can share colors but have different layouts.

See `docs/KNOWN_LIMITATIONS.md` for the full list.

---

## 8. Roadmap

| Version | Focus |
|---|---|
| v0.1.0 | Initial release — infrastructure, 10 experiments, evaluation pipeline, unit tests |
| v0.2.0 | Reference screenshots for all 9 remaining experiments |
| v0.3.0 | Token audit: component code scanner, typography improvements |
| v0.4.0 | DOM structure comparison, computed style verification |
| v0.5.0 | Multi-model runs, variance analysis |
| v0.6.0 | Accessibility metrics, responsive fidelity |
| v1.0.0 | Stable benchmark — reliable comparative scores |

See `docs/ROADMAP.md` for details.

---

## 9. Contributing

Contributions that improve methodology, add experiments, or fix measurement gaps are welcome.

```bash
git clone https://github.com/0xshalah/design-fidelity-benchmark.git
cd design-fidelity-benchmark
npm install
npm test                  # Verify tests pass
npm run benchmark stripe  # Verify pipeline works
```

See `CONTRIBUTING.md` for guidelines, `docs/FAQ.md` for common questions, and `examples/add-new-experiment.md` for adding a new brand.

---

## 10. Citation

If you use this benchmark in research, please cite:

```bibtex
@misc{design-fidelity-benchmark,
  title  = {Design Fidelity Benchmark},
  author = {Shalahuddin Al-Ayyubi},
  year   = {2026},
  url    = {https://github.com/0xshalah/design-fidelity-benchmark},
  note   = {v0.1.0}
}
```

---

## License

MIT — see [LICENSE](LICENSE).
