/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  theme: {
    extend: {
      // mirrors the CSS variables in src/styles/globals.css
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        red: {
          DEFAULT: 'rgb(var(--red) / <alpha-value>)',
          deep: 'rgb(var(--red-deep) / <alpha-value>)',
        },
        mute: 'rgb(var(--mute) / <alpha-value>)',
        white: 'rgb(var(--white) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Didot', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'Snell Roundhand', 'cursive'],
        label: ['var(--font-label)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.14em' },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        rise: { from: { transform: 'translateY(105%)' }, to: { transform: 'none' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        rise: 'rise .9s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  plugins: [],
};
