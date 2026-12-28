/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101827',
          deep: '#0B111D',
          soft: '#162033',
        },
        'deep-blue': {
          DEFAULT: '#202B46',
          light: '#293657',
        },
        lavender: {
          DEFAULT: '#A5B4FC',
          bright: '#C7D2FE',
        },
        cloud: '#F1F5F9',
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderColor: {
        rule: 'rgba(165, 180, 252, 0.16)',
        'rule-strong': 'rgba(165, 180, 252, 0.34)',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
