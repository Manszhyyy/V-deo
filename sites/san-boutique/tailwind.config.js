/** Tokens: paper / ink neutrals; each colourway brings its own bg / ink / giant colours as CSS variables */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { paper: '#f6f2ec', ink: '#1a1714', smoke: '#6b6862' },
    fontFamily: { display: ['"Playfair Display Variable"', 'Georgia', 'system-ui', 'sans-serif'], sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 30px 80px -30px rgba(0,0,0,.45)' },
  } },
  plugins: [],
};
