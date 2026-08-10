module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface: '#161616',
        surfaceMuted: '#111111',
        surfaceSoft: '#161616',
        text: '#F5F5F0',
        textMuted: '#A1A1A1',
        primary: '#FF6B35',
        primarySoft: '#2D180F',
        accent: '#FF7A45',
        success: '#22C55E',
        border: '#252525'
      },
      boxShadow: {
        premium: '0 28px 90px rgba(0,0,0,0.35)',
        panel: '0 24px 60px rgba(0,0,0,0.24)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Iowan Old Style', 'Baskerville', 'Times New Roman', 'serif']
      },
      letterSpacing: {
        tighter: '-0.03em',
        wide: '0.18em'
      },
      transitionTimingFunction: {
        refined: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      backgroundImage: {
        'warm-radial': 'radial-gradient(circle at 78% 12%, rgba(255, 107, 53, 0.08), transparent 25%), radial-gradient(circle at 15% 85%, rgba(255, 255, 255, 0.035), transparent 26%)'
      }
    }
  },
  plugins: []
};
