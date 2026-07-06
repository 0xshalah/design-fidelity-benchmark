---
version: alpha
name: Arc-design-analysis
description: Arc is The Browser Company's reimagined browser — a warm, personal, sidebar-first workspace where the brand canvas is a soft off-white with watercolor-gradient hero bands, frosted-glass chrome, and playful editorial typography. The voice is earnest tech-utopianism, motion is marketing, and the product's theme-color personalization means every screenshot shows a different user-chosen palette. The system pairs a proprietary serif display face with Inter for product UI, uses single-saturated gradient buttons, and wraps everything in squircle-soft rounded corners with subtle glass elevation.

colors:
  primary: "#3139fb"
  primary-hover: "#2729e6"
  primary-press: "#1e1fbf"
  primary-soft: "#6b72fc"
  primary-bg-subdued: "#eef0ff"
  primary-bg-subdued-hover: "#dde0ff"
  accent-coral: "#ff5f5f"
  accent-coral-soft: "#ff7a5c"
  accent-lavender: "#b794f4"
  accent-peach: "#ffb89e"
  ink: "#1a1a1a"
  ink-secondary: "#3a3a3a"
  ink-muted: "#7a7a7a"
  ink-muted-2: "#8c8c93"
  on-primary: "#ffffff"
  canvas: "#fdf3ec"
  canvas-light: "#fff8f4"
  canvas-white: "#ffffff"
  surface-glass-light: "rgba(255, 255, 255, 0.70)"
  surface-glass-medium: "rgba(255, 255, 255, 0.50)"
  surface-glass-heavy: "rgba(255, 255, 255, 0.85)"
  surface-glass-active: "rgba(255, 255, 255, 0.90)"
  hairline: "rgba(26, 26, 26, 0.08)"
  hairline-glass: "rgba(255, 255, 255, 0.40)"
  hairline-active: "rgba(26, 26, 26, 0.18)"
  deep-indigo: "#2702c2"
  royal-purple: "#210784"
  success: "#48bb78"
  warning: "#f6ad55"
  error: "#f56565"

typography:
  display-hero:
    fontFamily: "'Argent CF', 'Source Serif Pro', Georgia, serif"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.03em
  display-xl:
    fontFamily: "'Argent CF', 'Source Serif Pro', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.025em
  display-lg:
    fontFamily: "'Argent CF', 'Source Serif Pro', Georgia, serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.02em
  display-md:
    fontFamily: "'Argent CF', 'Source Serif Pro', Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.015em
  heading-lg:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  heading-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  heading-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0
  body-lg:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  caption:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.01em
  button-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: 0
  button-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: 0
  tab-label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.005em
  code:
    fontFamily: "'Berkeley Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  fine-print:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.01em

rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  huge: 48px
  section: 96px
  section-compact: 64px

shadow:
  level-0: none
  level-1: "0 1px 3px rgba(0,0,0,0.06)"
  level-2: "0 4px 12px rgba(0,0,0,0.06)"
  level-3: "0 8px 32px rgba(0,0,0,0.08)"
  level-4: "0 16px 48px rgba(0,0,0,0.10)"
  glass: "0 8px 32px rgba(0,0,0,0.08)"
  button-glow: "0 4px 16px rgba(49, 57, 251, 0.30)"
  button-glow-hover: "0 8px 24px rgba(49, 57, 251, 0.40)"
  tab-active: "0 2px 8px rgba(0,0,0,0.06)"

motion:
  duration-fast: 200ms
  duration-base: 320ms
  duration-slow: 480ms
  duration-narrative: 600ms
  duration-gradient-drift: 12000ms
  ease-standard: cubic-bezier(0.32, 0.72, 0, 1)
  ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)
  ease-hover: cubic-bezier(0.25, 0.46, 0.45, 0.94)
  hover-lift: "translateY(-2px) scale(1.02)"
  hover-scale: "scale(1.02)"
  active-press: "scale(0.97)"
  float-bob: "translateY(-4px)"

