import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "rgb(var(--color-gold-rgb) / <alpha-value>)",
          light: "rgb(var(--color-gold-light-rgb) / <alpha-value>)",
        },
        navy: {
          DEFAULT: "rgb(var(--color-navy-rgb) / <alpha-value>)",
          surface: "rgb(var(--color-navy-surface-rgb) / <alpha-value>)",
        },
        cream: "rgb(var(--color-cream-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
