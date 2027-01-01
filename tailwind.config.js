/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        night: 'rgb(var(--night) / <alpha-value>)',
        coal: 'rgb(var(--coal) / <alpha-value>)',
        ash: 'rgb(var(--ash) / <alpha-value>)',
        steel: 'rgb(var(--steel) / <alpha-value>)',
        fog: 'rgb(var(--fog) / <alpha-value>)',
        blood: 'rgb(var(--blood) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
