import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14231c",
          soft: "#3a4a42",
          mute: "#5f6f66",
        },
        foam: {
          DEFAULT: "#f4f7f4",
          deep: "#e6efe8",
        },
        leaf: {
          DEFAULT: "#1f7a4d",
          deep: "#155c39",
          bright: "#2f9e68",
        },
        sand: {
          DEFAULT: "#d9e4da",
          warm: "#c8d6c3",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      keyframes: {
        // Transform-only: never start at opacity 0 so LCP (hero headline) stays measurable.
        "rise-in": {
          "0%": { transform: "translateY(14px)" },
          "100%": { transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { transform: "translateY(8px)" },
          "100%": { transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "lang-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(6px,-8px,0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 5.5s ease-in-out infinite",
        "lang-drift": "lang-drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