backdrop:
  frosted-light: "blur(20px) saturate(180%)"
  frosted-medium: "blur(24px) saturate(180%)"
  frosted-heavy: "blur(40px) saturate(200%)"

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    shadow: "{shadow.button-glow}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    shadow: "{shadow.button-glow-hover}"
  button-coral:
    backgroundColor: "{colors.accent-coral}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    shadow: "0 4px 16px rgba(255, 95, 95, 0.30)"
  button-glass:
    backgroundColor: "{colors.surface-glass-light}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    backdrop: "{backdrop.frosted-light}"
    border: "1px solid {colors.hairline-glass}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
  button-ghost-hover:
    backgroundColor: "{colors.primary-bg-subdued}"
    textColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10px 20px
  button-store-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.lg}"
    padding: 14px 28px
    shadow: "{shadow.button-glow-hover}"
  sidebar-tab:
    backgroundColor: transparent
    textColor: "{colors.ink-secondary}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
  sidebar-tab-hover:
    backgroundColor: "{colors.surface-glass-medium}"
    textColor: "{colors.ink}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
  sidebar-tab-active:
    backgroundColor: "{colors.surface-glass-active}"
    textColor: "{colors.ink}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    shadow: "{shadow.tab-active}"
  sidebar-panel:
    backgroundColor: "{colors.surface-glass-light}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    backdrop: "{backdrop.frosted-light}"
    border: "1px solid {colors.hairline-glass}"
  card-glass:
    backgroundColor: "{colors.surface-glass-light}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    shadow: "{shadow.glass}"
    backdrop: "{backdrop.frosted-medium}"
    border: "1px solid {colors.hairline-glass}"
  card-feature:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    shadow: "{shadow.level-2}"
    border: "1px solid {colors.hairline}"
  card-feature-hover:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    shadow: "{shadow.level-3}"
    border: "1px solid {colors.hairline}"
  card-warm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    shadow: "{shadow.level-2}"
  command-bar:
    backgroundColor: "{colors.surface-glass-heavy}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 14px 18px
    shadow: "{shadow.level-4}"
    backdrop: "{backdrop.frosted-heavy}"
    border: "1px solid {colors.hairline-glass}"
  pill-tag:
    backgroundColor: "{colors.primary-bg-subdued}"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 10px
  pill-space:
    backgroundColor: "{colors.primary}26"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 10px
  text-input:
    backgroundColor: "{colors.surface-glass-heavy}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 10px 16px
    border: "1px solid {colors.hairline}"
    backdrop: "{backdrop.frosted-light}"
  text-input-focus:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 10px 16px
    border: "2px solid {colors.primary}"
    shadow: "0 0 0 4px rgba(49, 57, 251, 0.15)"
  link-on-light:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  link-on-dark:
    backgroundColor: transparent
    textColor: "{colors.accent-coral}"
    typography: "{typography.body-md}"
  nav-bar:
    backgroundColor: "{colors.surface-glass-light}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: 8px 12px
    backdrop: "{backdrop.frosted-medium}"
    border: "1px solid {colors.hairline-glass}"
    shadow: "{shadow.level-1}"
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    padding: "{spacing.huge} {spacing.xl}"
  watercolor-hero:
    backgroundColor: "{colors.canvas}"
    gradientStops:
      - "#ff7a5c"
      - "#ffb89e"
      - "#bca7e8"
    gradientDirection: "135deg"
    typography: "{typography.display-hero}"
    textColor: "{colors.ink}"
    padding: "{spacing.section}"
  window-chrome:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.md}"
    shadow: "{shadow.level-4}"
  easter-egg-tag:
    backgroundColor: "{colors.accent-coral}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 8px
---

## Overview

Arc's design language is warm, personal, and motion-forward — a deliberate departure from the cold utility of traditional browser chrome. The brand canvas is a soft warm off-white (`{colors.canvas}` — `#fdf3ec`), never pure white, giving every page a tactile, paper-like warmth. Marketing pages explode this warmth further with a watercolor-gradient hero band — coral `#ff7a5c` → peach `#ffb89e` → lavender `#bca7e8` — that bleeds across the top of the page with a slow painterly drift animation (~12s loop). The voice is sentence-case manifesto — never Title Case, never ALL CAPS — set in a proprietary curvilinear serif display face (or `{typography.display-hero.fontFamily}` fallback) at weights 400–500.

The product surfaces (sidebar, command bar, settings) use a frosted-glass system instead of solid backgrounds. Panes sit as translucent `{colors.surface-glass-light}` (`rgba(255, 255, 255, 0.70)`) layers over a user-chosen theme gradient — the signature move is that the browser's chrome IS the personalization. Every Arc screenshot shows a different theme color (peach-coral, violet-fuchsia, mint-cyan, etc.), reinforcing the message that the browser is meant to be expressive, not invisible.

