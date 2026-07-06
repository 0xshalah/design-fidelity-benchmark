# Component Tree

Every generated page MUST implement the following component hierarchy exactly. The nesting, section order, and data flow are fixed. Only visual styling (colors, spacing, typography, layout arrangement) changes per experiment.

```
Page (app/page.tsx)
└── Layout (app/layout.tsx)
    ├── <html>
    │   ├── <head> (metadata, font preload)
    │   └── <body>
    │       └── <main>
    │           ├── Header
    │           │   ├── Logo (text "Flowboard")
    │           │   ├── NavLinks
    │           │   │   ├── Features         → href="#features"
    │           │   │   ├── Pricing          → href="#pricing"
    │           │   │   └── Docs             → href="/docs"
    │           │   ├── SignInButton         → "/login"
    │           │   └── CtaButton (primary)  → "/signup"
    │           │
    │           ├── Hero
    │           │   ├── Badge / Eyebrow (optional decoration)
    │           │   ├── Headline             → "Plan less. Do more."
    │           │   ├── Subheadline          → copy from COPY.md
    │           │   ├── Primary CTA          → "Start free trial"
    │           │   ├── Secondary CTA / Trust line → "Free 14-day trial. No credit card required."
    │           │   └── Visual / Illustration (hero graphic)
    │           │
    │           ├── Features                → id="features"
    │           │   ├── SectionHeader
    │           │   │   ├── Headline        → "Everything your team needs to ship"
    │           │   │   └── Subheadline     → copy from COPY.md
    │           │   └── FeatureGrid
    │           │       ├── FeatureCard     × 4
    │           │       │   ├── Icon
    │           │       │   ├── Title
    │           │       │   └── Description
    │           │       └── [4 cards total — boards, docs, timeline, reports]
    │           │
    │           ├── Testimonials
    │           │   ├── SectionHeader       → "Loved by teams who ship fast"
    │           │   └── TestimonialGrid
    │           │       ├── TestimonialCard × 3
    │           │       │   ├── Quote
    │           │       │   ├── Attribution (name + title + company)
    │           │       │   └── Avatar (initials placeholder)
    │           │       └── [cards side by side, or carousel on mobile]
    │           │
    │           ├── Pricing                 → id="pricing"
    │           │   ├── SectionHeader
    │           │   │   ├── Headline        → "Simple pricing. No surprises."
    │           │   │   └── Subheadline     → copy from COPY.md
    │           │   └── PricingGrid
    │           │       ├── PricingCard × 3
    │           │       │   ├── PlanName
    │           │       │   ├── Price
    │           │       │   ├── PriceSuffix (if applicable)
    │           │       │   ├── Description
    │           │       │   ├── FeatureList (inline or bulleted)
    │           │       │   ├── CtaButton
    │           │       │   └── HighlightBadge (if "Most popular")
    │           │       └── [Starter | Pro ★ | Enterprise]
    │           │
    │           ├── CtaSection
    │           │   ├── Headline            → "Start moving work today"
    │           │   ├── Subheadline         → copy from COPY.md
    │           │   └── CtaButton           → "Start free trial"
    │           │
    │           └── Footer
    │               ├── Logo
    │               ├── LinkColumns
    │               │   ├── Product column  → Features · Pricing · Integrations · Changelog
    │               │   ├── Company column  → About · Blog · Careers · Press
    │               │   └── Support column  → Docs · Contact · Status · Community
    │               └── Copyright           → "© 2026 Flowboard, Inc. All rights reserved."
    │
    └── (no modals, drawers, or overlays — all sections are static and visible on scroll)
```

## Rules

- Sections are stacked vertically in the order above.
- Every section except Header and Footer must have a matching `id` for scroll navigation.
- No authentication, no dynamic data fetching, no state management.
- All copy is hardcoded from `COPY.md`.
- All components render server-side (no `"use client"` unless required for framer-motion or scroll effects).
- The page must be a single scrollable viewport with no horizontal overflow.
