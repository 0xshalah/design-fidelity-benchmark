---
version: alpha
name: Raycast-design-language
description: Raycast's in-app design language is a compact, utility-first macOS native interface built on a dark-canvas, list-based architecture. The system runs on saturated accent colors — a signature vibrant red (#FF6363) as the primary — tight spacing, Inter typography at small sizes (13–14px body), pill-shaped buttons, glass-like card surfaces, and high-contrast typography. The chrome reads like a native macOS launcher: monochrome dark surfaces with a subtle surface ladder, hairline borders, generous rounded corners (6–12px), and rare splashes of saturated accent reserved for status indicators, icons, and selection highlights. The design philosophy is "utility as interface" — every pixel serves discoverability, keyboard navigation, and information density. Light mode is a secondary option using inverted surface colors.

colors:
  primary: "#FF6363"
  primary-hover: "#FF4A4A"
  primary-pressed: "#E05050"
  primary-soft: "rgba(255,99,99,0.15)"
  primary-subtle: "rgba(255,99,99,0.08)"
  ink: "#FFFFFF"
  ink-secondary: "rgba(255,255,255,0.85)"
  ink-muted: "rgba(255,255,255,0.55)"
  ink-faint: "rgba(255,255,255,0.35)"
  ink-disabled: "rgba(255,255,255,0.20)"
  on-primary: "#FFFFFF"
  on-primary-soft: "#FF6363"
  canvas: "#0A0A0A"
  surface: "#121212"
  surface-elevated: "#1A1A1A"
  surface-card: "#1E1E1E"
  surface-glass: "rgba(255,255,255,0.06)"
  surface-glass-strong: "rgba(255,255,255,0.10)"
  hairline: "rgba(255,255,255,0.08)"
  hairline-strong: "rgba(255,255,255,0.14)"
  hairline-focus: "#FF6363"
  accent-blue: "#579BFF"
  accent-blue-soft: "rgba(87,155,255,0.15)"
  accent-green: "#4CD689"
  accent-green-soft: "rgba(76,214,137,0.15)"
  accent-yellow: "#FFC533"
  accent-yellow-soft: "rgba(255,197,51,0.15)"
  accent-orange: "#FF8A47"
  accent-orange-soft: "rgba(255,138,71,0.15)"
  accent-purple: "#A06BFF"
  accent-purple-soft: "rgba(160,107,255,0.15)"
  selection-bg: "rgba(255,99,99,0.20)"
  scrollbar: "rgba(255,255,255,0.20)"
  scrollbar-hover: "rgba(255,255,255,0.35)"
  light-ink: "#1A1A1A"
  light-ink-secondary: "rgba(0,0,0,0.75)"
  light-ink-muted: "rgba(0,0,0,0.50)"
  light-canvas: "#FFFFFF"
  light-surface: "#F5F5F5"
  light-surface-elevated: "#EEEEEE"
  light-surface-card: "#EBEBEB"
  light-hairline: "rgba(0,0,0,0.08)"
  light-hairline-strong: "rgba(0,0,0,0.14)"

typography:
  display-md:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  display-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.05px
  body-md:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0
  body-xs:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  body-strong:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  body-sm-strong:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0
  caption:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  caption-strong:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  micro:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  button-md:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  button-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  command-title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  command-subtitle:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  keycap:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
  mono:
    fontFamily: "SF Mono, Menlo, Monaco, Consolas, 'Liberation Mono', monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
  xxl: 16px
  pill: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  xxl: 20px
  xxxl: 24px
  section: 32px

motion:
  default:
    duration: 150ms
    easing: cubic-bezier(0.16, 1, 0.3, 1)
  slow:
    duration: 250ms
    easing: cubic-bezier(0.16, 1, 0.3, 1)
  fast:
    duration: 100ms
    easing: cubic-bezier(0.16, 1, 0.3, 1)
  spring:
    duration: 300ms
    easing: spring(1, 80, 10, 0)
  transitions:
    fade: opacity
    slide: transform translateY
    scale: transform scale
    color: background-color, color, border-color

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
    height: 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
    height: 24px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
  button-ghost-hover:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-icon:
    backgroundColor: transparent
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: 4px
    size: 24px
  button-icon-hover:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  command-window:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    border: 1px solid "{colors.hairline}"
    backdropFilter: "blur(20px) saturate(180%)"
  command-search-bar:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    height: 32px
  command-search-bar-focused:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    border: 1px solid "{colors.hairline-focus}"
  command-list:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
  command-list-item:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.command-title}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
  command-list-item-selected:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  command-list-item-active:
    backgroundColor: "{colors.selection-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  section-header:
    backgroundColor: transparent
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption-strong}"
    padding: 8px 10px 4px
    textTransform: uppercase
    letterSpacing: 0.5px
  keycap-hint:
    backgroundColor: "{colors.surface-glass-strong}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.keycap}"
    rounded: "{rounded.xs}"
    padding: 1px 5px
    minWidth: 18px
    height: 18px
  pill-tab:
    backgroundColor: transparent
    textColor: "{colors.ink-muted}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 3px 10px
    height: 24px
  pill-tab-active:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  pill-tab-hover:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  badge:
    backgroundColor: "{colors.surface-glass-strong}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  badge-accent:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  badge-blue:
    backgroundColor: "{colors.accent-blue-soft}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  badge-green:
    backgroundColor: "{colors.accent-green-soft}"
    textColor: "{colors.accent-green}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  badge-yellow:
    backgroundColor: "{colors.accent-yellow-soft}"
    textColor: "{colors.accent-yellow}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  card-compact:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 12px
    border: 1px solid "{colors.hairline}"
  card-glass:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 12px
    backdropFilter: "blur(12px)"
  empty-state:
    backgroundColor: transparent
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    padding: 24px
  divider:
    backgroundColor: "{colors.hairline}"
    height: 1px
  divider-strong:
    backgroundColor: "{colors.hairline-strong}"
    height: 1px
  avatar:
    backgroundColor: "{colors.surface-elevated}"
    rounded: "{rounded.pill}"
    size: 20px
  avatar-large:
    backgroundColor: "{colors.surface-elevated}"
    rounded: "{rounded.pill}"
    size: 32px
  icon-tile:
    backgroundColor: "{colors.surface-glass}"
    rounded: "{rounded.md}"
    size: 32px
  icon-tile-small:
    backgroundColor: "{colors.surface-glass}"
    rounded: "{rounded.sm}"
    size: 24px
  store-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
    border: 1px solid "{colors.hairline}"
  setting-row:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 8px 12px
  setting-row-hover:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  toggle-track:
    backgroundColor: "{colors.surface-glass-strong}"
    rounded: "{rounded.pill}"
    width: 32px
    height: 18px
  toggle-track-active:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
  toggle-thumb:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: 14px
  slider-track:
    backgroundColor: "{colors.surface-glass-strong}"
    rounded: "{rounded.pill}"
    height: 4px
  slider-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    height: 4px
  slider-thumb:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: 14px
  text-input:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 6px 10px
    height: 28px
  text-input-focused:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    border: 1px solid "{colors.hairline-focus}"
  dropdown:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 4px
    border: 1px solid "{colors.hairline}"
  dropdown-item:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  dropdown-item-selected:
    backgroundColor: "{colors.selection-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  tooltip:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    border: 1px solid "{colors.hairline}"
    backdropFilter: "blur(20px)"
  modal:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 20px
    border: 1px solid "{colors.hairline}"
  modal-backdrop:
    backgroundColor: "rgba(0,0,0,0.50)"
    backdropFilter: "blur(4px)"
  toast:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    border: 1px solid "{colors.hairline}"
    backdropFilter: "blur(20px)"
  toast-success:
    backgroundColor: "{colors.accent-green-soft}"
    textColor: "{colors.accent-green}"
    rounded: "{rounded.md}"
  toast-error:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  context-menu:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 4px
    border: 1px solid "{colors.hairline}"
  context-menu-item:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 4px 10px
  context-menu-item-selected:
    backgroundColor: "{colors.selection-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  context-menu-divider:
    backgroundColor: "{colors.hairline}"
    height: 1px
    margin: 4px 8px
  progress-bar:
    backgroundColor: "{colors.surface-glass-strong}"
    rounded: "{rounded.pill}"
    height: 4px
  progress-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    height: 4px
  progress-fill-indeterminate:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    height: 4px
  notification-dot:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    size: 8px
