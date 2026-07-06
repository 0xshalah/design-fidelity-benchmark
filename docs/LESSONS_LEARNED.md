# Lessons Learned — Design Fidelity Benchmark

Generated: 2026-07-06

---

## What Worked

### 1. Controlled Variable Architecture

The benchmark's core design — identical PRD, COPY, COMPONENT_TREE, TECH_STACK, and PROMPT across all 10 experiments, with only DESIGN.md varying — is sound. SHA256 hash verification (prompt-audit) confirmed that all 10 shared files remained unmodified throughout testing. This provides a strong guarantee that any visual differences between experiments are attributable to the design specification, not to differing inputs.

### 2. Build & Lint as Precondition Gates

All 10 experiments pass `npm run build` and `npm run lint` with zero warnings. This validates that the TECH_STACK constraints (Next.js 14, TypeScript strict, Tailwind v3, framer-motion, lucide-react) are consistently applied. Build/lint serve as necessary preconditions — they don't differentiate experiments, but they ensure the benchmark doesn't compare broken implementations.

### 3. Copy Integrity Verification

The v1 validation script correctly verifies that all COPY.md strings (hero headline, feature descriptions, testimonial quotes, pricing plan names, navigation links) are present in every experiment's section files. After the Sprint 2.1 fixes (Notion, Raycast hero copy; Linear section alignment), all 10 experiments pass. This is a genuine, working integrity check.

### 4. SSIM as a Structural Similarity Metric

The SSIM implementation (Wang et al. 2004, 8×8 Gaussian-weighted sliding window) produced a reasonable score for Stripe (0.8663). The score aligns with visual inspection: the generated page has the same overall structure and layout as the real Stripe.com, but differs in font rendering, gradient colors, and content density. SSIM correctly captures structural similarity better than raw pixel difference.

### 5. Prompt Integrity Hash Locking

The manifest-based hash locking system (scripts/manifest.json + scripts/lib/integrity.ts) works correctly. All 10 shared files match their locked SHA256 hashes. This provides cryptographic proof that the controlled variables have not been tampered with — a level of rigor missing from most AI benchmarks.

### 6. Screenshot Capture Automation

The Playwright-based screenshot capture (scripts/capture-screenshots.ts) successfully captures all 10 experiments at 1440×900, 2x scale, fullPage. The capture is fully automated and reproducible — same inputs produce same screenshots.

---

## What Failed

### 1. Token Audit: Measures Format, Not Fidelity

The token audit was designed to verify that DESIGN.md tokens are implemented in Tailwind config and CSS variables. In practice, it measures whether the DESIGN.md uses markdown tables (parseable) or YAML frontmatter (not parseable).

**Evidence:** GitHub has zero markdown table rows → zero tokens parsed → false PASS. Stripe has 37 table rows → 29 tokens parsed → 0 pass because the values (typography sizes) are used as arbitrary Tailwind classes in component code, not in config files.

The audit checks the wrong place. Design tokens in this codebase are used as:
- Arbitrary Tailwind values: `text-[56px]`, `py-24`, `gap-6`
- CSS variables: `var(--color-primary)`
- Standard Tailwind classes: `font-bold`, `rounded-md`

The audit only checks `tailwind.config.ts` and `globals.css`, missing the component code where 80%+ of token usage lives.

### 2. var() Resolution Bug

A confirmed bug in `checkColorToken()` (line 303 of token-audit.ts) prepends `--` to an already `--`-prefixed variable name, producing `---color-primary` — which never matches any CSS variable key. This causes `tailwindFound` to always be `false` for 9/10 experiments. The Tailwind-side token check is completely non-functional.

### 3. Visual Evaluation: 90% Blind

Only 1 of 10 experiments has a `reference.png`. The visual fidelity engine (pixel-diff + SSIM) works correctly but has almost no data to work with. 9/10 experiments receive a score of 0 in the JSON (misleadingly — it should be null/N/A). The benchmark cannot answer its primary question ("which AI produces the most faithful design?") because there is nothing to compare against for 90% of experiments.

### 4. Typography Token Extraction Is Fundamentally Wrong

