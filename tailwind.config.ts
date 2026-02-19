import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          950: "#022c22",
          900: "#064E3B",
          800: "#065f46",
          700: "#047857",
          600: "#059669",
          500: "#10b981",
          100: "#d1fae5",
          50: "#ecfdf5",
        },
        copper: {
          DEFAULT: "#B87333",
          light: "#D4956A",
          dark: "#8B4513",
        },
      },
      fontFamily: {
        serif: ["Libre Baskerville", "Georgia", "serif"],
        sans: ["Source Sans Pro", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
