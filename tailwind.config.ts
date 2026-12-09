import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SF Mono", "Menlo", "monospace"],
      },
      colors: {
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        slate: "var(--slate)",
        body: "var(--body)",
        muted: "var(--muted)",
        "muted-2": "var(--muted-2)",
        paper: "var(--paper)",
        "surface-1": "var(--surface-1)",
        "surface-2": "var(--surface-2)",
        "surface-3": "var(--surface-3)",
        line: "var(--line)",
        "line-soft": "var(--line-soft)",
        "line-softer": "var(--line-softer)",
        "line-plum": "var(--line-plum)",
        plum: "var(--plum)",
        "plum-deep": "var(--plum-deep)",
        "plum-muted": "var(--plum-muted)",
        "plum-300": "var(--plum-300)",
        "plum-200": "var(--plum-200)",
        "plum-100": "var(--plum-100)",
        "plum-50": "var(--plum-50)",
        citron: "var(--citron)",
        "citron-ink": "var(--citron-ink)",
        copper: "var(--copper)",
      },
      borderRadius: {
        none: "0px",
        pill: "100px",
      },
      maxWidth: {
        container: "1200px",
        narrow: "880px",
      },
    },
  },
  plugins: [],
};

export default config;
