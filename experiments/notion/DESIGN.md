---
version: alpha
name: Notion-design-language
description: "Neutral, content-first productivity system on a warm off-white canvas, dark-gray Inter type, single reserved blue accent. Document-like reading, block-based layout, generous whitespace, thin gray dividers, minimal chrome."

colors:
  ink: "#37352F"
  ink-secondary: "#6B6B6B"
  ink-muted: "#9B9A97"
  canvas: "#FFFFFF"
  canvas-soft: "#F7F6F3"
  divider: "#E9E9E7"
  divider-strong: "#D1D5DB"
  primary: "#0B6BCB"
  primary-hover: "#0957A8"
  primary-press: "#074385"
  on-primary: "#FFFFFF"
  selection: "#D3E5FE"
  selection-soft: "#EBF2FC"
  danger: "#D53F3F"
  danger-bg: "#FDF2F2"
  success: "#0F973D"
  success-bg: "#F0FDF4"
  warning: "#B54708"
  warning-bg: "#FFFAEB"
  callout-gray: "#EBEBEB"
  callout-blue: "#E5F0FF"
  callout-orange: "#FDEBD9"
  callout-green: "#E3F4E7"
  callout-pink: "#FDE7F1"
  callout-purple: "#EDE5F9"
  callout-brown: "#E8E3DE"
  callout-yellow: "#FEF7CC"
  callout-red: "#FDE7E7"
  text-highlight: "#FDE992"
  toggle-chevron: "#9B9A97"
  checkbox-checked: "#0B6BCB"
  bullet: "#C4C4C4"

typography:
  font-stack:
    fontFamily: "system-ui, Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
  mono-stack:
    fontFamily: "'SF Mono', SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace"
  page-title:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.4px
  heading-1:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.3px
  heading-2:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.2px
  heading-3:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.1px
  heading-4:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-md:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  caption:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  eyebrow:
    fontFamily: "{typography.font-stack.fontFamily}"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.3px
    textTransform: uppercase
  code:
    fontFamily: "{typography.mono-stack.fontFamily}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  mono-small:
    fontFamily: "{typography.mono-stack.fontFamily}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
  section: 96px
  block-gap: 8px
  paragraph-gap: 4px
  page-padding-desktop: 96px
  page-padding-tablet: 48px
  sidebar-width: 260px
  content-max: 720px
  content-max-wide: 900px

rounded:
  xs: 3px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px

