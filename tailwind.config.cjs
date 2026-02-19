/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          dark: '#141414'
        }
      },
      boxShadow: {
        'poster-hover': '0 0 30px rgba(0, 0, 0, 0.85)'
      }
    }
  },
  plugins: []
};

