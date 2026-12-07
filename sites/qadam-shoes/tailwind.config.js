/** Tokens: paper / ink neutrals; each colourway brings its own bg / ink / giant colours as CSS variables */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { paper: '#f4f1ea', ink: '#111111', smoke: '#6b6862' },
    fontFamily: { display: ['"Unbounded Variable"', 'system-ui', 'sans-serif'], sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 30px 80px -30px rgba(0,0,0,.45)' },
  } },
  plugins: [],
};
