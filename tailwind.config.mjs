/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./lib/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        alabaster: "#F5F7FA",
        surface: "#EBF0F7",
        ink: "#0A1628",
        navy: "#0F2547",
        muted: "#475569",
        subtle: "#64748B",
        accent: "#1D4ED8",
        sky: "#0284C7",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["'DM Sans Variable'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "monospace"],
      },
      backgroundImage: {
        "radial-soft":
          "radial-gradient(ellipse at top, rgba(29, 78, 216, 0.08) 0%, rgba(2, 132, 199, 0.03) 45%, transparent 72%)",
      },
    },
  },
  plugins: [],
};

export default config;
