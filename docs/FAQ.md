# FAQ

## General

### What is this benchmark measuring?

Design fidelity — how closely an AI-generated landing page matches a specific brand's visual language. It measures structural similarity (SSIM), pixel-level accuracy, design token implementation, and code quality (build/lint).

### Can I use this to compare different AI models?

Not yet. All experiments were generated with the same model (identity not recorded). Multi-model comparison is planned for v0.5.0.

### Can I add my own brand/experiment?

Yes. See `examples/add-new-experiment.md` for step-by-step instructions.

### Is this benchmark automated?

Partially. Code generation is manual (the prompt must be sent to the AI by a human). Evaluation (build, lint, capture, score, audit) is fully automated via the CLI.

## Methodology

### Why 10 experiments? Why these brands?

10 provides coverage of diverse visual languages: gradient-heavy (Stripe), minimal (Apple), dark mode (Linear, Vercel), colorful (Raycast), developer-focused (GitHub, Supabase). The product (Flowboard) is the same for all.

### Why is there only one reference screenshot?

Reference screenshots were not captured systematically during the initial run. Capturing reference.png for all 9 remaining brands is the top priority for v0.2.0.

### Can I compare experiment results with each other?

Not meaningfully for visual scores — only Stripe has a reference for comparison. Token audit results are available but have caveats (see `KNOWN_LIMITATIONS.md`).

### Why does the token audit show 0/29 for Stripe but 10/26 for Linear?

The token audit checks config files and CSS variables. Stripe's DESIGN.md tokens (typography sizes, colors) are used as arbitrary Tailwind values in component code (`text-[56px]`), not in the config. Linear's DESIGN.md uses markdown tables with hex values that happen to match CSS variable declarations. The audit measures format compatibility, not actual fidelity.

### Are the build/lint scores useful?

Yes, as a precondition gate. All 10 experiments pass both, confirming the generated code is functional. But they provide zero differentiation — every experiment compiles cleanly.

## Running

### How long does `npm run benchmark` take?

Approximately 5–10 minutes for all 10 experiments. Most time is spent on `npm install` and `npm run build` per experiment.

### Do I need Playwright installed?

Yes. Install it with `npx playwright install chromium`.

### Do I need API keys?

Not for the evaluation pipeline. API keys are only needed if you generate new experiments with an AI model.

## Technical

### Why does each experiment have its own `node_modules`?

AI code generators output standalone projects. Each experiment's `package.json` is identical but isolated. This is intentional — see `DESIGN_DECISIONS.md` for the rationale.

### Why are results stored as JSON and HTML?

JSON for machine readability (aggregation, comparison). HTML for human readability (dashboards, reports).

### Can I add new metrics?

Yes. Add a new module in `scripts/evaluate/` and register it in `scripts/evaluate/index.ts` or create a standalone script following the pattern in `token-audit.ts`.

## Troubleshooting

### `npm install` fails per experiment

Each experiment has its own `package.json`. Run `npm install` in the experiment directory, or use `npm run benchmark` which handles this automatically.

### Playwright fails to capture screenshots

Ensure Chromium is installed: `npx playwright install chromium`. Also check that the dev server is running on the expected port.

### `npm run token-audit` shows all FAIL

This was expected behavior in early development due to a var() resolution bug. The bug has been fixed — token audit results now reflect actual config/CSS token presence. However, the audit still only checks config files, not component code. See `KNOWN_LIMITATIONS.md` for details.

### Scores differ from the README table

Run `npm run evaluate && npm run report` to regenerate scores with the latest code. The README table shows the v0.1.0 baseline.
