import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        muted: "#667085",
        line: "#D8DEE9",
        canvas: "#F6F8FB",
        brand: {
          blue: "#2563EB",
          indigo: "#4F46E5",
          emerald: "#059669",
          navy: "#111827",
        },
      },
      boxShadow: {
        soft: "0 20px 55px rgba(23, 32, 51, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;

