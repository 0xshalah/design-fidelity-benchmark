# Benchmark Execution Workflow

This document defines the complete, reproducible workflow for running a design fidelity benchmark experiment. Follow these steps in order.

---

## Overview

```
Add DESIGN.md → Configure MODEL.md → Compile PROMPT.md → Generate → Scaffold → Verify → Screenshot → Score → Record → Compare → Publish
```

Each step is documented below.

---

## 1. Adding a New DESIGN.md

A `DESIGN.md` is the visual specification for a target brand's landing page. It is the **only** variable that changes between experiments.

### Process

1. Select a target brand with a distinctive, well-documented visual language (e.g. Linear, Stripe, Vercel).
2. Study the brand's public landing page. Identify:
   - Color palette (primary, secondary, background, text, accent)
   - Typography (font family, weights, scale, line heights)
   - Spacing system (grid, margins, padding ratios)
   - Component styling (buttons, cards, navigation, form elements)
   - Layout patterns (hero, feature grid, testimonial layout, pricing)
   - Motion language (transitions, hover effects, scroll animations)
3. Capture a reference screenshot of the real landing page at 1440 px viewport width.
4. Save the reference screenshot to `experiments/<name>/screenshots/reference.png`.
5. Write the `DESIGN.md` following the specification guide at `docs/DESIGN_SPECIFICATION.md`.
6. Place `DESIGN.md` in `experiments/<name>/DESIGN.md`.

### Requirements

- The specification must be detailed enough for an AI to reproduce the design without seeing the reference image.
- Include hex color values, font names, size values, and spacing units.
- Describe visual intent, not just values (e.g. "Buttons feel prominent and rounded" not just "border-radius: 8px").

### Existing Experiments

