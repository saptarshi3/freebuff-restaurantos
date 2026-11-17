/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF6F1",
          100: "#DCEEE3",
          200: "#B9DCC8",
          500: "#2E8B62",
          600: "#1F7A52",
          700: "#166B4A",
          800: "#12523A",
          900: "#0F3D2C",
          hero: "#123528",
        },
        ink: {
          900: "#111827",
          700: "#374151",
          500: "#6B7280",
          400: "#9CA3AF",
        },
        surface: "#F6F7F6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.04)",
      },
    },
  },
  plugins: [],
};
