/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        charcoal: '#171717',
        gold: '#D9A441',
        goldDeep: '#B77A24',
        silver: '#C5C8CC',
        mist: '#F5F5F5',
      },
      fontFamily: {
        display: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '84rem',
      },
      boxShadow: {
        card: '0 24px 60px -30px rgba(8, 8, 8, 0.35)',
        cardHover: '0 34px 80px -30px rgba(8, 8, 8, 0.45)',
        gold: '0 18px 45px -20px rgba(217, 164, 65, 0.55)',
      },
      letterSpacing: {
        wider2: '0.18em',
        wider3: '0.28em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slow-zoom': 'slow-zoom 18s ease-out both',
      },
    },
  },
  plugins: [],
}
