import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mustard: {
          DEFAULT: "#E4B63F",
          50: "#FBF3DD",
          100: "#F7E8BC",
          200: "#F0D589",
          300: "#EAC663",
          400: "#E4B63F",
          500: "#D1A22E",
          600: "#B98826",
          700: "#94691E",
        },
        charcoal: {
          DEFAULT: "#222222",
          50: "#F4F4F4",
          100: "#E2E2E2",
          200: "#C9C9C9",
          300: "#A8A8A8",
          400: "#5C5C5C",
          500: "#454545",
          600: "#3A3A3A",
          700: "#2C2C2C",
          800: "#222222",
          900: "#161616",
        },
        warmwhite: "#F8F8F8",
        lightgray: "#F2F2F2",
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 8px 30px -8px rgba(34, 34, 34, 0.12)",
        lift: "0 20px 45px -15px rgba(34, 34, 34, 0.25)",
        button: "0 10px 25px -8px rgba(228, 182, 63, 0.55)",
      },
      maxWidth: {
        "8xl": "1440px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        floatSlow: "floatSlow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
