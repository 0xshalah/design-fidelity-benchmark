---
version: alpha
name: github-primer-design
description: GitHub's Primer design language — a neutral, professional system built on a blue primary, system-font typography, 6px rounded rects, high-contrast accessibility, and card-like containers on white and soft-gray surfaces. The brand is functional, developer-oriented, and unadorned; every component favors clarity and readability over decoration.

colors:
  primary: "#0969DA"
  primary-hover: "#0550AE"
  primary-focus: "#218BFF"
  primary-active: "#0A58CA"
  primary-subtle: "#DDF4FF"
  ink: "#1F2328"
  ink-heading: "#1F2328"
  ink-body: "#1F2328"
  ink-subtle: "#656D76"
  ink-muted: "#656D76"
  ink-disabled: "#8C959F"
  ink-inverse: "#FFFFFF"
  canvas: "#FFFFFF"
  canvas-soft: "#F6F8FA"
  canvas-subtle: "#F6F8FA"
  canvas-overlay: "#FFFFFF"
  canvas-inset: "#F6F8FA"
  hairline: "#D0D7DE"
  hairline-soft: "#D8DEE4"
  hairline-strong: "#AFB8C1"
  success: "#1A7F37"
  success-soft: "#DAFBE1"
  success-hover: "#116329"
  danger: "#CF222E"
  danger-soft: "#FFEBE9"
  danger-hover: "#A40E26"
  attention: "#9A6700"
  attention-soft: "#FFF8C5"
  accent-purple: "#8250DF"
  accent-purple-soft: "#FBEFFF"
  shadow-sm: "0 1px 0 rgba(31,35,40,0.04)"
  shadow-md: "0 3px 6px rgba(140,149,159,0.15)"
  shadow-lg: "0 8px 24px rgba(140,149,159,0.2)"
  shadow-xl: "0 12px 48px rgba(140,149,159,0.3)"

typography:
  display-xl:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 40px; fontWeight: 700; lineHeight: 1.2; letterSpacing: -0.02em
  display-lg:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 32px; fontWeight: 700; lineHeight: 1.25; letterSpacing: -0.015em
  display-md:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 28px; fontWeight: 600; lineHeight: 1.3; letterSpacing: -0.01em
  display-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 24px; fontWeight: 600; lineHeight: 1.3; letterSpacing: -0.005em
  heading-xl:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 20px; fontWeight: 600; lineHeight: 1.4; letterSpacing: 0
  heading-lg:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 20px; fontWeight: 600; lineHeight: 1.4; letterSpacing: 0
  heading-md:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 16px; fontWeight: 600; lineHeight: 1.5; letterSpacing: 0
  heading-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 14px; fontWeight: 600; lineHeight: 1.5; letterSpacing: 0
  heading-xs:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 12px; fontWeight: 600; lineHeight: 1.5; letterSpacing: 0; textTransform: uppercase
  body-xl:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 20px; fontWeight: 400; lineHeight: 1.6; letterSpacing: 0
  body-lg:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 16px; fontWeight: 400; lineHeight: 1.6; letterSpacing: 0
  body-md:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 14px; fontWeight: 400; lineHeight: 1.6; letterSpacing: 0
  body-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 12px; fontWeight: 400; lineHeight: 1.5; letterSpacing: 0
  body-strong:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 14px; fontWeight: 600; lineHeight: 1.6; letterSpacing: 0
  code-lg:
    fontFamily: "'Noto Sans Mono', 'SF Mono', SFMono-Regular, ui-monospace, 'DejaVu Sans Mono', Menlo, Consolas, monospace"
    fontSize: 14px; fontWeight: 400; lineHeight: 1.5; letterSpacing: 0
  code-md:
    fontFamily: "'Noto Sans Mono', 'SF Mono', SFMono-Regular, ui-monospace, 'DejaVu Sans Mono', Menlo, Consolas, monospace"
    fontSize: 12.5px; fontWeight: 400; lineHeight: 1.5; letterSpacing: 0
  code-sm:
    fontFamily: "'Noto Sans Mono', 'SF Mono', SFMono-Regular, ui-monospace, 'DejaVu Sans Mono', Menlo, Consolas, monospace"
    fontSize: 11px; fontWeight: 400; lineHeight: 1.5; letterSpacing: 0
  button-lg:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 16px; fontWeight: 500; lineHeight: 1.0; letterSpacing: 0
  button-md:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 14px; fontWeight: 500; lineHeight: 1.0; letterSpacing: 0
  button-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 12px; fontWeight: 500; lineHeight: 1.0; letterSpacing: 0
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'"
    fontSize: 12px; fontWeight: 500; lineHeight: 1.0; letterSpacing: 0

rounded:
  none: 0px; sm: 3px; md: 6px; lg: 8px; xl: 12px; full: 9999px

