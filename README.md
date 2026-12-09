# Natural Motion

Simulations of an arm driven by two pneumatic muscles: equilibria, energy control, funnels and nonlinear normal modes.
All figures are computed in the browser (RK4, dt = 1 ms).

The page is a slide deck: every slide is a 1920 x 1080 canvas scaled to the window.

| Key | Action |
| --- | --- |
| right arrow, space, page down | next slide |
| left arrow, page up | previous slide |
| F | full screen |
| O or Esc | overview of all slides |
| P | print, one slide per page (Chrome; Safari ignores the page size) |

The PDF button downloads `public/talk-white.pdf` or `public/talk-black.pdf`, depending on the theme.
Both are snapshots of the deck in landscape format and have to be exported again after the slides change.

Live at [naturalmotion.maximiliankeim.dev](https://naturalmotion.maximiliankeim.dev).

## Structure

- `src/physics/` – the model in plain TypeScript, independent of the UI: single arm (`arm.ts`), energy shaping (`energyControl.ts`), funnels (`funnels.ts`), hanging double arm and nonlinear normal modes by shooting (`doublePendulum.ts`), RK4 (`integrate.ts`).
- `src/physics/physics.test.ts` – checks the physics against reference values (equilibria, stability limit, periods, energy controller, mode shooting, funnel levels).
- `src/App.tsx` – the order of the slides. A slide marked `hidden` stays in the deck but is skipped and not printed; it opens from the overview.
- `src/deck/` – the slide engine (scaling, keys, overview, print layout).
- `src/sections/` – one React component per slide on the arm.
- `src/slides/` – the other slides: opening, background, master thesis, TeneaX and Lighthouse Studio (drawn as SVG on the full canvas), the three sketches before the arm and the open questions, with their images.
- `src/workers/` – heavy grids (equilibrium map, simulated basin) run in a Web Worker.

## Development

```sh
npm install
npm run dev      # local dev server
npm test         # physics tests
npm run build    # type check + production build into dist/
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
