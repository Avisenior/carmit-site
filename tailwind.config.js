/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F5F2',
        charcoal: '#3E3E40',
        ink: '#2B2B2D',
        brand: {
          DEFAULT: '#E8813C',
          dark: '#D96F28',
          light: '#F5B98C',
          faint: '#FBEFE4',
        },
        silver: '#C9C9CC',
      },
      fontFamily: {
        heebo: ['Heebo', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 60px -20px rgba(62, 62, 64, 0.25)',
        pop: '0 30px 80px -25px rgba(62, 62, 64, 0.35)',
      },
    },
  },
  plugins: [],
}
