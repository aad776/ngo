import type { Config } from "tailwindcss";

/**
 * Brand palette is intentionally migrated 1:1 from the legacy styles.css so the
 * organisation's identity is preserved. Tints/shades were extended into proper
 * scales for a modern, accessible UI.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // primary green — legacy --primary-green #2d8659
          50: "#eef7f1",
          100: "#d6ecdf",
          200: "#aedcc0",
          300: "#7cc59c",
          400: "#4ba775",
          500: "#2d8659", // primary
          600: "#236d49",
          700: "#1b5e20", // legacy --dark-green
          800: "#164a2b",
          900: "#123c24",
        },
        accentblue: {
          // legacy --secondary-blue #1e88e5
          50: "#e7f2fd",
          100: "#c4dffb",
          300: "#6db4f1",
          500: "#1e88e5",
          600: "#1769c0",
          700: "#125499",
        },
        warm: {
          // legacy accent orange #f5a623 — used sparingly for warmth/CTAs
          400: "#f7b84e",
          500: "#f5a623",
          600: "#d98a0f",
        },
        ink: {
          900: "#1a1a1a",
          800: "#2b2b2b",
          700: "#3f3f46",
          600: "#52525b",
          500: "#71717a",
        },
        cream: "#fbf8f3", // warm off-white page background for an emotional, human feel
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(18, 60, 36, 0.06)",
        card: "0 8px 30px rgba(18, 60, 36, 0.08)",
        lift: "0 16px 50px rgba(18, 60, 36, 0.14)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
