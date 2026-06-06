import type { Config } from "tailwindcss";

/**
 * "Dignified Warmth" design system
 *
 * Warm earth-tone palette (sage, amber, terracotta, stone) replaces the
 * legacy corporate green/blue. Typography is DM Sans + Playfair Display.
 * Shadows use warm amber undertones for cohesive depth.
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
          // Warm teal/sage — dignified, calming, nature-inspired
          50: "#F0F7F5",
          100: "#D6EDE8",
          200: "#AEDBD2",
          300: "#7DC4B6",
          400: "#4BA898",
          500: "#2A7D6B", // primary
          600: "#236858",
          700: "#1B5446",
          800: "#154236",
          900: "#10342B",
          950: "#0A2119",
        },
        accent: {
          // Warm amber / gold — generosity, warmth, sunlight
          50: "#FEF7ED",
          100: "#FCECD4",
          200: "#F9D5A8",
          300: "#F5BA72",
          400: "#F0993A",
          500: "#D4915C", // primary accent
          600: "#C07A3F",
          700: "#A06030",
          800: "#824D29",
          900: "#6B3F24",
        },
        warm: {
          // Terracotta / rose — used sparingly for emphasis
          50: "#FDF5F3",
          100: "#FCE8E3",
          200: "#FAD5CC",
          300: "#F5B5A6",
          400: "#ED8B74",
          500: "#E06B50",
          600: "#C9523A",
          700: "#A8412E",
          800: "#8B3929",
          900: "#743327",
        },
        wine: {
          // Deep burgundy — for rich emphasis moments
          500: "#7D3C50",
          600: "#6B3145",
          700: "#57273A",
        },
        stone: {
          // Warm neutral grays instead of cold ink
          50: "#FEFCF9",
          100: "#F7F3ED",
          200: "#EDE7DD",
          300: "#DDD4C6",
          400: "#C4B8A5",
          500: "#9D9282",
          600: "#7A7064",
          700: "#5C544A",
          800: "#3D3731",
          900: "#262220",
          950: "#1C1917",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2rem",
      },
      maxWidth: {
        "8xl": "1400px",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(212, 145, 92, 0.06)",
        card: "0 8px 30px rgba(212, 145, 92, 0.08)",
        lift: "0 16px 50px rgba(212, 145, 92, 0.14)",
        glow: "0 0 30px rgba(212, 145, 92, 0.25)",
        "inner-warm": "inset 0 2px 4px rgba(212, 145, 92, 0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-left": {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-right": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "blur-in": {
          "0%": { opacity: "0", filter: "blur(12px)" },
          "100%": { opacity: "1", filter: "blur(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        "progress-bar": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-up-delay-1": "fade-up 0.7s 0.1s ease-out both",
        "fade-up-delay-2": "fade-up 0.7s 0.2s ease-out both",
        "fade-up-delay-3": "fade-up 0.7s 0.3s ease-out both",
        "fade-up-delay-4": "fade-up 0.7s 0.4s ease-out both",
        "fade-in": "fade-in 0.6s ease-out both",
        "scale-in": "scale-in 0.5s ease-out both",
        "slide-left": "slide-left 0.7s ease-out both",
        "slide-right": "slide-right 0.7s ease-out both",
        "blur-in": "blur-in 0.8s ease-out both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "ken-burns": "ken-burns 8s ease-out both",
        "progress-bar": "progress-bar 5s linear both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
