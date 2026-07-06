# Design Decisions

This document explains the reasoning behind key architectural and methodological decisions.

---

## 1. Why Next.js 14 (not a static site or raw HTML)?

**Decision**: All experiments use Next.js 14 with the App Router.

**Rationale**: AI code generators are most commonly used to scaffold real-world web applications. Next.js is the dominant React meta-framework, so evaluating output within this ecosystem is most relevant to actual usage. The App Router with React Server Components represents modern best practices.

**Trade-off**: Adds build time and complexity compared to raw HTML. But a benchmark that only tests raw HTML would miss how AIs handle framework conventions (routing, layouts, metadata, server vs client components).

---

## 2. Why SSIM (not just pixel difference)?

**Decision**: Use SSIM as the primary visual metric, with pixel difference as a secondary metric.

**Rationale**: Pixel difference treats every changed pixel equally — a font weight shift that moves text by 1px counts the same as a completely wrong color. SSIM (Structural Similarity Index) accounts for luminance, contrast, and structure, which better matches human perception of "this looks similar."

**Trade-off**: SSIM is computationally heavier and requires full-image comparison. Pixel difference is simpler but less perceptually meaningful.

---

## 3. Why full-page screenshots (not viewport-only)?

**Decision**: Capture the entire scrollable page height.

**Rationale**: AI-generated landing pages vary significantly in length. Viewport-only capture would miss the pricing section, footer, and other below-the-fold content. Full-page capture ensures all sections are evaluated.

**Trade-off**: Significantly larger images (some pages are 5000+ px tall). Requires more memory for SSIM computation.

---

## 4. Why 2x device scale factor?

**Decision**: Capture at retina resolution (deviceScaleFactor: 2).

**Rationale**: Most modern landing pages are viewed on retina displays. Capturing at 1x would miss anti-aliasing differences, sub-pixel rendering variations, and font hinting artifacts that affect the perceived quality.

**Trade-off**: 4× the pixel data (2× width × 2× height). The SSIM score is more sensitive to small rendering differences.

---

## 5. Why token audit checks config files only?

**Decision**: The token audit checks `tailwind.config.ts` and `app/globals.css`, not component code.

**Rationale**: The audit was designed to verify that DESIGN.md tokens are declared in the design system (config/CSS). Checking component code would require a full AST parser for arbitrary Tailwind classes.

**Consequence**: This is a known limitation. Most token usage in the generated code uses arbitrary values (`text-[56px]`, `py-24`) directly in JSX, bypassing the config file entirely. Future versions should add component code scanning.

---

## 6. Why YAML frontmatter AND markdown tables?

**Decision**: Support both DESIGN.md formats through the provider abstraction.

**Rationale**: Different design spec tools use different formats. Google's `getdesign` tool outputs YAML frontmatter, while manual specs use markdown tables. Supporting both allows experiments from different sources.

**Consequence**: The token audit parser must handle both formats, and some features (like category grouping) work better with one format vs the other.

---

## 7. Why hash-locked shared files?

**Decision**: Shared files are SHA256-hashed and the manifest is committed to git.

**Rationale**: Without hashing, shared files could be accidentally modified between experiments, breaking the controlled variable guarantee. The manifest provides cryptographic proof that the same inputs were used for all experiments.

---

## 8. Why a monolithic CLI (cli.ts)?

**Decision**: All commands are routed through a single `scripts/cli.ts` entry point.

**Rationale**: A single entry point is easier to document, discover, and maintain than multiple standalone scripts. The CLI uses a subcommand pattern (`benchmark`, `evaluate`, `capture`, etc.) consistent with tools like Docker and npm.

---

## 9. Why per-experiment package.json (not a monorepo)?

**Decision**: Each experiment has its own `package.json`, `tsconfig.json`, and dependencies.

**Rationale**: AI code generators output complete projects with their own dependency trees. Using a monorepo would require post-processing the AI output, introducing a potential confounder. Per-experiment isolation ensures the AI's output is evaluated as-is.

**Trade-off**: Duplicated dependencies (10× the node_modules). The `.gitignore` excludes them, but initial setup takes longer.

---

## 10. Why 10 experiments (not 3 or 50)?

**Decision**: 10 brand design languages.

**Rationale**: 10 provides sufficient diversity (gradient-heavy, minimalist, dark mode, colorful, developer-focused, etc.) without overwhelming manual generation costs. Each experiment currently requires manual AI generation, which is time-intensive.

---

## 11. Why no multi-model comparison yet?

**Decision**: All experiments were generated by the same model (identity not recorded).

**Rationale**: Establishing a baseline with a single model first allows the benchmark infrastructure to be validated before introducing the model variable. Multi-model comparison is the highest-priority roadmap item.
