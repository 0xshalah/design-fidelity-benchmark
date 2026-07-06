---
version: alpha
name: Vercel-design-language
description: A dark-themed, developer-centric brand on a near-black canvas with high-contrast white typography, geometric precision, sharp corners, and cyan-blue accent points. Inter at bold weights with aggressive negative tracking, monospace for code, flat components with 1px hairline borders, and generous whitespace define the architectural, deployment-focused aesthetic.

colors:
  primary: "#0070f3"
  primary-hover: "#3291ff"
  primary-press: "#0058d1"
  primary-muted: "#0047a0"
  primary-soft: "#00357a"
  primary-bg-subdued: "#001a3a"
  ink: "#fafafa"
  ink-secondary: "#888888"
  ink-tertiary: "#666666"
  ink-muted: "#444444"
  ink-inverse: "#0a0a0a"
  on-primary: "#ffffff"
  canvas: "#000000"
  canvas-elevated: "#0a0a0a"
  canvas-soft: "#111111"
  canvas-mid: "#1a1a1a"
  canvas-raised: "#222222"
  hairline: "#222222"
  hairline-light: "#333333"
  accent-cyan: "#50e3c2"
  accent-purple: "#8a63d2"
  success: "#22c55e"
  warning: "#f59e0b"
  error: "#ef4444"
  code-bg: "#0d0d0d"
  code-inline-bg: "#1a1a1a"

typography:
  display-hero:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 80px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: -3.2px
  display-xxl:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -2.56px
  display-xl:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -1.68px
  display-lg:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.8px
  display-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.64px
  heading-xl:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.24px
  heading-lg:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  subtitle-hero:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-lg:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  button-md:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  button-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  caption:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.02em
  micro:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.05em
  eyebrow:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
    textTransform: uppercase
  code-md:
    fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  code-sm:
    fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  xxxl: 48px
  huge: 64px
  massive: 96px
  section-y: 128px
  section-y-compact: 80px
  container-max: 1200px
  container-narrow: 800px
  grid-gap: 24px

motion:
  instant: 100ms
  fast: 150ms
  normal: 200ms
  slow: 300ms
  deliberate: 400ms
  ease-default: cubic-bezier(0.25, 0.1, 0.25, 1)
  ease-enter: cubic-bezier(0.16, 1, 0.3, 1)
  ease-exit: cubic-bezier(0.32, 0, 0.6, 0)

