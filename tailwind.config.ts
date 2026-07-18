import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        fig: { 50: "#faf7fb", 100: "#f1eaf3", 200: "#dfcfe3", 300: "#c6abc9", 400: "#a47da9", 500: "#825b88", 600: "#68456d", 700: "#533756", 800: "#452f47", 900: "#39283a", 950: "#241727" },
        leaf: { 50: "#f5f7ee", 100: "#e9eed9", 200: "#d3deb5", 300: "#b4c987", 400: "#91ad5c", 500: "#728f40", 600: "#587232", 700: "#45582b", 800: "#394725", 900: "#303d22", 950: "#17200e" }
      },
      fontFamily: {
        sans: ["Avenir Next", "Avenir", "Segoe UI", "sans-serif"],
        display: ["Iowan Old Style", "Baskerville", "Times New Roman", "serif"]
      },
      boxShadow: { soft: "0 20px 60px -20px rgba(45, 31, 35, .18)" }
    }
  },
  plugins: []
};
export default config;