| Experiment | Target Brand | Reference |
|---|---|---|
| `linear/` | [linear.app](https://linear.app) | Minimal, muted, clean |
| `stripe/` | [stripe.com](https://stripe.com) | Bold gradients, vibrant |
| `vercel/` | [vercel.com](https://vercel.com) | Dark, geometric, dev-focused |
| `apple/` | [apple.com](https://apple.com) | Premium minimalism, large imagery |
| `raycast/` | [raycast.com](https://raycast.com) | Compact, saturated, rounded |
| `notion/` | [notion.so](https://notion.so) | Neutral, content-first, serif-friendly |

To add a new brand, create a new directory under `experiments/` following the standard schema.

---

## 2. Executing an Experiment

### Prerequisites

- Node.js 20 LTS installed
- The `DESIGN.md` for the experiment is populated
- The `shared/` documents are finalized (they should be — they never change between runs)

### Step-by-Step

#### 2.1 Record Model Information

Before generating, fill in `experiments/<name>/MODEL.md` with the intended model parameters:

| Field | Example |
|---|---|
| Provider | OpenAI |
| Model | GPT-4o |
| Version | 2026-05-13 |
| Date | 2026-07-06 |
| Runtime | Node.js 20.12.0 on Windows 11 |
| Temperature | 0.7 |
| Context Window | 128,000 tokens |

#### 2.2 Compile the Prompt

1. Open `shared/PROMPT.md`.
2. Copy the canonical prompt block (the code-fenced block) into `experiments/<name>/PROMPT.md`.
3. Do **not** modify the prompt text. The prompt is a frozen variable.
4. The prompt already references the experiment's `DESIGN.md` — no changes needed.

#### 2.3 Send to AI

1. Open your AI tool (ChatGPT, Claude, Gemini, etc.).
2. Paste the prompt from `experiments/<name>/PROMPT.md`.
3. Attach the following files from the repository as context:
   - `shared/PRD.md`
   - `shared/COPY.md`
   - `shared/TECH_STACK.md`
   - `shared/COMPONENT_TREE.md`
   - `experiments/<name>/DESIGN.md`
4. Set the model parameters to match `MODEL.md`.
5. Submit. Do **not** send follow-up corrections. The output is the deliverable.

#### 2.4 Scaffold the Project

In a temporary working directory:

```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir=false --import-alias="@/*"
npm install lucide-react framer-motion
```

#### 2.5 Apply the Generated Code

1. Create the file structure from the AI output:
   - `app/layout.tsx`
   - `app/page.tsx`
   - `app/globals.css`
   - `components/Header.tsx`
   - `components/Hero.tsx`
   - `components/Features.tsx`
   - ... (all 10 components from TECH_STACK.md)
2. Copy the generated code into each file exactly as produced.
3. Run `npm run dev` and verify the app compiles without errors.

#### 2.6 Validate

Before scoring, verify that the generated page meets the benchmark requirements using the checklist in `docs/VALIDATION_CHECKLIST.md`.

---

## 3. Capturing Screenshots

Screenshots are the primary artifact for visual comparison. Consistent capture methodology is critical for reproducibility.

### Capture Standards

| Parameter | Standard |
|---|---|
| Viewport width | 1440 px |
| Viewport height | Full page |
| Browser | Chromium (headless via Playwright or Puppeteer) |
| Format | PNG, lossless |
| DPI | 2× (retina) |
| Naming | `experiments/<name>/screenshots/generated.png` |

### Reference Screenshots

| File | Description |
|---|---|
| `experiments/<name>/screenshots/reference.png` | Screenshot of the real brand's landing page |
| `experiments/<name>/screenshots/generated.png` | Screenshot of the AI-generated page |
| `experiments/<name>/screenshots/diff.png` | (Future) Pixel-diff overlay |

### Capture Protocol

**Manual method** (when automation scripts are not yet implemented):

1. Open the page in Chrome at 1440 px width (use DevTools device toolbar).
2. Right-click → Capture full-page screenshot.
3. Save as `generated.png` in the experiment's `screenshots/` folder.

**Automated method** (once `scripts/capture.ts` is implemented):

```bash
npx tsx scripts/capture.ts --url http://localhost:3000 --output experiments/linear/screenshots/generated.png
```

See `docs/SCREENSHOT_STANDARDS.md` for the full specification.

---

## 4. Recording Model Information

Model metadata must be recorded **before** generation to ensure traceability.

### Required Fields (`MODEL.md`)

| Field | Purpose |
|---|---|
| Provider | The AI company (OpenAI, Anthropic, Google, etc.) |
| Model | Exact model identifier (e.g. `gpt-4o-2026-05-13`, `claude-sonnet-4-20260506`) |
| Version | Model version/date stamp |
| Date | ISO 8601 date of generation |
| Runtime | OS and Node.js version |
| Temperature | Sampling temperature (0.0–1.0) |
| Context Window | Max tokens / context length |

### Optional Fields

| Field | Purpose |
|---|---|
| System Prompt | Any system-level instructions prepended |
| Cost | API cost for the generation |
| Latency | Time to first token, total generation time |
| Seed | If supported, the random seed used |

### Why This Matters

Model version and temperature directly affect output quality. Two runs with the same `DESIGN.md` but different models or temperatures are not comparable. Recording metadata ensures that score differences can be attributed correctly.

---

## 5. Scoring the Results

### Scoring Systems

The repository provides two complementary scoring systems:

| System | File | Scale | Best For |
|---|---|---|---|
| Quick Evaluation | `shared/EVALUATION.md` | 1–10 per category | Rapid assessment, subjective quality |
| Detailed Metrics | `shared/METRICS.md` | 0–100 weighted | Quantitative analysis, automated scoring |

### Scoring Protocol (Quick Evaluation)

1. Open the reference screenshot and the generated page side by side.
2. For each of the 10 categories in `shared/EVALUATION.md`, assign a score 1–10.
3. Record scores in `experiments/<name>/results.json` using the EVALUATION schema.
4. Write qualitative observations in `experiments/<name>/notes.md`.

### Scoring Protocol (Detailed Metrics)

1. Use pixel-comparison tools to compute SSIM between reference and generated screenshots.
2. Measure color histogram distance using Earth Mover's Distance.
3. Inspect CSS computed values for typography, spacing, and color.
4. Apply the weighted formula from `shared/METRICS.md`.
5. Record scores in `experiments/<name>/results.json` using the METRICS schema.

### Rules

- Score immediately after capturing. Do not revisit later.
- If using multiple raters, average their scores.
- Record the rater's identity in `notes.md`.
- Both scoring systems should be used for a complete evaluation.

See `docs/SCORING_PROTOCOL.md` for the full scoring guide with calibration examples.

---

## 6. Comparing Experiments

After multiple experiments are scored, aggregate the results to identify patterns.

### Comparison Process

1. Collect `results.json` from all completed experiments.
2. Build a comparison table in `results/comparison.md`:

| Experiment | Typography | Layout | Spacing | Color | Hierarchy | Components | Motion | Accessibility | Fidelity | Overall |
|---|---|---|---|---|---|---|---|---|---|---|
| linear | 8 | 9 | 7 | 9 | 8 | 8 | 6 | 7 | 8 | 7.8 |
| stripe | 7 | 8 | 8 | 10 | 9 | 7 | 5 | 6 | 8 | 7.6 |
| ... | | | | | | | | | | |

3. Rank experiments by Overall score in `results/leaderboard.md`.
4. Analyze patterns:
   - Which design languages scored highest? Lowest?
   - Are there common failure modes (e.g. all models struggle with spacing)?
   - Do certain design elements render more faithfully than others?

### Cross-Experiment Insights

Look for signals like:
- **Color-heavy designs** (Stripe) may score lower than **minimal designs** (Linear).
- **Motion specifications** may be consistently ignored or simplified.
- **Typography** may be the most faithfully reproduced element.
- **Spacing** may be the most commonly deviated element.

---

## 7. Publishing Benchmark Reports

### Report Format

Reports should be published as Markdown documents in `results/` and as Git tags.

| File | Content |
|---|---|
| `results/comparison.md` | Side-by-side comparison of all experiments |
| `results/leaderboard.md` | Ranked list of experiments by overall score |
| `results/report-YYYY-MM-DD.md` | (Future) Datestamped full benchmark report |

### Publishing Process

1. Update `results/comparison.md` with the latest experiment data.
2. Update `results/leaderboard.md` with current rankings.
3. Commit all changes:

```bash
git add .
git commit -m "benchmark: add <experiment> results (model: <model>, overall: <score>)"
```

4. Tag the release:

```bash
git tag -a v0.2.0 -m "Benchmark run 2026-07-06: linear, stripe, vercel"
```

5. Push to remote:

```bash
git push origin main --tags
```

### Report Contents

Each benchmark report should include:

- **Executive summary**: Overall findings, top performer, key insight.
- **Methodology**: Model used, temperature, date, rater identity.
- **Per-experiment results**: Score table for all 10 categories.
- **Leaderboard**: Ranked list.
- **Qualitative observations**: What each model got right and wrong.
- **Screenshots**: Thumbnails of generated pages for visual comparison.
- **Reproducibility notes**: Any deviations from the standard workflow.

---

## Workflow Diagram

```
┌─────────────────────────────┐
│ 1. Add / Update DESIGN.md   │
│    (only variable that      │
│     changes per experiment) │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 2. Record model info        │
│    in MODEL.md               │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 3. Compile prompt from      │
│    shared/PROMPT.md          │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 4. Send to AI tool          │
│    (attach all shared docs  │
│     + experiment DESIGN.md) │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 5. Scaffold Next.js project │
│    + apply generated code   │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 6. Validate (checklist)     │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 7. Capture screenshot       │
│    (1440 px, full page)     │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 8. Score & record           │
│    (EVALUATION + METRICS)   │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 9. Write notes in notes.md  │
└─────────────┬───────────────┘
              ▼
┌─────────────────────────────┐
│ 10. Compare & publish       │
│     (comparison.md,         │
│      leaderboard.md, tag)   │
└─────────────────────────────┘
```

## Reproducibility Guarantees

| Guarantee | How It's Enforced |
|---|---|
| Same product | `shared/PRD.md` is frozen |
| Same copy | `shared/COPY.md` is frozen |
| Same prompt | `shared/PROMPT.md` is frozen; each experiment stores its exact payload in `PROMPT.md` |
| Same tech stack | `shared/TECH_STACK.md` is frozen |
| Same component tree | `shared/COMPONENT_TREE.md` is frozen |
| Same assets | `assets/` is frozen |
| Model recorded | `MODEL.md` is filled before generation |
| Screenshot consistent | `docs/SCREENSHOT_STANDARDS.md` defines exact parameters |
| Scoring traceable | `results.json` + `notes.md` per experiment |
