import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        display: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
      },
      colors: {
        ink: "#141625",
        navy: "#0B1126",
        "brand-purple": "#6E65A3",
        "brand-indigo": "#5B4F9E",
        "brand-violet": "#7A6BC4",
        "brand-cyan": "#16B8F3",
        "pastel-lavender": "#E3E1F0",
        "pastel-lime": "#E0F7B4",
        "pastel-blue": "#BDE0EE",
        "pastel-lilac": "#E2B6FB",
        "pastel-pink": "#FFC1C4",
        "pastel-peach": "#FFE6B5",
        "pastel-mint": "#B7E9CE",
      },
      boxShadow: {
        soft: "0 18px 45px -20px rgba(20, 22, 37, 0.14)",
        card: "0 12px 35px -16px rgba(45, 50, 90, 0.12)",
        float: "0 20px 45px -15px rgba(32, 34, 70, 0.22)",
        darkcard: "0 28px 65px -24px rgba(11, 17, 38, 0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
