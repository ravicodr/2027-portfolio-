/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fdf1e8',
        blush: '#f6c9c4',
        rose: '#f0a9a6',
        ink: '#1f1b3b',
        teal: '#3aa6a0',
        orange: '#f08a4b',
        plum: '#7a4ea0',
        muted: '#6b6480',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
