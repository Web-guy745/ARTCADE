/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burnt: '#E66A2C',
        cream: '#FAF7F2',
        charcoal: '#1F1F1F',
        sage: '#8AA66A',
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(31, 31, 31, 0.06)',
        cardHover: '0 8px 32px rgba(31, 31, 31, 0.10)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        popIn: {
          '0%': { opacity: 0, transform: 'scale(0.85)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out',
        popIn: 'popIn 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
