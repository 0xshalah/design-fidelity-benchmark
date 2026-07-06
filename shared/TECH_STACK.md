# Tech Stack

Every generated page MUST use the following technologies and conventions. No deviations.

---

## Framework

| Layer          | Choice                           | Notes                                     |
|----------------|----------------------------------|-------------------------------------------|
| Meta-framework | Next.js 14 (App Router)          | Use `app/` directory. Layout in `app/layout.tsx`, page in `app/page.tsx`. |
| Language       | TypeScript (strict mode)         | `strict: true` in tsconfig.               |
| Styling        | Tailwind CSS v3                  | Configure `tailwind.config.ts`. Use `@apply` only in component-scoped patterns. |
| Package manager| npm                              | `package-lock.json` committed.            |
| Node           | 20 LTS                           | `.nvmrc` with `20`.                       |

## UI & Rendering

| Concern         | Choice                  | Notes                                        |
|-----------------|-------------------------|----------------------------------------------|
| Icons           | lucide-react            | Prefer `LucideIcon` components. Use `strokeWidth={1.5}` globally. |
| Animations      | framer-motion           | Page-level and scroll-triggered only. Avoid decorative bounce. |
| Font            | Inter (Google Fonts)    | Variable font. Weights: 400, 500, 600, 700. Load via `next/font`. |
| Meta / SEO      | next/head or metadata   | Export `metadata` object from `layout.tsx`.  |
| Responsive      | Tailwind breakpoints    | `sm` (640), `md` (768), `lg` (1024), `xl` (1280). Mobile-first. |

## Code Conventions

- Single `page.tsx` calling child components.
- One component per file. Section components in `sections/`, UI primitives in `components/ui/`.
- Props typed with `interface`, exported.
- No external UI library (no shadcn/ui, radix, headlessui, etc.).
- Tailwind classes only — no CSS modules, styled-components, or Emotion.
- Use CSS variables in `:root` for colors if the DESIGN.md specifies a palette.
- Ensure `next.config.js` is minimal (no custom webpack, no plugins).

## Starter Files Required

```
app/
├── layout.tsx           # <html>, <body>, font loading, metadata
├── page.tsx             # Composes all sections
├── globals.css          # Tailwind directives + CSS variables

sections/
├── Header.tsx
├── Hero.tsx
├── Features.tsx
├── Testimonials.tsx
├── Pricing.tsx
├── CtaSection.tsx
├── Footer.tsx
└── LogoCloud.tsx

components/ui/
├── Button.tsx
├── Container.tsx
└── SectionHeader.tsx
```