components:
  button-primary:
    backgroundColor: "{colors.primary}"; textColor: "{colors.on-primary}"; typography: "{typography.button-md}"; rounded: "{rounded.none}"; padding: 12px 24px; border: none
    hover: { backgroundColor: "{colors.primary-hover}" }
    active: { backgroundColor: "{colors.primary-press}" }
  button-ghost:
    backgroundColor: transparent; textColor: "{colors.ink}"; typography: "{typography.button-md}"; rounded: "{rounded.none}"; padding: 12px 24px; border: none
    hover: { backgroundColor: "{colors.canvas-soft}" }
  button-outline:
    backgroundColor: transparent; textColor: "{colors.ink}"; typography: "{typography.button-md}"; rounded: "{rounded.none}"; padding: 12px 24px; border: 1px solid "{colors.hairline}"
    hover: { backgroundColor: "{colors.canvas-soft}"; borderColor: "{colors.hairline-light}" }
  button-cta-hero:
    backgroundColor: "{colors.primary}"; textColor: "{colors.on-primary}"; typography: "{typography.button-md}"; rounded: "{rounded.none}"; padding: 16px 32px; border: none; fontSize: 16px; fontWeight: 600
    hover: { backgroundColor: "{colors.primary-hover}" }
  card-elevated:
    backgroundColor: "{colors.canvas-elevated}"; textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 24px; border: 1px solid "{colors.hairline}"
  card-soft:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 24px; border: none
  card-feature-dark:
    backgroundColor: "{colors.canvas-elevated}"; textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 32px; border: 1px solid "{colors.hairline}"
    hover: { borderColor: "{colors.hairline-light}" }
  card-code-preview:
    backgroundColor: "{colors.code-bg}"; textColor: "{colors.ink}"; typography: "{typography.code-md}"; rounded: "{rounded.none}"; padding: 24px; border: 1px solid "{colors.hairline}"
  nav-desktop:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-secondary}"; typography: "{typography.body-sm}"; rounded: "{rounded.none}"; padding: 0px 24px; height: 64px; borderBottom: 1px solid "{colors.hairline}"
    link: { textColor: "{colors.ink-secondary}"; fontWeight: 500; hover: { textColor: "{colors.ink}" } }
  nav-mobile:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 24px; borderBottom: 1px solid "{colors.hairline}"
  text-input:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 12px 16px; border: 1px solid "{colors.hairline}"; caretColor: "{colors.primary}"
    focus: { borderColor: "{colors.primary}"; backgroundColor: "{colors.canvas-elevated}" }
    placeholder: { textColor: "{colors.ink-muted}" }
  badge:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-secondary}"; typography: "{typography.caption}"; rounded: "{rounded.xs}"; padding: 4px 8px; border: 1px solid "{colors.hairline}"
  badge-primary:
    backgroundColor: "{colors.primary-bg-subdued}"; textColor: "{colors.primary}"; typography: "{typography.caption}"; rounded: "{rounded.xs}"; padding: 4px 8px; border: 1px solid "{colors.primary-muted}"
  code-inline:
    backgroundColor: "{colors.code-inline-bg}"; textColor: "{colors.ink}"; typography: "{typography.code-sm}"; rounded: "{rounded.none}"; padding: 2px 6px; border: 1px solid "{colors.hairline}"
  code-block:
    backgroundColor: "{colors.code-bg}"; textColor: "{colors.ink}"; typography: "{typography.code-md}"; rounded: "{rounded.none}"; padding: 24px; border: 1px solid "{colors.hairline}"
  terminal-window:
    backgroundColor: "{colors.code-bg}"; textColor: "{colors.ink}"; typography: "{typography.code-md}"; rounded: "{rounded.none}"; padding: 0px; border: 1px solid "{colors.hairline}"
    header: { backgroundColor: "{colors.canvas-mid}"; height: 40px; padding: 0px 16px }
    body: { padding: 24px }
  stat-card:
    backgroundColor: "{colors.canvas-elevated}"; textColor: "{colors.ink}"; typography: "{typography.heading-xl}"; rounded: "{rounded.none}"; padding: 24px; border: 1px solid "{colors.hairline}"
    label: { typography: "{typography.caption}"; textColor: "{colors.ink-secondary}"; marginTop: 8px }
  tab:
    backgroundColor: transparent; textColor: "{colors.ink-tertiary}"; typography: "{typography.body-sm}"; fontWeight: 500; rounded: "{rounded.none}"; padding: 8px 16px; border: none
    hover: { textColor: "{colors.ink}"; backgroundColor: "{colors.canvas-soft}" }
    active: { textColor: "{colors.ink}"; borderBottom: 1px solid "{colors.primary}" }
  modal-content:
    backgroundColor: "{colors.canvas-elevated}"; textColor: "{colors.ink}"; rounded: "{rounded.none}"; padding: 32px; border: 1px solid "{colors.hairline}"; maxWidth: 540px
  toast:
    backgroundColor: "{colors.canvas-elevated}"; textColor: "{colors.ink}"; typography: "{typography.body-sm}"; rounded: "{rounded.none}"; padding: 12px 16px; border: 1px solid "{colors.hairline}"; shadow: "0 8px 32px rgba(0,0,0,0.4)"
  footer-section:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-tertiary}"; typography: "{typography.body-sm}"; rounded: "{rounded.none}"; padding: 64px 24px 32px; borderTop: 1px solid "{colors.hairline}"
  link-inline:
    textColor: "{colors.ink}"; typography: "{typography.body-md}"; rounded: "{rounded.none}"
    hover: { textColor: "{colors.primary}" }
  link-nav:
    textColor: "{colors.ink-secondary}"; typography: "{typography.body-sm}"; fontWeight: 500; rounded: "{rounded.none}"
    hover: { textColor: "{colors.ink}" }
---

## Overview

