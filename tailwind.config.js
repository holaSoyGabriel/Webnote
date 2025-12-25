/**
 * @format
 * @type {import('tailwindcss').Config}
 */

import scrollbar from "tailwind-scrollbar";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { textShadow: "0 0 6px rgba(99,102,241,0.8)" },
          "50%": { textShadow: "0 0 12px rgba(99,102,241,1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out",
        pulseGlow: "pulseGlow 2s infinite ease-in-out",
      },
    },
  },
  plugins: [
    scrollbar({ nocompatible: true }) // ✅ Scrollbar minimalista y moderno
  ],
};
