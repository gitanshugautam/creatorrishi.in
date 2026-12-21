const v = (n) => `rgb(var(--${n}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], body: ['"Instrument Sans"', 'sans-serif'] },
      colors: { bg: v('bg'), card: v('card'), ink: v('ink'), mute: v('mute'), accent: v('accent') }
    }
  },
  plugins: []
}
