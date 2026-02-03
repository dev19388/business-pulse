import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pulse: {
          50: "#f3f7ff",
          100: "#e6edff",
          200: "#cfdcff",
          300: "#a9bfff",
          400: "#7b99ff",
          500: "#4e73ff",
          600: "#2f54f0",
          700: "#233fcc",
          800: "#1f33a3",
          900: "#1d2e80"
        },
        saffron: {
          50: "#fff6e8",
          100: "#ffebcc",
          200: "#ffd19a",
          300: "#ffb15c",
          400: "#ff8c2e",
          500: "#ff6a00",
          600: "#db4f00",
          700: "#b43c00",
          800: "#8d2f00",
          900: "#6b2300"
        }
      },
      boxShadow: {
        glow: "0 20px 45px -25px rgba(46,84,240,0.65)",
        soft: "0 10px 30px -20px rgba(15,23,42,0.45)"
      }
    }
  },
  plugins: []
};

export default config;
