/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#e6eef2',
          100: '#cce0e6',
          200: '#99c1cc',
          300: '#66a2b3',
          400: '#338399',
          500: '#05587B', // Lighter tech blue
          600: '#044a69',
          700: '#033b56',
          800: '#02293e',
          900: '#011235', // Dark deep blue
          950: '#010c22',
        },
        dark: {
          bg: '#010c22', // Darker than #011235
          surface: '#011235', // Using the primary deep blue as surface
          border: '#05587B' // Using the secondary color for borders
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
