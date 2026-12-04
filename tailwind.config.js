/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm neutral canvas
        cream: {
          50: "#FFFCF9",
          100: "#FAF5EF",
          200: "#F4EBE1",
          300: "#EDDFD2",
        },
        // Text / dark surfaces
        ink: {
          950: "#171210",
          900: "#241C17",
          800: "#3B312A",
          700: "#554A42",
          600: "#6B5F57",
          500: "#857971",
          400: "#A79C94",
          300: "#CBC2BA",
        },
        // Existing brand accent, retuned to a warm orange
        brand: {
          50: "#FFF5EE",
          100: "#FFE8D9",
          200: "#FFD2B5",
          300: "#FFB58C",
          400: "#FF9463",
          500: "#F97316",
          600: "#E85D04",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
          hero: "#241C17",
        },
        coral: {
          50: "#FFF1F2",
          100: "#FFE1E5",
          200: "#FFC7D0",
          400: "#FB7185",
          500: "#F4657A",
          600: "#E4485F",
        },
        mint: {
          50: "#EFFAF3",
          100: "#DCF3E4",
          500: "#2F9E6E",
          700: "#14724D",
        },
        line: "#EFE6DC",
        surface: "#FAF5EF",
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(36,28,23,0.04), 0 10px 30px -22px rgba(36,28,23,0.25)",
        pop: "0 24px 60px -24px rgba(36,28,23,0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
