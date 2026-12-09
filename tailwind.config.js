import plugin from 'tailwindcss/plugin'

/**
 * Adzana design tokens.
 * Colours are defined once, here. The plugin below also emits them as CSS
 * variables (--blue-500, --ink-900 ...) so the component styles in
 * src/styles/*.css and Tailwind utilities (bg-blue-500, text-ink-900) stay in sync.
 */
const palette = {
  ink: { 700: '#16275E', 800: '#0E1A42', 900: '#080F2B', 950: '#050A1C' },
  mist: { 50: '#F6F8FD', 100: '#EDF1FA', 200: '#DCE4F2' },
  slate: { 400: '#8490AD', 500: '#5F6B89', 600: '#475373', 800: '#1B2650' },
  // Blue is sampled from the Adzana logo (#71B7FF)
  blue: { 300: '#A9D4FF', 400: '#71B7FF', 500: '#3E94F4', 600: '#1F72D6' },
  violet: { 300: '#C3B6FF', 400: '#A18BFF', 500: '#7C5CF4', 600: '#5B3FD6' },
  coral: { 300: '#FFB3BB', 400: '#FF7D8A', 500: '#F5475B', 600: '#D92B41' },
  mint: { 300: '#9DEACD', 400: '#47D7A3', 500: '#1FB584', 600: '#0B7352' },
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}', './src/styles/**/*.css'],
  theme: {
    extend: {
      colors: palette,
      fontFamily: {
        sans: ['"Sora Variable"', 'Sora', '"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: { sm2: '12px', md2: '18px', lg2: '26px', xl2: '32px' },
      maxWidth: { wrap: '1200px' },
      backgroundImage: {
        spectrum: 'linear-gradient(100deg,#47D7A3 0%,#71B7FF 33%,#7C5CF4 67%,#F5475B 100%)',
        'g-digital': 'linear-gradient(140deg,#1F72D6 0%,#5B3FD6 100%)',
        'g-training': 'linear-gradient(140deg,#5B3FD6 0%,#D92B41 100%)',
        'g-research': 'linear-gradient(140deg,#0B7352 0%,#1F72D6 100%)',
      },
      transitionTimingFunction: { adzana: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      const vars = {}
      for (const [name, shades] of Object.entries(palette)) {
        for (const [shade, hex] of Object.entries(shades)) vars[`--${name}-${shade}`] = hex
      }
      addBase({ ':root': vars })
    }),
  ],
}
