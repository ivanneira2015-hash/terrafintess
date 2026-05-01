import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0c0c0c",
        "bg-elevated": "#141414",
        surface: "#1a1a1a",
        "surface-hover": "#222222",
        primary: "#c4a35a",
        "primary-light": "#d4b76a",
        accent: "#8b9a6d",
        "accent-light": "#a3b585",
        "text-main": "#f5f5f5",
        "text-secondary": "#a0a0a0",
        "text-muted": "#666666",
        border: "rgba(255,255,255,0.06)",
        success: "#7c9a6d",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
