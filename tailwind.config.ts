import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces
        bg: "#050506",
        "bg-2": "#0a0a0d",
        "bg-3": "#0b0b0e",
        "bg-4": "#0e0e12",
        // Text (light on dark)
        text: "#ffffff",
        "text-2": "#e6e6ea",
        "text-3": "#d0d0d6",
        "text-4": "#c2c2c9",
        // Muted text
        muted: "#a9a9b2",
        "muted-2": "#9a9aa2",
        "muted-3": "#8d8d96",
        "muted-4": "#6e6e77",
        "muted-5": "#5c5c64",
        "muted-6": "#4a4a52",
        // Borders / hairlines
        line: "rgba(255,255,255,0.07)",
        "line-2": "rgba(255,255,255,0.09)",
        "line-3": "rgba(255,255,255,0.1)",
        "line-4": "rgba(255,255,255,0.12)",
        "line-5": "rgba(255,255,255,0.18)",
        "edge-1": "#1c1c22",
        "edge-2": "#1e1e24",
        "edge-3": "#2e2e34",
        "edge-4": "#3a3a40",
        // Accents
        accent: "#ff3b6b",
        "accent-2": "#b15bff",
        green: "#3ee08f",
        // Résumé sheet (light surface used only on /resume)
        sheet: "#ffffff",
        "sheet-line": "#ececec",
        "sheet-line-2": "#ededed",
        "sheet-line-3": "#e2e2e2",
        "sheet-ink": "#1c1a16",
        "sheet-ink-2": "#37332c",
        "sheet-ink-3": "#52504a",
        "sheet-muted": "#8a8576",
      },
      fontFamily: {
        sans: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        draw: { to: { strokeDashoffset: "0" } },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: ".25" },
        },
        scrolldot: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "25%": { opacity: "1" },
          "100%": { transform: "translateY(22px)", opacity: "0" },
        },
        pop: {
          "0%": { opacity: "0", transform: "scale(.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        glowpulse: {
          "0%,100%": { opacity: ".85" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        blink: "blink 2.6s ease-in-out infinite",
        "blink-fast": "blink 2s ease-in-out infinite",
        scrolldot: "scrolldot 1.8s ease-in-out infinite",
        pop: "pop .5s cubic-bezier(.2,.7,.2,1) both",
        glowpulse: "glowpulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