For experiments with markdown table typography sections (like Linear), the audit extracts the font family name ("Inter") as the token value and checks if it appears in the Tailwind fontFamily config. But:
- The fontFamily config contains arrays like `["var(--font-inter)", "-apple-system", ...]`
- The string "Inter" doesn't match this format
- The audit ignores font size, weight, line height, and letter spacing — the properties that actually define typography fidelity

### 5. Per-Experiment PROMPT.md: Universal Failure

All 10 experiments have their `PROMPT.md` files populated with the canonical prompt text and file attachment list. However, the exact delivery mechanism (UI vs API, file concatenation vs individual attachment, whether a reference screenshot was included as image context) was not recorded. While the shared `PROMPT.md` is intact (hash-verified), the per-experiment delivery details are unknown. This limits reproducibility — a future researcher knows the prompt text but not the exact delivery method.

### 6. Build/Lint Provides Zero Differentiation

All 10 experiments pass build and lint with zero warnings. While this is a necessary precondition, it provides zero signal for ranking experiments. The benchmark needs discriminative metrics that go beyond "does it compile?"

---

## What Surprised Me

### 1. DESIGN.md Format Inconsistency

I expected all DESIGN.md files to follow the same format. In reality, they use two different formats:
- **Linear**: Pure markdown tables (`| Token | Hex | Usage |`)
- **Stripe, GitHub, Apple, Arc, Notion, Raycast, Supabase, Vercel, Airbnb**: YAML frontmatter with nested keys (`colors: primary: "#533afd"`)

Some (Stripe, Airbnb) also have markdown tables deeper in the document. This format inconsistency breaks the token audit parser, which only handles markdown tables.

### 2. Stripe's 40% Pixel Difference Despite 0.87 SSIM

I expected SSIM and pixel difference to be more correlated. Stripe's SSIM of 0.8663 (high structural similarity) coexists with 40% pixel difference (high pixel-level divergence). This is because the pages have the same structure (high SSIM) but different fonts, colors, and content (high pixel diff). This confirms that SSIM and pixel-diff measure different things and both are needed.

### 3. Linear's Higher Token Score Is Accidental

Linear ranks highest in token fidelity (10/26) not because its implementation is more faithful, but because:
1. Its DESIGN.md uses markdown tables (parseable)
2. Its CSS variables use direct hex values (`--color-primary: #5E6AD2`)
3. The audit's brute-force hex search across CSS variables happens to find them

Airbnb ranks second (6/22) because some of its typography sizes coincidentally match CSS variable values. These rankings are accidents of format, not signals of quality.

### 4. The var() Bug Survived Testing

The token audit was run multiple times during development and always showed `tailwindFound: false` for all experiments. This was visible in the output but not investigated because the `cssFound` check was finding the colors via brute-force hex search, making the overall token appear to "work" (albeit with low pass rates). The bug was only discovered during this validation phase by reading the source code and tracing the variable resolution logic.

### 5. GitHub's False Positive Was Invisible

GitHub's token audit reports `0/0 = PASS` — zero tokens, zero failures, overall status PASS. This looks correct at a glance but means the audit provided zero verification for GitHub. The false positive was invisible because "PASS" with no details doesn't raise alarms. Only by checking the `totalTokens: 0` field does the problem become apparent.

---

## Limitations

### 1. No Reference Screenshots for 9/10 Experiments

The benchmark's primary metric (visual fidelity via SSIM/pixel-diff) is only computable for 1/10 experiments. Without reference screenshots, the benchmark cannot answer "which AI produces the most faithful design reproduction?"

### 2. Token Audit Checks Config, Not Code

The token audit verifies that design tokens appear in `tailwind.config.ts` and `globals.css`. It does not check `sections/*.tsx` or `components/*.tsx` where Tailwind classes are actually used. Since 80%+ of token usage is in component code as arbitrary values (`text-[56px]`, `py-24`), the audit misses most implementation.

### 3. No Computed Style Verification

The benchmark checks source code (config files, CSS variables) but not rendered output. Two experiments could have identical token configs but render differently due to CSS cascade, specificity, or missing CSS variable definitions. A Playwright `getComputedStyle()` check would measure actual rendering, not declared intent.

### 4. No DOM Structure Comparison

The benchmark has no metric for structural fidelity — whether the generated page has the same DOM structure, element nesting, and section proportions as the reference. Two pages can have identical colors but completely different layouts.

### 5. Single Model, Single Run

