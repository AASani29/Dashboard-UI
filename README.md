# DGFP – DG Dashboard Launcher

Touch-screen launcher for the Director General's desk display (ViewSonic TD1655, 1920×1080).
The DG taps a dashboard and it opens on the 85" wall screen.

Built with Vite, React, TypeScript and Framer Motion.

## Run (development)

```bash
npm install
npm run dev
```

Open the address shown (usually http://localhost:5173) in Chrome.

## Build for offline use

```bash
npm run build
```

This creates a single self-contained file, `dist/index.html`, with no CDN or internet dependency.
Copy the `dist` folder to the desk PC and open `index.html` in Chrome (full screen / kiosk).

## Customise

- Dashboards (names, subtitles, icons, links): `src/config/dashboards.ts` – set `url` to link a real dashboard.
- Colours: the variables at the top of `src/styles.css`.
- Animation timings: `src/motion.ts`.