Vercel's design language is an architectural, developer-first system on a near-black canvas (`{colors.canvas}` `#000000`). The interface is defined by high-contrast white typography, geometric precision, sharp corners, generous whitespace, and a restrained accent palette anchored by a single blue (`{colors.primary}` `#0070f3`). Every element is minimal — no gradients, no decorative flourishes, no rounded corners on primary surfaces. The aesthetic echoes a terminal or deployment dashboard: functional, fast, and unadorned.

**Color roles** — White (`{colors.ink}` `#fafafa`) is default text. Blue (`{colors.primary}` `#0070f3`) is the sole accent for CTAs, links, and focus rings — never for body text or backgrounds on marketing surfaces. Muted grays (`{colors.ink-secondary}` `#888888`, `{colors.ink-tertiary}` `#666666`) handle secondary text. Canvas variants (`{colors.canvas-soft}` `#111111`, `{colors.canvas-elevated}` `#0a0a0a`, `{colors.canvas-mid}` `#1a1a1a`) provide surface hierarchy.

**Typography** — Inter at weights 700 (display), 600 (headings), 500 (buttons), and 400 (body). Display sizes use aggressive negative letter-spacing (-1.68px to -3.2px). Body text at 0 letter-spacing, 1.6 line-height. Secondary monospace track (JetBrains Mono / Fira Code) for code and terminal content.

**Key signals**: Flat dark canvas (`#000000`), single-blue CTA, zero border-radius on primary components, AAA-contrast white text, 128px section spacing, 1px `{colors.hairline}` borders instead of shadows, monospace for developer content.

## Color Usage

- **Primary Blue** `#0070f3`: one CTA per section. Hover `#3291ff`, press `#0058d1`. Subdued `#001a3a` for badges.
- **Canvas**: Page `#000000`. Cards `#0a0a0a`. Hover surfaces `#111111`. Inputs/terminal headers `#1a1a1a`.
- **Text**: Primary `#fafafa`, secondary `#888888`, tertiary `#666666`, muted/placeholder `#444444`.
- **Borders**: Default `#222222`, hover/focus `#333333`. No box-shadows on cards.
- **Semantic**: Success `#22c55e`, warning `#f59e0b`, error `#ef4444`. Code BG `#0d0d0d`.

## Typography Hierarchy

| Token | Size | Weight | Line Ht | Ltr-Sp | Use |
|---|---|---|---|---|---|
| `display-hero` | 80px | 700 | 1.0 | -3.2px | Homepage hero |
| `display-xxl` | 64px | 700 | 1.05 | -2.56px | Section opener |
| `display-xl` | 56px | 700 | 1.05 | -1.68px | Feature hero |
| `display-lg` | 40px | 600 | 1.1 | -0.8px | Section heading |
| `display-md` | 32px | 600 | 1.15 | -0.64px | Card title |
| `heading-xl` | 24px | 600 | 1.3 | -0.24px | Sub-heading |
| `heading-lg` | 20px | 600 | 1.3 | -0.2px | Feature card title |
| `heading-md` | 18px | 600 | 1.4 | 0 | Mini-section |
| `subtitle-hero` | 20px | 400 | 1.6 | 0 | Hero paragraph |
| `body-lg` | 18px | 400 | 1.6 | 0 | Marketing lead |
| `body-md` | 16px | 400 | 1.6 | 0 | Default body |
| `body-sm` | 14px | 400 | 1.6 | 0 | Nav, compact |
| `button-md` | 14px | 500 | 1.0 | 0 | Primary buttons |
| `button-sm` | 12px | 500 | 1.0 | 0 | Small buttons |
| `caption` | 12px | 400 | 1.5 | 0.02em | Helper text |
| `eyebrow` | 12px | 600 | 1.2 | 0.08em | Uppercase label |
| `code-md` | 14px | 400 | 1.6 | 0 | Code block |
| `code-sm` | 13px | 400 | 1.5 | 0 | Inline code |

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | All primary elements — buttons, cards, inputs, nav, modals |
| `{rounded.xs}` | 2px | Badges, tags |
| `{rounded.sm}` | 4px | Code blocks, terminals |
| `{rounded.md}` | 8px | Rare max radius on marketing surfaces |
| `{rounded.full}` | 9999px | Toggle switches only |