motion:
  instant: 50ms
  fast: 100ms
  normal: 200ms
  slow: 300ms
  ease-smooth: "cubic-bezier(0.4, 0, 0.2, 1)"
  ease-spring: "cubic-bezier(0.34, 1.56, 0.64, 1)"
  ease-emphasis: "cubic-bezier(0.2, 0, 0, 1)"

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: 0 16px
    height: 45px
    borderBottom: "1px solid {colors.divider}"
  sidebar-item:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  sidebar-item-active:
    backgroundColor: "{colors.selection-soft}"
  draggable-block:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    padding: 3px 2px
    marginBottom: 2px
    rounded: "{rounded.xs}"
  block-divider:
    borderTop: "1px solid {colors.divider}"
    margin: "{spacing.sm} 0"
  callout-block:
    backgroundColor: "{colors.callout-gray}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 16px
  callout-block-blue:
    backgroundColor: "{colors.callout-blue}"
  callout-block-orange:
    backgroundColor: "{colors.callout-orange}"
  callout-block-green:
    backgroundColor: "{colors.callout-green}"
  callout-block-pink:
    backgroundColor: "{colors.callout-pink}"
  callout-block-purple:
    backgroundColor: "{colors.callout-purple}"
  callout-block-brown:
    backgroundColor: "{colors.callout-brown}"
  callout-block-yellow:
    backgroundColor: "{colors.callout-yellow}"
  callout-block-red:
    backgroundColor: "{colors.callout-red}"
  toggle-block:
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 3px 2px
  toggle-chevron:
    textColor: "{colors.toggle-chevron}"
    fontSize: 14px
    marginRight: 4px
  checkbox-block:
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 3px 2px
  checkbox-unchecked:
    borderColor: "{colors.divider-strong}"
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xs}"
    size: 16px
  checkbox-checked:
    backgroundColor: "{colors.checkbox-checked}"
    borderColor: "{colors.checkbox-checked}"
    rounded: "{rounded.xs}"
    size: 16px
  bullet-marker:
    textColor: "{colors.bullet}"
    fontSize: 12px
    marginRight: 4px
  numbered-marker:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    minWidth: 24px
  code-block:
    backgroundColor: "#F4F4F4"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 16px
  inline-code:
    backgroundColor: "#F0F0F0"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.xs}"
    padding: 2px 4px
  text-highlight:
    backgroundColor: "{colors.text-highlight}"
  blockquote:
    borderLeft: "3px solid {colors.divider-strong}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-md}"
    padding: 4px 0 4px 16px
  horizontal-rule:
    borderTop: "1px solid {colors.divider}"
    margin: "{spacing.sm} 0"
  table-header:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    borderBottom: "1px solid {colors.divider}"
    padding: 8px
  table-cell:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    borderBottom: "1px solid {colors.divider}"
    padding: 8px
  db-view-tab:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    padding: 4px 8px
    rounded: "{rounded.sm}"
  db-view-tab-active:
    backgroundColor: "{colors.selection-soft}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    fontWeight: 500
    rounded: "{rounded.sm}"
    padding: 6px 12px
    transition: "background-color {motion.normal} {motion.ease-smooth}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-press:
    backgroundColor: "{colors.primary-press}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    fontWeight: 500
    rounded: "{rounded.sm}"
    padding: 6px 12px
    border: "1px solid {colors.divider}"
  button-secondary-hover:
    backgroundColor: "{colors.canvas-soft}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    fontWeight: 500
    rounded: "{rounded.sm}"
    padding: 6px 8px
  button-ghost-hover:
    backgroundColor: "{colors.canvas-soft}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    border: "1px solid {colors.divider}"
  text-input-focus:
    borderColor: "{colors.primary}"
    boxShadow: "0 0 0 2px {colors.selection}"
  search-input:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  tooltip:
    backgroundColor: "#1C1C1C"
    textColor: "{colors.canvas}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  modal-overlay:
    backgroundColor: "rgba(0, 0, 0, 0.3)"
  modal-card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: 24px
    boxShadow: "0 8px 32px rgba(0,0,0,0.12)"
  context-menu:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 4px
    border: "1px solid {colors.divider}"
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)"
  context-menu-item:
    padding: 4px 12px
    rounded: "{rounded.xs}"
  context-menu-item-hover:
    backgroundColor: "{colors.selection-soft}"
  badge:
    backgroundColor: "{colors.divider}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    fontWeight: 500
    rounded: "{rounded.full}"
    padding: 1px 6px
  badge-primary:
    backgroundColor: "{colors.selection-soft}"
    textColor: "{colors.primary}"
  page-icon:
    fontSize: 42px
    width: 42px
    height: 42px
    rounded: "{rounded.lg}"
  breadcrumb:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    gap: 6px
  cover-image:
    height: 180px
    rounded: "{rounded.sm}"
    marginBottom: "{spacing.xl}"
  progress-bar:
    backgroundColor: "{colors.divider}"
    fillColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 8px
  skeleton:
    backgroundColor: "{colors.divider}"
    rounded: "{rounded.sm}"
    animation: "pulse 1.5s {motion.ease-smooth}"

---

## Overview

Notion's design language is built around the **page as a blank document**. The interface recedes so content leads. Canvas is warm off-white (`{colors.canvas-soft}` #F7F6F3) — a beige/cream tone that avoids clinical coldness. Text reads in dark gray (`{colors.ink}` #37352F), never pure black. This slight warmth gives the product its characteristic calm, notebook-like feel.

