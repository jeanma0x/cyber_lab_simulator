/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0e1a',
          cyan: '#00d4ff',
          red: '#ff3366',
          green: '#00ff88',
          orange: '#ff8c00',
          yellow: '#ffd700',
        },
      },
      fontFamily: {
        terminal: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
