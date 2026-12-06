# DGFP – DG Executive Dashboard (design prototype)

Touch-screen dashboard for the Director General's desk panel (1920×1080), following the
DGFP Graphical Overview document. What the DG taps also opens on the 85" wall screen.

The overview has: three scenes (Morning Brief, Supply Review, Quality Review), headline
figures, a division comparison chart, alerts, a division ranking, the annual target,
the next video meeting (Zoom / Google Meet / WhatsApp) and the list of data systems
(Phase 1, to be confirmed, Phase 2). All figures are demo data.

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

- Data systems (names, groups, icons, links): `src/config/dashboards.ts` – set `url` to link a real dashboard.
- Demo figures (scenes, chart, alerts, ranking, target, meeting, system status): `src/data/demo.ts`.
- Colours (light and dark mode): the variables at the top of `src/styles.css`. Navy is the DGFP logo colour.
- Animation timings: `src/motion.ts`.
- Logo (sidebar and browser-tab icon): `src/assets/dgfp-logo.png`, a 160 px copy of `src/assets/family-planning-department-in-bangladesh-seeklogo.png`.

## Credits

- Layout and card style inspired by the open-source Mosaic Lite dashboard design by Cruip (no template code is included).
- Font: Inter, SIL Open Font License (`src/assets/fonts/Inter-OFL-LICENSE.txt`).