**Key Characteristics:**
- Warm off-white canvas (`{colors.canvas}`) — never pure white, always slightly tinted warm.
- Watercolor-gradient hero bands — coral/peach/lavender painterly bleed, not hard linear stops.
- Frosted-glass UI surfaces with `backdrop-filter: blur(20-40px)` over a theme gradient background.
- Sentence-case display headlines in a proprietary serif face — unusually editorial for a tech product.
- Sidebar-first layout: tabs, spaces, and bookmarks live in a vertical left panel, not a horizontal top bar.
- Color personalization is a brand surface — theme gradients are user-driven, not fixed, and appear in every screenshot.
- Gentle ongoing motion: gradient drift, floating mockup bobs, hover scale, and narrative scroll reveals.
- Squircle-soft corners everywhere: 12–16px for cards, 8px for tabs, 9999px for tags.
- Single-saturated CTA: filled `{colors.primary}` (#3139fb) or `{colors.accent-coral}` (#ff5f5f) button per band.

## Colors

> **Source pages:** arc.net, thebrowser.company, arc.net/browse, arc.net/features.

### Brand & Accent

- **Arc Blue** (`{colors.primary}` — `#3139fb`): The signature brand blue used in hero sections, backgrounds, the browser logo, and primary CTAs. A vibrant, slightly violet-leaning blue that anchors the otherwise warm palette.
- **Arc Blue Hover** (`{colors.primary-hover}` — `#2729e6`): Slightly deeper for hover states.
- **Arc Blue Press** (`{colors.primary-press}` — `#1e1fbf`): Pressed-state lift of the primary.
- **Arc Blue Soft** (`{colors.primary-soft}` — `#6b72fc`): Lighter blue used in UI accents and gradient highlights.
- **Arc Blue Subdued** (`{colors.primary-bg-subdued}` — `#eef0ff`): Pale blue fill for tag backgrounds and soft emphasis.
- **Arc Coral** (`{colors.accent-coral}` — `#ff5f5f`): The brand's warm voltage — used in the logo as the red segment, in secondary CTAs, and as watercolor-gradient stops. The coral-to-peach gradient is the brand's most recognizable color signature.
- **Arc Coral Soft** (`{colors.accent-coral-soft}` — `#ff7a5c`): Muted coral used in the watercolor hero band.
- **Arc Lavender** (`{colors.accent-lavender}` — `#b794f4`): Pastel lavender, the cool counterpoint in the watercolor gradient trio.
- **Arc Peach** (`{colors.accent-peach}` — `#ffb89e`): The mid-tone blend between coral and lavender in the gradient.

### Surface

- **Canvas** (`{colors.canvas}` — `#fdf3ec`): The default page and chrome background. A soft warm off-white with a subtle pink-beige tint — Arc's most distinctive surface decision. Never pure white.
- **Canvas Light** (`{colors.canvas-light}` — `#fff8f4`): Slightly lighter warm tint for content sections above the hero.
- **Canvas White** (`{colors.canvas-white}` — `#ffffff`): True white, used sparingly for card backgrounds on the warm canvas.
- **Glass Light** (`{colors.surface-glass-light}` — `rgba(255, 255, 255, 0.70)`): Standard frosted pane — the default surface for the sidebar, feature cards, and overlay panels. Applied with `backdrop-filter: blur(20px) saturate(180%)`.
- **Glass Medium** (`{colors.surface-glass-medium}` — `rgba(255, 255, 255, 0.50)`): Hover state for sidebar tabs and low-emphasis frosted elements.
- **Glass Heavy** (`{colors.surface-glass-heavy}` — `rgba(255, 255, 255, 0.85)`): Active pane backgrounds and the command bar — nearly opaque but still slightly translucent.
- **Glass Active** (`{colors.surface-glass-active}` — `rgba(255, 255, 255, 0.90)`): The most opaque frosted state, used for the active tab and primary interactive surfaces.

### Text

- **Ink** (`{colors.ink}` — `#1a1a1a`): Default body text and display headline color. Deep warm-black — never pure #000.
- **Ink Secondary** (`{colors.ink-secondary}` — `#3a3a3a`): Secondary text, body copy, and tab titles at rest.
- **Ink Muted** (`{colors.ink-muted}` — `#7a7a7a`): Tertiary text, captions, metadata, and the URL bar protocol label.
- **Ink Muted 2** (`{colors.ink-muted-2}` — `#8c8c93`): Even softer muted text for fine-print and placeholder text.
- **On Primary** (`{colors.on-primary}` — `#ffffff`): Text on blue or coral accent backgrounds.

### Hairlines & Borders

- **Hairline** (`{colors.hairline}` — `rgba(26, 26, 26, 0.08)`): Subtle divider on light warm surfaces.
- **Hairline Glass** (`{colors.hairline-glass}` — `rgba(255, 255, 255, 0.40)`): Border for frosted-glass surfaces — a subtle white edge that reads as a "glass rim."
- **Hairline Active** (`{colors.hairline-active}` — `rgba(26, 26, 26, 0.18)`): Active tab outline and emphasis borders.

### Semantic

- **Success** (`{colors.success}` — `#48bb78`): Toast and confirmation green.
- **Warning** (`{colors.warning}` — `#f6ad55`): Warning amber.
- **Error** (`{colors.error}` — `#f56565`): Error red, closely related to the coral accent family.

### Brand Gradients

The watercolor gradient is the brand's signature atmospheric backdrop — a painterly horizontal bleed of coral, peach, and lavender that occupies the hero band of every marketing page. Applied as a full-bleed section background with a slow ~12s drifting animation (translating the gradient origin subtly over time) to mimic watercolor dispersion. This is not a hard linear gradient — the effect requires either SVG with blurred stops or a large background image with animated position.

The theme-color gradients (which users choose per Space) follow a similar soft-angle two-stop pattern:
- **Sunset:** `#ff7e5f` → `#feb47b`
- **Twilight:** `#7f5af0` → `#e84393`
- **Aurora:** `#16f2b3` → `#0db4f7`

## Typography

### Font Family

- **Display / Marketing**: `'Argent CF', 'Source Serif Pro', Georgia, serif` — Arc's marketing voice is unusually editorial for a tech brand. The proprietary curvilinear serif face (approximated by Argent CF) is used for hero headlines and section headings only. Sentence-case only, never Title Case or ALL CAPS. Weights 400–500.
- **Body / UI**: `Inter, system-ui, -apple-system, sans-serif` — The product chrome uses Inter exclusively. Clean, highly legible at small sizes. Weights 400 (body), 500 (tab labels), 600 (buttons), 700 (headings).
- **Code / Mono**: `'Berkeley Mono', ui-monospace, Menlo, Consolas, monospace` — Used for the URL bar, code snippets, and developer-facing UI.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-hero}` | 72px | 400 | 1.05 | -0.03em | Hero headline — editorial serif, marketing only |
| `{typography.display-xl}` | 56px | 400 | 1.08 | -0.025em | Section opener headline |
| `{typography.display-lg}` | 40px | 400 | 1.12 | -0.02em | Feature section title |
| `{typography.display-md}` | 32px | 400 | 1.2 | -0.015em | Sub-section heading |
| `{typography.heading-lg}` | 28px | 700 | 1.25 | -0.015em | Page H1 (Inter, product surfaces) |
| `{typography.heading-md}` | 22px | 600 | 1.3 | -0.01em | Settings header, section title |
| `{typography.heading-sm}` | 18px | 600 | 1.35 | 0 | Card title, feature name |
| `{typography.body-lg}` | 17px | 400 | 1.6 | 0 | Essay body, marketing prose |
| `{typography.body-md}` | 15px | 400 | 1.55 | 0 | Default UI body, settings |
| `{typography.body-sm}` | 13px | 500 | 1.4 | 0 | Navigation links, sidebar text |
| `{typography.caption}` | 12px | 500 | 1.4 | 0.01em | Metadata, tags, fine captions |
| `{typography.button-md}` | 15px | 600 | 1.0 | 0 | Primary/secondary button label |
| `{typography.button-sm}` | 13px | 600 | 1.0 | 0 | Compact button, pill tag |
| `{typography.tab-label}` | 13px | 500 | 1.3 | -0.005em | Sidebar tab title — small for density |
| `{typography.code}` | 13px | 400 | 1.5 | 0 | URL bar, devtools, code |
| `{typography.fine-print}` | 11px | 400 | 1.4 | 0.01em | Legal, footer fine-print |

### Principles

- **Serif for marketing, sans for product.** The editorial serif display voice appears only on marketing surfaces (arc.net, thebrowser.company). Inside the product, everything is Inter. The boundary is strict.
- **Sentence-case only.** No Title Case, no ALL CAPS, no uppercase emphasis. "Browse the web like a person" — the sentence-case cadence is the brand's manifesto signal.
- **Tab labels are small (13px).** A sidebar holds 30+ tabs; labels must be scannable at a glance. The 13px size is deliberate, not an oversight.
- **Generous line-height.** Body text runs at 1.55–1.6 line-height for the essay-like reading pace that defines Arc's warm, unhurried tone.
- **Negative letter-spacing tightens with size.** -0.03em at 72px, scaling down toward 0 at body sizes. The loose-to-tight progression gives the serif display voice its airy-but-controlled feel.

### Note on Font Substitutes

Argent CF is a premium foundry font. For open-source alternatives:
- Use `'Source Serif Pro', Georgia, serif` — Source Serif Pro at weight 400 with `letter-spacing: -0.03em` approximates the editorial serif feel.
- Inter is available via Google Fonts and is the canonical body choice.
- Berkeley Mono is proprietary; `ui-monospace, Menlo, Consolas` are the system-level substitutes.

## Layout

### Spacing System

- **Base unit**: 4px. Scale: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96.
- **Section vertical padding**: `{spacing.section}` (96px) on marketing pages; `{spacing.section-compact}` (64px) on product/feature surfaces.
- **Sidebar width**: 240px; collapsible to 56px (icon-only) on narrow viewports.
- **Card padding**: `{spacing.xl}` (24px) inside feature cards and glass panes.
- **Container max-width**: 1200px for marketing content; full-bleed for the watercolor hero.
- **Content max-width**: ~720px for body paragraphs (essay-like reading width).

### Grid & Container

Marketing pages use a centered single-column layout for narrative flow — each section reveals a feature with a custom animated mockup. Feature grids (when they appear) use 2–3 columns with `32px` gap. Product surfaces use the sidebar-as-frame model: a fixed left panel (240px) with the main content area filling the remainder.

### Whitespace Philosophy

Arc's whitespace is warm and editorial — generous section padding (96px+), body copy that reads at essay pace (720px max-width, 1.6 line-height), and mockups that breathe inside their containers. The watercolor hero band takes roughly 40–50% of the initial viewport, with the CTA and tagline comfortably below. On product surfaces, frosted-glass panes float above the theme gradient with 24–32px of internal padding and 32px between panes. Nothing feels crowded — the spacing communicates that the browser is a "space" not a "window."

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, no border | Warm canvas, content sections, footer |
| Level 1 | `box-shadow: rgba(0,0,0,0.06) 0 1px 3px` | Subtle card lift on canvas-white |
| Level 2 | `box-shadow: rgba(0,0,0,0.06) 0 4px 12px` | Feature cards, hover states |
| Level 3 / Glass | `box-shadow: rgba(0,0,0,0.08) 0 8px 32px` | Glass panes, command bar, floating panels |
| Level 4 | `box-shadow: rgba(0,0,0,0.10) 0 16px 48px` | Modal overlays, tooltips |
| Button Glow | `box-shadow: rgba(49,57,251,0.30) 0 4px 16px` | Primary CTA — the glow IS the interactive signal |

**Shadow philosophy.** Arc uses subtle, warm shadows to create depth without coldness. The `{shadow.glass}` token (`0 8px 32px rgba(0,0,0,0.08)`) is the workhorse — soft enough to read as "floating glass" rather than "elevated cardboard." The button glow (`{shadow.button-glow}`) adds a saturated color halo around the primary CTA, giving it a luminous, playful weight. Shadows are always warm-leaning (using black at low alpha rather than cool grays). The watercolor gradient itself provides the primary depth medium — atmospheric color rather than literal shadow.

### Decorative Depth

The theme gradient IS the depth system. When a frosted-glass pane sits over a saturated gradient, the backdrop-filter blur creates an automatic sense of layering — the gradient gives depth without shadows. The watercolor hero band uses a slow 12s drifting animation of the gradient origin to create a living, breathing backdrop. On product surfaces, sidebar tabs use subtle alpha changes (transparent → `{colors.surface-glass-medium}` → `{colors.surface-glass-active}`) to build hierarchy without borders or hard shadows.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Micro-elements, inline code, favicon rounding |
| `{rounded.sm}` | 8px | Sidebar tabs, compact chips, input interiors |
| `{rounded.md}` | 12px | Primary buttons, standard cards, inputs — the default workhorse radius |
| `{rounded.lg}` | 16px | Feature cards, glass panes, modal containers |
| `{rounded.xl}` | 20px | Command bar shell, large overlay panels |
| `{rounded.pill}` | 9999px | Tags, space pills, search input, compact badges |

### Photography Geometry

Arc's marketing uses custom-animated UI mockups rather than stock photography. Mockups of the browser itself are composited at squircle radii (12–16px, matching `{rounded.md}` to `{rounded.lg}`) to show the browser-in-browser effect. The mockups float with a subtle 4px vertical bob animation over 3s ease-in-out. Feature illustrations use hand-drawn organic curves — not rectangular grids — matching the brand's curvilinear, warm aesthetic.

## Components

### Buttons

**`button-primary`** — The dominant CTA system-wide.
- Background `{colors.primary}` (#3139fb), text `{colors.on-primary}`, type `{typography.button-md}` (15px / 600), padding 10px 20px, rounded `{rounded.md}` (12px), shadow `{shadow.button-glow}`.
- Hover state `button-primary-hover`: background `{colors.primary-hover}`, shadow intensifies to `{shadow.button-glow-hover}`, transform `scale(1.02)`.
- Active state: transform `scale(0.97)`.

**`button-coral`** — Warm alternative CTA.
- Background `{colors.accent-coral}` (#ff5f5f), text `{colors.on-primary}`, same geometry. Used for secondary CTAs and playful emphasis.

**`button-glass`** — Secondary frosted CTA.
- Background `{colors.surface-glass-light}`, text `{colors.ink}`, backdrop `{backdrop.frosted-light}`, 1px `{colors.hairline-glass}` border. Used for "Learn more" and utility actions on gradient hero surfaces.

**`button-ghost`** — Minimal text-style button.
- Transparent background, text `{colors.primary}`. Hover fills to `{colors.primary-bg-subdued}`. No border, no shadow.

**`button-store-hero`** — Large hero CTA.
- Same blue fill as primary but with `{rounded.lg}` (16px) radius, larger padding (14px 28px), and elevated shadow. Used sparingly on major call-to-action moments.

### Sidebar

**`sidebar-tab`** — Default sidebar tab state.
- No background, text `{colors.ink-secondary}`, type `{typography.tab-label}` (13px / 500 / -0.005em), rounded `{rounded.sm}` (8px), padding 8px 12px. Favicon 16px at left with 8px gap to title.

**`sidebar-tab-hover`** — Hover state.
- Background fills to `{colors.surface-glass-medium}` (50% white), text to `{colors.ink}`.

**`sidebar-tab-active`** — Active/selected tab.
- Background `{colors.surface-glass-active}` (90% white), subtle `{shadow.tab-active}`, text `{colors.ink}`.

**`sidebar-panel`** — The sidebar frame itself.
- Background `{colors.surface-glass-light}`, backdrop `{backdrop.frosted-light}`, 1px `{colors.hairline-glass}` right border. Width 240px, full viewport height.

### Cards & Panes

**`card-glass`** — The signature Arc surface: a frosted-glass pane floating over the theme gradient.
- Background `{colors.surface-glass-light}`, backdrop `{backdrop.frosted-medium}`, border 1px `{colors.hairline-glass}`, rounded `{rounded.lg}` (16px), padding `{spacing.xl}` (24px), shadow `{shadow.glass}`. Content renders in `{typography.body-md}`. Used for feature callouts, settings panels, and content cards on gradient backgrounds.

**`card-feature`** — Feature explanation card on the warm canvas.
- Background `{colors.canvas-white}`, border 1px `{colors.hairline}`, rounded `{rounded.lg}` (16px), padding `{spacing.xxl}` (32px), shadow `{shadow.level-2}`. Hover state lifts to `{shadow.level-3}`. Used for feature grids and content sections on light surfaces.

**`card-warm`** — Warm variant on `{colors.canvas}`.
- Same as `card-feature` but on the warm canvas background. Used for narrative sections and FAQ blocks.

**`command-bar`** — Arc's floating command palette.
- Background `{colors.surface-glass-heavy}`, backdrop `{backdrop.frosted-heavy}`, border 1px `{colors.hairline-glass}`, rounded `{rounded.xl}` (20px), padding 14px 18px, shadow `{shadow.level-4}`. Centered horizontally, positioned in the upper portion of the viewport. Large, prominent, translucent — the command bar IS the browser's primary interaction surface.

### Pills, Tags, and Chips

**`pill-tag`** — Blue-tinted tag.
- Background `{colors.primary-bg-subdued}`, text `{colors.primary}`, type `{typography.caption}` (12px / 500), padding 4px 10px, rounded `{rounded.pill}` (9999px).

**`pill-space`** — Color-theme space indicator.
- Background `{colors.primary}26` (primary at 15% alpha), text `{colors.primary}`, same geometry. Used to label Spaces in the sidebar — color varies per space theme.

### Inputs & Forms

**`text-input`** — Standard frosted input.
- Background `{colors.surface-glass-heavy}`, text `{colors.ink}`, type `{typography.body-md}`, padding 10px 16px, rounded `{rounded.md}` (12px), 1px `{colors.hairline}` border, backdrop `{backdrop.frosted-light}`.
- Focus state `text-input-focus`: border swaps to 2px `{colors.primary}`, background to `{colors.canvas-white}`, shadow `0 0 0 4px rgba(49, 57, 251, 0.15)`.

### Navigation

**`nav-bar`** — Top navigation bar on marketing pages.
- Background `{colors.surface-glass-light}`, backdrop `{backdrop.frosted-medium}`, border 1px `{colors.hairline-glass}`, rounded `{rounded.xl}` (20px), padding 8px 12px, shadow `{shadow.level-1}`. Logo left, nav links center (in `{typography.body-sm}`), CTA right as `button-glass` or `button-primary`. The frosted nav floats over the watercolor hero — never a solid bar.

**`link-on-light`** — Inline links on light surfaces.
- Text `{colors.primary}`, rendered in `{typography.body-md}`, no underline by default. Underline on hover.

**`link-on-dark`** — Inline links on gradient or dark surfaces.
- Text `{colors.accent-coral}`, same typographic treatment. Coral stands out against both the blue primary background and the warm watercolor gradient.

### Signature Components

**`watercolor-hero`** — The brand's atmospheric backdrop.
- Background `{colors.canvas}` with a full-bleed watercolor gradient (coral `#ff7a5c` → peach `#ffb89e` → lavender `#bca7e8`) at 135 degrees, occupying ~50% of the viewport. Implemented as SVG blurred stops or animated CSS to achieve the painterly bleed effect (not a hard linear gradient). The gradient drifts slowly (~12s loop) to mimic watercolor dispersion. Hero content (`{typography.display-hero}` headline + tagline + CTAs) centers over the gradient, followed by an animated product mockup below.

