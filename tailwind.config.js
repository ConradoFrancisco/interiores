/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mqm-red': '#63262C', // Borravino
        'mqm-light': '#F9F8F6', // Off-white
      },
      fontFamily: {
        'sans': ['"Montserrat"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
