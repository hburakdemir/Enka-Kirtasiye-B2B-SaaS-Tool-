/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Syne'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f5f5f3",
          100: "#e8e8e4",
          200: "#d1d1cb",
          300: "#b0b0a6",
          400: "#888880",
          500: "#6b6b62",
          600: "#555550",
          700: "#44443f",
          800: "#2e2e2b",
          900: "#1a1a18",
          950: "#0d0d0c",
        },
        accent: {
          50: "#fdf4f0",
          100: "#fce4d4",
          200: "#f9c5a3",
          300: "#f59e6b",
          400: "#f07235",
          500: "#e85520",
          600: "#c83d10",
          700: "#a62e0f",
          800: "#882813",
          900: "#712515",
        },
        jade: {
          50: "#edfaf3",
          100: "#d3f2e3",
          200: "#a9e4c8",
          300: "#71d0a7",
          400: "#3ab583",
          500: "#1c9b6a",
          600: "#117d55",
          700: "#0e6445",
          800: "#0d5039",
          900: "#0b422f",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      animation: {
        "fade-in": "fadeIn .3s ease-in-out",
        "slide-up": "slideUp .4s ease-out",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
