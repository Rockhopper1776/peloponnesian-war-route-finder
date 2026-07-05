# Peloponnesian War Route Finder

Offline route-finder prototype for GMT's board game `Peloponnesian War`.

This first slice separates the project into:

- typed domain models in `src/domain`
- imported route graph data in `src/data/peloponnesianWarMap.ts`
- board-map overlay coordinates in `src/data/mapCoordinates.ts`
- route calculation logic in `src/lib`
- the React interface in `src/App.tsx`

The current map data contains 193 locations with 704 directed links. The board map image is rendered behind the selected route, with first-pass location pins derived from the rulebook grid.

Use `Pin mode` in local development to refine exact board-space pins. Pin refinements are saved in the browser while editing, and the export panel produces a replacement for `src/data/mapCoordinates.ts`. Pin mode is hidden in normal production builds; set `VITE_ENABLE_PIN_MODE=true` only for an internal build that needs coordinate maintenance.

The importer lives at `scripts/import-route-graph-data.mjs` and accepts a compatible static route-finder entry URL when regeneration is needed.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run preview:host
node scripts/import-route-graph-data.mjs <entry-url>
```

## Production preview habit

Use the dev server while actively editing:

```bash
npm.cmd run dev
```

Before committing or sharing a hosted build, test the built version:

```bash
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Then open the local preview URL that Vite prints, usually `http://localhost:4173/`.
This serves the finished `dist` folder, which is closer to how the app will behave when hosted.

For phone or tablet testing on the same network, use:

```bash
npm.cmd run preview:host
```
