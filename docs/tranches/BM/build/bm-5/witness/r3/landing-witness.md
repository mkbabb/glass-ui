## Witnesses

`witness/probe.mjs`: one browser per run, a new context per cell, every context and the browser closed in a `finally`, the static server stopped on exit, the results written as each row comes. Each cell runs light and dark, at 1440 with a mouse and at 390 with touch, and under Reduce Motion where its row moves (a cell that only means something at one width says so). The pages are `witness/harness.{html,ts,css}`, built by `vite.config.mjs` against the tree's sources (`build-harness.sh <branch> <name>`, 2026-12-15): `base` from `base`, `r2` from `cure2` (round 2), `cure` from `cure3`. Every cell reads v11.3.0 and the round-3 cure; the five round-3 cells also read round 2. Runs: `witness/chromium-run.sh` (`guarded`, the browser pool) and `witness/webkit-run.sh` (`guarded --exclusive webkit`, in two runs, `webkit-a` and `webkit-b`). The Chromium run's `scroll` rows, and its `forced` and `idle` rows, come from a second run (`results/chromium-extra.json`): in the first, the second scroll of each pair pressed Tab again, which took focus off the slider, so that scroll read a slider at rest.

Results, `results/chromium.json` and `results/webkit.json` (2026-12-15, `cure3` at `1c31f10`; each count is forms passing, out of light and dark, 1440 and 390, and Reduce Motion where the cell runs it; "not run" is a cell that does not read that page):

{TABLE}

Notes on the cells:

- `layout`: Chromium's `LayoutCount` over a second of a playing value, and the thumb's and fill's layout boxes on every frame. WebKit has no layout counter in Playwright, so there the cell reads the boxes alone. The frame loop runs only while the body floats, and it reads; a playing slider at rest runs none.
- `track`: the 3:1 law is light's (row 188); dark is read and passes on both.
- `float`: two fixtures stand for atlas's Filters body: a slider at the inline edge of an `overflow: auto` scroller, whose `scrollWidth` stays its `clientWidth` while the ground is grown, and one in a clipping card (`contain: paint; overflow: hidden`), where the grown ground shows past the card's edge. In both the root's box does not move.
- `press`, `knobs`, `spectrum`, `form`, `tap`, `neighbour`, `endring`, `cover`: keeps, green on v11.3.0 by design. `cover` is red on round 2, which took the bar's presses.
- `pressfade`, `travel` under Reduce Motion: row 7's reds on v11.3.0 (the press's colour and a step each land in one frame there).
- `swipe`: a held touch needs CDP, so WebKit gives no reading; WebKit reads the tap. For the same reason `float` at 390 holds a finger in Chromium and the mouse in WebKit.
- `fold`: a resting mouse is a fine pointer's, so the cell runs at 1440 (at 390 the coarse root is 44 px tall and the hover ground lies inside it).
- `follow`: green on v11.3.0, where nothing floats and the track never leaves the root.
- `composite`: v11.3.0 reads red at 1440 here, and not for a float: its own hover paint on the gold fill moves 23 to 24 there, as a tween, and the cell reads only the settled pixels. The masked group floats on the cure, with its pixel unchanged.
- `masks`: the fill's pixel in a port's fading foot is read at rest and under a resting mouse, with the slider floating; it moves by 0 to 2 in both engines, where an uncarried mask would show the fill whole.
- `cover`: the floating slider still paints over the bar on the cure (the bar's pixel at the slider's centre reads the fill's, 28,25,23 in light, where v11.3.0 reads the bar's 200,30,30); question 8.
- `scroll`: Chromium reads the composited frames. On the cure the gap holds within 1 px in the wheel scroll, idle and busy, and in the swipe; on round 2 it moves by up to 23 px idle and 71 px busy at 1440, and by 7 to 8 px in the swipe. v11.3.0 floats nothing, so its gap holds. WebKit reads the page's animation frames only, and there round 2's script-placed track holds its slot as well as the cure's anchored one (green on all three pages): the page's own frames cannot show a compositor's, so WebKit's `scroll` speaks for neither (Not run).
- `forced`: Chromium only. With the slider held inside a masked port, the pixels 30 px off the track on three sides do not change: the masked body's clear room is not drawn. v11.3.0 is red there because nothing floats.
- `idle`: Chromium only, a reading. It is green on v11.3.0 because nothing runs there.
- `counts`: a reading, not a verdict (below).

Unit files on the cure, each run on its own (`guarded --light`, vitest, `--maxWorkers=2`, on `r3-dev`, whose tree is `cure3`'s):
- every file in `tests/components/ui/slider` (13, 74 tests, among them `expand.test.ts`'s two changed cells: the body takes no pointer and the margin's reach takes it while in use; each slider's anchor name is its own and is its body's `position-anchor`);
- `slider.contract`, `slider.stream`, `slider.range-end-ring`, `labeled-field.contract`, `coarse-target` (with the slider files above, 18 files, 114 tests);
- `focus-visible`, `focus-veil`, `glass-subtlety`, `no-overshoot-past-panel`, `radius-role-canon` (its one expected fail), `slider-cursor-affordance`, `slider-thumb-bg`, `track-well-fold`, `typed-track-seam`, `token-hygiene`, `orphan-css-partial` (11 files, 164 tests and the expected fail).

All pass. `vue-tsc --noEmit -p tsconfig.src.json` is clean. Browser files (`witness/units-browser.sh`, `guarded`, one file at a time, on `cure3`; `results/units-browser-{chromium,webkit}.log`): {UNITS}. `tests/public-surface.spec.ts` needs a built `dist/`, so it is the release seat's.
