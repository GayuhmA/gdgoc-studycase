/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        secondarycolor1: '#23856D',
        primary: '#23A6F0',
        textcolor: '#252B42',
        secondtext: '#737373',
        lightgray : '#FAFAFA',
        neutral: '#E0E0E0',
        primary2: '#DBECFF',
        button: '#007AFF',
        lightgray2: 'ECECEC',
        muted: '#BDBDBD',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}