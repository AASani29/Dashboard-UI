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
- Demo figures (tile numbers and sparklines): `src/data/demo.ts`.
- Colours (light and dark mode): the variables at the top of `src/styles.css`.
- Animation timings: `src/motion.ts`.
- Logo (sidebar and browser-tab icon): `src/assets/dgfp-logo.png`, a 160 px copy of `src/assets/family-planning-department-in-bangladesh-seeklogo.png`.

## Credits

- Layout and card style inspired by the open-source Mosaic Lite dashboard design by Cruip (no template code is included).
- Font: Inter, SIL Open Font License (`src/assets/fonts/Inter-OFL-LICENSE.txt`).
