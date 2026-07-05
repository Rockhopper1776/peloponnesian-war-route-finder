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
node scripts/import-route-graph-data.mjs <entry-url>
```