---

## Overview

Raycast's in-app design language is purpose-built for a keyboard-first, utility-driven macOS launcher. Every design decision prioritizes information density, glanceability, and native feel. The system runs on a **dark canvas** (`{colors.canvas}` — `#0A0A0A`) as the default, with a light mode that inverts the surface ladder for accessibility without changing the structural layout.

The interface is fundamentally **list-based**. The command palette, store, settings, and all content views render as vertical lists of selectable rows. Each row is compact (28–36px tall with 6–10px vertical padding), carrying a primary label in `{typography.command-title}` (14px / 500) and an optional subtitle in `{typography.command-subtitle}` (12px / 400). The signature accent — a vibrant red (`{colors.primary}` — `#FF6363`) — appears in the selection bar, primary CTAs, active toggles, notification dots, and the search-bar focus ring. It is used sparingly and never as a body text color.

Shape language is consistently rounded. Buttons are pills (`{rounded.pill}`), cards use 8–12px radius, command rows use 6px, and keycap hints use 4px. The system avoids sharp corners on interactive elements — every tappable, clickable, or focusable surface carries a radius. Surfaces use a **glass-like treatment**: semi-transparent fills (`{colors.surface-glass}` at `rgba(255,255,255,0.06)`) with `backdrop-filter: blur()` for the command window and floating panels, creating visual depth without hard edges.

Spacing is **tight** by design. The base unit is 4px, with structural gaps at 6–12px between rows and 16–20px inside cards. The command list rows pack at 6px vertical padding — enough for readability, tight enough to show 10–15 results per viewport without scrolling. The utility/developer-tool ethos is visible in every gap: nothing is wasted, nothing is decorative.

**Key Characteristics:**
- Dark canvas default (`{colors.canvas}` — `#0A0A0A`) with light mode inversion (`{colors.light-canvas}` — `#FFFFFF`); no hybrid mode.
- Single primary accent: `{colors.primary}` (`#FF6363` — vibrant red). Used for selection highlight, CTAs, focus rings, toggles, and notification indicators. Never used on body text.
- Inter typography at tight sizes: body runs 13–14px, command titles at 14px/500, subtitles at 12px/400. Line heights are compressed (1.2–1.4) for density.
- Rounded corner cluster: 4px (keycap, badge) → 6px (command row, context-menu item) → 8px (card, input) → 10px (store card) → 12px (command window, modal).
- Pill-shaped buttons (`{rounded.pill}`) for all inline actions — primary, secondary, and ghost buttons share the full-pill radius.
- Glass-like surfaces (`{colors.surface-glass}`) with backdrop blur for the command window, tooltips, and floating panels — the "launcher overlay" feel.
- Semi-transparent surface ladder for elevation: `{colors.canvas}` → `{colors.surface}` → `{colors.surface-elevated}` → `{colors.surface-card}` → `{colors.surface-glass}` → `{colors.surface-glass-strong}`.
- Hairline borders (`{colors.hairline}` at `rgba(255,255,255,0.08)`) for all card and panel edges — the system avoids drop shadows on chrome.
- Spring-based motion for natural-feeling list scrolling, selection transitions, and panel animations.

## Colors

> **Note:** The color system describes the in-app Raycast interface — the command palette, store, settings, and extension panels — not the marketing website.

### Brand & Accent

- **Primary Red** (`{colors.primary}` — `#FF6363`): The signature accent. Selection bar in command lists, filled primary CTAs, active toggle tracks, notification dots, focus ring on search input, and progress indicator fill. The brand's single chromatic voltage in the chrome.
- **Primary Hover** (`{colors.primary-hover}` — `#FF4A4A`): A slightly more saturated red for button hover state.
- **Primary Pressed** (`{colors.primary-pressed}` — `#E05050`): Pressed-state for the primary pill — one notch dimmer.
- **Primary Soft** (`{colors.primary-soft}` — `rgba(255,99,99,0.15)`): Translucent red used as badge accent fill and subtle hover/selection background on command rows.
- **Primary Subtle** (`{colors.primary-subtle}` — `rgba(255,99,99,0.08)`): Very faint red used for hover states on primary-adjacent elements.

### Surface (Dark Mode)

