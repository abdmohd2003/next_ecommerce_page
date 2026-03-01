import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#fef7ee",
          100: "#fdedd6",
          200: "#f9d7ad",
          300: "#f4b978",
          400: "#ee9242",
          500: "#ea751e",
          600: "#db5b14",
          700: "#b54412",
          800: "#903717",
          900: "#742f16",
          950: "#3f1609",
        },
        slate: {
          850: "#172033",
          950: "#0c1222",
        },
      },
      boxShadow: {
        "card": "0 4px 24px -4px rgba(0,0,0,0.08), 0 8px 16px -6px rgba(0,0,0,0.04)",
        "card-hover": "0 20px 40px -12px rgba(0,0,0,0.12), 0 8px 16px -6px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
