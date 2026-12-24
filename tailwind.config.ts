import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#101214",
        /*
          Two section surfaces either side of `bg`, both the same blue-grey
          family as the base, so the page reads as one dark surface with a
          slow rise and fall instead of a row of coloured blocks. Only
          lightness changes; no hue rotation.

          Both stay below `surface` (#181B1F) in luminance, because rows and
          form fields lift to `surface` on hover and a brighter band would
          swallow that lift.
        */
        "band-lift": "#12161C",
        "band-sink": "#0D1014",
        surface: "#181B1F",
        "surface-hover": "#1E2227",
        ink: "#F5F7FA",
        muted: "#9BA3AE",
        line: "#292E35",
        accent: "#A8D8FF",
        "accent-hover": "#8CCBFF",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        wordmark: ["var(--font-sora)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      maxWidth: {
        content: "1160px",
      },
      transitionDuration: {
        250: "250ms",
      },
      // One deliberate treatment for the hero avatar: an accent rim, an accent
      // halo, and a dark ambient drop. Three layers on a single element on
      // purpose, not a glow sprinkled across the page.
      boxShadow: {
        avatar:
          "0 0 0 1px rgba(168,216,255,0.10), 0 0 44px -6px rgba(168,216,255,0.35), 0 28px 60px -28px rgba(0,0,0,0.9)",
        "avatar-hover":
          "0 0 0 1px rgba(168,216,255,0.18), 0 0 64px -4px rgba(168,216,255,0.55), 0 28px 70px -28px rgba(0,0,0,0.95)",
      },
      keyframes: {
        "reveal-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "spin-360": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        // Broken neon sign: mostly lit, with short irregular drop-outs.
        flicker: {
          "0%, 100%": { opacity: "1" },
          "7%": { opacity: "1" },
          "8%": { opacity: "0.35" },
          "9%": { opacity: "1" },
          "38%": { opacity: "1" },
          "39%": { opacity: "0.2" },
          "40%": { opacity: "0.85" },
          "41%": { opacity: "0.3" },
          "42%": { opacity: "1" },
          "71%": { opacity: "1" },
          "72%": { opacity: "0.45" },
          "73%": { opacity: "1" },
        },
        "arrow-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
        "flicker-broken": {
          "0%, 100%": { opacity: "1" },
          "12%": { opacity: "0.25" },
          "13%": { opacity: "1" },
          "27%": { opacity: "1" },
          "28%": { opacity: "0.1" },
          "30%": { opacity: "0.9" },
          "31%": { opacity: "0.15" },
          "33%": { opacity: "1" },
          "58%": { opacity: "0.3" },
          "59%": { opacity: "1" },
          "82%": { opacity: "0.2" },
          "84%": { opacity: "1" },
        },
      },
      animation: {
        "reveal-up": "reveal-up 500ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-360 26s linear infinite",
        flicker: "flicker 4.6s linear infinite",
        "flicker-broken": "flicker-broken 3.1s linear infinite",
        "arrow-x": "arrow-x 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
