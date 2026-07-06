# Apple Experiment Notes

## What was implemented
- Light/dark alternating canvas sections: white, parchment (#f5f5f7), dark tiles (#272729), black (#000000)
- Action Blue (#0066cc) primary accent on all interactive elements
- CSS variables for all Apple brand tokens
- Inter font as SF Pro substitute (300-700), with negative letter-spacing (-0.28px to -0.374px) on display text
- Pill-shaped buttons (rounded-full) for primary/secondary CTAs
- 17px body text with 1.47 line-height for the signature Apple reading pace
- 980px container max-width
- 44px black global nav header (matching Apple's global-nav spec)
- Dark tile section for testimonials with white text
- Active:scale-95 micro-interaction on buttons
- Footer with 2.41 line-height for dense link columns

## Fidelity gaps
- SF Pro Display/SF Pro Text not available; Inter used with negative letter-spacing adjustments
- No product photography or product-shadow (shadow-product token defined but not visually applicable without actual product images)
- Body text at 17px with -0.374px letter-spacing matches Apple spec
- Hero type at 56px/600 with -0.28px tracking follows hero-display spec
- No sub-nav-frosted component (not needed for single-page layout)
- Backdrop-filter blur not applied (no sticky sub-nav implemented)
- Transform scale(0.95) active state applied on all buttons per Apple spec
- Section padding at 80px matches Apple section spacing
