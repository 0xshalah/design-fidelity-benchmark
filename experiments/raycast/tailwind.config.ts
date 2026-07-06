import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          press: "var(--color-primary-press)",
          soft: "var(--color-primary-soft)",
          subtle: "var(--color-primary-subtle)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          secondary: "var(--color-ink-secondary)",
          mute: "var(--color-ink-muted)",
          faint: "var(--color-ink-faint)",
          disabled: "var(--color-ink-disabled)",
        },
        canvas: {
          DEFAULT: "var(--color-canvas)",
        },
        surface: {
          DEFAULT: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          card: "var(--color-surface-card)",
          glass: "var(--color-surface-glass)",
          strong: "var(--color-surface-glass-strong)",
        },
        border: "var(--color-hairline)",
        "border-strong": "var(--color-hairline-strong)",
        "border-focus": "var(--color-hairline-focus)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "720px",
      },
    },
  },
  plugins: [],
};

export default config;
