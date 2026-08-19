/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          50: "#f1f9f4",
          100: "#e6f3ea",
          200: "#c2e3ce",
          300: "#9dd3b2",
          400: "#79c396",
          500: "#54b37a",
          600: "#2fa35e",
          700: "#0f7632",
          800: "#0c5c27",
          900: "#09421c",
        },
      },
    },
  },
  plugins: [],
}