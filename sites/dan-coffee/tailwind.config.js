/** Design tokens: cream / espresso / latte + sage accent; display serif + clean sans */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#fdfaf5', 100: '#f8f1e6', 200: '#efe3d0', 300: '#e2cfb2' },
        latte: { 400: '#c9a27a', 500: '#b5875c', 600: '#9a6d44' },
        espresso: { 700: '#5a3b26', 800: '#3d2718', 900: '#24170e' },
        sage: { 400: '#9fb59a', 500: '#7f9a7a', 600: '#62805e' },
      },
      fontFamily: { display: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 24px 60px -24px rgba(61,39,24,.35)', card: '0 10px 30px -12px rgba(61,39,24,.25)' },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