The color system is almost entirely monochrome: three grays carry the typographic hierarchy, thin `{colors.divider}` (#E9E9E7) hairlines define structure, and a single blue `{colors.primary}` (#0B6BCB) is reserved for interactive elements only — links, checked checkboxes, selected rows, primary buttons.

The defining UX characteristic is the **block-based layout without visible chrome**. Every content piece (text, heading, toggle, checkbox, code block, callout, database view) is a draggable block with no visible container until hovered, at which point a faint `{colors.canvas-soft}` highlight appears.

## Colors

### Text
- `{colors.ink}` #37352F — primary headings and body copy
- `{colors.ink-secondary}` #6B6B6B — secondary text, sidebar labels, breadcrumbs
- `{colors.ink-muted}` #9B9A97 — placeholders, timestamps, metadata, disabled states

### Surface
- `{colors.canvas}` #FFFFFF — sidebar, modals, inputs, card surfaces
- `{colors.canvas-soft}` #F7F6F3 — page backdrop, hover states, callout fills
- `{colors.divider}` #E9E9E7 — 1px borders between blocks, sidebar dividers, table rows
- `{colors.divider-strong}` #D1D5DB — prominent borders (checkbox outlines)

### Accent
- `{colors.primary}` #0B6BCB — links, checkboxes, primary buttons, selected rows
- `{colors.primary-hover}` #0957A8 / `{colors.primary-press}` #074385
- `{colors.selection}` #D3E5FE — text selection, focus ring
- `{colors.selection-soft}` #EBF2FC — active sidebar item, selected database row
- `{colors.on-primary}` #FFFFFF — text on blue

### Callout Colors — ten block-level background fills
`{colors.callout-gray}` #EBEBEB · `{colors.callout-blue}` #E5F0FF · `{colors.callout-orange}` #FDEBD9 · `{colors.callout-green}` #E3F4E7 · `{colors.callout-pink}` #FDE7F1 · `{colors.callout-purple}` #EDE5F9 · `{colors.callout-brown}` #E8E3DE · `{colors.callout-yellow}` #FEF7CC · `{colors.callout-red}` #FDE7E7

### Utility
`{colors.danger}` #D53F3F · `{colors.success}` #0F973D · `{colors.warning}` #B54708 · `{colors.text-highlight}` #FDE992 (yellow highlighter) · `{colors.toggle-chevron}` #9B9A97 · `{colors.checkbox-checked}` #0B6BCB · `{colors.bullet}` #C4C4C4

## Typography

### Font Stack
`system-ui, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`. Resolves to SF Pro (macOS), Segoe UI (Windows). **Inter** is the brand-preferred design choice.

Code: `'SF Mono', SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace`.

### Hierarchy

| Token | Size | Wt | LH | Track | Use |
|---|---|---|---|---|---|
| `page-title` | 40px | 700 | 1.2 | -0.4px | Page title |
| `heading-1` | 32px | 600 | 1.25 | -0.3px | Major sections |
| `heading-2` | 24px | 600 | 1.3 | -0.2px | Sub-sections |
| `heading-3` | 20px | 600 | 1.35 | -0.1px | Deep sections |
| `heading-4` | 18px | 600 | 1.4 | 0 | Minor headings |
| `body-lg` | 18px | 400 | 1.55 | 0 | Large body |
| `body-md` | 16px | 400 | 1.5 | 0 | Default body |
| `body-sm` | 14px | 400 | 1.4 | 0 | Sidebar, tables |
| `caption` | 12px | 400 | 1.4 | 0 | Timestamps |
| `eyebrow` | 11px | 600 | 1.3 | +0.3px | Column headers |
| `code` | 14px | 400 | 1.5 | 0 | Code blocks |
| `mono-small` | 13px | 400 | 1.4 | 0 | Dense code |

### Principles
Headings use weight 600 (semibold) — the 400→600 jump establishes hierarchy without heaviness. Page title is the sole exception at 700. Line heights tighten from 1.5 (body) to 1.2 (page title). Letter-spacing goes slightly negative at large sizes, neutral at body.

## Layout

### Page Structure
Three-column chrome: collapsible left sidebar (260px), central content area (max 720px, wide 900px), optional right sidebar. Content padded 96px horizontally on desktop, 48px on tablet.

### Block Layout
Content flows as a vertical stack separated by 8px between block types, 4px between consecutive paragraphs. Each block is full-width with a 2px drag-handle gutter (visible on hover). Children indent 24px per nesting level.

### Spacing Tokens
`{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 48px · `{spacing.xxxl}` 64px · `{spacing.section}` 96px

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, `{colors.divider}` hairline | Default content blocks |
| 1 | `{colors.canvas-soft}` tint only | Hovered blocks, sidebar items |
| 2 | 1px `{colors.divider}` border | Sidebar, inline tables |
| 3 | `box-shadow: 0 2px 8px rgba(0,0,0,0.08)` | Menus, search dropdown |
| 4 | `box-shadow: 0 8px 32px rgba(0,0,0,0.12)` | Modals |

Notion is deliberately flat — spatial relationships use dividers and tints, not shadows. Only transient UI (menus, modals, tooltips) gains elevation.

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 3px | Checkbox corners, inline code bg |
| `{rounded.sm}` | 4px | Buttons, inputs, code blocks, badges |
| `{rounded.md}` | 6px | Context menus, search dropdown |
| `{rounded.lg}` | 8px | DB view cards, property pills |
| `{rounded.xl}` | 12px | Callout blocks, modals, page icon |
| `{rounded.full}` | 9999px | Status badges, avatars, property selects |

## Components

### Navigation
**`nav-bar`** — 45px height, white bg, `{colors.divider}` bottom border, `{typography.body-sm}`. Left breadcrumb (`{colors.ink-muted}`), right search/share.

**`sidebar-item`** — `{typography.body-sm}`, padding 2px 8px, `{rounded.sm}` (4px). Hover: `{colors.canvas-soft}`. Active: `{colors.selection-soft}`.

### Blocks
**`draggable-block`** — Universal content container. Invisible by default. On hover: six-dot drag handle + `{colors.canvas-soft}` background. Padding 3px/2px.

**`callout-block`** — `{colors.callout-gray}` bg, `{rounded.xl}` (12px), 16px padding. Ten color variants via `callout-block-{color}`.

**`toggle-block`** — Collapsible, `{colors.toggle-chevron}` chevron (rotates on open), children indent 24px. No visible container.

**`checkbox-block`** — 16px square, `{rounded.xs}` (3px). Unchecked: `{colors.divider-strong}` border. Checked: `{colors.checkbox-checked}` (#0B6BCB) fill + white checkmark.

**`bullet-marker`** — `{colors.bullet}` (#C4C4C4) dot. **`numbered-marker`** — `{colors.ink-secondary}`, 24px min-width.

### Code & Text
**`code-block`** — `#F4F4F4` bg, `{typography.code}` (14px mono), `{rounded.md}` (6px), 16px padding. Flat fill, no colored gutter.

**`inline-code`** — `#F0F0F0` bg, `{typography.code}`, `{rounded.xs}` (3px), 2px 4px padding.

**`text-highlight`** — `{colors.text-highlight}` (#FDE992) behind text.

**`blockquote`** — 3px solid `{colors.divider-strong}` left border, `{colors.ink-secondary}` text, 4px 0 4px 16px padding.

**`horizontal-rule`** — 1px solid `{colors.divider}`, 8px vertical margin.

### Database & Tables
**`table-header`** — `{colors.canvas-soft}` bg, `{typography.eyebrow}` (11px uppercase), `{colors.divider}` bottom border, 8px padding.

**`table-cell`** — `{typography.body-sm}`, `{colors.ink}`, `{colors.divider}` bottom border, 8px padding.

**`db-view-tab`** — `{typography.body-sm}`, `{colors.ink-secondary}`, `{rounded.sm}` (4px), 4px 8px padding. Active: `{colors.selection-soft}`.

### Buttons
**`button-primary`** — `{colors.primary}` bg, white text, weight 500, `{rounded.sm}` (4px), 6px 12px padding. Hover: `{colors.primary-hover}`. Press: `{colors.primary-press}`.

**`button-secondary`** — White bg, `{colors.ink}` text, 1px `{colors.divider}` border. Hover: `{colors.canvas-soft}`.

**`button-ghost`** — Transparent bg, `{colors.ink}` text, 6px 8px padding. Hover: `{colors.canvas-soft}`.

### Inputs
**`text-input`** — White bg, 1px `{colors.divider}` border, `{rounded.sm}` (4px), 8px 12px padding. Focus: `{colors.primary}` border + 2px `{colors.selection}` ring.

**`search-input`** — `{colors.canvas-soft}` bg, `{colors.ink-muted}` placeholder, `{rounded.sm}` (4px), 4px 8px padding, no border.

### Overlays
**`modal-overlay`** — `rgba(0,0,0,0.3)`. **`modal-card`** — White, `{rounded.xl}` (12px), 24px padding, `box-shadow: 0 8px 32px rgba(0,0,0,0.12)`.

**`context-menu`** — White, 1px `{colors.divider}` border, `{rounded.md}` (6px), 4px padding. Item hover: `{colors.selection-soft}`.

**`tooltip`** — `#1C1C1C` bg, white text, `{typography.caption}`, `{rounded.sm}` (4px), 4px 8px padding.

### Utility
**`badge`** — `{colors.divider}` bg, `{colors.ink-secondary}` text, `{typography.caption}` w500, `{rounded.full}`, 1px 6px padding. Primary: `{colors.selection-soft}` bg, `{colors.primary}` text.

**`page-icon`** — 42px square, `{rounded.lg}` (8px).

**`cover-image`** — 180px height, `{rounded.sm}` (4px) bottom corners, 32px bottom margin.

**`progress-bar`** — `{colors.divider}` track, `{colors.primary}` fill, `{rounded.full}`, 8px height.

**`skeleton`** — `{colors.divider}` bg, `{rounded.sm}` (4px), pulse animation.

## Motion

| Token | Value | Use |
|---|---|---|
| `{motion.instant}` | 50ms | Toolbar hover, checkbox toggle |
| `{motion.fast}` | 100ms | Block highlight, drag handle appear |
| `{motion.normal}` | 200ms | Sidebar slide, toggle expand, menu open |
| `{motion.slow}` | 300ms | Modal appear, drag reorder |
| `{motion.ease-smooth}` | cubic-bezier(0.4, 0, 0.2, 1) | Standard transitions |
| `{motion.ease-spring}` | cubic-bezier(0.34, 1.56, 0.64, 1) | Toggle chevron, drag snap |
| `{motion.ease-emphasis}` | cubic-bezier(0.2, 0, 0, 1) | Modal/sidebar — fast out, decelerate in |

### Interaction Patterns
- Hover: 50ms instant
- Toggle: 200ms chevron rotation with spring easing
- Sidebar: 200ms slide with emphasis easing
- Drag-and-drop: 300ms reorder with spring easing
- Modal: 200ms fade-in scale(0.97→1), 150ms fade-out
- Context menu: 100ms fade-in
- Selection: instant (no animation)

## Do's and Don'ts

### Do
- Use `{colors.ink}` (#37352F) — never pure black
- Keep content on `{colors.canvas-soft}` (#F7F6F3); use `{colors.canvas}` for sidebar/modals
- Reserve `{colors.primary}` for interactive elements only
- Apply `{rounded.sm}` (4px) to all buttons and inputs
- Use thin `{colors.divider}` borders — avoid shadows on content
- Maintain 720px content max-width for document-like reading
- Default body to `{typography.body-md}` (16px, 400, 1.5)
- Use system font stack — Notion's brand is OS-native

### Don't
- Don't use pure black for text
- Don't add drop shadows to content blocks
- Don't use blue decoratively — interactive only
- Don't round content blocks (callout at 12px is the exception)
- Don't use pill-shaped buttons — `{rounded.sm}` (4px) always
- Don't add gradients, illustrations, or atmospheric depth
- Don't exceed weight 600 for headings (page title 700 is exception)
- Don't animate text selection or scroll — motion is for state-change feedback only