**Composited Browser Mockup** — A custom-animated product UI mockup showing the Arc browser sidebar, frosted panes, and command bar. Rendered at `{rounded.lg}` (16px) radius with a subtle `{shadow.glass}` shadow. Often includes a user-chosen theme color to reinforce the personalization message. The mockup floats with a gentle 4px vertical bob animation (3s ease-in-out).

**`footer`** — Site-wide footer.
- Background `{colors.canvas}`, text `{colors.ink-muted}`, type `{typography.body-sm}` (13px / 500). Padding `{spacing.huge} {spacing.xl}` (48px 24px). Columns: product links, company info, social links, legal. Sentence-case link labels.

## Motion Guidelines

| Token | Duration | Easing | Use |
|---|---|---|---|
| `{motion.duration-fast}` | 200ms | `{motion.ease-hover}` | Hover transitions, tab highlight feedback |
| `{motion.duration-base}` | 320ms | `{motion.ease-standard}` | Tab create/close, panel open, button states |
| `{motion.duration-slow}` | 480ms | `{motion.ease-spring}` | "Little Arc" window expand, modal transitions |
| `{motion.duration-narrative}` | 600ms | `{motion.ease-standard}` | Scroll-triggered fade/slide reveals |
| `{motion.duration-gradient-drift}` | 12000ms | linear | Watercolor gradient drifting animation |

