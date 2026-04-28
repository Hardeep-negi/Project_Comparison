/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1020",
        aurora: "#6d28d9",
        coral: "#ff6b6b",
        mist: "#f8f9ff",
        neon: "#6ee7b7",
      },
      fontFamily: {
        sans: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Clash Display", "Sora", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(11, 16, 32, 0.12)",
        glow: "0 24px 80px rgba(109, 40, 217, 0.26)",
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top left, rgba(109, 40, 217, 0.3), transparent 35%), radial-gradient(circle at top right, rgba(255, 107, 107, 0.22), transparent 28%), linear-gradient(180deg, #f8f9ff 0%, #eef2ff 100%)",
      },
    },
  },
  plugins: [],
};
