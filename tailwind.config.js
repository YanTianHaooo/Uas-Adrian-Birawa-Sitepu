/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: '#0B1F17',
          900: '#0F2A1F',
          800: '#163A29',
        },
        chalk: '#F4F2EA',
        flare: '#FF5A36',
        flareDark: '#D8451F',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