spacing:
  xxs: 4px; xs: 8px; sm: 12px; md: 16px; lg: 20px; xl: 24px; xxl: 32px; xxxl: 40px; huge: 48px; enormous: 64px

breakpoint:
  sm: 544px; md: 768px; lg: 1012px; xl: 1280px

motion:
  duration-100: 100ms; duration-200: 200ms; duration-300: 300ms; duration-400: 400ms; duration-500: 500ms
  easing-ease: "cubic-bezier(0.25, 0.1, 0.25, 1)"
  easing-ease-in: "cubic-bezier(0.42, 0, 1, 1)"
  easing-ease-out: "cubic-bezier(0, 0, 0.58, 1)"
  easing-linear: "cubic-bezier(0, 0, 1, 1)"

shadow:
  none: none
  sm: "0 1px 0 rgba(31,35,40,0.04)"
  md: "0 3px 6px rgba(140,149,159,0.15)"
  lg: "0 8px 24px rgba(140,149,159,0.2)"
  xl: "0 12px 48px rgba(140,149,159,0.3)"
  inner-shadow: "inset 0 1px 0 rgba(208,215,222,0.2)"

components:
  button-primary:
    backgroundColor: "{colors.primary}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.primary}"; fontWeight: 500
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.primary-active}"
    shadow: "{shadow.inner-shadow}"
  button-primary-disabled:
    backgroundColor: "{colors.primary}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.primary}"; opacity: 0.65
  button-secondary:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.hairline}"; fontWeight: 500
  button-secondary-hover:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.hairline-strong}"
  button-secondary-active:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.hairline-strong}"
    shadow: "{shadow.inner-shadow}"
  button-danger:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.danger}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.hairline}"; fontWeight: 500
  button-danger-hover:
    backgroundColor: "{colors.danger}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-md}"; rounded: "{rounded.md}"
    padding: 6px 16px; border: 1px solid "{colors.danger}"
  button-primary-lg:
    backgroundColor: "{colors.primary}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-lg}"; rounded: "{rounded.md}"
    padding: 10px 24px; border: 1px solid "{colors.primary}"
  button-primary-sm:
    backgroundColor: "{colors.primary}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.button-sm}"; rounded: "{rounded.md}"
    padding: 4px 12px; border: 1px solid "{colors.primary}"
  text-input:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 6px 12px; border: 1px solid "{colors.hairline}"
    shadow: "{shadow.inner-shadow}"; lineHeight: 20px
  text-input-focus:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 6px 12px; border: 1px solid "{colors.primary-focus}"
    shadow: "0 0 0 3px rgba(33,139,255,0.3)"; lineHeight: 20px
  text-input-error:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 6px 12px; border: 1px solid "{colors.danger}"
    shadow: "0 0 0 3px rgba(207,34,46,0.3)"; lineHeight: 20px
  card-default:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 16px; border: 1px solid "{colors.hairline}"
  card-flat:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 24px; border: 1px solid "{colors.hairline}"
  card-shadowed:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 24px; border: 1px solid "{colors.hairline}"; shadow: "{shadow.md}"
  label-default:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-subtle}"
    typography: "{typography.label}"; rounded: "{rounded.sm}"
    padding: 2px 8px; border: 1px solid "{colors.hairline}"; lineHeight: 18px
  label-primary:
    backgroundColor: "{colors.primary-subtle}"; textColor: "{colors.primary}"
    typography: "{typography.label}"; rounded: "{rounded.sm}"
    padding: 2px 8px; lineHeight: 18px
  label-success:
    backgroundColor: "{colors.success-soft}"; textColor: "{colors.success}"
    typography: "{typography.label}"; rounded: "{rounded.sm}"
    padding: 2px 8px; lineHeight: 18px
  label-danger:
    backgroundColor: "{colors.danger-soft}"; textColor: "{colors.danger}"
    typography: "{typography.label}"; rounded: "{rounded.sm}"
    padding: 2px 8px; lineHeight: 18px
  label-accent-purple:
    backgroundColor: "{colors.accent-purple-soft}"; textColor: "{colors.accent-purple}"
    typography: "{typography.label}"; rounded: "{rounded.sm}"
    padding: 2px 8px; lineHeight: 18px
  link-default:
    backgroundColor: transparent; textColor: "{colors.primary}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 0px; textDecoration: none
  link-default-hover:
    backgroundColor: transparent; textColor: "{colors.primary-hover}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 0px; textDecoration: underline
  alert-info:
    backgroundColor: "{colors.primary-subtle}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 16px; border: 1px solid "rgba(84,174,255,0.4)"
  alert-success:
    backgroundColor: "{colors.success-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 16px; border: 1px solid "rgba(26,127,55,0.4)"
  alert-danger:
    backgroundColor: "{colors.danger-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 16px; border: 1px solid "rgba(207,34,46,0.4)"
  alert-warning:
    backgroundColor: "{colors.attention-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 16px; border: 1px solid "rgba(154,103,0,0.4)"
  tab-bar-active:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 8px 12px; borderBottom: 2px solid "{colors.primary}"; fontWeight: 600
  tab-bar-inactive:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-subtle}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 8px 12px; borderBottom: 2px solid transparent
  tab-bar-inactive-hover:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 8px 12px; borderBottom: 2px solid "{colors.hairline}"
  nav-link:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-subtle}"
    typography: "{typography.body-sm}"; rounded: "{rounded.none}"
    padding: 8px 12px; fontWeight: 500
  nav-link-hover:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"; rounded: "{rounded.md}"
    padding: 8px 12px; fontWeight: 500
  sidebar-link:
    backgroundColor: transparent; textColor: "{colors.ink-subtle}"
    typography: "{typography.body-sm}"; rounded: "{rounded.md}"
    padding: 6px 12px; fontWeight: 400
  sidebar-link-hover:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"; rounded: "{rounded.md}"
    padding: 6px 12px; fontWeight: 500
  sidebar-link-active:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"; rounded: "{rounded.md}"
    padding: 6px 12px; fontWeight: 600
  avatar:
    backgroundColor: "{colors.canvas-soft}"; rounded: "{rounded.full}"
    width: 20px; height: 20px
  avatar-lg:
    backgroundColor: "{colors.canvas-soft}"; rounded: "{rounded.full}"
    width: 40px; height: 40px
  avatar-xl:
    backgroundColor: "{colors.canvas-soft}"; rounded: "{rounded.full}"
    width: 64px; height: 64px
  tooltip:
    backgroundColor: "{colors.ink}"; textColor: "{colors.ink-inverse}"
    typography: "{typography.body-sm}"; rounded: "{rounded.md}"
    padding: 6px 10px; fontSize: 12px
  flash-banner:
    backgroundColor: "{colors.primary-subtle}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 16px; borderBottom: 1px solid "{colors.hairline}"
  flash-banner-success:
    backgroundColor: "{colors.success-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 16px; borderBottom: 1px solid "{colors.hairline}"
  flash-banner-danger:
    backgroundColor: "{colors.danger-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 16px; borderBottom: 1px solid "{colors.hairline}"
  progress-bar:
    backgroundColor: "{colors.canvas-soft}"; rounded: "{rounded.full}"; height: 8px
  progress-bar-fill:
    backgroundColor: "{colors.primary}"; rounded: "{rounded.full}"; height: 8px
  progress-bar-fill-success:
    backgroundColor: "{colors.success}"; rounded: "{rounded.full}"; height: 8px
  checkbox:
    backgroundColor: "{colors.canvas}"; rounded: "{rounded.sm}"
    border: 1px solid "{colors.hairline}"; width: 16px; height: 16px
  checkbox-checked:
    backgroundColor: "{colors.primary}"; rounded: "{rounded.sm}"
    border: 1px solid "{colors.primary}"; width: 16px; height: 16px
  switch:
    backgroundColor: "{colors.canvas-soft}"; rounded: "{rounded.full}"
    border: 1px solid "{colors.hairline}"; width: 32px; height: 20px
  switch-checked:
    backgroundColor: "{colors.primary}"; rounded: "{rounded.full}"
    border: 1px solid "{colors.primary}"; width: 32px; height: 20px
  table-header:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-subtle}"
    typography: "{typography.body-sm}"; rounded: "{rounded.none}"
    padding: 8px 12px; borderBottom: 1px solid "{colors.hairline}"; fontWeight: 600
  table-cell:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 8px 12px; borderBottom: 1px solid "{colors.hairline}"
  table-row-hover:
    backgroundColor: "{colors.canvas-soft}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"
    padding: 8px 12px
  dropdown-menu:
    backgroundColor: "{colors.canvas}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.md}"
    padding: 4px 0px; border: 1px solid "{colors.hairline}"; shadow: "{shadow.lg}"
  dropdown-item:
    backgroundColor: transparent; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 6px 16px
  dropdown-item-hover:
    backgroundColor: "{colors.primary-subtle}"; textColor: "{colors.ink-body}"
    typography: "{typography.body-md}"; rounded: "{rounded.none}"; padding: 6px 16px
  dialog-overlay:
    backgroundColor: "rgba(31,35,40,0.5)"
  dialog-panel:
    backgroundColor: "{colors.canvas}"; rounded: "{rounded.lg}"
    padding: 24px; border: 1px solid "{colors.hairline}"; shadow: "{shadow.xl}"
---
