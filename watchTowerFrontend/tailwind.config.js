/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15171a',
        steel: '#4f646f',
        signal: '#f4b740',
        danger: '#d94d3f',
        safe: '#2f9d73',
        panel: '#f6f8f9'
      },
      boxShadow: {
        soft: '0 18px 50px rgba(21, 23, 26, 0.08)'
      }
    }
  },
  plugins: []
};
