# Rao Associates — MERN-structured project (frontend only)

This is the Rao Associates tax-consultancy website rebuilt as a React app,
laid out the way a MERN project normally is (`client/` + `server/`) — but
**no backend was built**, as requested. `server/` is just a placeholder with
notes on how to add one later.

```
rao-associates-mern/
├── client/          ← React frontend (Vite) — this is the actual app
│   ├── src/
│   │   ├── components/   one file per section (Navbar, Hero, Services, …)
│   │   ├── data/          services.js, testimonials.js, faqs.js — edit these
│   │   │                  to change site content without touching JSX
│   │   ├── hooks/         useReveal (scroll animations), useCounter (stat counters)
│   │   ├── assets/        founder-photo.jpg
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css      all styling (ported 1:1 from the original design)
│   ├── index.html
│   └── package.json
└── server/          ← empty placeholder, see server/README.md
```

## Running it

```bash
cd client
npm install
npm run dev       # starts a dev server, usually http://localhost:5173
```

To build a production bundle:

```bash
npm run build      # outputs to client/dist
npm run preview    # serve that build locally to check it
```

## What's included

- Every section from the original site: hero, stats counters, the full
  services grid (with expandable details), about/founder card, process
  timeline, testimonials carousel, FAQ accordion, contact form, footer,
  floating WhatsApp button and back-to-top button.
- The founder photo is shown as a tilting **3D poster card** (`FounderPhoto.jsx`)
  — it responds to your cursor with a perspective tilt, gold plaque frame,
  and a badge, instead of the old "RP" initials circle.
- The contact form still submits via a pre-filled `mailto:` link, since
  there's no backend to receive it yet (see `server/README.md` for how to
  add one).

## Notes

- All service/testimonial/FAQ copy lives in `src/data/*.js` — edit those
  files rather than the components to change content.
- Google Fonts (Fraunces, Inter, IBM Plex Mono) are loaded via `<link>` tags
  in `client/index.html`, same as the original.
- No CSS framework is used — `index.css` is the original design's plain CSS,
  scoped by the same class names as before, so the look is unchanged.