### Principles

- **Ongoing gentle motion is the brand signature.** The watercolor gradient drifts continuously. Product mockups float with a subtle bob. The browser should feel alive, not static.
- **Hover is a tactile lift.** Buttons scale to `{motion.hover-scale}` (1.02x) with shadow intensification. The 200ms `{motion.ease-hover}` curve keeps feedback immediate but soft.
- **Press is a subtle collapse.** Active state scales to `{motion.active-press}` (0.97x) — a gentle tactile confirmation.
- **Scroll reveals are slow and narrative.** Sections fade in from `translateY(20px)` over 600ms. Stagger child elements with 80ms delay between each.
- **No decorative bounce or rotation.** Motion is warm and organic, not gimmicky. The floating bob and gradient drift are the only continuous animations.

## Do's and Don'ts

### Do
- Use `{colors.canvas}` (`#fdf3ec`) as the default background — the warm off-white is the brand's most recognizable surface signal.
- Apply the watercolor-gradient hero (coral → peach → lavender) to every marketing hero; a blank white hero feels off-brand.
- Keep product UI Inter-only; reserve the serif display voice (`{typography.display-hero}`) for marketing and editorial moments only.
- Use sentence-case for all headlines — no Title Case, no ALL CAPS.
- Use frosted-glass surfaces (`{backdrop.frosted-medium}`) with `{colors.surface-glass-light}` for all floating panels and the sidebar.
- Use `{rounded.md}` (12px) as the default radius for buttons and cards, `{rounded.lg}` (16px) for large panes, `{rounded.sm}` (8px) for sidebar tabs.
- Include a theme-color gradient in every browser mockup to reinforce the personalization message.
- Apply the slow gradient drift animation (~12s loop) to watercolor hero sections.
- Use the button glow shadow (`{shadow.button-glow}`) on the primary CTA — the luminous signal IS the interactive cue.

