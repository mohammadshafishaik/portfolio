/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#040406',
        graphite: '#0A0C10',
        cobalt: '#2D6BFF',
        platinum: '#F2F4F8',
      },
      fontFamily: {
        syne: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
