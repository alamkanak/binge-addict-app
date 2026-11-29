module.exports = {
  content: ['./src/*.js'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f6ef', ink: '#14271e', muted: '#516259', rule: '#ccd5c9',
        leaf: '#176a4a', ticket: '#d6f4c2', mint: '#a9edb5', screen: '#132a20',
        night: '#101814', ivory: '#f4f6ed', mist: '#a9b8ac', edge: '#344239',
      },
      fontFamily: {
        display: ['Georgia', 'ui-serif', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        billboard: ['clamp(3.2rem, 6.3vw, 6.2rem)', { lineHeight: '0.98', letterSpacing: '-0.065em' }],
        heading: ['clamp(2.5rem, 5vw, 4.6rem)', { lineHeight: '1.04', letterSpacing: '-0.055em' }],
      },
      aspectRatio: { poster: '5 / 4' },
      maxWidth: { frame: '76rem' },
    },
  },
};
