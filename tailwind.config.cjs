module.exports = {
  content: ['./src/*.js'],
  theme: {
    extend: {
      colors: {
        cinema: '#091814', bezel: '#151819', sage: '#dce9db', linen: '#eee2d3',
        forest: '#1b332b', umber: '#342d27', fog: '#c7d7cc', paper: '#f6f6ef', ink: '#14271e', muted: '#516259', rule: '#ccd5c9',
        leaf: '#176a4a', ticket: '#d6f4c2', mint: '#a9edb5', screen: '#132a20',
        night: '#101814', ivory: '#f4f6ed', mist: '#a9b8ac', edge: '#344239',
      },
      fontFamily: {
        display: ['Georgia', 'ui-serif', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(3.15rem, 5.8vw, 5.65rem)', { lineHeight: '0.99', letterSpacing: '-0.062em' }],
        section: ['clamp(2.45rem, 4vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.055em' }],
        card: ['clamp(1.75rem, 2.7vw, 2.75rem)', { lineHeight: '1.08', letterSpacing: '-0.045em' }],
        heading: ['clamp(2.5rem, 5vw, 4.6rem)', { lineHeight: '1.04', letterSpacing: '-0.055em' }],
      },
      aspectRatio: { stage: '1 / 1' },
      gridTemplateColumns: { hero: '0.98fr 1.02fr' },
      maxWidth: { frame: '82rem', stage: '39rem', readable: '33rem' },
      width: { 'mobile-front': '59%', 'mobile-back': '47%', front: '49%', back: '42%', island: '23%', feature: 'min(70%, 18rem)' },
      height: { island: '2%', feature: 'clamp(18rem, 29vw, 24rem)' },
      inset: { 'mobile-front': '4%', 'mobile-back': '2%', front: '10%', back: '5%', island: '2.7%' },
      padding: { device: '1.9%' },
      borderRadius: { device: '16% / 7.5%', glass: '14% / 6.5%' },
      boxShadow: { device: '0 1.5rem 2.5rem -1rem rgb(5 10 8 / 48%), inset 0 0 0 2px rgb(202 210 204 / 55%)' },
    },
  },
};