- **Canvas** (`{colors.canvas}` — `#0A0A0A`): The default background — the app chrome behind the command window. Also the light-mode backgrounds on inner surfaces.
- **Surface** (`{colors.surface}` — `#121212`): Command window background, modal backgrounds, context menus, dropdown lists. One notch lighter than canvas.
- **Surface Elevated** (`{colors.surface-elevated}` — `#1A1A1A`): Search bar background, pill-tab-active fill, text-input background.
- **Surface Card** (`{colors.surface-card}` — `#1E1E1E`): Card backgrounds, selected command-list-item fill, store card backgrounds.
- **Surface Glass** (`{colors.surface-glass}` — `rgba(255,255,255,0.06)`): Semi-transparent fill for floating panels, button-secondary backgrounds, hover states on ghost buttons and icon buttons.
- **Surface Glass Strong** (`{colors.surface-glass-strong}` — `rgba(255,255,255,0.10)`): Opaquer glass fill for keycap hints, badge backgrounds, toggle tracks, slider tracks, progress bar tracks.
- **Hairline** (`{colors.hairline}` — `rgba(255,255,255,0.08)`): Universal 1px border for cards, panels, dropdowns, and section dividers.
- **Hairline Strong** (`{colors.hairline-strong}` — `rgba(255,255,255,0.14)`): Stronger 1px border for dividers between major sections and context-menu separators.
- **Hairline Focus** (`{colors.hairline-focus}` — `#FF6363`): The red focus ring on search bar, text inputs, and dropdown triggers.

### Text (Dark Mode)

- **Ink** (`{colors.ink}` — `#FFFFFF`): Primary text — command titles, section headers, button labels, body copy.
- **Ink Secondary** (`{colors.ink-secondary}` — `rgba(255,255,255,0.85)`): Slightly dimmed text for subtitle copy, secondary labels.
- **Ink Muted** (`{colors.ink-muted}` — `rgba(255,255,255,0.55)`): Metadata, section-header labels, placeholder text, keycap hint text, disabled subtitles.
- **Ink Faint** (`{colors.ink-faint}` — `rgba(255,255,255,0.35)`): Lowest-emphasis text — empty-state copy, disabled descriptions.
- **Ink Disabled** (`{colors.ink-disabled}` — `rgba(255,255,255,0.20)`): Disabled interactive text.
- **Selection BG** (`{colors.selection-bg}` — `rgba(255,99,99,0.20)`): The translucent red selection highlight on command-list-item-active. The primary accent used as a background fill.

### Semantic Accents

- **Accent Blue** (`{colors.accent-blue}` — `#579BFF`) + **Soft** (`{colors.accent-blue-soft}` — `rgba(87,155,255,0.15)`): Info accents, hyperlinks in extension descriptions, "New" badges.
- **Accent Green** (`{colors.accent-green}` — `#4CD689`) + **Soft** (`{colors.accent-green-soft}` — `rgba(76,214,137,0.15)`): Success states, installed status, toast-success backgrounds.
- **Accent Yellow** (`{colors.accent-yellow}` — `#FFC533`) + **Soft** (`{colors.accent-yellow-soft}` — `rgba(255,197,51,0.15)`): Warning states, pending indicators.
- **Accent Orange** (`{colors.accent-orange}` — `#FF8A47`) + **Soft** (`{colors.accent-orange-soft}` — `rgba(255,138,71,0.15)`): Mid-warning, update-available indicators.
- **Accent Purple** (`{colors.accent-purple}` — `#A06BFF`) + **Soft** (`{colors.accent-purple-soft}` — `rgba(160,107,255,0.15)`): Pro/paid feature accents, extension publisher badges.

### Scrollbar (Dark Mode)

- **Scrollbar** (`{colors.scrollbar}` — `rgba(255,255,255,0.20)`): Default thin scrollbar thumb — appears on hover over scrollable lists.
- **Scrollbar Hover** (`{colors.scrollbar-hover}` — `rgba(255,255,255,0.35)`): Scrollbar thumb on hover — brighter for discoverability.

### Light Mode Inversion

Light mode inverts the surface ladder and text colors while keeping the accent identical:
- **Light Canvas** (`{colors.light-canvas}` — `#FFFFFF`): Pure white background.
- **Light Surface** (`{colors.light-surface}` — `#F5F5F5`): Light card and panel background.
- **Light Surface Elevated** (`{colors.light-surface-elevated}` — `#EEEEEE`): One notch darker for search bar, active tabs.
- **Light Surface Card** (`{colors.light-surface-card}` — `#EBEBEB`): Card background in light mode.
- **Light Ink** (`{colors.light-ink}` — `#1A1A1A`): Primary text in light mode.
- **Light Ink Secondary** (`{colors.light-ink-secondary}` — `rgba(0,0,0,0.75)`): Secondary text in light mode.
- **Light Ink Muted** (`{colors.light-ink-muted}` — `rgba(0,0,0,0.50)`): Muted text in light mode.
- **Light Hairline** (`{colors.light-hairline}` — `rgba(0,0,0,0.08)`): Card borders in light mode.
- **Light Hairline Strong** (`{colors.light-hairline-strong}` — `rgba(0,0,0,0.14)`): Stronger borders in light mode.

The light mode is a straight inversion through the alpha/hairline system — no color temperature shifts, no blue-light warmth. The accent red (`{colors.primary}`) remains unchanged.

## Typography

### Font Family

The system uses **Inter** as its primary face — a neo-grotesk sans-serif optimized for screen readability at small sizes. The fallback chain is `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`, ensuring native macOS rendering on Apple hardware and a clean fallback on Windows and Linux.

