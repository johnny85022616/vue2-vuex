/** @type {import('tailwindcss').Config} */

// 1. 用顏色本身命名，集中管理色碼
const palette = {
  'charcoal':   '#0f0e0c',
  'ivory':      '#faf8f4',
  'dark-gold':  '#b8860b',
  'light-gold': '#d4a843',
  'warm-gray':  '#6b6560',
  'warm-beige': '#e8e3db',
}

export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        ...palette,
        ink:          palette['charcoal'],
        cream:        palette['ivory'],
        gold:         palette['dark-gold'],
        'gold-light': palette['light-gold'],
        muted:        palette['warm-gray'],
        border:       palette['warm-beige'],
      },
    },
  },
  plugins: [],
}
