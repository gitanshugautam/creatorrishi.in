export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], body: ['"Instrument Sans"', 'sans-serif'] },
      colors: { night: '#0b0d16', ink: '#f4efe8', mute: '#a19c93', accent: '#ff8a1f' }
    }
  },
  plugins: []
}
