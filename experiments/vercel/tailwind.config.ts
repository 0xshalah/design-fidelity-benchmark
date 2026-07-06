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
          muted: "var(--color-primary-muted)",
          soft: "var(--color-primary-soft)",
          subdued: "var(--color-primary-bg-subdued)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          secondary: "var(--color-ink-secondary)",
          tertiary: "var(--color-ink-tertiary)",
          muted: "var(--color-ink-muted)",
          inverse: "var(--color-ink-inverse)",
        },
        canvas: {
          DEFAULT: "var(--color-canvas)",
          elevated: "var(--color-canvas-elevated)",
          soft: "var(--color-canvas-soft)",
          mid: "var(--color-canvas-mid)",
          raised: "var(--color-canvas-raised)",
        },
        hairline: "var(--color-hairline)",
        "hairline-light": "var(--color-hairline-light)",
        accent: {
          cyan: "var(--color-accent-cyan)",
          purple: "var(--color-accent-purple)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
