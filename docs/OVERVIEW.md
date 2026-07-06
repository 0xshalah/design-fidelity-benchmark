# Overview

## What is this project?

The **Design Fidelity Benchmark** is a benchmark framework for measuring how faithfully AI code generation tools reproduce production-grade design languages.

It answers a simple question: *Given the same product requirements, the same copy, the same prompt, and the same tech stack, how closely does the AI's output match each brand's visual language?*

## Key Idea

By keeping every input variable fixed except `DESIGN.md` (the design specification), visual differences between experiments can be attributed primarily to the AI's interpretation of that design language. (See `docs/KNOWN_LIMITATIONS.md` for documented confounds.)

| Variable | Status |
|---|---|
| Product requirements (PRD) | Fixed |
| Copywriting | Fixed |
| AI prompt | Fixed |
| Tech stack | Fixed |
| Component tree | Fixed |
| **Design specification** | **Varies per experiment** |

## The Experiments

10 brand design languages are evaluated:

- **Stripe** — purple gradient, clean typography, card-based layout
- **GitHub** — neutral grayscale, monospace accents, developer-oriented
- **Apple** — minimal, lots of whitespace, product-focused imagery
- **Arc** — young, colorful, browser-oriented brand
- **Linear** — dark mode, task management aesthetic
- **Notion** — clean, block-based, document-style
- **Raycast** — vibrant, extension-focused, utility-oriented
- **Supabase** — green accent, open-source aesthetic
- **Vercel** — dark, geometric, developer brand
- **Airbnb** — warm red, travel-oriented, spacious

Each experiment generates a full Next.js landing page for "Flowboard" — a fictitious product management tool.

## The Pipeline

1. A single prompt (from `shared/PROMPT.md`) is sent to the AI, referencing all shared files + the experiment's `DESIGN.md`
2. The AI generates a complete Next.js 14 project
3. The project is built and linted
4. A screenshot is captured via Playwright
5. The screenshot is compared against the real brand's landing page (reference)
6. Design tokens are audited against the spec
7. Reports and a global dashboard are generated

## What it measures

- **Visual fidelity** — SSIM and pixel difference between generated and reference screenshots
- **Token fidelity** — how many design tokens from the spec appear in the implementation
- **Prompt integrity** — SHA256 hash verification that all shared files remain unmodified
- **Build/lint** — whether the generated code compiles without errors or warnings

## What it doesn't measure (yet)

- DOM structure similarity
- Computed style (actual rendered CSS values)
- Accessibility (ARIA, contrast ratios)
- Responsive behavior at different viewports
- Generation variance (each experiment was run once)
