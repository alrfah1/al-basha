import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C5A069",
          light: "#D6B77A",
          dark: "#A3804C",
        },
        midnight: "#0A0E14",
        surface: {
          dark: "#151A23",
          light: "#FFFFFF",
          ivory: "#F8F6F1",
        },
        muted: "#A5A9B2",
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 8px 30px rgba(197, 160, 105, 0.18)",
        "gold-sm": "0 4px 16px rgba(197, 160, 105, 0.14)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