There is no separate display family. Inter at weights 400–600 carries every role from 11px micro to 20px display. Monospace (`{typography.mono}`) uses `SF Mono` on macOS and system mono on other platforms — used for inline code in extension settings and keyboard shortcut display.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-md}` | 20px | 600 | 1.2 | -0.2px | Window title, modal heading, empty-state heading |
| `{typography.display-sm}` | 18px | 600 | 1.25 | -0.15px | Section heading, store category title |
| `{typography.title-lg}` | 16px | 600 | 1.3 | -0.1px | Card title, store extension heading |
| `{typography.title-md}` | 15px | 600 | 1.3 | -0.1px | Setting section heading, panel heading |
| `{typography.title-sm}` | 14px | 600 | 1.3 | -0.05px | Compact section heading |
| `{typography.body-md}` | 14px | 400 | 1.4 | 0 | Default body, command subtitle, card description |
| `{typography.body-sm}` | 13px | 400 | 1.35 | 0 | Secondary body, setting description, metadata |
| `{typography.body-xs}` | 12px | 400 | 1.3 | 0 | Small utility text, footnote |
| `{typography.body-strong}` | 14px | 500 | 1.4 | 0 | Emphasized body, highlighted metadata |
| `{typography.body-sm-strong}` | 13px | 500 | 1.35 | 0 | Emphasized secondary body |
| `{typography.caption}` | 12px | 400 | 1.3 | 0 | Badge label, timestamp, helper text |
| `{typography.caption-strong}` | 12px | 500 | 1.3 | 0 | Emphasized caption, property label |
| `{typography.micro}` | 11px | 400 | 1.2 | 0 | Smallest utility — version string, fine print |
| `{typography.button-md}` | 13px | 500 | 1.0 | 0 | Primary and secondary button label |
| `{typography.button-sm}` | 12px | 500 | 1.0 | 0 | Compact pill button, pill-tab label |
| `{typography.command-title}` | 14px | 500 | 1.3 | 0 | Command list row primary label |
| `{typography.command-subtitle}` | 12px | 400 | 1.2 | 0 | Command list row secondary label |
| `{typography.keycap}` | 11px | 500 | 1.0 | 0 | Keyboard shortcut keycap text |
| `{typography.mono}` | 13px | 400 | 1.4 | 0 | Inline code, keyboard shortcut display |

### Principles

The typography runs small and tight. Body text at 14px with 1.4 line-height is the default — the system trusts that utility-interface users read in short bursts and need density over readability-at-distance. Line-heights cluster between 1.0 and 1.4, never exceeding 1.4 except for the rare `display` tier at 1.2–1.25. Letter-spacing is minimal (0px most sizes, -0.05 to -0.2px at display) to maximize character density per row.

**Weight 500** carries most interactive labels (command titles, buttons, pill tabs, section headers). **Weight 600** is reserved for hierarchy headings (window titles, card titles, setting section heads). **Weight 400** carries body, captions, and subtle text. There is no weight 700 in the system — the mid-weight ladder is calibrated for the utility aesthetic.

The command list uses a two-tier label system: the primary `{typography.command-title}` (14px / 500) carries the action name, and the secondary `{typography.command-subtitle}` (12px / 400) carries the action description or extension name. This dual-tier compact layout is the system's most distinctive typographic pattern — it allows dense rows with clear hierarchy at small sizes.

### Note on Font Substitutes

Inter is open-source and widely available via Google Fonts. When Inter cannot be loaded, `system-ui` on macOS resolves to SF Pro, which is a close match. On Windows, `'Segoe UI'` is a reasonable substitute at these sizes. Avoid serif or decorative fonts — the system's utility character depends on Inter's neutral, compact letterforms.

## Layout & Spacing

### Spacing System

- **Base unit:** 4px (with 2px micro-step for keycap padding and badge internal spacing).
- **Tokens:** `{spacing.xxs}` 2px · `{spacing.xs}` 4px · `{spacing.sm}` 6px · `{spacing.md}` 8px · `{spacing.lg}` 12px · `{spacing.xl}` 16px · `{spacing.xxl}` 20px · `{spacing.xxxl}` 24px · `{spacing.section}` 32px.
- **Command list item padding:** `{spacing.sm}` (6px) vertical, `{spacing.lg}` (12px) horizontal — tight enough for density, roomy enough for 14px text to breathe.
- **Card internal padding:** `{spacing.lg}` (12px) for `{component.card-compact}` and `{component.card-glass}`; `{spacing.xl}` (16px) for `{component.store-card}`.
- **Section vertical gaps:** `{spacing.section}` (32px) between major content groups within the command window.
- **Search bar padding:** `{spacing.md}` (8px) vertical, `{spacing.lg}` (12px) horizontal — compact enough to leave room for command results below.
- **Keycap internal padding:** `1px` vertical, `5px` horizontal — the tightest padding in the system.

### Layout Architecture

The command window is a fixed-overlay panel centered on screen with `{rounded.xl}` (12px) corners and a 1px `{colors.hairline}` border. Internally it uses a single-column vertical stack:

```
┌─ Search Bar ──────────────────────────────┐
│  🔍  Search commands and more...     ⌘ K  │
├───────────────────────────────────────────┤
│  Section Header                           │
│  ┌─ Command List Row ─────────────────┐   │
│  │  ·  Command Title       ⌘⇧P  │   │
│  ├──────────────────────────────────┤   │
│  │  ·  Command Title        ⏎   │   │
│  ├──────────────────────────────────┤   │
│  │  ·  Command Title       ⌘⇧M  │   │
│  └──────────────────────────────────┘   │
│  Section Header                           │
│  ┌─ Command List Row ─────────────────┐   │
│  │  ·  Another Command     ⎇⏎   │   │
│  └──────────────────────────────────┘   │
└───────────────────────────────────────────┘
```

- **Search bar** is pinned to the top, 32px height, `{rounded.md}` (8px) corners.
- **Section headers** are 12px uppercase labels with 0.5px letter-spacing, padded at 8px top / 10px horizontal.
- **Command list rows** are 28–32px tall with 6px vertical padding (the intrinsic height depends on whether a subtitle is present).
- **Keycap hints** are right-aligned in each row, 18px min-width, 18px height, `{rounded.xs}` (4px) corners.

### Grid & Container

- **Command window width:** ~640–720px at default size; resizable by user.
- **Store layout:** 2-column card grid at 640px+ window width, collapsing to 1-column at narrower sizes. Each card is ~280px wide with 16px gap.
- **Settings layout:** Single-column list with alternating rows and section groups, ~480–560px content width.
- **Extension detail panels:** Single-column vertical stack with a hero header (extension icon + name + author) and a body of markdown-rendered content.

### Whitespace Philosophy

Whitespace in Raycast is **functional** — it structures information without reducing density. Gaps between list rows (6px) are just enough to separate items visually; gaps between sections (32px) signal a context change. The command window has no decorative margin — content extends from the search bar to the bottom edge with only the window's 12px corner radius creating a visual boundary. The system's philosophy is that whitespace is a structural tool, not an aesthetic one.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Canvas | Flat `{colors.canvas}` | App background behind the command window |
| 1 — Window | 1px `{colors.hairline}` + 12px rounded | Command window, modal, context menu, dropdown |
| 2 — Surface | Background `{colors.surface}` | Window fill, modal fill, dropdown fill |
| 3 — Elevated | Background `{colors.surface-elevated}` | Search bar, pill-tab-active, text-input |
| 4 — Card | Background `{colors.surface-card}` + 1px hairline | Cards, selected list item |
| 5 — Glass | `{colors.surface-glass}` + `backdrop-filter: blur(12–20px)` | Tooltips, toasts, floating panels over content |

The system has **no drop-shadow elevation**. Depth is constructed entirely from the surface-color ladder and backdrop blur. Each step in the ladder (`{colors.canvas}` → `{colors.surface}` → `{colors.surface-elevated}` → `{colors.surface-card}` → `{colors.surface-glass}`) reads as one layer closer to the user. The glass layers (`{colors.surface-glass}` and `{colors.surface-glass-strong}`) add backdrop blur to create the "floating overlay" effect that is the system's signature depth technique.

### Decorative Depth

- **Backdrop blur** on the command window creates a frosted-glass effect over the desktop — the window is semi-transparent with a `blur(20px) saturate(180%)` filter, letting the user's wallpaper show through while maintaining readability.
- **Tooltips and toasts** use a lighter `backdrop-filter: blur(12px)` with `{colors.surface-glass}` background — they float above the command window without obscuring content.
- **Modal backdrop** (`{component.modal-backdrop}`) uses `rgba(0,0,0,0.50)` with `backdrop-filter: blur(4px)` — a gentle scrim that focuses attention on the modal content without blocking the command window context.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Structural surfaces, dividers, list backgrounds |
| `{rounded.xs}` | 4px | Keycap hints, badges, progress bar |
| `{rounded.sm}` | 6px | Command list rows, context-menu items, dropdown items, icon buttons, pill-tab hover |
| `{rounded.md}` | 8px | Cards, search bar, text inputs, toasts, store card images |
| `{rounded.lg}` | 10px | Store cards, command-list-item on hover |
| `{rounded.xl}` | 12px | Command window, modal, dropdown panel, context menu |
| `{rounded.xxl}` | 16px | Large card containers, panel chrome |
| `{rounded.pill}` | 9999px | All buttons, pill tabs, toggles, avatars, slider thumbs, notification dots |

The radius vocabulary clusters tightly between 4px and 12px for most chrome, with pills as the only full-radius element. The system never uses 0px radius for interactive elements — every button, input, and card carries at least 6px rounding. Command window uses `{rounded.xl}` (12px) as its signature corner — the largest structural radius in the system.

### Photography Geometry

There is no traditional photography in the in-app interface. Visual decoration is limited to:
- **Extension icons:** 32×32px rounded squares at `{rounded.md}` (8px), sitting at the left edge of command list rows and store cards.
- **Avatar thumbnails:** 20–32px circles at `{rounded.pill}`, used for publisher attribution and profile display.
- **App icon tiles:** 32px square at `{rounded.md}`, used in extension detail headers and store cards.

## Components

> **No hover states documented** per system policy. Each spec covers Default, Active/Selected, and Focused states only.

### Command Palette

**`command-window`** — The primary interface surface — the overlay panel that appears when Raycast is activated.
- Container: background `{colors.surface}`, 1px solid `{colors.hairline}`, rounded `{rounded.xl}` (12px), `backdrop-filter: blur(20px) saturate(180%)`.
- The window is centered on screen at ~640–720px width with a transparent-to-canvas outer scrim.
- Internal layout: `{component.command-search-bar}` pinned top, followed by `{component.command-list}` filling the rest.

**`command-search-bar`** — The search input at the top of the command window.
- Background `{colors.surface-elevated}`, text `{colors.ink}` in `{typography.body-md}`, padding `{spacing.md} {spacing.lg}` (8px 12px), height 32px, rounded `{rounded.md}` (8px).
- Leading icon: magnifying glass in `{colors.ink-muted}`. Placeholder text: "Search commands and more..." in `{colors.ink-muted}`.
- Trailing element: optional `{component.keycap-hint}` showing the current keyboard shortcut (e.g., `⌘K`).
- Focused state `command-search-bar-focused`: border swaps to 1px solid `{colors.hairline-focus}` (`#FF6363`).

