/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'monospace'],
        typewriter: ['"Special Elite"', '"IBM Plex Mono"', 'monospace'],
        stamp: ['"Oswald"', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      colors: {
        desk: '#0D1014',
        kraft: {
          light: '#C4A478',
          DEFAULT: '#B9976B',
          dark: '#9E7D52',
          deep: '#7E613C',
        },
        paper: {
          light: '#F3F0E6',
          DEFAULT: '#EFECE1',
          aged: '#E6E0D0',
        },
        stamp: {
          red: '#8B2626',
          ink: '#1E1E1E',
        },
        gunmetal: '#222426',
        amberGlow: '#E5C185',
      },
    },
  },
  plugins: [],
};
