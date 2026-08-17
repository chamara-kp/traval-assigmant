# Kumbuk Trails

Homepage for a fictional Sri Lankan travel agency, built for the Web Developer Practical Assessment.

## Stack
- React 18 + Vite
- Tailwind CSS (custom brand tokens — no default theme)
- Plain SVG for logo, icons, and destination illustrations (no icon library)
- No backend — contact form validates client-side and shows a confirmation state

## Brand
**Kumbuk Trails** — named after the kumbuk tree that lines Sri Lanka's elephant
corridors (Minneriya, Wilpattu, the Mahaweli). Palette: jungle ink, burnt clay,
golden sand, parchment. Type: Fraunces (display) + Manrope (body). Signature
element: a dotted "trail" line used as a section divider throughout.

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Deploy (Vercel — fastest path)
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. Deploy — you'll get a live `*.vercel.app` URL in about a minute.

(Netlify works identically: build command `npm run build`, publish dir `dist`.)

## Notes
- Two photos (hero, about section) are sourced from Unsplash, used under the
  Unsplash License (free for commercial use, no attribution required).
- Destination cards use custom SVG illustrations instead of stock photos —
  a deliberate choice for a consistent, distinctive "field-guide" look and to
  avoid the generic six-stock-photo problem most AI-built travel sites have.
- Logo is an original SVG (kumbuk tree canopy + trail marker), not a raster
  AI image generator output — created directly as scalable brand art.
