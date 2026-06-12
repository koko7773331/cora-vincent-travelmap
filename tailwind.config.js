/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#fbf2e4',
        parchment: '#f5e4cc',
        terracotta: '#d46a3a',
        rosewood: '#793f38',
        night: '#33251f',
        ocean: '#4267b2',
        lilac: '#7f5aa6',
      },
      boxShadow: {
        soft: '0 18px 55px rgba(83, 50, 35, 0.13)',
      },
    },
  },
  plugins: [],
};