**`command-list`** — The scrollable vertical list of commands, extensions, and actions.
- Background transparent, text `{colors.ink}`, rounded `{rounded.none}`. The list fills the window below the search bar.

**`command-list-item`** — A single row in the command list.
- Default: transparent background, text `{colors.ink}` in `{typography.command-title}` (14px / 500), padding `{spacing.sm} {spacing.lg}` (6px 12px), height ~28–32px, rounded `{rounded.sm}` (6px).
- Left edge: 32px `{component.icon-tile}` with the extension or action icon. Right edge: optional `{component.keycap-hint}` cluster.
- Subtitle row: when present, renders the action description or extension name in `{typography.command-subtitle}` (12px / 400) in `{colors.ink-secondary}` beneath the title.

**`command-list-item-selected`** — Keyboard-selected state.
- Background `{colors.surface-card}` (`#1E1E1E`), text `{colors.ink}`. This is the "hovered" row as the user arrows through the list.

**`command-list-item-active`** — Activated/confirmed state.
- Background `{colors.selection-bg}` — `rgba(255,99,99,0.20)` — the signature red highlight. Indicates the command that was just executed.

**`section-header`** — Group label within the command list.
- Background transparent, text `{colors.ink-muted}` in `{typography.caption-strong}` (12px / 500), `text-transform: uppercase` with `letter-spacing: 0.5px`. Padding `{spacing.md}` top / `{spacing.lg}` horizontal / `{spacing.xs}` bottom (8px 10px 4px).

**`keycap-hint`** — Inline keyboard shortcut badge.
- Background `{colors.surface-glass-strong}`, text `{colors.ink-muted}` in `{typography.keycap}` (11px / 500), padding `1px 5px`, min-width 18px, height 18px, rounded `{rounded.xs}` (4px). Renders shortcut text like `⌘K`, `⏎`, `⌘⇧P`.

### Buttons

