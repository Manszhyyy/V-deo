/** Design tokens — dark luxury: ink backgrounds, bone text, gold accents; display serif + clean sans */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0b0907', 900: '#120f0c', 850: '#17130f', 800: '#1e1914', 700: '#2b231c', 600: '#3a3027' },
        bone: { 50: '#f6f0e7', 100: '#ece3d6', 200: '#d8ccbb', 300: '#b9ad9c', 400: '#958a7b' },
        gold: { 200: '#f0d9ae', 300: '#e3c38c', 400: '#d1aa6a', 500: '#b68f4f', 600: '#94723c' },
        sage: { 500: '#8fa88a' },
      },
      fontFamily: { display: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 30px 80px -30px rgba(0,0,0,.8)', glow: '0 0 0 1px rgba(209,170,106,.25), 0 20px 50px -20px rgba(209,170,106,.35)' },
    },
  },
  plugins: [],
};
