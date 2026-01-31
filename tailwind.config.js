/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C25FF',
          dark: '#4b1a69',
          light: '#CBC6FF',
        },
        bg: '#F7F8F9',
        text: {
          dark: '#1D2226',
          grey: '#9b9b9b',
          lightGrey: '#cfcfcf',
        },
        error: '#ff0000',
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
      },
      boxShadow: {
        'mobile': '0 0 20px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
}
