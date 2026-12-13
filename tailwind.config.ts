import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#B3202E",
        secondary: "#2E7D4F",
        accent: "#E5AE35",
        background: "#FFFAF2",
      },
      fontFamily: {
        sans: [
          "ui-rounded",
          '"SF Pro Rounded"',
          "system-ui",
          "-apple-system",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgb(15 23 42 / 0.06), 0 4px 12px rgb(15 23 42 / 0.06)",
      },
      keyframes: {
        "photo-in": {
          "0%": { opacity: "0", transform: "scale(0.6) rotate(-6deg)" },
          "65%": { opacity: "1", transform: "scale(1.06) rotate(1deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(0)" },
        },
        "panel-in": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "photo-in": "photo-in 450ms ease-out",
        "panel-in": "panel-in 220ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
