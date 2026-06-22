import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101820",
        paper: "#f7f5ef",
        brand: "#0f766e",
        coral: "#e26d5c"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 24, 32, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
