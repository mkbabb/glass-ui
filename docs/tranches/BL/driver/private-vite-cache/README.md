# A private Vite cache for a release or lane tree

Every release and lane tree links `node_modules` to the main checkout, so every dev server shares `node_modules/.vite`. The demo's dependency scan also crawls every `.html` file under the root, including dist-demo and the old harness pages, and fails, so pre-bundling is skipped. Dependencies are then found mid-run: a route's first visit optimizes one (highlight.js on the CommandDialog route) and the page reloads under the cell, or another server rewrites the shared cache.

Until the repo's vite.config.ts carries the fix (booked for 11.2.0-rc.4), copy these two files into the tree, untracked:

- `rel-vite.config.ts` to `<tree>/.rel-vite.config.ts`
- `rel-exits.config.ts` to `<tree>/tests-visual/.rel-exits.config.ts`

Then run the exits cells with `-c .rel-exits.config.ts`, with `GLASS_REL_VITE_CACHE` set to a cache folder of your own and `GLASS_UI_DEMO_OWN=1` on a free port. Remove both files before a tag.
