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
          focus: "var(--color-primary-focus)",
          "on-dark": "var(--color-primary-on-dark)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          muted: {
            80: "var(--color-ink-muted-80)",
            48: "var(--color-ink-muted-48)",
          },
        },
        body: {
          DEFAULT: "var(--color-body)",
          "on-dark": "var(--color-body-on-dark)",
          muted: "var(--color-body-muted)",
        },
        canvas: {
          DEFAULT: "var(--color-canvas)",
          parchment: "var(--color-canvas-parchment)",
        },
        surface: {
          pearl: "var(--color-surface-pearl)",
          tile: {
            1: "var(--color-surface-tile-1)",
            2: "var(--color-surface-tile-2)",
            3: "var(--color-surface-tile-3)",
          },
          black: "var(--color-surface-black)",
          chip: "var(--color-surface-chip)",
        },
        hairline: "var(--color-hairline)",
        "divider-soft": "var(--color-divider-soft)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        container: "980px",
      },
      boxShadow: {
        product: "3px 5px 30px 0 rgba(0, 0, 0, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
