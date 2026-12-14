# Nightbank

Landing page for a fictional bank that stays awake while you sleep. The page itself runs through one night: it opens in the dark, brightens into day, and returns to night by the end.

Nightbank is not a real bank. The rates, customers and quotes are invented, and neither the newsletter form nor the account button sends or stores any data.

## Stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS v4
- GSAP with ScrollTrigger

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm test` | Tests for the savings calculation |
| `npm run lint` | ESLint |

Set `NEXT_PUBLIC_SITE_URL` to the public address when deploying, so link previews find their image.

## Template routes

The project doubles as a test bed for animation templates. `/templates` lists them all, and each one has its own route: the home page with a single section replaced.

| Route | Applied to |
|---|---|
| `/typographic-manifesto` | A pinned scene between the hero and the features |
| `/project-gallery` | The people section |

To add one, build the section in `src/components/variants`, pass it to `HomePage` from a new route and list it in `src/content/templates.ts`.

## Where things are

- `src/content/site.ts`: all page copy
- `src/app/globals.css`: colors, type and motion tokens
- `src/components/brand`: logo, bank cards and phone, all drawn in code
- `src/components/sections`: one file per page section
- `src/lib/interest.ts`: savings calculation

## Notes on the build

- **No image files.** Cards, phone screens and illustrations are HTML, CSS and SVG, so they stay sharp at any size.
- **Motion is optional.** With reduced motion turned on, the loader, floating cards and scroll effects are all off.
- **The loader cannot get stuck.** It is pure CSS, lasts under two seconds and plays once per session.
- **Content works without JavaScript.** Scroll reveals are applied by script, so nothing starts out hidden.

## Credits

The layout and motion were inspired by the Paybank concept by Nasser Yousef. The template routes adapt sections from a purchased template pack, rebuilt here in React. The original files are in `public/infusion-*` for reference; they belong to their authors and the site does not load them. The brand, copy and artwork are original. Fonts are Outfit and Geist, and icons are from Lucide.
