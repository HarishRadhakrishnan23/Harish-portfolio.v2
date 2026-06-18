import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0E14",
        surface: "#0D1219",
        "surface-2": "#131822",
        border: "#1E2530",
        "border-bright": "#2A3340",
        ink: "#E7EAEE",
        "ink-dim": "#9AA3B2",
        "ink-faint": "#5A6573",
        accent: "#14B8B0",
        "accent-ink": "#06201E",
        link: "#56A6FF",
        ok: "#27C93F",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["'JetBrains Mono'", "'SF Mono'", "Menlo", "Consolas", "monospace"],
      },
      maxWidth: { content: "1200px" },
    },
  },
  plugins: [],
} satisfies Config;
