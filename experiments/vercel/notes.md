# Vercel Experiment Notes

## What was implemented
- Full dark theme with #000000 canvas background, #0a0a0a elevated cards, #111111 hover surfaces
- CSS variables for all Vercel brand tokens (colors, spacing, typography)
- Inter font family (300-700) with aggressive negative tracking on display text
- Sharp corners (0px border-radius) on all primary components (buttons, cards, inputs)
- Primary blue (#0070f3) accent for CTAs, with white (#fafafa) text
- Hairline borders (#222222) instead of box-shadows on cards
- 128px section padding (section-y), 1200px container max-width
- 1px border-bottom on sticky header
- Mobile responsive with hamburger menu

## Fidelity gaps
- The DESIGN.md specifies display-hero at 80px for homepage hero, the responsive implementation uses 40/56/80px stair-step
- Monospace font for code elements not implemented (no code blocks needed in the marketing page)
- Terminal window and code preview components were not needed for the page layout
- The design spec mentions JetBrains Mono for code; Inter was used everywhere since the page has no code blocks
- Animation durations follow Vercel spec (150ms hover, 300ms fade-in, 80ms stagger)
- Button variants match: primary (filled blue), secondary (transparent + hairline border), dark (canvas-raised bg)
