import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0b1220',
          900: '#121a2b',
          800: '#1c2740',
          700: '#2a3654',
        },
        mist: {
          50: '#f3f6fa',
          100: '#e7edf5',
          200: '#d5dee9',
        },
        signal: {
          500: '#e86a17',
          600: '#d4550a',
          700: '#b34408',
        },
      },
      boxShadow: {
        soft: '0 18px 50px -28px rgba(18, 26, 43, 0.35)',
      },
      backgroundImage: {
        atmosphere:
          'radial-gradient(1100px 560px at 8% -12%, rgba(232, 106, 23, 0.14), transparent 55%), radial-gradient(900px 480px at 92% 8%, rgba(28, 39, 64, 0.1), transparent 52%), linear-gradient(180deg, #f3f6fa 0%, #eef2f7 45%, #e8edf4 100%)',
        'hero-veil':
          'linear-gradient(105deg, rgba(11, 18, 32, 0.82) 0%, rgba(11, 18, 32, 0.5) 42%, rgba(11, 18, 32, 0.22) 70%, rgba(11, 18, 32, 0.4) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
      },
    },
  },
  plugins: [typography],
}
