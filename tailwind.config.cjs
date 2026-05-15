module.exports = {
  mode: 'jit',
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cPrimary: '#050607',
        cSecondary: '#0b0f14',
        cTertiary: '#00ff7b',
        cQuaternary: '#00b85a',
        // Service status colors
        cServiceUp: '#7dfc74',
        cServiceCorrupt: '#5191ff',
        cServiceMumble: '#ff9114',
        cServiceDown: '#ff5b5b',
        cServiceCheckFailed: '#ffff00',
        cServiceOffline: '#fa83fc',
      },
      fontFamily: {
        Jost: ['Jost', 'sans-serif'],
        Bungee: ['Bungee Inline', 'sans-serif'],
        Belanosima: ['Belanosima', 'sans-serif'],
      },
    },
  },
  plugins: [require('daisyui')],
};
