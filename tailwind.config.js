/** @type {import('tailwindcss').Config} */
// Tailwind supplies the reset and small layout utilities. The look of the site
// (palettes, type, components, motion) lives in styles/site.css.
export default {
  content: ['./index.html', './*.{ts,tsx}', './{components,pages}/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Newsreader Variable"', 'Georgia', 'serif'],
        sans: ['"Host Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        deep: 'var(--d)', paper: 'var(--l)', tint: 'var(--m)', pop: 'var(--p)', soft: 'var(--s)', line: 'var(--line)',
      },
    },
  },
  plugins: [],
};
