/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ninja: {
          dark: "#0B0E17",
          navy: "#111527",
          orange: "#F26522",
          orangeHover: "#D9540F",
          teal: "#7FE7E0",
          gray: "#8A8FA3",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
