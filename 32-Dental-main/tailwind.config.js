/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eyeTeal: {
          50: '#f0f7f9',
          100: '#dbeff3',
          200: '#bcdde4',
          300: '#8ec2cf',
          400: '#5ba0b2',
          500: '#408497',
          600: '#386d7e',
          700: '#325968',
          800: '#2f4b57',
          900: '#0c5366', // Deep corporate teal
          950: '#064e5c', // Deep shadow teal
        },
        eyeGold: {
          50: '#fbf9f4',
          100: '#f4ebd8',
          200: '#e7d3b0',
          300: '#d7b781',
          400: '#c7964d',
          500: '#b8860b', // Accent gold
          600: '#a37128',
          700: '#885820',
          800: '#71481f',
          900: '#5e3c1d',
        }
      }
    },
  },
  plugins: [],
}

