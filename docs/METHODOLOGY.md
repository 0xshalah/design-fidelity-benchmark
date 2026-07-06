# Methodology

## Controlled Variable Design

The benchmark uses a **single-variable isolation** design:

- **Independent variable**: `DESIGN.md` — the design specification for each brand's visual language
- **Controlled variables**: All shared files (PRD, COPY, PROMPT, TECH_STACK, COMPONENT_TREE, RULES)
- **Dependent variables**: Visual fidelity score, token fidelity score, build/lint pass/fail

This design means any difference in the generated output is attributable to the AI's interpretation of that specific design language — not to differences in the product requirements, copy, prompt, or tech stack.

## Pipeline Steps

### 1. Generation (manual)

The canonical prompt from `shared/PROMPT.md` is sent to the AI code generator (model identity not recorded — see `docs/KNOWN_LIMITATIONS.md`). The prompt references:
- `shared/PRD.md` — product requirements
- `shared/COPY.md` — exact copy text to use
- `shared/COMPONENT_TREE.md` — component hierarchy
- `shared/TECH_STACK.md` — technology stack and conventions
- `experiments/<name>/DESIGN.md` — brand-specific design spec

The AI generates a complete Next.js 14 project with TypeScript strict mode, Tailwind CSS v3, and framer-motion.

### 2. Build & Lint

```bash
cd experiments/<name>
npm install
npm run build
npm run lint
```

Serves as a precondition gate. All 10 experiments pass with zero warnings.

### 3. Screenshot Capture

Using Playwright (Chromium) at 1440×900 viewport, 2x device scale factor, full-page capture.

### 4. Visual Evaluation

**SSIM (Structural Similarity Index)**
- Implementation: Wang et al. 2004, 8×8 Gaussian-weighted sliding window
- Range: 0.0 to 1.0 (higher = more structurally similar)
- Captures: luminance, contrast, and structure comparisons
- Scale: Raw SSIM × 100 (e.g. 0.8663 → 86.6)

**Pixel Difference**
- Percentage of pixels that differ between reference and generated images
- Threshold: pixel considered "different" if any RGB channel differs
- Reported as a percentage (lower = more similar)

**Overall Visual Score**
- Formula: `overallVisualScore = (ssim * 100 * 0.6) + ((100 - pixelDifference) * 0.4)`
- Weighting: 60% structural similarity (SSIM) + 40% pixel-level accuracy
- Range: 0–100

### 5. Token Audit

The token audit compares `DESIGN.md` against the implementation:

1. Parse DESIGN.md using the appropriate provider (getdesign for YAML, custom for markdown tables)
2. Extract color tokens (hex values, CSS variable references)
3. Extract typography tokens (font families, sizes, weights)
4. Check `tailwind.config.ts` for matching theme values
5. Check `app/globals.css` for matching CSS variables
6. Report pass/fail with detailed messages

**Current limitations**: Only checks config files and CSS variables, not component code or arbitrary Tailwind values.

### 6. Prompt Integrity

Uses SHA256 hashing to verify that all shared files match the locked manifest (`scripts/manifest.json`):

```typescript
interface Manifest {
  version: number;
  locked_at: string;
  files: Record<string, string>; // path → sha256
}
```

Also checks that each experiment has a non-stub `PROMPT.md` recording the exact prompt sent.

### 7. Reports

- Per-experiment: `results/<exp>/report.html` (scores, metadata, screenshots, issues)
- Visual: `results/<exp>/visual-report.html` (side-by-side comparison + diff overlay)
- Global dashboard: `results/index.html` (sortable table of all experiments)
- Token audit: `results/token-audit.json` (all experiments)
- Prompt audit: `results/prompt-audit.json` (all experiments + shared files)

## Scoring

| Metric | Range | Source |
|---|---|---|
| Visual fidelity (SSIM) | 0–100 | Image comparison |
| Token fidelity | 0–100% | Config/CSS audit |
| Build status | PASS/FAIL | npm run build |
| Lint status | PASS/FAIL | npm run lint |
| Prompt integrity | PASS/FAIL | SHA256 verification |

## Design Spec Format

Two formats are supported:

### YAML Frontmatter (getdesign provider)

```yaml
---
colors:
  primary: "#635BFF"
typography:
  fontFamily: "Inter, sans-serif"
---
```

Used by: Stripe, GitHub, Apple, Arc, Notion, Raycast, Supabase, Vercel, Airbnb

### Markdown Tables (custom provider)

```markdown
| Token | Hex | Usage |
|---|---|---|
| Primary | #5E6AD2 | Primary buttons, links |
```

Used by: Linear

## Screenshot Standards

See `SCREENSHOT_STANDARDS.md` for the exact capture protocol.

## Validation Checklist

See `VALIDATION_CHECKLIST.md` for pre- and post-execution verification steps.
