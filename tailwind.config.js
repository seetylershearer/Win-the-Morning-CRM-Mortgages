/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brightBlue: '#4356FF',
        deepBlue: '#1c36b0',
        charcoalGray: '#414042',
        warmGray: '#A6A1A1',
        eggshellGray: '#E8E7E7',
        freshWhite: '#FFFFFF',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};