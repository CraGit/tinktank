import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#b70000",
          50: "#fef2f2",
          100: "#fee2e2",
          600: "#dc2626",
          700: "#b70000",
          800: "#990000",
          900: "#7f1d1d",
        },
        stone: {
          soft: "#f7f5f3",
          mute: "#ebe7e2",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "Nunito", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [typography],
};

export default config;
