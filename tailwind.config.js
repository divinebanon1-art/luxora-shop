/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#d7c8b6',
        ink: '#121212',
        mist: '#f6f4ef',
        stone: '#e7e1d8',
        taupe: '#8e7f70',
      },
      boxShadow: {
        card: '0 24px 60px -24px rgba(18, 18, 18, 0.24)',
        soft: '0 14px 40px -26px rgba(18, 18, 18, 0.22)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top, rgba(215, 200, 182, 0.55), transparent 40%), linear-gradient(135deg, #faf7f2 0%, #f1ece4 45%, #ffffff 100%)',
      },
      fontFamily: {
        sans: ['"Segoe UI"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['"Iowan Old Style"', '"Palatino Linotype"', 'serif'],
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