**`button-primary`** — Primary action pill.
- Background `{colors.primary}` (`#FF6363`), text `{colors.on-primary}` (white), type `{typography.button-md}` (13px / 500), padding `{spacing.xs} {spacing.lg}` (4px 12px), height 24px, rounded `{rounded.pill}`.
- Used for "Install", "Enable", "Update", "Save" — the singular filled action per panel.
- Pressed state `button-primary-hover` shifts background to `{colors.primary-hover}` (`#FF4A4A`).

**`button-secondary`** — Secondary surface pill.
- Background `{colors.surface-glass}`, text `{colors.ink}`, type `{typography.button-md}`, padding `4px 12px`, height 24px, rounded `{rounded.pill}`.
- Used for "Cancel", "Configure", "View Details" — lower-emphasis actions that share space with a primary button.

**`button-ghost`** — Text-only minimal button.
- Background transparent, text `{colors.ink}`, type `{typography.button-sm}` (12px / 500), padding `4px 8px`, height 24px, rounded `{rounded.sm}` (6px).
- Hover state `button-ghost-hover` fills background with `{colors.surface-glass}`.
- Used for "Show all", "Clear", inline panel actions.

**`button-icon`** — Icon-only compact button.
- Background transparent, text `{colors.ink-secondary}`, rounded `{rounded.sm}`, padding `4px`, size 24×24px.
- Hover state `button-icon-hover`: background fills to `{colors.surface-glass}`, text to `{colors.ink}`.
- Used for close buttons, info icons, utility actions in list rows.

### Filter & Tab Chips

**`pill-tab`** — Filter chip in a segmented control group.
- Default: transparent background, text `{colors.ink-muted}` in `{typography.button-sm}` (12px / 500), padding `3px 10px`, height 24px, rounded `{rounded.pill}`.
- Active `pill-tab-active`: background `{colors.surface-elevated}`, text `{colors.ink}` — the selected chip lifts by one surface notch.
- Hover `pill-tab-hover`: background `{colors.surface-glass}`, text `{colors.ink}`.
- Used for store category filters ("All", "Recently Added", "Most Popular") and settings view toggles.

### Badges

**`badge`** — Neutral inline tag.
- Background `{colors.surface-glass-strong}`, text `{colors.ink-secondary}`, type `{typography.caption}` (12px / 400), padding `1px 6px`, rounded `{rounded.xs}` (4px).
- Generic metadata tag — version numbers, count indicators.

**`badge-accent`** — Red-accented inline tag.
- Background `{colors.primary-soft}`, text `{colors.primary}`, same shape. Used for "Pro", "Beta", "New" indicators attached to the primary brand.

**`badge-blue`**, **`badge-green`**, **`badge-yellow`** — Semantic accent badges.
- Each uses its respective `{colors.*-soft}` background and `{colors.*}` text. Used for status indicators (installed, updated, warning) in store cards and extension lists.

### Cards & Containers

**`card-compact`** — Compact information card.
- Background `{colors.surface-card}`, text `{colors.ink}`, 1px solid `{colors.hairline}`, padding `{spacing.lg}` (12px), rounded `{rounded.md}` (8px).
- Used for inline info panels, extension metadata summaries, and result previews.

**`card-glass`** — Semi-transparent floating card.
- Background `{colors.surface-glass}`, text `{colors.ink}`, padding `{spacing.lg}` (12px), rounded `{rounded.md}` (8px), `backdrop-filter: blur(12px)`.
- Used for overlay previews, floating detail panels, and tooltip-like cards that sit above the list.

**`store-card`** — Store extension listing card.
- Background `{colors.surface-card}`, text `{colors.ink}`, 1px solid `{colors.hairline}`, padding `{spacing.xl}` (16px), rounded `{rounded.lg}` (10px).
- Layout: 32px `{component.icon-tile}` left, vertical stack of extension name (`{typography.title-md}`) + author (`{typography.body-sm}`) + description (`{typography.body-sm}`) in the center, `{component.button-primary}` "Install" right-aligned.

### Settings & Forms

**`setting-row`** — A single settings row (label + control).
- Background transparent, text `{colors.ink}` in `{typography.body-md}` (14px / 400), padding `{spacing.md} {spacing.lg}` (8px 12px).
- Hover `setting-row-hover`: background `{colors.surface-glass}`, rounded `{rounded.sm}` (6px).
- Layout: label on the left, control element (toggle, dropdown, text-input, slider) on the right.

**`toggle-track`** — On/off toggle switch track.
- Default: background `{colors.surface-glass-strong}`, rounded `{rounded.pill}`, width 32px, height 18px.
- Active `toggle-track-active`: background `{colors.primary}` — the signature red fill.
- **`toggle-thumb`**: circular knob, background `{colors.ink}`, rounded `{rounded.pill}`, size 14×14px. Animates horizontally (translateX) on toggle with `{motion.default}` spring easing.

**`slider-track`** — Numeric slider track.
- Background `{colors.surface-glass-strong}`, rounded `{rounded.pill}`, height 4px.
- **`slider-fill`**: active portion, background `{colors.primary}`, same shape.
- **`slider-thumb`**: circular drag handle, background `{colors.ink}`, rounded `{rounded.pill}`, size 14×14px.

**`text-input`** — Text input field.
- Background `{colors.surface-elevated}`, text `{colors.ink}` in `{typography.body-md}` (14px / 400), padding `{spacing.sm} {spacing.lg}` (6px 10px), height 28px, rounded `{rounded.md}` (8px).
- Focused state `text-input-focused`: border swaps to 1px solid `{colors.hairline-focus}` — the red focus ring.

### Dropdowns & Selects

**`dropdown`** — Dropdown select panel.
- Background `{colors.surface}`, text `{colors.ink}`, 1px solid `{colors.hairline}`, padding `{spacing.xs}` (4px), rounded `{rounded.md}` (8px).
- Contains `{component.dropdown-item}` rows.

**`dropdown-item`** — Single option in a dropdown.
- Default: transparent background, text `{colors.ink}` in `{typography.body-md}`, padding `{spacing.xs} {spacing.md}` (4px 8px), rounded `{rounded.sm}` (6px).
- Selected `dropdown-item-selected`: background `{colors.selection-bg}` — the red selection highlight.

### Tooltips & Toasts

