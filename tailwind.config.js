/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', '"Sofia Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f7f7fb',
          100: '#e6e6f0',
          200: '#cfd0dc',
          300: '#afb2c4',
          400: '#8a8da8',
          500: '#6d708f',
          600: '#555776',
          700: '#44455d',
          800: '#313344',
          900: '#1f1f2d',
          950: '#141422',
        },
        gold: '#f6c26b',
        midnight: '#0b1021',
        alabaster: '#f8f7f4',
      },
      boxShadow: {
        glass: '0 18px 50px -24px rgba(10,16,40,0.45)',
        card: '0 12px 30px -18px rgba(15,23,42,0.35)',
        soft: '0 1px 2px rgba(0,0,0,0.08), 0 12px 28px -18px rgba(0,0,0,0.25)',
      },
      backgroundImage: {
        'grain-gradient':
          'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(248,247,244,0.9)), radial-gradient(circle at 20% 20%, rgba(246,194,107,0.15), transparent 30%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.18), transparent 25%), radial-gradient(circle at 0% 70%, rgba(14,165,233,0.16), transparent 30%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