Zero radius on primary components is a defining brand characteristic — the sharp rectangle reinforces the architectural, engineering-focused feel.

## Layout & Spacing

- Section Y: 128px primary, 80px compact.
- Container: 1200px max (800px narrow).
- Grid gap: 24px. Card padding: 24–32px.
- Feature grids: 3-col → 2-col (1024px) → 1-col (768px).

## Motion

| Token | Value | Use |
|---|---|---|
| `{motion.instant}` | 100ms | Color transitions, micro-interactions |
| `{motion.fast}` | 150ms | Hover states |
| `{motion.normal}` | 200ms | Card hover, menu toggle |
| `{motion.slow}` | 300ms | Section fade-in, modal |
| `{motion.deliberate}` | 400ms | Hero entrance, scroll reveal |

Hover: 150ms color swap only — no translate/scale/lift. Enter: 300ms fade + translateY(12px → 0), stagger 80ms. Scroll reveal: 400ms via Intersection Observer, 100ms stagger. No parallax, no bounce.

## Component Guide

**Buttons** — All `{rounded.none}`. `button-primary`: filled blue `{colors.primary}`, white text, 12px 24px. `button-ghost`: transparent, white text. `button-outline`: transparent + `{colors.hairline}` border. `button-cta-hero`: large variant at 16px/600, 16px 32px padding.

**Cards** — `card-elevated`: `{colors.canvas-elevated}` + 1px `{colors.hairline}` border. `card-soft`: `{colors.canvas-soft}`, no border. `card-feature-dark`: 32px padding, hover brightens border. `card-code-preview`: `{colors.code-bg}` + monospace type.

**Nav** — `nav-desktop`: sticky 64px bar, `{colors.canvas}` bg, `{colors.hairline}` bottom border. Logo left, links center (14px/500), CTA right. Link color `{colors.ink-secondary}` → hover `{colors.ink}`. Mobile: full-height overlay at 768px breakpoint.

**Inputs** — `text-input`: `{colors.canvas-soft}` bg, `{colors.hairline}` border, 0px radius, 12px 16px padding. Focus: bg → `{colors.canvas-elevated}`, border → `{colors.primary}`. Caret color `{colors.primary}`.

**Badges** — `badge`: `{rounded.xs}` (2px), `{colors.canvas-soft}` bg, hairline border. `badge-primary`: blue bg/border for "New"/"Beta" labels.

**Code** — `code-inline`: `{colors.code-inline-bg}` bg, hairline border, 2px 6px padding. `code-block`: `{colors.code-bg}` bg, 24px padding, `{typography.code-md}`. `terminal-window`: `{colors.canvas-mid}` header bar (40px) with decorative dots, `{colors.code-bg}` body with CLI output.

**Data** — `datagrid-header`: `{colors.canvas-soft}` bg, uppercase caption type. `datagrid-cell`: single `{colors.hairline}` bottom border, no vertical lines. `stat-card`: `{colors.canvas-elevated}` with hairline border, large heading number, caption label below.

## Do's and Don'ts

**Do**: Use `#000000` page background. Apply `{colors.primary}` `#0070f3` sparingly (one CTA per section). Use aggressive negative tracking on headlines. Use `{rounded.none}` on all primary components. Use 1px `{colors.hairline}` borders instead of shadows. Use monospace for code/CLI. Use 128px section spacing.

**Don't**: Use white page backgrounds. Round button or card corners. Use box-shadows on cards. Add multiple accent colors. Use gradients on surfaces. Use display weights below 600 on headlines. Add decorative patterns, photography, or illustrations. Lift cards on hover.

## Responsive

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Full layout, 3-col grids |
| Tablet | 768–1023px | 2-col grids, smaller hero type, hamburger nav |
| Mobile | < 768px | 1-col, hero at 36px, section padding 64px |

Hero display stair-steps 80px → 56px → 40px → 32px. Feature grids 3 → 2 → 1. Section padding 128px → 80px → 64px. Buttons/inputs maintain ≥ 44px height on touch devices.