**`tooltip`** — Floating label on hover.
- Background `{colors.surface-elevated}`, text `{colors.ink}` in `{typography.caption}` (12px / 400), padding `{spacing.xs} {spacing.md}` (4px 8px), rounded `{rounded.sm}` (6px), 1px solid `{colors.hairline}`, `backdrop-filter: blur(20px)`.

**`toast`** — Transient notification.
- Background `{colors.surface-elevated}`, text `{colors.ink}` in `{typography.body-sm}` (13px / 400), padding `{spacing.md} {spacing.lg}` (8px 12px), rounded `{rounded.md}` (8px), 1px solid `{colors.hairline}`, `backdrop-filter: blur(20px)`.
- Semantic variants: `toast-success` (green accent background) and `toast-error` (red accent background).
- Animated in with `{motion.slow}` duration and spring easing.

### Modals & Context Menus

**`modal`** — Confirmation or input dialog.
- Background `{colors.surface}`, text `{colors.ink}` in `{typography.body-md}`, padding `{spacing.xxl}` (20px), rounded `{rounded.xl}` (12px), 1px solid `{colors.hairline}`.
- **`modal-backdrop`**: outer scrim at `rgba(0,0,0,0.50)` with `backdrop-filter: blur(4px)`.

**`context-menu`** — Right-click action list.
- Background `{colors.surface}`, text `{colors.ink}`, padding `{spacing.xs}` (4px), rounded `{rounded.md}` (8px), 1px solid `{colors.hairline}`.
- **`context-menu-item`**: same structure as `{component.dropdown-item}`.
- **`context-menu-item-selected`**: same as `{component.dropdown-item-selected}`.
- **`context-menu-divider`**: 1px `{colors.hairline}` line, margin `4px 8px`.

### Decorative

**`avatar`** — Small user/author avatar.
- Background `{colors.surface-elevated}`, rounded `{rounded.pill}`, size 20×20px.
- **`avatar-large`**: size 32×32px.

**`icon-tile`** — Extension action icon container.
- Background `{colors.surface-glass}`, rounded `{rounded.md}` (8px), size 32×32px.
- **`icon-tile-small`**: size 24×24px, rounded `{rounded.sm}` (6px).

**`divider`** — Hairline horizontal separator.
- Background `{colors.hairline}`, height 1px.
- **`divider-strong`**: background `{colors.hairline-strong}`, height 1px.

**`empty-state`** — No-results placeholder.
- Background transparent, text `{colors.ink-muted}` in `{typography.body-sm}`, padding `{spacing.xxxl}` (24px). Centered content with icon + message.

**`progress-bar`** — Linear progress indicator.
- Track background `{colors.surface-glass-strong}`, rounded `{rounded.pill}`, height 4px.
- **`progress-fill`**: active portion, background `{colors.primary}`, same shape.
- **`progress-fill-indeterminate`**: animated with a horizontal slide animation.

**`notification-dot`** — Red unread indicator.
- Background `{colors.primary}`, rounded `{rounded.pill}`, size 8×8px. Used as a badge on extension icons to signal available updates or new results.

## Motion

### Timing & Easing

| Token | Duration | Easing | Use |
|---|---|---|---|
| `{motion.fast}` | 100ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Button press, toggle switch, micro-interactions |
| `{motion.default}` | 150ms | `cubic-bezier(0.16, 1, 0.3, 1)` | List row selection, hover states, focus ring transitions |
| `{motion.slow}` | 250ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Panel open/close, toast enter/exit, modal transitions |
| `{motion.spring}` | 300ms | `spring(1, 80, 10, 0)` | List scroll physics, natural-feeling overlay bounces |

The easing curve `cubic-bezier(0.16, 1, 0.3, 1)` is shared across all timed transitions — a custom spring-like overshoot curve that feels natural without being bouncy. The CSS equivalent approximates a spring with moderate stiffness and low damping.

### Animation Patterns

- **List row selection:** background-color transitions in `{motion.default}` — the selected row fades to `{colors.surface-card}`. No translate or scale on rows — selection is purely a color signal.
- **Command execution:** the active row flashes `{colors.selection-bg}` with a `{motion.fast}` pulse then returns to default — a confirmation tick rather than a persistent state.
- **Window open:** the command window scales in from `transform: scale(0.95)` to `scale(1)` with `{motion.slow}` + opacity 0→1. The backdrop scrim fades in simultaneously.
- **Window close:** reverses — scales to 0.95 + fades out, `{motion.fast}`.
- **Toggle switch:** the thumb translates horizontally with `{motion.default}` spring easing — a slight overshoot gives the toggle its tactile feel.
- **Toast enter:** slides in from the top with `transform: translateY(-8px) → translateY(0)` + opacity 0→1, `{motion.slow}`.
- **Toast exit:** fades out + translates up, `{motion.fast}`.
- **Context menu / dropdown open:** fades in + slight scale (0.98→1), `{motion.fast}`.
- **Progress bar indeterminate:** horizontal slide animation with a continuous 1.5s loop.
- **Scroll physics:** native momentum scrolling with custom spring-like overshoot at the scroll boundary — the system defers to the platform's native scroll physics rather than custom JS animations.

### Motion Principles

- **Subtle over flashy.** Transitions are 100–250ms — fast enough to feel responsive, slow enough to be perceptible. No decorative bounce, no rotation, no elaborate keyframe animations.
- **Color transitions are the primary visual feedback.** Selection, hover, and activation all use background-color transitions rather than transforms or shadows.
- **Scale is reserved for panel open/close.** The only element that scales is the command window itself — everything else uses fade and color shifts.
- **Spring easing for tactile feedback.** The toggle switch and scroll boundary use spring physics to create a natural, physical feel that distinguishes interactive elements from structural chrome.
- **Opacity fades for overlays.** Tooltips, toasts, modals, and menus use opacity transitions — they appear and disappear without translation, keeping the user's spatial orientation stable.

## Do's and Don'ts