### Don't
- Don't use pure white (`#ffffff`) as the page background — it strips the brand's warmth.
- Don't use Title Case or ALL CAPS headlines — the sentence-case manifesto cadence is non-negotiable.
- Don't use hard linear gradients (0deg, 90deg, straight color stops) for the hero — the watercolor bleed requires painterly transitions via SVG blurred stops or animated CSS.
- Don't use solid backgrounds for panels that sit over the theme gradient — they should always be frosted glass.
- Don't make sidebar tabs larger than 13px — the compact tab label is part of Arc's density decision for 30+ tab workspaces.
- Don't use flat rectangular mockups — Arc UI renders with squircle organic curves.
- Don't use stock imagery or emoji — Arc uses custom-animated UI mockups and hand-drawn illustrations.
- Don't hide the sidebar behind a hamburger — the sidebar IS the navigation model. On mobile, it docks to the bottom or collapses to a thin icon rail.
- Don't introduce a second CTA pattern — the filled `{button-primary}` or `{button-coral}` is the filled-button grammar system-wide.
- Don't use the serif display face inside the product chrome — product surfaces are Inter-only.

## Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Wide Desktop | ≥ 1440px | Full watercolor hero edge-to-edge; content 1200px centered |
| Desktop | 1024–1439px | Default layout; 3-column feature grids |
| Tablet | 768–1023px | 2-column feature grids; hero typography drops to 56px; sidebar collapses to 56px icon rail |
| Mobile | < 768px | Single column; hero typography drops to 40px; sidebar transforms to bottom tab bar; watercolor hero compresses to 30% viewport; hamburger or icon-rail navigation |

