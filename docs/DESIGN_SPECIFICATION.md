# Design Specification Guide

How to write a `DESIGN.md` file that an AI code generation tool can faithfully reproduce.

---

## Purpose

A `DESIGN.md` describes the visual language of a target brand's landing page. The AI reads this file and applies its instructions to generate a page for **Flowboard** (the benchmark product) using the brand's design system.

## Principles

- **Be prescriptive, not poetic.** Tell the AI exactly what to do. "Use a serene, nature-inspired palette" is too vague. "Use `#0A0A0A` for text, `#F5F5F5` for backgrounds" is actionable.
- **Include values, not just descriptions.** Provide hex codes, pixel values, font names, and weights.
- **Describe intent.** After the values, explain *why* so the AI can extrapolate. "Background: `#000` (dark theme creates a developer-focused, high-contrast feel)."
- **Cover every visual dimension.** Color, typography, spacing, components, layout, motion.
- **Reference real brand elements.** "Buttons should resemble Stripe's — bold gradient, fully rounded, white text."

## Required Sections

### 1. Brand Overview

A 1–2 paragraph summary of the brand's visual identity. What feeling does the design evoke? Who is it for?

```
# Stripe Design

Stripe's visual language is bold, vibrant, and trustworthy.
It uses deep gradients (purple → blue → coral), large
display typography, and layered card layouts with subtle
shadows. The feel is premium but approachable — fintech
without the coldness.
```

### 2. Color Palette

Provide hex codes with usage context.

| Token | Hex | Usage |
|---|---|---|
| Primary | `#635BFF` | Buttons, links, accent |
| Background | `#F7F8FA` | Page background |
| Surface | `#FFFFFF` | Cards, sections |
| Text Primary | `#1A1A2E` | Headings, body |
| Text Secondary | `#6B7280` | Subheadings, captions |
| Gradient Start | `#635BFF` | Hero gradient |
| Gradient End | `#F59E0B` | Hero gradient |

### 3. Typography

Specify font family, weights, and the type scale.

| Element | Font | Weight | Size | Line Height |
|---|---|---|---|---|
| Heading 1 | Inter | 700 | 64 px | 1.1 |
| Heading 2 | Inter | 600 | 40 px | 1.2 |
| Body | Inter | 400 | 18 px | 1.6 |
| Small / Caption | Inter | 400 | 14 px | 1.5 |

### 4. Spacing System

Define the spacing scale and layout grid.

| Token | Value | Usage |
|---|---|---|
| Section padding | 96 px | Top/bottom padding on sections |
| Grid gap | 32 px | Between feature cards |
| Card padding | 24 px | Inside cards |
| Max content width | 1200 px | Centered container |

### 5. Component Styling

Describe how each component type should look. Be specific about border-radius, shadows, hover states, etc.

**Buttons:**
- Border-radius: 9999 px (fully rounded)
- Padding: 14 px 28 px
- Background: primary gradient
- Hover: slight brightness increase (1.1×)

**Cards:**
- Background: white
- Border-radius: 12 px
- Shadow: `0 4px 6px rgba(0,0,0,0.06)`
- Hover: translateY(-2px) transition 200ms

**Navigation:**
- Sticky header with blur backdrop
- Links: 16 px, weight 500, secondary text color
- Active state: primary color underline

### 6. Layout Patterns

Describe how sections are arranged on the page.

**Hero:**
- Full-width section, gradient background spanning entire width
- Content centered, max 800 px
- Headline above subheadline, CTA below
- Optional: floating decorative elements (circles, blobs)

**Features Grid:**
- 2×2 grid at desktop, 1 column on mobile
- Each card has icon at top, title, description
- Equal height cards, centered content

**Testimonials:**
- Three cards side by side at desktop
- Alternating card heights for visual rhythm
- Quote marks styled as decorative element

### 7. Motion Guidelines

Describe animations and transitions.

- Page load: Sections fade in and slide up slightly (translateY: 20 px → 0, opacity: 0 → 1)
- Scroll trigger: Each section animates as it enters the viewport
- Hover: Buttons lift (translateY: -2 px). Cards show subtle shadow increase.
- Duration: 300–500 ms ease-out for most transitions

---

## Template

Use this template when writing a new `DESIGN.md`:

```markdown
# {Brand} Design

## Brand Overview

{1–2 paragraphs}

## Color Palette

| Token | Hex | Usage |
|---|---|---|

## Typography

| Element | Font | Weight | Size | Line Height |
|---|---|---|---|---|

## Spacing System

| Token | Value | Usage |
|---|---|---|

## Component Styling

### Buttons
### Cards
### Navigation
### Form Elements

## Layout Patterns

### Hero
### Features Grid
### Testimonials
### Pricing
### Footer

## Motion Guidelines

{Animations, transitions, hover effects}
```

## Checklist

Before finalizing a `DESIGN.md`, verify:

- [ ] All color values include hex codes
- [ ] All font names are specified with fallback strategy
- [ ] All spacing values use px or rem units
- [ ] Component states (hover, focus, active) are described
- [ ] Layout is described at desktop and mobile
- [ ] Motion has timing and easing specified
- [ ] Brand overview captures the design intent
- [ ] Reference screenshot is saved to `screenshots/reference.png`
