# Roadmap

## v0.1.0 — Initial Release (Current)

**Focus**: Infrastructure, 10 experiments, evaluation pipeline

- [x] 10 brand experiments (Stripe, GitHub, Apple, Arc, Linear, Notion, Raycast, Supabase, Vercel, Airbnb)
- [x] Controlled variable framework (shared/ files)
- [x] Unified CLI (scripts/cli.ts)
- [x] Playwright screenshot capture
- [x] Visual evaluation engine (SSIM + pixel diff)
- [x] Token audit (DESIGN.md vs config)
- [x] Prompt integrity audit (SHA256)
- [x] Per-experiment HTML reports
- [x] Global dashboard (sortable HTML table)
- [x] GitHub Actions CI pipeline

**v0.1.0 known limitations:**
- Only Stripe has a reference screenshot (visual evaluation blind for 9/10)
- Token audit only checks config files, not component code
- Model provenance not recorded (all fields UNKNOWN)
- Prompt delivery mechanism not recorded
- No DOM structure comparison
- No computed style verification
- Single model (identity not recorded), single run

## v0.2.0 — Reference Screenshots

**Focus**: Enable visual evaluation for all experiments

- [ ] Capture `reference.png` for all 9 remaining brands
- [ ] Run visual evaluation for all experiments
- [ ] Fix `overallVisualScore: 0` → null for experiments without reference
- [ ] Publish batch comparison dashboard

## v0.3.0 — Token Audit Fixes

**Focus**: Make token audit measure implementation, not just config

- [x] Fix var() double-prefix bug (token-audit.ts) — done in v0.1.0
- [x] Add YAML frontmatter parser to token audit — done in v0.1.0
- [x] Fix YAML tokenizer indent bug in getdesign provider — done in v0.1.0
- [ ] Add component code scanner (grep sections/*.tsx for arbitrary Tailwind values)
- [ ] Fix typography token extraction (check size, weight, line height, not just font family)
- [ ] Validate audit results against known-correct experiments

## v0.4.0 — Structural Metrics

**Focus**: Measure more than color and pixel difference

- [ ] DOM structure comparison (element count, nesting depth, class names)
- [ ] Computed style verification (Playwright getComputedStyle)
- [ ] Color histogram distance metric
- [ ] Layout alignment score (element bounding box comparison)

## v0.5.0 — Multi-Model & Variance

**Focus**: Enable model comparison and reliability measurement

- [ ] Generate all experiments with Claude 3.5 Sonnet
- [ ] Generate all experiments with Gemini 2.0
- [ ] Run each experiment 3x to measure generation variance
- [ ] Per-model leaderboard
- [ ] Variance analysis report (which models are most consistent?)

## v0.6.0 — Accessibility & Responsive

**Focus**: Broader quality dimensions

- [ ] axe-core accessibility audit per experiment
- [ ] Color contrast ratio verification
- [ ] Semantic HTML structure check
- [ ] Responsive screenshots at 375px, 768px, 1440px
- [ ] Responsive fidelity comparison

## v1.0.0 — Stable Release

**Focus**: Reliable, repeatable, trustworthy benchmark

- [ ] All metrics validated and documented
- [ ] Known limitations resolved or explicitly documented
- [ ] CLI stable (no breaking changes)
- [ ] Output format stable (JSON schema, HTML template)
- [ ] Community contribution guide tested with external contributor
- [ ] Release checklist passed

## Future Ideas (Not Yet Scheduled)

- **Automated generation**: Script that sends the prompt to AI APIs directly and saves the output
- **Trend tracking**: Store evaluation results over time (git-tagged) to track fidelity changes
- **Scoring weights configuration**: Customizable metric weights via `benchmark.config.json`
- **New experiment bootstrap**: `npx tsx scripts/cli.ts create mybrand` scaffolding
- **Color palette extraction**: Automatic color palette detection from reference screenshots
- **Font matching**: Detect whether the generated page uses the correct fonts (via @font-face or Google Fonts API)
