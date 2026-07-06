# Validation Checklist

Checklists to ensure every experiment is executed consistently and reproducibly.

---

## Pre-Execution Checklist

Complete these steps **before** sending the prompt to the AI.

- [ ] `experiments/<name>/DESIGN.md` is populated with a complete design specification
- [ ] `experiments/<name>/MODEL.md` is filled with the intended model parameters
- [ ] `shared/PRD.md` has not been modified (verify with `git diff shared/PRD.md`)
- [ ] `shared/COPY.md` has not been modified
- [ ] `shared/PROMPT.md` has not been modified
- [ ] `shared/TECH_STACK.md` has not been modified
- [ ] `shared/COMPONENT_TREE.md` has not been modified
- [ ] Reference screenshot is captured and saved to `experiments/<name>/screenshots/reference.png`
- [ ] Prompt has been copied verbatim from `shared/PROMPT.md` into `experiments/<name>/PROMPT.md`
- [ ] All shared files and the experiment's `DESIGN.md` are ready to attach to the AI tool

## Post-Generation Validation Checklist

Complete these steps **after** the AI generates the code and the project compiles.

### Structure Check

- [ ] `app/layout.tsx` exists and exports metadata
- [ ] `app/page.tsx` exists and composes all sections
- [ ] `app/globals.css` exists and has Tailwind directives
- [ ] `components/Header.tsx` exists
- [ ] `components/Hero.tsx` exists
- [ ] `components/Features.tsx` exists
- [ ] `components/FeatureCard.tsx` exists
- [ ] `components/Testimonials.tsx` exists
- [ ] `components/TestimonialCard.tsx` exists
- [ ] `components/Pricing.tsx` exists
- [ ] `components/PricingCard.tsx` exists
- [ ] `components/CtaSection.tsx` exists
- [ ] `components/Footer.tsx` exists

### Content Check

- [ ] Hero headline reads "Plan less. Do more."
- [ ] Hero subheadline matches `shared/COPY.md`
- [ ] CTA buttons read "Start free trial" (primary)
- [ ] All 4 feature cards are present with correct titles and descriptions
- [ ] All 3 testimonials are present with correct quotes and attributions
- [ ] All 3 pricing plans are present with correct names and prices
- [ ] Footer link columns match `shared/COPY.md`
- [ ] No extra sections or features were added

### Functional Check

- [ ] `npm run dev` starts without errors
- [ ] Page loads at `http://localhost:3000`
- [ ] No 404 or 500 errors in the console
- [ ] Navigation links scroll to correct sections (`#features`, `#pricing`)
- [ ] No horizontal scrollbar at any viewport width
- [ ] Responsive layout works at 1440 px, 1024 px, 768 px, and 640 px
- [ ] Font is Inter (verify via DevTools computed styles)
- [ ] Icons render (lucide-react components are visible)

### Tech Stack Compliance

- [ ] No external UI library imports (no shadcn/ui, radix, MUI, etc.)
- [ ] No CSS modules or styled-components — Tailwind only
- [ ] No `"use client"` on server-compatible components
- [ ] TypeScript with no `any` types
- [ ] No custom webpack configuration

### Forbidden Content Check

- [ ] No authentication or login functionality
- [ ] No dynamic data fetching (no API routes, no database)
- [ ] No extra pages (the entire app is a single landing page)
- [ ] No copywriting changes (every word matches `shared/COPY.md`)

## Post-Scoring Checklist

- [ ] Screenshot is saved as `experiments/<name>/screenshots/generated.png`
- [ ] Scores are recorded in `experiments/<name>/results.json`
- [ ] Notes are written in `experiments/<name>/notes.md`
- [ ] `results/comparison.md` is updated with the new experiment
- [ ] `results/leaderboard.md` is updated with current rankings
- [ ] Changes are committed and tagged