All 10 experiments were generated by the same model (identity not recorded) in a single run. There is no variance measurement — we don't know if generating the same experiment twice would produce the same output. Without multiple runs, we cannot distinguish design-language difficulty from generation variance.

### 6. No Accessibility or Responsive Metrics

The benchmark does not measure accessibility (ARIA, color contrast, keyboard navigation) or responsive behavior (mobile layout, breakpoint handling). A design fidelity benchmark that ignores accessibility and responsiveness is incomplete.

### 7. 2x Scale Amplifies Sub-Pixel Differences

Screenshots are captured at deviceScaleFactor: 2 (2880px wide). This doubles the pixel count and amplifies sub-pixel rendering differences (font hinting, anti-aliasing). The 40% pixel difference for Stripe may be partially artifact of the 2x scale. A 1x comparison might show lower pixel difference with similar SSIM.

---

## Future Work

### 1. Capture Reference Screenshots for All 10 Experiments

This is the single highest-impact improvement. Without references, the visual fidelity engine is 90% idle. A `scripts/capture-references.ts` script that navigates to each brand's real landing page and captures a full-page screenshot at 1440×900, 2x would enable visual evaluation for all experiments.

### 2. Fix the Token Audit (3 Bugs)

1. Fix var() double-prefix bug (line 303)
2. Add YAML frontmatter parser
3. Add component source code scanner (grep sections/*.tsx for arbitrary Tailwind values)

These three fixes would transform the token audit from a format detector into an actual fidelity checker.

### 3. Add Computed Style Comparison

Use Playwright to extract computed CSS properties (color, font-size, line-height, border-radius, padding, margin) from key elements on both reference and generated pages. Compare the computed values, not the declared ones. This would measure what the user actually sees, not what the config file says.

### 4. Add DOM Structure Diff

Extract the DOM tree from both reference and generated pages using Playwright. Compare element count, nesting depth, class names, and bounding box positions. This would measure structural fidelity — whether the AI generated the right elements in the right structure.

### 5. Run Each Experiment 3× to Measure Variance

Generate each experiment 3 times with the same prompt and model. Measure the variance in output (SSIM between runs, token differences, structural differences). This would establish whether differences between experiments are due to design-language difficulty or generation randomness.

### 6. Add Accessibility Metrics

Run axe-core or Lighthouse on each generated page. Measure color contrast ratio, ARIA correctness, keyboard navigation, and semantic HTML. Include these as benchmark dimensions alongside visual fidelity.

### 7. Standardize DESIGN.md Format

Require all DESIGN.md files to use the same format (either all markdown tables or all YAML frontmatter). This would eliminate the format-dependent bias in the token audit and ensure all experiments are auditable.

### 8. Add Responsive Fidelity

Capture screenshots at 375px (mobile) and 768px (tablet) in addition to 1440px (desktop). Compare responsive behavior between reference and generated pages. A design that looks great at desktop but breaks at mobile is not a faithful reproduction.

---

## Conclusion

This benchmark has a **sound architecture** (hash-verified shared files, single-variable isolation design with documented confounds, automated evaluation pipeline) but **incomplete instrumentation** (token audit only checks config files, 9/10 experiments lack reference screenshots, model provenance not recorded).

**What it measures well:**
- Whether experiments compile and lint (build/lint gate)
- Whether copy text is correct (copy integrity)
- Whether all sections are present (section integrity)
- Whether shared files are unmodified (prompt integrity)
- Structural similarity for the one experiment with a reference (SSIM)

**What it cannot measure:**
- Visual fidelity for 9/10 experiments (no references)
- Token implementation fidelity (checks config, not code)
- Tailwind config correctness (var() bug)
- Typography fidelity (wrong extraction logic)
- DOM structure fidelity (not implemented)
- Computed style fidelity (not implemented)
- Accessibility (not measured)
- Responsive behavior (not measured)
- Generation variance (single run only)

**Trustworthiness assessment:** The benchmark is trustworthy as a **structural integrity checker** (copy, sections, build, lint, hash verification). It is **not yet trustworthy as a design fidelity measurer** — its visual evaluation is 90% blind, and its token audit measures DESIGN.md format rather than implementation quality. The infrastructure is buildable and the architecture is correct, but the measurement instruments need calibration before the benchmark can produce reliable comparative scores.
