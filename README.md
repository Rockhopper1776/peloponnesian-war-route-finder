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
npm run build:pages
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

## GitHub Pages hosting

The first hosting target is GitHub Pages. The workflow in `.github/workflows/deploy-pages.yml`
will lint, build, and publish the app whenever commits are pushed to `main`.

For GitHub Pages, the app is built with this command:

```bash
npm.cmd run build:pages
```

That command uses the repository path `/peloponnesian-war-route-finder/`, which matches the
expected public URL:

```text
https://Rockhopper1776.github.io/peloponnesian-war-route-finder/
```

One-time setup:

```bash
git remote add origin https://github.com/Rockhopper1776/peloponnesian-war-route-finder.git
git push -u origin main
```

Then, in the GitHub repository, open `Settings` -> `Pages`, set `Source` to `GitHub Actions`,
and save. Future pushes to `main` will publish automatically.

If the GitHub repository name changes, update the path in the `build:pages` script before
publishing.
