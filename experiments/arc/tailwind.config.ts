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
          "bg-subdued": "var(--color-primary-bg-subdued)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          secondary: "var(--color-ink-secondary)",
          mute: "var(--color-ink-mute)",
          "mute-2": "var(--color-ink-mute-2)",
        },
        canvas: {
          DEFAULT: "var(--color-canvas)",
          light: "var(--color-canvas-light)",
          white: "var(--color-canvas-white)",
        },
        on: {
          primary: "var(--color-on-primary)",
        },
        hairline: {
          DEFAULT: "var(--color-hairline)",
          active: "var(--color-hairline-active)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["'Source Serif Pro'", "Georgia", "serif"],
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
