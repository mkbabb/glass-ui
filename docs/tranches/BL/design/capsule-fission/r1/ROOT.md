# The dock's capsule fission: root, cure and readings (BUILD round 1)

Seat: claude-opus-5-5, 2026-12-06 from 21:39 to 23:39 EST. The patches and how they land are in `LANDING.md`.

## The base and the tree

- **The base.** release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), read with `git -C … archive` without `docs/`.
- **The tree.** `trees/c1` is a plain directory made its own git root (identity lane/lane@local). Its `node_modules` is a symlink to the main checkout's.
  - The base commit is `f164eeb` (tag `base`, tree `6b9a985c7079`, the same tree as dock-1112's base).
  - Rows 01 to 04 follow on `master`: `3a74ec8`, `ec0c018`, `fc5dab3`, `786912f`. Tags `r1` and `cure` both point at `786912f`. These replaced `8c16490`, `6ead735`, `f0b0df9` and `09babcf` at 23:38, when row 01's comment was reflowed with no change to code (`LANDING.md`, `tools/reflow-01.sh`). The browser witnesses and the bytes ran on the earlier commits.
  - `fold-cure` (`71b1cb1`) and `stack-cure` (`ead93bb`) are commit-tree objects on `r1`, for the stacking checks (`tools/stacked.sh`).
  - `.git/info/exclude` keeps `node_modules`, `.red.*`, `cpage/`, `cpage-dist-*/`, `dist/` and `dist-*/` out of the rows.

## What rc.5 does, and why

rc.5 made the capsule part of the folded face. Folded, the region stood in flow after the summary, so the root's box was `pad | summary | pad | seat | gap | seat | pad`, and the measure took its width as `--dock-capsule-px`.

| rc.5 behaviour | 1440 | 390 |
| --- | --- | --- |
| folded width beyond a dock with no capsule | 79.76 px | 82.4 px |
| first bud of the expand (the capsule's painted length), against the rest corner | 87.76 px, corner 28 | 90.41 px, corner 30 |
| seat travel under Reduce Motion (a copy carries the seats from the folded face to their open place) | 138.69 px | 112.6 px |

- **Folded, the seats are live.** The theme switch was a Tab stop on the folded dock and in its accessibility tree. The dock's single roving stop could land in the capsule.
- **The morph.** It carried the capsule with a translate (`--dock-region-shift`) along the root's trailing edge, and the capsule stood whole from T 0.
- **Focus.** A focused capsule seat kept focus through the fold, and through the Escape that folded the dock.

The owner's ask turns that around: folded, the capsule is absent; it fissions out on expand and merges back and hides on fold.

## The cure

**Row 01: the folded capsule is no part of the face.**
- The region (`.dock-persistent.dock-capsule`) is `inert` unless the dock's outer layer is `full`.
- The roving set (`useDockRun`) leaves an inert region out.
- The hover's persistent-part test (`onPersistentPart`) reads `.dock-persistent:not([inert])`. Without this, the hidden region at the folded root's trailing edge took the hover that opens the dock.
- `data-persistent` no longer counts the capsule.
- The collapse hand-off counts a focused capsule seat as held focus and moves it to the summary, or to the first persistent seat that is not the capsule's.

**Row 02: the geometry, all in `capsule.css` on the dock spring's one scalar.** T is `--dock-expand-t`, K the capsule's length (`--dock-capsule-px`), G the gap (`--dock-capsule-gap`, 0.5rem), r the rest corner (`--dock-cap-rest`), E the open length and s the root's size scale.
- **Windows.** on = clamp(K/1px); neck = clamp(T/w); part = clamp(1 − (1 − T)/w), with w = `--dock-fade-window` (0.55); seam = 1 − on·(1 − neck).
- **The bud,** the capsule's painted length: b = min(r, K) + (K − min(r, K))·T, so the capsule buds from the folded plate's trailing cap.
- **Scales.** grow = b/K and g = max(grow, 0.06). The dock's plate has m = (E·s − (b + G·part)·on) / max(1px, E − (K + G)·on).
- **The plates.** Mid-morph, the dock's plate scales by m/s about its leading edge, and the capsule's plate by grow/s about its trailing edge, with its corners counter-scaled by g on the morph axis. The seam corners on both sides take the neck, and the seam edges' ink takes the seam factor.
- **The region** rides the root's trailing edge with no translate. Its opacity is part, and it is clipped on its leading side at K − b, so no seat shows past its plate.
- **Folded and still,** the region is out of flow at the root's trailing edge (`inset-inline-end: 0`; vertical: `inset-block-end: 0` within the inline pad), the same box it holds open, and hidden. The capsule's plate is hidden too. The open root keeps no trailing pad, and the region keeps its own folded pad at both ends, standing the dock's pad plus G off the run.
- **The run's clip** while morphing = `--dock-capsule-clip` + `--dock-capsule-reach`·(1 − s) + b + G·part + `--dock-run-inset`. The measure (`dockMorphMeasure.ts`) writes the clip from the run's end against the root's, divided by the root's scale. It no longer anchors the capsule region or copies the capsule's plate.

What this removes:
- the capsule's room in the folded box;
- the capsule's translate;
- the T 0 whole capsule;
- the reduced-motion plate copy.

What it keeps byte for byte from rc.5 (`tools/kept.sh`, sha256 first 12, the same on `base` and `r1`):
- the four `gl-dock-capsule-cap-*` keyframes (`0611d4f7623c`);
- the cut-cap rule block on the dock's plate (`1a7f4f107359`);
- the `.shape-pill[data-morphing]` leading-corner rules (`9c38eaa3f3ce`).

**Row 03: Reduce Motion.**
- The measure's `first()` records which carried regions are hidden before the change (`hidden`).
- The fade then treats a region the change shows (hidden before, shown after) as a fade in at its new place, and one it hides as a fade out at its old place.
- So under Reduce Motion the capsule's seats fade in where they land and out where they stood, with no travel and no cut.

**The focus rule (ruling 4).**
- As the dock folds, a capsule seat with focus hands it to the folded face before the capsule goes inert: the summary, or on a dock folded to persistent seats, the first persistent seat that is not the capsule's.
- Escape on a capsule seat folds the dock and moves focus to the summary.
- What opens the dock is unchanged.

## Thresholds

The probe reads these per frame (`tools/probe.mjs`; verdicts by `tools/summarize.mjs`):
- **room.** The folded dock's box against its twin with no capsule: |room| ≤ 0.5 px.
- **folded.** The capsule's seats are not painted, are inert, are no Tab stop and are not in the accessibility tree.
- **open.** Painted, live and in the tree.
- **law (full motion).** Every frame of the expand, the fold and both reversals is within 1 px of the scalar's law, and the silhouette's centre drifts ≤ 0.5 px through all of them.
  - The law: the silhouette's two ends linear in T between the folded rest and the open rest, the bud r + (K − r)·T, the gap G·part.
  - A jump of any kind shows as a residual. The ends move up to 27 px a frame at the spring's peak, which is the spring's speed and not a step.
  - The reversals turn at T 0.43 to 0.57.
- **reduce.** The seats' strength moves ≤ 0.34 a frame, the seats move ≤ 0.5 px while painted, and the capsule's glass at its open place moves ≤ 0.34 a frame.
- **press.** A capsule seat's press acts once, with the dock open and still (≤ 0.5 px).
- **popover.** A popover on a capsule seat opens there, holds the dock open (7 s on a fine pointer) and closes on Escape.
- **focus.** Focus on a capsule seat ends on the folded face after a fold and after an Escape.
- **dwell.** On a fine pointer, hover opens the dock, the leave after a capsule press keeps the idle window, and the idle window folds it. On a coarse pointer, a press opens and a press away folds.

## The witnesses

The witness page is `tools/page`. It holds a site-centred dock with no reserve: a pill, `fit-content`, `collapse="open"`, expanding on hover (fine pointer) or press (coarse pointer), with a summary, six run seats and a two-seat capsule (a theme switch and a music seat with a popover). A twin dock with no capsule follows it in the DOM.
- **Build.** The page is built against each tree's `src` (`tools/build-pages.sh`) and served through Playwright's request routing, so no server runs.
- **Browsers.** Headless, one browser per run, with a new context per cell. Every context and browser is closed in a `finally`.
- **Guards.** Chromium runs under `guarded`. Playwright WebKit runs under `guarded --exclusive webkit`.
- **Contexts.** Six cover each axis the ruling names, not their full product: light-1440-fine-full, light-390-coarse-full, light-1440-fine-reduce, light-390-coarse-reduce, dark-1440-fine-full and dark-390-coarse-reduce.

`readings/witness.tsv` (from `witness-chromium.json` and `witness-webkit.json`) gives these verdicts, the same in every context in both engines:

| criterion | rc.5 | cure |
| --- | --- | --- |
| room | RED: 79.76 (1440), 82.4 (390); WebKit 79.78, 82.41 | GREEN: 0 |
| folded | RED: stops "Open the dock" and "Theme"; Theme and Music in the folded tree | GREEN: one stop, "Open the dock"; neither seat in the tree |
| open | GREEN | GREEN; the seats' strength runs 0 to 0.995 or more across the expand |
| law | RED: bud residual 59.76 to 60.41 (first bud 87.76 against 28, 90.41 against 30) | GREEN: Chromium residual ≤ 0.02, drift ≤ 0.01; WebKit residual ≤ 0.18, drift ≤ 0.16; first bud equals the rest corner (28 at 1440, 30 at 390) |
| reduce | RED: seat travel 138.69 (1440), 112.59 to 112.61 (390) | GREEN: travel ≤ 0.01, seat step ≤ 0.2, glass step ≤ 0.19 |
| press | GREEN | GREEN |
| popover | GREEN | GREEN |
| focus | RED: fold music → music; Escape folds with focus on the theme switch | GREEN: fold music → summary; Escape folds with focus on the summary |
| dwell | GREEN | GREEN |

- **Guards.** Press, popover and dwell are GREEN on rc.5 as well. They check that the split keeps the press, the anchor and the dwell rules, so they cannot be RED on rc.5.
- **The popover at 390.** In both trees, a popover at 390 sits 67.8 px off its seat's centre: it meets the viewport's edge.
- **The site-centred dock** stays centred through the morph (the drift above).

**The axes** (`tools/axes.mjs`, `readings/axes-chromium.json`, `axes-webkit.json`): a vertical dock, a right-to-left dock and an overflowing run. Each row gives the folded room, the first bud and the largest law residual over the expand and the fold.

| cell | rc.5 Chromium | cure Chromium | rc.5 WebKit | cure WebKit |
| --- | --- | --- | --- | --- |
| vertical | room 93.91, bud0 105.91 | room 0, bud0 29; bud residual 3 at T≈0, other terms ≤ 0.02 | room 93.89, bud0 105.89 | room 0, bud0 29; bud residual 3 at T≈0, other terms ≤ 0.05 |
| right to left | room 79.77, bud0 87.77 | room 0, bud0 28; residual ≤ 0.01 | room 79.78, bud0 87.78 | room 0, bud0 28; residual ≤ 0.09 |
| overflowing run | room 79.77, bud0 87.77 | room 0, bud0 28; residual ≤ 0.01 | room 79.78, bud0 87.78 | room 0, bud0 28; residual ≤ 0.01 |

- **The run's paint.** In every cell the run's painted end stays 8 px (`--dock-run-inset`) inside the dock's plate through the morph, while its layout box runs up to 201 px past the plate. The clip holds it.
- **The vertical 3 px.** It is the vertical dock's own first frame (`tools/diag/cross.mjs`). Folded, the dock is 58 by 58. In its first morph frame its cross extent is 64, so the rest corner reads 32 while the bud starts from 29. A vertical dock with no capsule steps 58 to 64 in the same frame on rc.5 (its twin: 58 by 58 at rest, 64 wide from its first morph frame). The capsule plate's seam is square and clear in that frame. It goes to the tenth pass (`LANDING.md`).

**Unit witnesses** (vitest, `--maxWorkers=2`, guarded light):
- `GlassDock.capsule.test.ts` and `dockMorphMeasure.capsule-fade.test.ts`: 22 of 22 GREEN on the cure (`unit-capsule-green.log`). With rows 01 to 03's six source files taken back to rc.5, 8 of 22 are RED (`unit-capsule-red.log`):
  - the root marks;
  - the folded inert run and capsule;
  - Escape;
  - the persistent hand-off;
  - the summary as the disclosure;
  - the hover where the hidden capsule lies;
  - the two seat-fade cases.
- The hover case alone is RED with only `useDockState.ts` taken back (`unit-hover-red.log`).
- The whole dock suite: 39 files, 369 passed and 1 expected fail (`unit-dock-green.log`).
- `vue-tsc --noEmit` is clean (`typecheck.log`). The tests config shows only the two errors that predate the lane, where `@mkbabb/glass-ui/fourier-math` needs a built `dist` (`typecheck-tests.log`).

## The bundle

The figures are in `LANDING.md` and `readings/bytes.tsv`, from `tools/bytes.sh` (library build, `tools/size.mjs`, `npm pack --dry-run --ignore-scripts`). For the dock:
- `dist/dock.js`: +106 B gzip;
- minified: +71 B gzip;
- the dock's CSS: +136 B gzip;
- the package: +2,092 B unpacked.

## Who sees the change

`#capsule` consumers, read-only from each live line at about 23:15:
- **The invitation** (`~/Programming/wedding`, branch `refine` at `7c96435`). It is the only site that authors `#capsule`, on branch `capsule-rc5` (`fe72529`, `src/parts/SiteDock.vue:298`). `refine` moved the theme switch and the song into the run after a `DockSeparator` at 22:45 (`4d1ab89`), as a bridge until this lands. Its note says they go back to `#capsule` when glass publishes the fission (`design/owner-2026-12-06-2128/GLASS-CAPSULE.md`).
- **No capsule:** atlas (`sci-report`, `origin/master` and `u/build`), value.js, keyframes.js, fourier-analysis, daraksha, gaggle, gaggle-site, slides, speedtest and hassio-config.
- **The tracker** (`~/Documents/wedding-venue-scout/dashboard`, not a git checkout, pinned to 11.1.3) has two docks that never fold and no capsule.

## What remains on disk

- `trees/c1`, 30 MB (12 MB of it `.git`). It holds the rows' commits and the `fold-cure` and `stack-cure` tags. `rm -rf` on lane trees is refused here, so it stays for the orchestrator's sweep. `node_modules` in it is a symlink.
- `tools/node_modules` and `tools/diag/node_modules`: symlinks to the main checkout's `node_modules`.
- Removed at 23:35 with `git -C trees/c1 clean -X -d -f` scoped to these paths, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - `dist` (5.2M);
  - `cpage` (20K);
  - `cpage-dist-base` (660K);
  - `cpage-dist-cure` (660K).
  `tools/build-pages.sh` and `tools/bytes.sh` rebuild them.
- No server or browser was left running. Every probe ran in the foreground or as a finished background task.

## Not run

- Safari itself and real devices: no safaridriver, by the seat's terms.
- The rounded and card shapes.
- The invitation's own page on the cure.
- The full product of the scheme, width, pointer and motion axes. The six contexts above cover each axis.
