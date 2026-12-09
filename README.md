# Adzana Healthcare website

React 18 + Vite + Tailwind CSS 3.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

Node 18 or newer.

## Deploy

The site uses clean URLs (`/about`, `/research`), so the host must serve `index.html` for every path.
Both common cases are already configured:

Build command `npm run build`, output directory `dist`.

## Where things live

```
src/
  main.jsx                 entry (BrowserRouter, Sora font, styles)
  App.jsx                  route table
  config/site.js           email, address, company name   <- edit contact details here
  data/projects.js         project cards and filters       <- SAMPLE content, replace
  components/              Layout, Header, Footer, CtaBand, Hero, LoopSection, ContactForm, Sprite (icons), ...
  pages/                   one file per route
  assets/images/           hero.jpg, bokeh.jpg             <- stand-in photography, replace
  styles/                  design system CSS, split by concern
tailwind.config.js         design tokens (colours, font, radii, gradients)
```

### Styling

- Brand colours are defined once in `tailwind.config.js`. A small plugin also emits them as CSS variables
  (`--blue-500`, `--ink-900` ...), so utilities such as `bg-blue-500` or `text-ink-900` and the CSS in `src/styles` always agree.
- The hero's moving background is `src/components/HeroBackdrop.jsx`: a small canvas of drifting nodes, connections and data packets, with
  no extra dependency. It pauses when off-screen or when the tab is hidden, and shows a still frame for visitors who prefer reduced motion.
  Tune colours, density and speed at the top of that file.
- The signature visuals (A-mark light fill, aurora, glass cards, slanted hero edges, the loop diagram) are hand-written CSS in
  `src/styles/*.css`, registered in Tailwind's `components` layer so utility classes can still override them. New UI can use
  Tailwind utilities directly.
- `tailwind.config.js` lists `src/styles/**/*.css` in `content` on purpose: it stops Tailwind removing component rules that only
  appear in CSS.
- The font is Sora (variable), self-hosted through `@fontsource-variable/sora`.

## Content still to be confirmed (all clearly marked on screen)

| Item                                                         | File                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Real projects (titles, summaries, partners, results)         | `src/data/projects.js`                                                         |
| Partner names and logos                                      | `src/components/LogoSlots.jsx`, `src/pages/Partners.jsx`, `src/pages/Home.jsx` |
| Leadership names, roles, photos                              | `src/pages/About.jsx`                                                          |
| Real photography to replace the generated stand-ins          | `src/assets/images/` (keep the file names, or edit `src/styles/photos.css`)    |
| Privacy policy and Terms text                                | `src/pages/Privacy.jsx`, `src/pages/Terms.jsx`                                 |
| Service and research copy is a draft for the owner to review | `src/pages/*.jsx`                                                              |

## Contact form

There is no backend yet. On submit, the form validates and opens the visitor's email app with the message ready to send to
`site.email`. When an API or form service is ready, replace `handleSend` in `src/components/ContactForm.jsx`.
