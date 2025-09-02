/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8',
        light: '#f1f1f1',
      },
      fontFamily: {
        franklin: ['FranklinGothicMedium', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

