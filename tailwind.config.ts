import type { Config } from "tailwindcss";
import { nextui } from "@nextui-org/react";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
    },
  },
  darkMode: "class",
  plugins: [nextui({
    themes: {
      light: {
        colors: {
          background: "#FFFFFF",
          foreground: "#000000",
          primary: {
            50: "#faf8f6",
            100: "#f5f2ed",
            200: "#e8e0d6",
            300: "#d9cdbf",
            400: "#c9b7a8",
            500: "#b8a08d",
            600: "#a68975",
            700: "#8b725e",
            800: "#6f5b4d",
            900: "#4a3d33",
            DEFAULT: "#8b725e",
            foreground: "#FFFFFF",
          },
          secondary: {
            DEFAULT: "#f5f2ed",
            foreground: "#000000",
          },
        },
      },
    },
  })],
};
export default config;


