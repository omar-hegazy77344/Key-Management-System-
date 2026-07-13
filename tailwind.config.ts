import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        amber: {
          DEFAULT: "#F5A623",
          deep: "#D88A0E",
          soft: "#FFB84D",
          pale: "rgba(245,166,35,0.10)",
          tint: "#FFF8EC",
        },
        navy: {
          DEFAULT: "#1E2547",
          soft: "rgba(30,37,71,0.60)",
          mute: "rgba(30,37,71,0.38)",
          faint: "rgba(30,37,71,0.14)",
        },
        bg: {
          DEFAULT: "#F7F7F4",
          subtle: "#EFEFEB",
        },
        card: {
          DEFAULT: "#FFFFFF",
          tint: "#FBFBF8",
        },
        line: {
          DEFAULT: "rgba(30,37,71,0.08)",
          strong: "rgba(30,37,71,0.14)",
        },
        good: {
          DEFAULT: "#15803D",
          tint: "#F0FDF4",
          soft: "rgba(21,128,61,0.10)",
        },
        bad: {
          DEFAULT: "#DC2626",
          tint: "#FEF2F2",
          soft: "rgba(220,38,38,0.10)",
        },
        violet: {
          DEFAULT: "#7C3AED",
          tint: "#F5F3FF",
          soft: "rgba(124,58,237,0.10)",
        },
        orange: {
          DEFAULT: "#EA580C",
          tint: "#FFF7ED",
          soft: "rgba(234,88,12,0.10)",
        },
      },
      fontFamily: {
        head: ["var(--font-head)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        pill: "999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(30,37,71,0.04), 0 1px 4px rgba(30,37,71,0.05)",
        md: "0 2px 8px rgba(30,37,71,0.04), 0 4px 20px rgba(30,37,71,0.05)",
        lg: "0 4px 16px rgba(30,37,71,0.05), 0 8px 40px rgba(30,37,71,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