### Do
- Use `{colors.primary}` (`#FF6363`) for the selection bar, primary CTAs, focus rings, toggle-active, progress-fill, and notification dots — and nothing else. The red accent gains power from scarcity.
- Render command lists with `{typography.command-title}` (14px / 500) + `{typography.command-subtitle}` (12px / 400) for every action row. The two-tier label is the system's signature pattern.
- Use `{rounded.pill}` for all button shapes — primary, secondary, and ghost buttons share the full-pill grammar. Never use a rounded-rectangle for a button.
- Apply `backdrop-filter: blur(20px) saturate(180%)` to the command window to create the signature frosted-glass overlay effect.
- Build elevation from the surface ladder (`{colors.canvas}` → `{colors.surface}` → `{colors.surface-elevated}` → `{colors.surface-card}`) and glass fills (`{colors.surface-glass}` → `{colors.surface-glass-strong}`), never from drop shadows.
- Keep spacing tight: command rows at 6px vertical padding, cards at 12–16px internal padding. The utility aesthetic depends on density.
- Right-align `{component.keycap-hint}` elements in command list rows — the keyboard shortcut is the secondary signal after the action name.
- Use `{motion.default}` (150ms) for selection state transitions and `{motion.fast}` (100ms) for hover/press micro-interactions. Keep motion purposeful.

### Don't
- Don't use `{colors.primary}` as a text color at body size — the red accent is for fills, focus rings, and indicators, not for readable text.
- Don't use drop shadows anywhere in the system. Elevation is built from the surface ladder and backdrop blur, not from box-shadow.
- Don't use rounded-rectangle button shapes — every button is `{rounded.pill}`.
- Don't increase body text size above 14px for default content — the system's utility density breaks at larger sizes.
- Don't add decorative gradients, photography, or atmospheric backgrounds to the chrome. The desktop wallpaper visible through the frosted-glass command window is the only background.
- Don't use line-height above 1.4 for body text — the compact rhythm is non-negotiable.
- Don't expand card padding beyond `{spacing.xl}` (16px) — cards are compact by design.
- Don't add hover states that change element position (translate, scale) — only color/background transitions are in the system.

## Responsive Behavior

### Window Sizing

The Raycast command window is a macOS application window, not a responsive web page. Key dimensions:

| Dimension | Default | Range |
|---|---|---|
| Window width | 660px | 480px – 960px (user-resizable) |
| Window height | 480px | 320px – 90% of screen height |
| Search bar height | 32px | Fixed |
| Command row height | 28px (single line) / 36px (with subtitle) | Intrinsic |
| Store card width | ~280px (2 columns) | ~240px (1 column at narrow widths) |

### Adaptive Behavior

- **Narrow windows (< 560px):** Store cards collapse from 2-column grid to single-column list. Keycap hints may be hidden to save horizontal space. Command subtitles reduce to single-line truncation.
- **Compact windows (< 400px):** Pill-tab labels truncate to shorter variants. Section headers reduce padding. Icon tiles shrink from 32px to 24px.
- **Tall windows (> 800px):** Command list fills available space with no maximum row count. Store grid may show `n+1` rows before scroll.
- **Light mode:** activated via system appearance preference. All `{colors.*}` tokens swap to `{colors.light-*}` variants. Surface ladder inverts: `{colors.light-canvas}` (white) becomes the deepest surface, `{colors.light-surface-card}` (near-white) becomes the most elevated. Accent red and semantic accent colors remain unchanged.

### Touch Targets

All interactive elements in the desktop app are optimized for mouse/trackpad precision, not touch:
- Buttons: 24px height (`{component.button-primary}`, `{component.button-secondary}`, `{component.button-ghost}`).
- Icon buttons: 24×24px.
- Toggle: 18px height × 32px width.
- Text inputs: 28px height.
- Command rows: 28–36px height.
- Pill tabs: 24px height.

These targets are below WCAG touch minimums — the system is designed for keyboard + mouse interaction, not touch. There is no mobile app version of the Raycast command palette interface.

### Keyboard Navigation

The system is keyboard-first by design:
- `↑` / `↓`: navigate command list rows. Selected row shows `{component.command-list-item-selected}`.
- `⏎`: execute the selected command.
- `⌘K`: toggle command window open/close.
- `⌘,`: open settings.
- `Esc`: close current panel / dismiss modal / return to command list.
- `⌘N`: new window (where applicable).
- Tab / Shift+Tab: navigate between focusable elements within a panel.
- Space: toggle checkbox or toggle switch.

## Iteration Guide

1. Start with the `{component.command-window}` — it is the root container for every other component. Verify its surface color, rounded corner, border, and backdrop blur resolve correctly.
2. Build the `{component.command-search-bar}` next — verify focus ring color transitions from `{colors.hairline-focus}`.
3. Add the `{component.command-list}` and `{component.command-list-item}` with proper two-tier label typography. Verify `{component.command-list-item-selected}` background matches `{colors.surface-card}`.
4. Wire `{component.keycap-hint}` as right-aligned elements in command rows. Verify `{rounded.xs}` and `{colors.surface-glass-strong}` background.
5. Add `{component.button-primary}` and `{component.button-secondary}` — verify pill shape, compact height (24px), and `{typography.button-md}` sizing.
6. Add `{component.pill-tab}` / `{component.pill-tab-active}` for filter/sort controls. Verify active state lifts by one surface ladder notch.
7. Add `{component.card-compact}` and `{component.card-glass}` — verify hairline border and backdrop blur on the glass variant.
8. Add settings components (`{component.setting-row}`, `{component.toggle-track}`, `{component.text-input}`) — verify the 8px radius input grammar and red focus ring.
9. Verify light mode by inverting the full surface ladder — each `{colors.*}` token should map to its `{colors.light-*}` counterpart.
10. Run a contrast audit: ensure `{colors.ink}` on `{colors.surface}` passes WCAG AA at 14px body size. The red accent on surface should pass at 13px+.

## Known Gaps

- **Hover states** deliberately not captured per system policy. Raycast's app uses smooth hover transitions on command rows, buttons, and setting rows that this document doesn't capture.
- **Focus ring behavior** beyond the search bar and text inputs (e.g., focus-visible on buttons, pill-tabs) not fully captured.
- **Drag-and-drop states** for store card reordering and list rearrangement not captured.
- **Error states** for form validation beyond the toast-error component are not present in the captured surfaces.
- **Light mode** is documented as a token inversion but the exact behavior at each surface boundary (e.g., which surfaces become `{colors.light-canvas}` vs `{colors.light-surface}`) requires further extraction.
- **In-app AI chat surface** (Raycast AI) uses additional decorative elements (gradient message bubbles, typing indicators) that are not captured here.
- **Extension developer surfaces** (extension detail panels, API key configuration) were not extracted in full detail.
