/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      // hover:-translate-y-0.75 需要 3px 的间距刻度（默认 spacing 里没有 0.75）
      spacing: {
        0.75: '3px',
      },
      colors: {
        ink: '#0b1020',
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(0,0,0,.45)',
      },
    },
  },
  plugins: [],
}
