/** @type {import('tailwindcss').Config} */
// Clinical Botanical design system.
// Re-brand (2026): the former "Petal Wash" rose/peony palette is retired. The
// practice now shares a botanical-green DNA with the dermatology sibling site,
// pitched DEEPER and more clinical for surgery — healing + trustworthy, never
// spa-pastel. Warm bone paper, charcoal-green ink, a botanical-teal primary
// (the grounding colour: every CTA, link and accent), and a brass dignity
// accent. `rose` is retained as an ALIAS to `teal` so the wider codebase flips
// off pink to the grounding colour in a single move, with no per-file churn.
// Tokens stay in sync with the CSS custom properties in index.css.

// Botanical teal — deep eucalyptus/pine. Primary + grounding colour.
const teal = {
  50: '#EEF4F0',
  100: '#D6E8DD',
  200: '#ABD0BE',
  300: '#79B199', // decorative / borders only (soft — not for text on light)
  400: '#4C8E76',
  500: '#2B6F57', // primary CTA fill — white text passes AA (~4.9:1)
  600: '#215A48', // link/eyebrow text on bone — AA
  700: '#194435', // deep accent, section marks
  800: '#123127',
  900: '#0C221A',
};

export default {
  content: [
    './index.html',
    './*.{ts,tsx}',
    './{components,pages,content}/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Commissioner', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // De-costumed: the label system now uses the humanist body sans, not a
        // typewriter mono. `mono` is remapped so every legacy `font-mono` label
        // across the site warms up in one move (tabular-nums still align).
        mono: ['Commissioner', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm bone canvas — an off-white, never pure #FFF (reads premium/clinical).
        paper: {
          50: '#FBF8F1', // card alt
          100: '#F4F1E6', // primary surface — warm bone
          200: '#EAE3D4', // soft panel (testimonials, quiet sections)
          300: '#DBD2C1', // hairline / divider
          400: '#BEB29C', // deeper neutral
        },
        // Charcoal-green ink — warm, authoritative, faintly cool. Not navy, not plum.
        ink: {
          300: '#949B92',
          500: '#5E675F',
          700: '#33413B',
          900: '#182420', // body text
        },
        teal, // botanical-teal primary (grounding colour)
        rose: teal, // alias — legacy `rose-*` usages now render as the grounding teal
        // Brass — warm dignity accent (thin rules, marks, small flourishes). Non-pink warmth.
        brass: {
          300: '#D8C39A',
          400: '#C2A468',
          500: '#A9855A',
          600: '#8A6C46',
        },
        // Neutralised (were violet/cream) so any stray reference stays on-brand.
        peony: { 50: '#EEF2F1', 100: '#DBE4E1', 300: '#9DB3AC', 600: '#4B6B62' },
        cream: { 100: '#FBF3E4' },
        // Cherry — emergency only.
        signal: '#C2342B',
      },
      letterSpacing: {
        label: '0.09em',
        tightest: '-0.045em',
        tighter: '-0.025em',
        tight: '-0.015em',
      },
      maxWidth: {
        prose: '62ch',
        'column-sm': '36rem',
      },
      keyframes: {
        drawHorizontal: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left center' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left center' },
        },
        drawVertical: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top center' },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'top center' },
        },
        fadeLabel: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'draw-h': 'drawHorizontal 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'draw-v': 'drawVertical 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'fade-label': 'fadeLabel 0.6s ease-out both',
        marquee: 'marquee 48s linear infinite',
      },
    },
  },
  plugins: [],
};
