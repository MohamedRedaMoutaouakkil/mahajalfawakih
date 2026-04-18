/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        black: '#0A0505',
        surface: '#150A0A',
        burgundy: '#6B1E1E',
        deep: '#3D0000',
        gold: '#C9922A',
        terracotta: '#C0542A',
        cream: '#FAF3E0',
        muted: '#9A8070',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
