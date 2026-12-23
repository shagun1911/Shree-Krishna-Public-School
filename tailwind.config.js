/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem' },
      screens: { '2xl': '1240px' },
    },
    extend: {
      colors: {
        // Deep royal navy taken from the school crest
        ink: {
          50: '#f2f5fb',
          100: '#e3e9f5',
          200: '#c3cfe8',
          300: '#94a8d3',
          400: '#5f79b6',
          500: '#3d5a9c',
          600: '#2c4682',
          700: '#22376a',
          800: '#1a2b55',
          900: '#121f40',
          950: '#0b142b',
        },
        // Antique gold for accents and hairlines
        gold: {
          50: '#fbf7ec',
          100: '#f5ecd2',
          200: '#ebd8a4',
          300: '#dfc074',
          400: '#d2a84f',
          500: '#bf8f34',
          600: '#a07228',
          700: '#7f5822',
        },
        ivory: '#faf7f0',
        paper: '#fffdf8',
        sand: '#f3eee3',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18,31,64,.04), 0 8px 24px -12px rgba(18,31,64,.12)',
        lift: '0 2px 4px rgba(18,31,64,.04), 0 24px 48px -20px rgba(18,31,64,.25)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'none' } },
        'dd-in': { from: { opacity: 0, transform: 'translateY(-4px) scale(.98)' }, to: { opacity: 1, transform: 'none' } },
        'dd-fade': { from: { opacity: 0 }, to: { opacity: 1 } },
        'dd-sheet': { from: { transform: 'translateY(100%)' }, to: { transform: 'none' } },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        'fade-up': 'fade-up .8s cubic-bezier(.2,.7,.2,1) both',
        'dd-in': 'dd-in .14s ease-out both',
        'dd-fade': 'dd-fade .2s ease-out both',
        'dd-sheet': 'dd-sheet .28s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  plugins: [],
};
