import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B0A10",
        "surface-container-lowest": "#08070C",
        "surface-container-low": "#121019",
        "surface-container": "#171420",
        "surface-container-high": "#201C2C",
        "on-surface": "#F4EFF8",
        "on-surface-variant": "#B8B2C4",
        primary: "#F472B6",
        "on-primary": "#3D0026",
        secondary: "#A855F7",
        "on-secondary-container": "#F0DBFF",
        tertiary: "#FBBF24",
        outline: "#8C849B",
        "outline-variant": "#272235",
        success: "#34D399",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
