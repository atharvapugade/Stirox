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
        alabaster: "#F6F8FB",
        surface: "#EEF2F7",
        ink: "#0B0E14",
        muted: "#4B5565",
        subtle: "#788292",
        accent: "#2563EB",
        line: "#E4E8F0",
      },
      fontFamily: {
        sans: ["'DM Sans Variable'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "monospace"],
      },
      backgroundImage: {
        "radial-soft":
          "radial-gradient(ellipse at top, rgba(37, 99, 235, 0.06) 0%, rgba(11, 14, 20, 0.02) 45%, transparent 72%)",
      },
    },
  },
  plugins: [],
};

export default config;