### Touch Targets
- Minimum 44 × 44px for interactive elements on mobile.
- `{button-primary}` lands at ~44px height on mobile via padding scaling (12px 24px).
- Sidebar tab hit targets expand to full width on touch devices.

### Collapsing Strategy
- **Sidebar**: 240px → 56px icon rail (tablet) → bottom tab bar (mobile).
- **Hero typography**: `{typography.display-hero}` (72px) → `{typography.display-xl}` (56px) at 1024px → `{typography.display-lg}` (40px) at 768px.
- **Feature grids**: 3-column → 2-column at 1024px → 1-column at 768px.
- **Watercolor hero**: proportion reduces from 50% viewport to ~30% on mobile, with the gradient still extending full-width.

### Image Behavior
- Animated mockups use responsive `srcset` with art-direction crops at major breakpoints. Mobile crops focus on the command bar or a single feature panel; desktop crops show the full sidebar + content composition.
- Mockup animations pause on reduced-motion preference.

## Iteration Guide

1. Focus on ONE component at a time. Reference its YAML key directly (`{component.card-glass}`, `{component.watercolor-hero}`).
2. Variants of an existing component (`-hover`, `-active`, `-focus`) live as separate entries in `components:`.
3. Use `{token.refs}` everywhere — never inline hex or hardcoded values.
4. Default background to `{colors.canvas}` — the warm off-white is the brand foundation.
5. Apply `{backdrop.frosted-medium}` to all glass surfaces — the blur IS the frosted-glass signature.
6. Use sentence-case for all display and heading text.
7. When in doubt about emphasis: add frosted-glass translucency before adding a border or shadow.

## Known Gaps

- Form validation and error states were not comprehensively surfaced on the analyzed marketing pages; only the neutral and focus input states are documented.
- The exact backdrop-filter blur radius varies by context; `20px` (light), `24px` (medium), and `40px` (heavy) were observed, but the values may be platform-dependent in the real product.
- Theme color gradients (Sunset, Twilight, Aurora) are user-configurable and observed across marketing screenshots; the three documented pairs are the commonly shown defaults.
- The proprietary serif display face used by Arc is not publicly named; `'Argent CF', 'Source Serif Pro', Georgia, serif` is the closest documented substitute.
- The watercolor gradient animation timing (~12s loop) is an observed approximation; the actual production CSS may differ.
