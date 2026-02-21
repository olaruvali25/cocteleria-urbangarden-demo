import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f3f8f3",
          100: "#eaf0ea",
          200: "#d6e2d5",
          300: "#b9ccb8",
          400: "#91ac90",
          500: "#6f8f6f",
          600: "#527252",
        },
        sand: {
          50: "#f8f4ec",
          100: "#f1e7d8",
          200: "#e7d7bd",
          500: "#cfb892",
        },
        charcoal: {
          400: "#717976",
          500: "#4e5552",
          600: "#39403d",
          700: "#252b29",
          900: "#161c19",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 16px 38px rgba(28, 34, 31, 0.10)",
        panel: "0 22px 46px rgba(24, 30, 27, 0.14)",
        garden: "0 22px 48px rgba(94, 132, 101, 0.24)",
        "garden-soft": "0 14px 34px rgba(109, 145, 116, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
