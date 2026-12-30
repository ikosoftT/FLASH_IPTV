import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0c0e",
        midnight: "#111214",
        graphite: "#1b1c20",
        champagne: "#ededed",
        platinum: "#e0e0e4",
        electric: "#b4b4bb",
        aura: "#99999f",
        field: "#b4b4bb",
      },
      fontFamily: {
        sans: [
          "Arial",
          "Helvetica",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
