# 12.0.0 removals census

Build seat, round 1, of `bl-1200-census.js` (lane B24), `claude-opus-5-5`, asserted from its own system identity. Written 2026-12-05 from 03:47 EST by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**Base.** release/11.2.0 at `544f552aa` (2026-12-05 03:44, "fix(overlay): a menu, popover or non-modal dialog inside a shadow root closes on its own trigger once"), read with `git log` in `~/Programming/.glass-release-1120` and taken by `git archive` (`docs/` left out) into `trees/r1-544f552aa`, made its own git root, `node_modules` a link to the main checkout. The tree was deleted when its readings were taken (`~/.dev-logs/disk-reclaim/DELETED.tsv`).

**Sites and refs read.** Each repo was read with `git -C <repo> grep`, `git ls-tree` and `git cat-file --batch` at the pinned sha below, never checked out. Each site's newest ref is read beside its `origin/master` (or its live line where `origin/master` is stale). Atlas's `~/Programming/.u-build/lv-atlas` checkout is absent; its branch `u/lv-atlas` is read instead. `~/Programming/gregg` has no commit and was not read. The pin column is the `@mkbabb/glass-ui` range in the ref's first `package.json`.

| site | repo | ref | sha | commit time | glass pin |
| --- | --- | --- | --- | --- | --- |
| glass | `trees/r1-544f552aa` | release/11.2.0 | `544f552aa` | 2026-12-05 03:44 | itself |
| atlas | `~/Programming/atlas` | `u/o68-figs-atlas` | `a9e1fae` | 2026-12-05 03:51 | ^11.2.0-rc.3 |
| atlas | `~/Programming/atlas` | `u/rc4-atlas` | `d9981d0` | 2026-12-05 01:45 | ^11.2.0-rc.4 |
| atlas | `~/Programming/atlas` | `u/lv-atlas` | `d581ebb` | 2026-12-02 12:19 | ^10.1.0 |
| sci | `~/Programming/sci-report` | `u/p3-sci` | `0f7c7688` | 2026-12-05 03:44 | 10.1.0 |
| hassio | `~/Programming/hassio-config` | `master` | `9f8ab52e8` | 2026-12-05 03:19 | 11.1.4 |
| hassio | `~/Programming/hassio-config` | `apx/ui-r16` | `a67ecc175` | 2026-12-05 03:51 | 11.1.4 |
| valuejs | `~/Programming/value.js` | `origin/master` | `b447e4304` | 2026-11-29 19:10 | 11.1.0 |
| valuejs | `~/Programming/value.js` | `val-431` | `8d68b2a4f` | 2026-12-04 21:34 | 11.1.0 |
| keyframes | `~/Programming/keyframes.js` | `origin/master` | `fae4b7c4` | 2026-12-04 12:34 | 11.1.0 |
| keyframes | `~/Programming/keyframes.js` | `kf662` | `d1265c38` | 2026-12-04 21:23 | 11.1.0 |
| fourier | `~/Programming/fourier-analysis` | `origin/master` | `8fa4188` | 2026-11-28 21:25 | 11.1.0 |
| fourier | `~/Programming/fourier-analysis` | `f62g` | `fdee343` | 2026-12-04 12:27 | 11.1.4 |
| daraksha | `~/Programming/daraksha` | `origin/master` | `2ae018b` | 2026-12-01 12:22 | 11.0.2 |
| daraksha | `~/Programming/daraksha` | `ship-1204` | `a4f41b2` | 2026-12-05 01:12 | 11.1.4 |
| gaggle | `~/Programming/gaggle` | `site-r-w6` | `b4ebd351` | 2026-12-05 02:44 | 11.1.4 |
| gaggle | `~/Programming/gaggle` | `tranche-c` | `14aa26a2` | 2026-12-04 23:39 | 11.0.0 |
| slides | `~/Programming/slides` | `npig` | `3cec2cb` | 2026-11-09 13:04 | 10.1.4 |
| invitation (`src/`) and tracker (`admin/`) | `~/Programming/wedding` | `refine` | `14a28a5` | 2026-12-05 02:41 | 11.1.3 |
| invitation (`src/`) and tracker (`admin/`) | `~/Programming/wedding` | `master` | `5f77d43` | 2026-12-02 03:19 | none |
| speedtest | `~/Programming/speedtest` | `glass-10.1` | `4af04ba0` | 2026-11-15 17:17 | 11.0.1 |
| dns | `~/Programming/dns-analysis` | `origin/master` | `da6ed10` | 2026-11-24 10:42 | none |

**Method** (`tools/`; the grep passes, the surface read and the first join ran under `guarded --light`, and `gen.mjs` writes this file from `notes.mjs` while the tree exists, since section 13 reads it):
- `run.mjs`: per ref, one `git grep -P` with every key of `keys.mjs` over code files (`*.vue`, `*.ts`, `*.js`, `*.css`, `*.html` and kin; `dist/`, `node_modules`, `docs/` and `.claude/` left out), a context grep for the keys that need one, and one `cat-file --batch` of every file that imports `@mkbabb/glass-ui` or holds a parsed component's tag. From those files it reads the named imports and each tag's attributes. A tag counts as glass's only where the file imports the component from glass. Outputs: `readings/hits.tsv` (key lines), `readings/props.tsv` (tag attributes), `readings/imports.tsv` (every glass import), `readings/refs.tsv`.
- `surface.mjs`: every runtime name each of the 64 JS entries publishes, read through the TypeScript checker on the tree (no build): `readings/surface.tsv`.
- `p6.mjs`: each published runtime name joined to its site imports, its demo files and its other `src` files: `readings/p6.tsv`.
- Home Assistant's `www/glass/` bundles and value.js's `bench/paired/sheets/` and `bench/corpus/` hold built copies of glass's CSS and JS. They are counted apart and are not readers.
- A line is quoted once per site, with the refs that carry it in brackets. A line that differs between refs (moved or changed) is quoted per ref.

## 0. Every name, and the sites that read it

The third column lists a site where at least one ref carries a line matching the name's key, comments and same-named site code included; the sections separate glass's names from a site's own. The fourth column is the sites whose code changes for the MIGRATION row.

| name | row | sites with a matching line | sites that change a line |
| --- | --- | --- | --- |
| useSpringMount | BM-9 | Home Assistant, keyframes.js | none |
| useSelectionIndicator | BM-9 | none | none |
| useTabDragMorph | BM-9 | none | none (not public) |
| The SegmentedTabs drag (BM-9's `:draggable`) | BM-9 | none | Home Assistant (one import); seven sites lose the drag with no line to change |
| The CTA seat: useDockCtaReceive, useLiquidReveal, cta-seat.css | BM-9 | speedtest | none |
| ./fourier-math and the fourier-field barrel's maths names | BM-9 | fourier | none |
| DockLayerGroup's switcher and `show-switcher` | BM-9 | Home Assistant, value.js, daraksha | value.js, daraksha, Home Assistant |
| --ease-cartoon-punch (Z-16) | BM-9 | value.js, keyframes.js | value.js, keyframes.js |
| The Slider's `loupe` (Z-2) | Z-2 | none | none |
| useScrollChrome and velocityGate (BM-9's changed bar; Z-27) | BM-9 | atlas, Home Assistant | none |
| DockBackgroundToggle, its props `paused`, `pauseLabel`, `playLabel` and its emit `update:paused` | Z-15 | speedtest | none |
| useDockSearch, its types, and its scroll options | Z-15 | gaggle | none |
| The `#search` slot and its field | Z-15 | atlas, Home Assistant, gaggle, invitation and tracker, dns-analysis | gaggle, Home Assistant |
| useDockContext, provideDockContext, DOCK_CONTEXT_KEY as exports | Z-15 | keyframes.js | none |
| DockControl's `as` and `asChild` | Z-15 | atlas, fourier, invitation and tracker | none if `as` stays; else atlas, fourier, invitation |
| DockSeparator's `anchor` | Z-15 | none | none |
| Z-15's additions: the collapsed summary's `aspect-ratio`, and R-339's prop count | Z-15 | read in prose | none |
| The exposed `graspHeld` | Z-15 | keyframes.js | keyframes.js (a test) |
| Popover's `keepDockOpen` | Z-15 | fourier, daraksha, gaggle | fourier, daraksha, gaggle |
| The dock tokens RULINGS-6 defers to 12.0.0 | Z-15 | atlas, Home Assistant, value.js, fourier, daraksha, slides | atlas, Home Assistant, value.js, daraksha, slides |
| --focus-ring-shadow, --shadow-focus-ring and the `shadow-focus-ring` utility | Z-10 | value.js, keyframes.js, fourier, daraksha, gaggle, speedtest | value.js, keyframes.js, gaggle |
| --dock-ring and --dock-ring-color | Z-10 | Home Assistant, value.js, fourier, daraksha | value.js, daraksha |
| HandMark, `./handmark`, its pen and its tokens | Z-11 | atlas, sci dashboards, value.js, speedtest | atlas, sci dashboards |
| `./styles.css` (`dist/component-styles.css`) | Z-8 | value.js | value.js |
| `./styles` becomes the foundation only | Z-8 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, slides, invitation and tracker, speedtest | every site that imports `./styles` (eleven) |
| Tailwind `@source` lines over glass's `dist` | Z-8 | Home Assistant, gaggle, slides, invitation and tracker | Home Assistant, gaggle, slides, tracker |
| Stylesheets imported by `dist/` path | Z-8 | Home Assistant, invitation and tracker | Home Assistant, invitation |
| deriveAurora, paletteToCssGradient, resolveRenderMode | Z-8 | atlas, value.js, speedtest | value.js, speedtest |
| [data-reserve] | Z-14 | value.js | none |
| data-reveal becomes data-glass-reveal (Z-19) | Z-19 | atlas, fourier, slides | fourier |
| vReveal (W-L.6's wire or delete) | Z-19 | slides | none |
| DialogContent's `scroll` (Z-19) | Z-19 | value.js, keyframes.js, fourier, daraksha, gaggle, invitation and tracker | value.js, keyframes.js, fourier, daraksha, gaggle, tracker |
| --z-fullscreen and useModalShortcutBarrier (Z-19) | Z-19 | atlas, fourier | none (atlas's fallback holds) |
| The material tokens Z-18 removes | Z-18 | atlas, Home Assistant, value.js, keyframes.js, daraksha, gaggle, slides, invitation and tracker, speedtest | atlas, Home Assistant, value.js, daraksha, gaggle, slides, tracker, invitation |
| GlassDock's `backgroundCanvas` and `backdropMode` (Z-18) | Z-18 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, daraksha, gaggle, invitation and tracker | value.js; `backdropMode` waits on D3's route |
| --radius and controlSizeClass (Z-20, W-C.4) | Z-20 | atlas, Home Assistant, value.js, fourier, slides, invitation and tracker, dns-analysis | fourier |
| Chip's `mode` becomes booleans (Z-21) | Z-21 | value.js, gaggle, speedtest | value.js, gaggle (`tranche-c`), speedtest |
| --radius-panel and --radius-strip (Z-21) | Z-21 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, fourier, slides | atlas, Home Assistant, value.js, keyframes.js, fourier |
| Command's `open`, `defaultOpen` and `update:open` (Z-21) | Z-21 | fourier | fourier |
| Sheet's `side` takes `start` and `end` (Z-21) | Z-21 | atlas, value.js, keyframes.js, daraksha, gaggle, speedtest, dns-analysis | atlas, value.js, daraksha, gaggle, speedtest |
| AuroraMedium's values, the atoms helpers, vividness and huePath | Z-23 | atlas, value.js, keyframes.js, daraksha, gaggle, speedtest | value.js, keyframes.js, gaggle, atlas |
| The specular gleam: vSpecular, createSpecularWriter, useSpecularTracking, .glass-specular-track, --glass-specular-* | Z-7 | atlas, Home Assistant, keyframes.js, gaggle, speedtest | atlas, speedtest, Home Assistant, gaggle |
| The press indent: useLiquidPress, tap-squish, --scale-press*, interactive-item's press | Z-7 | atlas, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, speedtest | atlas, Home Assistant, value.js, keyframes.js, gaggle, speedtest |
| --spring-press and its family (W-R.1 OQ-5, conditional) | Z-7 | atlas, sci dashboards, Home Assistant, value.js, fourier, gaggle, invitation and tracker | proposed kept; else seven sites |
| --scale-hover, the grain, the enter blurs, --lq-stretch-*, the second slide, .is-cel | Z-7 | atlas, Home Assistant, value.js, fourier, daraksha, slides, invitation and tracker, speedtest | Home Assistant, value.js, fourier, daraksha, slides, speedtest |
| .glass-capsule-hover outside a dock | specular | Home Assistant, value.js, keyframes.js | keyframes.js; Home Assistant (a comment) |
| The Button's --glass-btn-press-t write | specular | value.js | value.js |
| ./sidebar | COLO-2 | fourier | fourier, unless `useSidebarState` keeps its door |
| --configurator-stage-min | Z-27 | none | none |
| disableTransitions and setDisableTransitions | Z-27 | atlas, fourier, gaggle, invitation and tracker | atlas, tracker |
| WARP_RESPONSE, WARP_ZETA and the warp's response and zeta options | Z-27 | none | none |
| DISSOLVE_DIALECTS, dissolveDialect and their types | Z-27 | none | none |
| SelectTrigger's `w-full` and EasingCurve's `travel` | Z-27 | none | read at the release candidate |
| The cut cap's tokens (W-I.1) | Z-27 | Home Assistant, value.js, gaggle | gaggle (`tranche-c`) |
| R-314: exports removed in earlier majors with no MIGRATION row | Z-27 | none | none |
| R-338: MetricStack and the metric files move to speedtest | Z-27 | atlas, Home Assistant, fourier, gaggle, invitation and tracker, speedtest | proposed struck; else gaggle, tracker |
| F-26's dropped picker prop | Z-27 | read in prose | not yet named |

## 1. BM-9's removals

BM-9 names eight removals. Two have changed under them since the wave was written: the SegmentedTabs drag is no longer a `draggable` prop, and two of the cited site lines have moved.

### useSpringMount

**Definition on release/11.2.0.** `src/composables/motion/spring/useSpringMount.ts:160`, published on `./motion` (`src/composables/motion/index.ts:20`). The root index names it only in a comment (`src/index.ts:39`); BM-9's "and the root index" has no export to remove.

Glass readers on the tree, by file: src 7, tests 3. Code lines in `src` (comments left out):

- `src/components/dialog/DialogContent.vue:18` import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
- `src/components/dialog/DialogContent.vue:162` const springMount = useSpringMount({
- `src/components/sheet/SheetContent.vue:10` import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
- `src/components/sheet/SheetContent.vue:152` const springMount = useSpringMount({ open: slideOpen, preset: "bloom" });
- `src/composables/motion/index.ts:20` export * from "./spring/useSpringMount";
- `src/composables/motion/spring/useSpringMount.ts:160` export function useSpringMount(options: UseSpringMountOptions): SpringMountRef {


**Home Assistant** (1 line):

- `frontend/src/core/sheet.css:144` @source "../../node_modules/@mkbabb/glass-ui/dist/useSpringMount-D1VbogrA.js"; [master, apx/ui-r16]

**keyframes.js** (2 lines):

- `demo/app/dock/menu/KeyboardShortcutsModal.vue:44` 'useSpringMount' entrance, and the dialog's graph already pays for [origin/master, kf662]
- `test/physics/spring-settle-exact.test.ts:8` * 'useSpringMount') never saw the spring arrive. [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `useSpringMount`.

**Reading.** Glass's two callers stay until BM-6 moves them: `DialogContent.vue:162` and `SheetContent.vue:152`. No site imports it. Home Assistant's `frontend/src/core/sheet.css:144` lists the hashed chunk `dist/useSpringMount-D1VbogrA.js` as a Tailwind `@source`. That line names a build file, not the export; it is the `@source` row in section 5.

**MIGRATION.** Removed from `./motion`, no successor. No site changes a line.

### useSelectionIndicator

**Definition on release/11.2.0.** `src/composables/motion/morph/useSelectionIndicator.ts:85`, published on `./motion-core` (`src/composables/motion/core/index.ts:115`). Its glass caller is `useSelectionGroup.ts:2`, reached by SegmentedTabs and DockLayerGroup.

Glass readers on the tree, by file: src 9, tests 6. Code lines in `src` (comments left out), the first 6 of 10:

- `src/components/dock/styles/layer-group.css:328` traveling-indicator writer ('useSelectionIndicator', via 'useSelectionGroup'),
- `src/components/tabs/README.md:74` The writer is 'useSelectionIndicator', the library's ONE traveling-indicator writer,
- `src/components/tabs/README.md:107` 'useSelectionIndicator', not a tabs-local leaf. The 'styles/' pair was on disk and
- `src/components/tabs/README.md:124` - 'useSelectionGroup' / 'useSelectionIndicator'
- `src/components/tabs/styles/segmented.css:99` ('useSelectionIndicator'). A strip whose tabs fit is no scroller: a scroll
- `src/composables/motion/core/index.ts:115` export * from "../morph/useSelectionIndicator";

Site readers: none at any ref read.

*Keys:* `useSelectionIndicator`.

**Reading.** No site imports it.

**MIGRATION.** Removed from `./motion-core`; the selection mark 11.4.0 ships takes its place inside glass. No site changes a line.

### useTabDragMorph

**Definition on release/11.2.0.** `src/components/tabs/composables/useTabDragMorph.ts:47`, called once at `SegmentedTabs.vue:142`. It is not published: no entry exports it (`readings/surface.tsv`).

Glass readers on the tree, by file: src 5. Code lines in `src` (comments left out):

- `src/components/tabs/README.md:96` │ └── useTabDragMorph.ts # the pull/drag-to-morph liquid-tab gesture (useDragMorph)
- `src/components/tabs/README.md:136` - 'useTabDragMorph' — the ':draggable' pull/drag-to-morph liquid-tab gesture,
- `src/components/tabs/SegmentedTabs.vue:30` import { useTabDragMorph } from "./composables/useTabDragMorph";
- `src/components/tabs/SegmentedTabs.vue:142` const { dragEnabled, drag } = useTabDragMorph({
- `src/components/tabs/composables/useTabDragMorph.ts:47` export function useTabDragMorph(
- `src/styles/tokens/scheme-motion.css:131` getters in useSelectionIndicator / useTabDragMorph / useLiquidPress read

Site readers: none at any ref read.

*Keys:* `useTabDragMorph`.

**Reading.** Not a public name, so its removal needs no MIGRATION row. Its bytes go with the drag (next section).


### The SegmentedTabs drag (BM-9's `:draggable`)

**Definition on release/11.2.0.** SegmentedTabs has no `draggable` prop on release/11.2.0. The drag is armed by `motion` (`src/components/tabs/types.ts:95`, documented at `:88-94`): `"full"`, the default, lets the pill follow a pointer, and `"reduced"` and `"off"` give the click-only strip. `SegmentedTabs.vue:147` passes `draggable: () => motionAxis.armed.value` to `useTabDragMorph`. The drag's stylesheet is `src/components/tabs/styles/drag.css` (`.glass-drag-grabbable`, `.glass-drag-lift`), shared with DockLayerGroup's switcher drag.

Glass readers on the tree: none.

Site readers: none at any ref read.

*Keys:* `SegmentedTabs-draggable`.

SegmentedTabs is mounted from glass at seven sites, every one on the default `motion`, so every one drags today: atlas (`src/filter/ui/components/YearScrubber.vue`), the sci dashboards (three filter bars), value.js (three demo panels), keyframes.js (`EasingCatalogue.vue`), fourier (`EquationModeToggle.vue`, `GalleryView.vue`), the tracker (`admin/App.vue` and four more), speedtest (six files). Home Assistant imports the drag's stylesheet by path: `frontend/src/core/sheet.css:46`, `@import "…/dist/components/tabs/styles/drag.css"`.

**Reading.** No site sets `motion` or `draggable` on SegmentedTabs, so no template line changes; the drag leaves every mounted strip at once. With the drag gone, `motion` on SegmentedTabs chooses nothing, so it leaves with it. One point is open for the lane: BM-0's drafted affordance row for the SegmentedTabs mark reads "drag where the host opts in" (`study/pass-10/precepts.md:78`), which keeps an opt-in drag, while BM-9 removes the drag. BM.md's rule ("where a precept and DESIGN disagree, the wave stops") applies before this removal is built.

**MIGRATION.** SegmentedTabs no longer follows a drag; a tap or the arrow keys select. Its `motion` prop is removed. Home Assistant deletes `sheet.css:46`, the `drag.css` import, once DockLayerGroup's switcher also leaves (the stylesheet has no other reader).

### The CTA seat: useDockCtaReceive, useLiquidReveal, cta-seat.css

**Definition on release/11.2.0.** `useDockCtaReceive`: `src/composables/motion/morph/useDockCtaReceive.ts:146`, published on `./motion` (`motion/index.ts:55`, with `DOCK_CTA_RECEIVE_BANDS`) and again on `./dock` (`dock/index.ts:86-90`, one of the dock release's 17 names). `useLiquidReveal`: `src/composables/motion/reveal/useLiquidReveal.ts:63`, on `./motion` (`motion/index.ts:47`). `cta-seat.css`: `src/components/dock/styles/cta-seat.css`, imported by `dock/styles/index.css:84`.

Glass readers on the tree, by file: src 10, tests 3. Code lines in `src` (comments left out), the first 6 of 30:

- `src/components/dock/index.ts:86` useDockCtaReceive,
- `src/components/dock/index.ts:89` type DockCtaReceivePreset,
- `src/components/dock/index.ts:90` } from "../../composables/motion/morph/useDockCtaReceive";
- `src/components/dock/styles/index.css:83` dock cascade — a net-new surface around the byte-untouched useDockCtaReceive morph. */
- `src/components/dock/styles/morph.css:77` (useElementMorph.ts:229, useLiquidReveal.ts:74, useDockCtaReceive.ts:245
- `src/composables/motion/index.ts:55` export * from "./morph/useDockCtaReceive";


**speedtest** (2 lines):

- `src/design/pop-grammar.css:95` --gilt-budget-earned: "dock-cta-forward-edge \| personal-best-garnish"; [glass-10.1]
- `src/design/tokens.css:696` --dock-cta-affordance-delta: 0.14; [glass-10.1]

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `useDockCtaReceive`, `useLiquidReveal`, `cta-seat`.

**Reading.** No site imports either composable or the stylesheet. speedtest's `--dock-cta-*` lines are its own tokens. Home Assistant reaches `cta-seat.css` only through `dock/styles/index.css`, so the import line goes inside glass and Home Assistant's path import is unchanged.

**MIGRATION.** `useDockCtaReceive` (from `./motion` and `./dock`), `DOCK_CTA_RECEIVE_BANDS`, `useLiquidReveal` and their types are removed, no successor. No site changes a line.

### ./fourier-math and the fourier-field barrel's maths names

**Definition on release/11.2.0.** `./fourier-math` (`package.json:275-277`) publishes `src/components/fourier-field/math.ts`: `comp`, `positionsAt`, `partialSumAt`, `dftFromPoints`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`, and the types `BasisComponent` and `HarmonicTerm`. The `./fourier-field` barrel re-exports `dftFromPoints`, `partialSumAt`, `positionsAt`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS` and `BasisComponent` (`fourier-field/index.ts:2-11`).

Glass readers on the tree, by file: package.json 1, scripts 1, tests 1, demo 2, src 6. Code lines in `src` (comments left out), the first 6 of 28:

- `src/components/fourier-field/FourierField.vue:12` type BasisComponent,
- `src/components/fourier-field/FourierField.vue:46` spectrum?: readonly BasisComponent[];
- `src/components/fourier-field/index.ts:3` dftFromPoints,
- `src/components/fourier-field/index.ts:4` partialSumAt,
- `src/components/fourier-field/index.ts:5` positionsAt,
- `src/components/fourier-field/index.ts:10` type BasisComponent,


**fourier** (32 lines):

- `packages/fourier/src/index.ts:2` export type { BasisComponent, Spectrum } from "./spectrum.js"; [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:18` export interface BasisComponent { [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:58` export function toComponents(s: Spectrum): BasisComponent[] { [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:59` const out: BasisComponent[] = []; [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:69` export function fromComponents(cs: readonly BasisComponent[]): Spectrum { [origin/master, f62g]
- `web/e2e/unit/one-fourier-engine.vitest.ts:18` it("takes BasisComponent from the package", () => { [origin/master, f62g]
- `web/e2e/unit/one-fourier-engine.vitest.ts:20` /export type \{ BasisComponent \} from "@mkbabb\/fourier";/, [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:159` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:273` const components = computed<BasisComponent[]>(() => { [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.test.ts:11` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.test.ts:25` const COMPONENTS: BasisComponent[] = [ [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.ts:5` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.ts:27` components: MaybeRefOrGetter<BasisComponent[]>, [origin/master, f62g]
- `web/src/components/shared/CoefficientsPanel.vue:4` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- and 18 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `fourier-math`, `fourier-maths-names`.

**Reading.** No site imports `./fourier-math`, and no site imports a maths name from glass. Every fourier line is fourier's own `BasisComponent` (its `@mkbabb/fourier` package, `packages/fourier/src/spectrum.ts:18`, and `web/src/lib/types`). The package's counterparts, read at fourier `8fa4188` (`packages/fourier/src/index.ts`, version 0.2.0): `spectrumOf` (`transform.ts:68`) with `toComponents` (`spectrum.ts:58`) for `dftFromPoints`; `evaluateAt` (`evaluate.ts:79`) for `partialSumAt`; `chainAt` (`evaluate.ts:116`) for `positionsAt`; its `BasisComponent` type. The figure presets (`makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`) are not BM-9's; they stay on `./fourier-field` unless BM-13 moves them.

**MIGRATION.** `./fourier-math` is removed, and `./fourier-field` no longer exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`. Import the package's functions from `@mkbabb/fourier`. No site changes a line.

### DockLayerGroup's switcher and `show-switcher`

**Definition on release/11.2.0.** `src/components/dock/DockLayerGroup.vue`: `showSwitcher` (`:57`, default `true` at `:70`), `switcherPosition` (`:59`), the switcher's pull-to-switch drag through `motion` (`:67`), `orientation` (`:55`). The switcher's classes are `.dock-layer-switcher*` and its tokens `--dock-layer-switcher-*` (`dock/styles/layer-group.css`).

Glass readers on the tree, by file: src 7, tests-visual 14, tests 2. Code lines in `src` (comments left out), the first 6 of 36:

- `src/components/dock/DockLayerGroup.vue:57` showSwitcher?: boolean;
- `src/components/dock/DockLayerGroup.vue:59` switcherPosition?: "start" \| "end";
- `src/components/dock/DockLayerGroup.vue:70` showSwitcher: true,
- `src/components/dock/DockLayerGroup.vue:71` switcherPosition: "start",
- `src/components/dock/DockLayerGroup.vue:120` const switcherIsTablist = computed(() => props.showSwitcher && layers.value.length > 1);
- `src/components/dock/DockLayerGroup.vue:212` :class="[axis, 'switcher-${switcherPosition}']"


**Home Assistant** (2 lines):

- `frontend/src/styles/scale.css:146` --dock-layer-switcher-gap: 2px; [master, apx/ui-r16]
- `frontend/src/styles/scale.css:147` --dock-layer-switcher-padding: 2px; [master, apx/ui-r16]

**value.js** (2 lines):

- `demo/shell/dock/Dock.vue:306` <DockLayerGroup v-model:active="activeLayer" :show-switcher="false"> [origin/master, val-431]
- `demo/shell/dock/Dock.vue:306` <DockLayerGroup :show-switcher="false"> (imported from glass) [origin/master, val-431]

**daraksha** (4 lines):

- `src/shell/SiteDock.vue:242` <DockLayerGroup v-model:active="layer" :show-switcher="false" class="layers"> [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.ts:25` h(DockLayerGroup, { active, showSwitcher: false }, () => [ [origin/master, ship-1204]
- `test/glass-repro/dock-press-scroll.ts:25` h(DockLayerGroup, { active: active.value, "onUpdate:active": (v: string) => (active.value = v), showSwitcher: false }, () => [ [origin/master, ship-1204]
- `src/shell/SiteDock.vue:242` <DockLayerGroup :show-switcher="false"> (imported from glass) [origin/master, ship-1204]

Built copies of glass, not readers: Home Assistant 3 files, value.js 1 file.

*Keys:* `switcher`, `DockLayerGroup-props`.

**Reading.** Two sites pass `:show-switcher="false"`, at lines moved from BM-9's citations: value.js `demo/shell/dock/Dock.vue:306` (BM-9: `:305`) and daraksha `src/shell/SiteDock.vue:242` (BM-9: `:244`), on both refs of each. daraksha's two repro harnesses pass `showSwitcher: false` through `h()`. Home Assistant sets `--dock-layer-switcher-gap` and `--dock-layer-switcher-padding` (`frontend/src/styles/scale.css:146-147`), which become dead declarations. No site sets `switcherPosition`, `orientation` or `motion` on DockLayerGroup. O-211's reading (DockLayerGroup pulls the switcher's machinery, about 5.8 KB gzip) is B19's, not this census's.

**MIGRATION.** DockLayerGroup draws no switcher; `showSwitcher`, `switcherPosition`, `motion` and `orientation` are removed from it (the last three are also among the dock release's 17). value.js and daraksha delete `:show-switcher="false"`; daraksha deletes `showSwitcher: false` from its two harnesses; Home Assistant deletes its two `--dock-layer-switcher-*` lines.

### --ease-cartoon-punch (Z-16)

**Definition on release/11.2.0.** `src/styles/tokens/scheme-motion.css:151` (`var(--spring-panel)`), with its reduced arm at `:268` (`var(--ease-standard)`). Read in glass by `glass/glass-atom.css:51-52` and four more `src` files until BM-3 moves them.

Glass readers on the tree, by file: src 5, tests-visual 1, tests 2. Code lines in `src` (comments left out), the first 6 of 7:

- `src/styles/glass/glass-atom.css:51` translate var(--spring-panel-duration) var(--ease-cartoon-punch),
- `src/styles/glass/glass-atom.css:52` scale var(--spring-panel-duration) var(--ease-cartoon-punch);
- `src/styles/tokens/scheme-motion.css:144` '--ease-cartoon-punch' names the loud arrival (a selectable chip, the slider's
- `src/styles/tokens/scheme-motion.css:151` --ease-cartoon-punch: var(--spring-panel);
- `src/styles/tokens/scheme-motion.css:261` GOO. The fade survives. '--ease-cartoon-punch' re-aliases to the non-overshooting
- `src/styles/tokens/scheme-motion.css:268` --ease-cartoon-punch: var(--ease-standard);


**value.js** (1 line):

- `demo/palettes/inspector/PaletteInspector.vue:531` translate var(--duration-fast) var(--ease-cartoon-punch), [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/scenes/spring/SpringPhysicsFacet.vue:532` scale var(--duration-normal, 240ms) var(--ease-cartoon-punch); [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `--ease-cartoon-punch`.

**Reading.** Two site readers, as BM-9 says, one at a moved line: value.js `demo/palettes/inspector/PaletteInspector.vue:531` and keyframes.js `demo/scenes/spring/SpringPhysicsFacet.vue:532` (BM-9: `:531`), on both refs of each.

**MIGRATION.** Removed. Read `--spring-present` instead. value.js and keyframes.js each change one transition line.

### The Slider's `loupe` (Z-2)

**Definition on release/11.2.0.** `src/components/slider/types.ts:41` (`loupe?: boolean`), default `false` (`Slider.vue:34`). Opt-in since 11.0.2; while a slider with `loupe` is held it mounts the lens and the focus veil (`Slider.vue:591-614`, `loupeRef` at `:577`), and the drag-velocity bridge feeds the lens (`:579-586`). 11.1.2 cured its rendering (train row 204).

Glass readers on the tree: none.

Site readers: none at any ref read.

*Keys:* `Slider-loupe`.

**Reading.** No site sets it on Slider or LabeledSlider.

**MIGRATION.** Removed, no successor; the Slider's expanded view, on by default from 11.4.0, is what a held slider shows. No site changes a line.

### useScrollChrome and velocityGate (BM-9's changed bar; Z-27)

**Definition on release/11.2.0.** `src/composables/motion/scroll/useScrollChrome.ts:111`, on `./motion-core` (`core/index.ts:98`); `velocityGate` at `:58`. `src/styles/scroll-chrome.css` keeps its path (BM-9).

Glass readers on the tree, by file: src 10, tests 2. Code lines in `src` (comments left out), the first 6 of 22:

- `src/components/dock/composables/useDockSearch.ts:60` useScrollChrome,
- `src/components/dock/composables/useDockSearch.ts:61` type UseScrollChromeReturn,
- `src/components/dock/composables/useDockSearch.ts:62` } from "../../../composables/motion/scroll/useScrollChrome";
- `src/components/dock/composables/useDockSearch.ts:119` scrollChrome: UseScrollChromeReturn \| null;
- `src/components/dock/composables/useDockSearch.ts:282` let scrollChrome: UseScrollChromeReturn \| null = null;
- `src/components/dock/composables/useDockSearch.ts:284` scrollChrome = useScrollChrome(options.scrollContainer, {


**atlas** (16 lines):

- `src/platform/chrome/background/composables/useAtmosphereActivity.ts:23` // their substitute). The PRM source is injectable (the 'useScrollChrome'/'useAuroraVeil' DI style) so a [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAtmosphereActivity.ts:89` // 'useScrollChrome' DI style). Instantiated ONLY when no override is passed ('??' short-circuit). [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.vue:65` import { useScrollChrome } from "./composables/useScrollChrome.js"; [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:296` const { atTop } = useScrollChrome({ source: scrollProgress }); [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/index.ts:8` export * from "./useScrollChrome.js"; [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/useDockCollapse.ts:18` // • collapse-on-scroll ('@/platform/chrome/dock/composables/useScrollChrome'): the atlas-LOCAL scroll-edge hook [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useDockCollapse.ts:82` * reactive register bridge, the bloom, the portal pin and the atlas-local 'useScrollChrome' [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:1` // platform/composables/useScrollChrome.ts — THE COLLAPSE-ON-SCROLL EDGE (CD-05 · O-A21). [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:54` export interface UseScrollChromeOptions { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:71` export interface UseScrollChromeReturn { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:97` export function useScrollChrome( [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:98` opts: UseScrollChromeOptions = {}, [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:99` ): UseScrollChromeReturn { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.vue:64` import { useScrollChrome } from "./composables/useScrollChrome.js"; [u/lv-atlas]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (4 lines):

- `frontend/scripts/gates/bundle_budget.ts:286` * 'useScrollChrome' and its scroll reader ('tiles/dock_fold.ts', in the dock's chunk). Every [master, apx/ui-r16]
- `frontend/src/core/sheet.css:41` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/scroll-chrome.css"; [master, apx/ui-r16]
- `frontend/src/tiles/dock_fold.ts:21` * of round 14's F1). Round 14 read glass-ui's 'useScrollChrome', whose ramp anchors each leg at its [master, apx/ui-r16]
- `frontend/src/tiles/dock_fold.ts:59` * chrome's own range ('useScrollChrome''s 'collapseRangePx'), so a control scrolled into view a [master, apx/ui-r16]

Built copies of glass, not readers: Home Assistant 1 file.

*Keys:* `useScrollChrome`, `velocityGate`.

**Reading.** No site imports glass's `useScrollChrome`. atlas's hits are its own composable of the same name (`src/platform/chrome/dock/composables/useScrollChrome.ts:97`). Home Assistant imports `styles/scroll-chrome.css` by path (`frontend/src/core/sheet.css:41`), which BM-9 keeps, and names the composable in two comments. No site passes `velocityGate`.

**MIGRATION.** `useScrollChrome` sets its state once per change of direction and plays the change on one curve; `velocityGate` is removed, no successor. No site changes a line.

## 2. The dock release's 17 names (Z-15, question 20), and the dock's other 12.0.0 names

The 17 are `MEASURE-7.md:224-231` (the wi8 branch's count, `RULINGS-9.md:712`): `DockBackgroundToggle` with its three props and its emit; `useDockSearch` and `#search`; `useDockCtaReceive` from `./dock` (section 1); `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY`; DockLayerGroup's `orientation`, `switcherPosition`, `motion` (section 1); DockControl's `as` and `asChild`; DockSeparator's `anchor`. All 17 still exist on release/11.2.0. Two of them now have readers that the November reads did not find.

### DockBackgroundToggle, its props `paused`, `pauseLabel`, `playLabel` and its emit `update:paused`

**Definition on release/11.2.0.** `src/components/dock/DockBackgroundToggle.vue` (props `:36-40`, emit `:49`), exported at `src/components/dock/index.ts:37`. Glass's own readers are the Blob README, three demo stories and the 11.0.2 hover harness.

Glass readers on the tree, by file: src 7, tests-visual 1, tests 4. Code lines in `src` (comments left out), the first 6 of 9:

- `src/components/blob/README.md:103` 'DockBackgroundToggle' (or equivalent) pause control per WCAG 2.2.2 (see [Accessibility](#accessibility)).
- `src/components/blob/README.md:123` \| 'paused' \| 'boolean' \| 'false' \| 'v-model:paused' — the declarative WCAG-2.2.2 pause seam. 'true' parks the render loop, 'false' resta
- `src/components/blob/README.md:282` background, wire 'v-model:paused' (or 'pause()'/'resume()') to a 'DockBackgroundToggle' (WCAG 2.2.2).
- `src/components/blob/README.md:368` PRM). Wire 'v-model:paused' (or 'pause()'/'resume()') to a 'DockBackgroundToggle'. This is distinct
- `src/components/blob/README.md:375` import { DockBackgroundToggle } from "@mkbabb/glass-ui/dock";
- `src/components/blob/README.md:388` <DockBackgroundToggle v-model:paused="paused"> (glass)


**speedtest** (2 lines):

- `src/App.vue:392` // The 'DockBackgroundToggle' pause/play control was REMOVED at W14 [glass-10.1]
- `src/components/Dock.vue:376` DDR-AV-PAUSE / D5 (W14) — the 'DockBackgroundToggle' [glass-10.1]

*Keys:* `DockBackgroundToggle`, `DockBackgroundToggle-props`.

**Reading.** No site mounts it. speedtest names it in two comments that record its removal there.

**MIGRATION.** Removed. Wire any button to the Blob's or Aurora's `pause()` and `resume()`, or to `v-model:paused`; in a dock, a `DockControl`. No site changes a line.

### useDockSearch, its types, and its scroll options

**Definition on release/11.2.0.** `src/components/dock/composables/useDockSearch.ts:146`, exported at `dock/index.ts:106`, types `UseDockSearchOptions` and `UseDockSearchReturn` at `composables/index.ts:10`. W-0.8's options: `collapseOnScroll` (`:90`), `scrollContainer` (`:92`), `chromeRef` (`:94`), and the return's `scrollChrome` (`:119`).

Glass readers on the tree, by file: scripts 1, src 6, tests 3. Code lines in `src` (comments left out), the first 6 of 20:

- `src/components/dock/GlassDock.vue:805` shrink-wraps; no second engine). The consumer composes 'useDockSearch'
- `src/components/dock/composables/index.ts:9` export { useDockSearch } from "./useDockSearch";
- `src/components/dock/composables/index.ts:10` export type { UseDockSearchOptions, UseDockSearchReturn } from "./useDockSearch";
- `src/components/dock/composables/useDockSearch.ts:64` export interface UseDockSearchOptions<T extends SearchableItem = SearchableItem> {
- `src/components/dock/composables/useDockSearch.ts:113` export interface UseDockSearchReturn<T extends SearchableItem = SearchableItem> {
- `src/components/dock/composables/useDockSearch.ts:146` export function useDockSearch<T extends SearchableItem = SearchableItem>(


**gaggle** (3 lines):

- `dashboard/scripts/test/report/rw10dock.test.ts:116` expect(s).not.toMatch(/useDockSearch\|useFuzzySearch/); [site-r-w6]
- `dashboard/src/report/find.ts:96` // glass's useDockSearch was the plan's matcher. Its fuzzy engine names its rank with a word the vendor gate bars from [site-r-w6]
- `dashboard/src/report/page/dock/DockSearch.vue:8` // Role-free: no word of either lens is written here. (glass's useDockSearch is not used: its matcher's words are barred [site-r-w6]

*Keys:* `useDockSearch`, `useDockSearch-options`.

**Reading.** No site imports it. gaggle names it in two comments and asserts its absence in a test (`dashboard/scripts/test/report/rw10dock.test.ts:116`).

**MIGRATION.** `useDockSearch` and its types are removed, with its scroll options. A page ranks its own search rows (a command dialog, or its own field). No site changes a line.

### The `#search` slot and its field

**Definition on release/11.2.0.** `src/components/dock/GlassDock.vue:811` (`<div v-if="$slots.search" class="dock-search-field">`), styled by `src/components/dock/styles/search.css` and `--dock-search-*` tokens.

Glass readers on the tree, by file: src 8, tests-visual 5, tests 1. Code lines in `src` (comments left out), the first 6 of 18:

- `src/components/dock/GlassDock.vue:799` [2026-08-12 · BK #47 W1 SURFACE] Rendered when the '#search' slot is
- `src/components/dock/GlassDock.vue:807` '.dock-search-field' surface reads the tint seam (dock/search.css) so
- `src/components/dock/GlassDock.vue:811` <div v-if="$slots.search" class="dock-search-field">
- `src/components/dock/styles/density.css:89` trigger-points: the shrink BEGINS at '--dock-search-shrink-start' of scroll and
- `src/components/dock/styles/density.css:90` reaches the compact form at '--dock-search-shrink-end' (the words
- `src/components/dock/styles/density.css:97` --dock-search-shrink-start: calc(0rem * var(--dock-scale));


**atlas** (8 lines):

- `src/platform/chrome/dock/components/DockSearch.vue:101` class="dock-search-field tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:111` <Search class="dock-search-field__icon" :stroke-width="1.75" aria-hidden="true" /> [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:112` <span class="dock-search-field__word">Search</span> [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:144` .dock-search-field { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:163` .dock-search-field:hover { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:166` .dock-search-field:focus-visible { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:170` .dock-search-field__icon { [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:175` .dock-search-field { [u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:148` --dock-search-field-gap: 6px; [master, apx/ui-r16]

**gaggle** (12 lines):

- `dashboard/scripts/test/report/rw10dock.test.ts:106` it("the pill, / and ⌘K arm it; the results are a lazy part in glass's #search slot, ranked by the site (no glass matcher)", () => { [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:111` expect(d).toMatch(/<template #search>/); [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:120` expect(code(src("page/dock/DockMain.vue"))).toMatch(/<template #search><slot name="search" \/><\/template>/); [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:123` expect(src("styles/dock.css")).toMatch(/@media \(min-width: 768px\) \{\s*\.r-dock\[data-searching\] \.dock-search-field \{\s*min-inline-size: 26\.25re [site-r-w6]
- `dashboard/src/report/page/PageDock.vue:312` <template #search> [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:14` // fades the run and lays its field over it, in glass's #search slot. The progress line runs along the lower edge; the [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:182` <template #search><slot name="search" /></template> [site-r-w6]
- `dashboard/src/report/styles/dock.css:317` /* ---- the search bar (DockSearch.vue), laid over the run in glass's #search slot: the capsule's whole width, 420 px or [site-r-w6]
- `dashboard/src/report/styles/dock.css:319` .r-dock .dock-search-field { [site-r-w6]
- `dashboard/src/report/styles/dock.css:326` .r-dock[data-searching] .dock-search-field { [site-r-w6]
- `dashboard/src/report/styles/dock.css:330` .r-dock[data-searching] .dock-search-field { [site-r-w6]
- `dashboard/src/shell/Dock.vue:3` // At 768 px and wider: the lamp, the worded view tabs, Find as a seat in the pill (11.0.1's #search slot renders below the pill, audit/W2/proofs.md), [site-r-w6]

**invitation and tracker** (1 line):

- `vite.config.ts:306` * shipped script either (nor builds one from a prefix) but for 'dock-search-field', which glass-ui's dock keeps [refine]

**dns-analysis** (2 lines):

- `frontend/src/pages/DomainsPage.vue:223` <template #search> [origin/master]
- `frontend/src/pages/InstitutionsPage.vue:232` <template #search> [origin/master]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `search-slot` (lines matching `#search|v-slot:search|slot=["']search|--dock-search|dock-search-field`).

**Reading.** **gaggle's newest line fills the slot.** At `site-r-w6` (`b4ebd351`, 2026-12-05 02:44) `dashboard/src/report/page/PageDock.vue:312` and `dashboard/src/report/page/dock/DockMain.vue:182` render `<template #search>`, `dashboard/src/report/styles/dock.css:317-330` styles `.dock-search-field`, and `rw10dock.test.ts:111` and `:120` assert the template. Question 12's premise (no site uses it) held at the November refs and does not hold today. dns-analysis's two `<template #search>` (`DomainsPage.vue:223`, `InstitutionsPage.vue:232`) sit in a GlassDock its files do not import from glass, and its `package.json` has no glass dependency, so they are not glass's. atlas's search is its own component (`src/platform/chrome/dock/components/DockSearch.vue`), but it reuses the class name `dock-search-field` (`:101`) beside its own rules (`:144-175`); glass's rules for that class leave with the slot, so atlas reads its field once on the release candidate. Home Assistant sets `--dock-search-field-gap` (`frontend/src/styles/scale.css:148`). The invitation's `vite.config.ts:311` lists `dock-search-field` among glass classes its build keeps.

**MIGRATION.** GlassDock has no `#search` slot and no search field. A site moves its field into a seat of its own, or opens its own search panel from a seat. gaggle moves the field its `#search` templates render (`PageDock.vue:312`, `DockMain.vue:182`) and updates the test and `dock.css` rules that name the slot; Home Assistant deletes `--dock-search-field-gap`; atlas checks its own `dock-search-field` without glass's rules.

### useDockContext, provideDockContext, DOCK_CONTEXT_KEY as exports

**Definition on release/11.2.0.** `src/components/dock/composables/dockContext.ts:84` (`DOCK_CONTEXT_KEY`) with its accessors, exported at `dock/index.ts:63-66`. `useOptionalDockContext` stays.

Glass readers on the tree, by file: src 5, tests 4. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dock/GlassDock.vue:45` import { DockFace, provideDockContext } from "./composables/dockContext";
- `src/components/dock/GlassDock.vue:355` provideDockContext({
- `src/components/dock/composables/dockContext.ts:81` "[glass-ui:dock] useDockContext() called outside <GlassDock>; use useOptionalDockContext() if the primitive may render outside a dock.",
- `src/components/dock/composables/dockContext.ts:84` export const { KEY: DOCK_CONTEXT_KEY } = ctx;
- `src/components/dock/composables/dockContext.ts:86` export function provideDockContext(context: DockContext): void {
- `src/components/dock/composables/dockContext.ts:91` export const useDockContext = ctx.use;


**keyframes.js** (1 line):

- `test/demo/app/dock-context-slot-resolution.test.ts:16` * 'GlassDock', its real 'provideDockContext', its real 'useDockState' collapse [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `dock-context`.

**Reading.** No site imports any of the three. keyframes.js names `provideDockContext` in a test comment (`test/demo/app/dock-context-slot-resolution.test.ts:16`); the test mounts a real GlassDock.

**MIGRATION.** The three exports are removed; inside a dock, read the context with `useOptionalDockContext`. No site changes a line.

### DockControl's `as` and `asChild`

**Definition on release/11.2.0.** `src/components/dock/DockControl.vue:64` (`as`, default `"button"` at `:78`) and `:66` (`asChild`).

Glass readers on the tree: none.


**atlas** (1 line):

- `src/charts/frame/PlateReadingDock.vue:106` <DockControl as="a"> (imported from glass) [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (2 lines):

- `web/src/components/layout/AppDock.vue:627` <DockControl as="a"> (imported from glass) [origin/master]
- `web/src/components/layout/AppDock.vue:621` <DockControl as="a"> (imported from glass) [f62g]

**invitation and tracker** (1 line):

- `src/parts/SiteDock.vue:272` <DockControl as="a"> (imported from glass) [refine]

*Keys:* `DockControl-as`.

**Reading.** **`as` has three readers**, each rendering a seat as a link with `as="a"`: atlas `src/charts/frame/PlateReadingDock.vue:106` (all three atlas refs), fourier `web/src/components/layout/AppDock.vue:627` (`origin/master`; `:621` at `f62g`), and the invitation `src/parts/SiteDock.vue:272` (`refine`). Each file imports DockControl from `@mkbabb/glass-ui/dock`. The wi8 count (SURFACE.md:125, "0 uses") is out of date for `as`. No site sets `asChild`.

**MIGRATION.** Proposal: keep `as` (a link seat has three sites) and remove `asChild` only. If the lane removes `as` as well, its row reads: DockControl always renders a button; a link seat wraps its content in the site's own `<a>` styled as a dock seat, and atlas, fourier and the invitation each change one seat.

### DockSeparator's `anchor`

**Definition on release/11.2.0.** `src/components/dock/DockSeparator.vue:54` (`anchor?: boolean`, default `false`).

Glass readers on the tree, by file: src 1, tests-visual 1. Code lines in `src` (comments left out):

- `src/components/dock/styles/layer-group.css:68` <DockSeparator anchor> (glass)

Site readers: none at any ref read.

*Keys:* `DockSeparator-anchor`.

**Reading.** No site sets it.

**MIGRATION.** Removed, no successor. No site changes a line.

### Z-15's additions: the collapsed summary's `aspect-ratio`, and R-339's prop count

**Definition on release/11.2.0.** The collapsed summary's square comes from `aspect-ratio: 1` on the summary pane (`src/components/dock/styles/morph.css:100`, cited by `density.css:59`). GlassDock's props on release/11.2.0 are eleven (`DockProps`, `src/components/dock/composables/useDockShellProps.ts:49-160`): `fitContent`, `backdropMode`, `shape`, `orientation`, `collapse`, `expandOn`, `run`, `anchor`, `collapsedLabel`, `hoverIntent`, `backgroundCanvas`.

**Reading.** The `aspect-ratio` is a rule, not a name; rulings-10's Q-10 decides it, and no site reads it (no key hit). R-339 asks for "fourteen props to eight". 11.0.0 already took GlassDock from fourteen props to six (CHANGELOG 11.0.0); the count since is eleven. The 12.0.0 rows remove `backgroundCanvas` (section 7) and may rename `backdropMode`'s values (section 7); no record names a further prop. This census proposes that B24 strike R-339 as a separate row, with that reason, and that the dock's 12.0.0 prop changes stay the named ones.


### The exposed `graspHeld`

**Definition on release/11.2.0.** `src/components/dock/GlassDock.vue:620` (`defineExpose`). RULINGS-6 keeps it through 11.2.0 and removes it in 12.0.0 "with the types".

Glass readers on the tree, by file: src 4. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dock/GlassDock.vue:323` graspHeld,
- `src/components/dock/GlassDock.vue:360` held: graspHeld,
- `src/components/dock/GlassDock.vue:609` watch(graspHeld, (held) => {
- `src/components/dock/GlassDock.vue:613` if (event.propertyName === "opacity" && !graspHeld.value) grasping.value = false;
- `src/components/dock/GlassDock.vue:620` graspHeld,
- `src/components/dock/GlassDock.vue:642` :data-held="graspHeld \|\| undefined"


**keyframes.js** (3 lines):

- `test/demo/app/dock-context-slot-resolution.test.ts:115` // exposed 'graspHeld', lit only by 'keepOpen("grasp")' — and the [origin/master, kf662]
- `test/demo/app/dock-context-slot-resolution.test.ts:120` expect(dock.vm.graspHeld).toBe(true); [origin/master, kf662]
- `test/demo/app/dock-context-slot-resolution.test.ts:125` expect(dock.vm.graspHeld).toBe(false); [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `graspHeld`.

**Reading.** keyframes.js reads it in a test: `dock.vm.graspHeld` at `test/demo/app/dock-context-slot-resolution.test.ts:120` and `:125`, on both refs.

**MIGRATION.** GlassDock no longer exposes `graspHeld`; read `isHeld`. keyframes.js changes its test's two expectations.

### Popover's `keepDockOpen`

**Definition on release/11.2.0.** `src/components/popover/Popover.vue:25`, default `false` (`:64`). RULINGS-6 makes it a no-op in the dock release and deletes it in 12.0.0; on release/11.2.0 it still holds a dock.

Glass readers on the tree, by file: src 6, tests-visual 2, tests 2. Code lines in `src` (comments left out):

- `src/components/dock/README.md:196` the component tree: a 'Popover keep-dock-open' there does not hold the dock, and the
- `src/components/dock/composables/useDockState.ts:632` 'keepOpen'/'release'/'isHeld' ('keepDockOpen'/'dockHeld') contract stands. */
- `src/components/popover/Popover.vue:25` keepDockOpen?: boolean;
- `src/components/popover/Popover.vue:64` keepDockOpen: false,
- `src/components/popover/Popover.vue:101` hold: () => resolvedOpen.value && props.keepDockOpen,
- `src/components/dock/composables/dockContext.ts:39` <Popover keep-dock-open> (glass)


**fourier** (13 lines):

- `web/src/components/auth/UserSlugBar.vue:45` * does through 'keep-dock-open'; glass's DropdownMenu has no such prop). */ [origin/master]
- `web/src/components/auth/UserSlugBar.vue:377` <Popover v-else keep-dock-open :open="showLogin" @update:open="(open) => (open ? (showLogin = true) : closeLogin())"> [origin/master]
- `web/src/components/equation/EquationTools.vue:63` <Popover keep-dock-open trigger="hover" :open-delay="200" :close-delay="150"> [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:457` * menu with it, under the reader. glass's DropdownMenu has no 'keep-dock-open' [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:716` <Popover keep-dock-open :open="aboutOpen" @update:open="onAboutOpen"> [origin/master]
- `web/src/components/auth/UserSlugBar.vue:44` * does through 'keep-dock-open'; glass's DropdownMenu has no such prop). */ [f62g]
- `web/src/components/auth/UserSlugBar.vue:375` <Popover v-else keep-dock-open :open="showLogin" @update:open="(open) => (open ? (showLogin = true) : closeLogin())"> [f62g]
- `web/src/components/layout/AppDock.vue:713` <Popover keep-dock-open :open="aboutOpen" @update:open="onAboutOpen"> [f62g]
- `web/src/components/auth/UserSlugBar.vue:377` <Popover keep-dock-open> (imported from glass) [origin/master]
- `web/src/components/equation/EquationTools.vue:63` <Popover keep-dock-open> (imported from glass) [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:716` <Popover keep-dock-open> (imported from glass) [origin/master]
- `web/src/components/auth/UserSlugBar.vue:375` <Popover keep-dock-open> (imported from glass) [f62g]
- `web/src/components/layout/AppDock.vue:713` <Popover keep-dock-open> (imported from glass) [f62g]

**daraksha** (5 lines):

- `src/scripture/TextSeat.vue:12` * glass's own 'keep-dock-open' (its popover reaches the enclosing dock through glass's dock context; no hold of the [origin/master, ship-1204]
- `src/scripture/TextSeat.vue:62` <Popover v-model:open="open" keep-dock-open> [origin/master, ship-1204]
- `src/shell/ControlsSeat.vue:22` * 'keep-dock-open' (scripture/TextSeat.vue). [origin/master, ship-1204]
- `src/shell/dockHold.ts:3` * component tree: glass's 'keep-dock-open' and its Slider's own hold never reach the dock (glass, 2026-11-12). [origin/master, ship-1204]
- `src/scripture/TextSeat.vue:62` <Popover keep-dock-open> (imported from glass) [origin/master, ship-1204]

**gaggle** (6 lines):

- `dashboard/src/report/page/DockChapters.vue:28` <Popover v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/DockSheets.team.vue:32` <Popover v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/dock/DockLevels.vue:37` <Popover v-if="compact" v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/DockChapters.vue:28` <Popover keep-dock-open> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/DockSheets.team.vue:32` <Popover keep-dock-open> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/dock/DockLevels.vue:37` <Popover keep-dock-open> (imported from glass) [site-r-w6]

*Keys:* `keepDockOpen`, `Popover-keepDockOpen` (lines matching `keep-dock-open|keepDockOpen`).

**Reading.** Three sites set `keep-dock-open` on glass's Popover: fourier (`EquationTools.vue:63`, `AppDock.vue:716`/`:713`, `UserSlugBar.vue:377`/`:375`), daraksha (`src/scripture/TextSeat.vue:62`), gaggle (`DockChapters.vue:28`, `DockSheets.team.vue:32`, `dock/DockLevels.vue:37`).

**MIGRATION.** Removed. A Popover opened from a dock's seat holds the dock open by itself from the dock release. fourier, daraksha and gaggle delete `keep-dock-open` (three, one and three lines).

### The dock tokens RULINGS-6 defers to 12.0.0

**Definition on release/11.2.0.** `--dock-plate-collapsed-tier` (`src/components/dock/styles/shell.css:129`), `--dock-open-pitches` (`run.css:123`), `--dock-open-seat` (`run.css:124`), and `--dock-icon-padding`, a knob with no declaration that `controls/icon-button.css:43` reads. `fitCurve` is not on the tree. RULINGS-6's other 12.0.0 items (`shape`'s two unused values, the 14 unused types, about 104 unused custom properties, the four output names) are counted on the wi8 branch, not here.

Glass readers on the tree, by file: demo 1, src 6, tests-visual 2, tests 1. Code lines in `src` (comments left out), the first 6 of 17:

- `src/components/dock/styles/controls/icon-button.css:36` '.glass-dock .dock-icon-button { padding: var(--dock-icon-padding,
- `src/components/dock/styles/controls/icon-button.css:41` standalone icon button (outside a dock) keeps only its '--dock-icon-padding'
- `src/components/dock/styles/controls/icon-button.css:43` padding: var(--dock-icon-padding, 0);
- `src/components/dock/styles/dock.css:119` var(--dock-plate-collapsed-tier) +
- `src/components/dock/styles/dock.css:122` var(--dock-plate-collapsed-tier)
- `src/components/dock/styles/index.css:207` the vertical dock's '--dock-open-pitches: 2' override must reach its own subtree. The


**atlas** (3 lines):

- `src/design/tokens/space.css:31` THE AX.W06 --dock-icon-padding BRIDGE IS RETIRED on the published 4.1.0 cut (J-GLASS arm a). [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:223` --dock-open-pitches: 1; [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:176` --dock-open-pitches: 1; [u/lv-atlas]

**Home Assistant** (12 lines):

- `frontend/src/tiles/css/tabs.css:59` (R14-D23): glass-ui's declared count of pitches its open seat spans ('--dock-open-pitches', 3 by [master, apx/ui-r16]
- `frontend/src/tiles/css/tabs.css:62` --dock-open-pitches: 1; [master, apx/ui-r16]
- `frontend/src/tiles/css/tabs.css:69` --dock-open-seat: auto; [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:9` * Variants ('shell.md' section 2): A, five icon seats with '--dock-open-pitches: 1'; B, the [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:42` /** '--dock-open-pitches' for B and C: glass-ui's 3, or G3's 4 when the longest word clips. */ [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:254` o.variant === "A" ? undefined : { "--dock-open-pitches": String(o.pitches) } [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/probe.css:49` --dock-open-pitches: 1; [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/probe.css:51` --dock-open-seat: 56px; [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r12_u1.witness.ts:305` // budget, glass-ui's '--dock-open-pitches'): the longest page name and a short one. [master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:91` expect(rule(tabs, ".shell-dock:not([data-worded])")).toMatch(/--dock-open-pitches: 1;/); [master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:92` expect(tabs).not.toMatch(/--dock-open-pitches: 4;/); [master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:94` expect(rule(tabs, ".shell-dock[data-worded]")).toMatch(/--dock-open-seat: auto;/); [master, apx/ui-r16]

**value.js** (3 lines):

- `demo/shell/dock/ActionBarToggle.vue:162` '.glass-dock .dock-icon-button { padding: var(--dock-icon-padding, …) }' [origin/master, val-431]
- `demo/shell/dock/ActionBarToggle.vue:164` the padding a dock seat wears is read from '--dock-icon-padding'; the seat [origin/master, val-431]
- `demo/shell/dock/ActionBarToggle.vue:168` --dock-icon-padding: 0.5rem 0.75rem; [origin/master, val-431]

**fourier** (1 line):

- `web/src/components/layout/AppDock.vue:131` * gives a current seat three pitches of the run ('--dock-open-seat'), which [origin/master, f62g]

**daraksha** (2 lines):

- `src/scripture/HeadDock.vue:192` --dock-icon-padding: calc((var(--hd-seat) - var(--hd-drawn)) / 2); [origin/master, ship-1204]
- `src/shell/SiteDock.vue:376` --dock-icon-padding: 0px; [origin/master, ship-1204]

**slides** (3 lines):

- `src/deck/DeckPager.vue:104` :has([aria-current]) at 'inline-size: var(--dock-open-seat)' (the one-current- [npig]
- `src/deck/DeckView.vue:248` --dock-icon-padding: 0; [npig]
- `src/decks/parkway-lab/theme.css:42` --dock-plate-collapsed-tier: 0.86; [npig]

*Keys:* `dock-12-tokens` (lines matching `--dock-plate-collapsed-tier|--dock-icon-padding|--dock-open-pitches|--dock-open-seat|fitCurve|fit-curve`).

**Reading.** Each token has site writers: `--dock-icon-padding` at value.js (`ActionBarToggle.vue:168`), daraksha (`HeadDock.vue:192`, `SiteDock.vue:376`) and slides (`DeckView.vue:248`); `--dock-open-pitches` at atlas (`Dock.css:223`) and Home Assistant (`tiles/css/tabs.css:62`, its tests); `--dock-open-seat` at Home Assistant (`tabs.css:69`); `--dock-plate-collapsed-tier` at slides (`decks/parkway-lab/theme.css:42`).

**MIGRATION.** Removed. A declaration that sets one becomes dead and is deleted: value.js one line, daraksha two, slides two, atlas one, Home Assistant three (and its tests that read them).

## 3. The focus-ring token and its aliases (Z-10)


### --focus-ring-shadow, --shadow-focus-ring and the `shadow-focus-ring` utility

**Definition on release/11.2.0.** `--focus-ring-shadow` at `src/styles/tokens/scale-paper.css:40`; `--shadow-focus-ring` with its utility at `src/styles/theme/bridges.css:343`.

Glass readers on the tree, by file: demo 2, src 17, tests 2. Code lines in `src` (comments left out), the first 14 of 25:

- `src/components/dark-mode-toggle/dark-mode-toggle.css:33` box-shadow: var(--focus-ring-shadow, var(--dock-ring));
- `src/components/data-table/styles.css:317` box-shadow: var(--focus-ring-shadow);
- `src/components/dock/styles/index.css:259` The two-stop '--focus-ring-shadow' this replaces spent its second stop on a
- `src/components/dock/styles/layer-group.css:307` ring register. ~~'box-shadow: var(--focus-ring-shadow); outline: none;'~~ — this
- `src/components/slider/styles.css:375` box-shadow: var(--focus-ring-shadow);
- `src/components/slider/styles.css:458` var(--focus-ring-shadow),
- `src/components/slider/styles.css:505` box-shadow: var(--focus-ring-shadow), var(--shadow-sm);
- `src/components/sortable-list/styles.css:202` box-shadow: var(--focus-ring-shadow);
- `src/components/timeline/Timeline.vue:584` box-shadow: var(--focus-ring-shadow);
- `src/styles/glass/control-surfaces.css:174` --focus-ring-shadow sibling). The byte-identical recipe is now ONE
- `src/styles/glass/overlay-plate.css:178` box-shadow: var(--focus-ring-shadow);'~~ — THE THIRD SITE OF THE ONE-PROPERTY
- `src/styles/theme/bridges.css:332` 'shadow-focus-ring' utility (--focus-ring-shadow register). The
- `src/styles/theme/bridges.css:336` @theme utility, not a 'shadow-[var(--focus-ring-shadow)]' arbitrary wrap.
- `src/styles/theme/bridges.css:339` 'git grep -n shadow-focus-ring HEAD -- src demo' → two hits, both in this


**value.js** (12 lines):

- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:410` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:321` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/debug/PointerDebugOverlay.vue:220` box-shadow: inset var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/display/ColorComponentDisplay/ColorComponentDisplay.vue:248` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/shared/ui/ColorSpaceSelector.vue:449` * ring is glass's own token, '--focus-ring-shadow'. It is re-applied here [origin/master, val-431]
- `demo/shared/ui/ColorSpaceSelector.vue:461` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/shared/ui/PaneHeader.vue:79` * '--focus-ring-shadow': a 2px ring + 8px glow) flat along its top. As the [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:89` * 'var(--focus-ring-shadow)'). A bare colour there is an invalid shadow, so the [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:91` * shape of glass's own '--focus-ring-shadow' (the width ring), tinted by [origin/master, val-431]
- `demo/styles/foundation.css:353` * glass-ui's '--focus-ring-shadow' recipe reads ONE retint knob [origin/master, val-431]
- `demo/workbenches/gradient/GradientVisualizer/GradientEasingEditor.vue:376` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `e2e/smoke/od2-first-row-ring.spec.ts:6` * box (glass's '--focus-ring-shadow' then; since o1109 canon V5 the house [origin/master, val-431]

**keyframes.js** (6 lines):

- `demo/components/instrument/timeline/components/SequenceLanes.vue:345` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/scenes/spring/SpringHeatmap.vue:800` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/styles/design-idioms.css:84` box-shadow: var(--focus-ring-shadow)'. The demo's same-named rule sits OUTSIDE [origin/master, kf662]
- `demo/styles/design-idioms.css:113` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/styles/playback-idiom.css:68` declared the '--focus-ring-shadow' ring and 'outline: none'. All FIVE subjects of [origin/master, kf662]
- `test/demo/instrument/playback-ribbon-contract.test.ts:624` } else if (/box-shadow:\s*var\(--focus-ring-shadow\)/.test(body)) { [origin/master, kf662]

**fourier** (2 lines):

- `web/src/style.css:600` \| sort -u' → '--focus-ring-color' · '--focus-ring-shadow' · [origin/master]
- `web/src/style.css:595` \| sort -u' → '--focus-ring-color' · '--focus-ring-shadow' · [f62g]

**daraksha** (9 lines):

- `src/pages/ScripturePage.vue:1828` box-shadow: var(--focus-ring-shadow); [origin/master]
- `src/pages/ScripturePage.vue:1882` box-shadow: var(--focus-ring-shadow); [origin/master]
- `src/shell/Gloss.vue:142` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/styles.css:123` --focus-ring-shadow: 0 0 0 var(--focus-ring-width, 2px) var(--site-ring); [origin/master]
- `src/veil/film/film.css:210` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/veil/veil.css:111` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/pages/ScripturePage.vue:1838` box-shadow: var(--focus-ring-shadow); [ship-1204]
- `src/pages/ScripturePage.vue:1892` box-shadow: var(--focus-ring-shadow); [ship-1204]
- `src/styles.css:124` --focus-ring-shadow: 0 0 0 var(--focus-ring-width, 2px) var(--site-ring); [ship-1204]

**gaggle** (1 line):

- `dashboard/proto/F3/style.css:48` box-shadow: var(--focus-ring-shadow); [site-r-w6]

**speedtest** (1 line):

- `src/design/tokens.css:813` '--focus-ring-color' / '--focus-ring-shadow' token chain; its [glass-10.1]

Built copies of glass, not readers: Home Assistant 3 files, value.js 3 files.

*Keys:* `focus-ring-shadow`.

**Reading.** W-R.1 says no rule reads `--focus-ring-shadow` after 11.1.1; on release/11.2.0 glass still reads it (the code lines above, among them `data-table/styles.css:317` and `dark-mode-toggle/dark-mode-toggle.css:33`), matching the placement's "14 readers". Sites: value.js reads it in six components, keyframes.js in three rules and one test, gaggle in one prototype. daraksha declares its own `--focus-ring-shadow` (`src/styles.css:124` at `ship-1204`, `:123` at `origin/master`) and reads that, so its five readers keep working. No site reads `--shadow-focus-ring` or the utility.

**MIGRATION.** `--focus-ring-shadow`, `--shadow-focus-ring` and `shadow-focus-ring` are removed. Put `.focus-ring` on the element (an outline `--focus-ring-width` wide, 2 px off its edge, `utilities/base.css:144-151`), or draw `outline: var(--focus-ring-width) solid var(--focus-ring-color)` with `outline-offset: 2px`. W-K.4's row names `--focus-ring-offset`, which is not declared on the tree. value.js changes six rules, keyframes.js three rules and its test's pattern, gaggle one prototype rule; daraksha's own token needs no change.

### --dock-ring and --dock-ring-color

**Definition on release/11.2.0.** `--dock-ring` at `src/styles/tokens/sizing.css:274`; `--dock-ring-color` at `src/components/dock/styles/index.css:263`, beside `--dock-ring-width` and `--dock-ring-offset` (`:261-262`).

Glass readers on the tree, by file: src 5, tests 1. Code lines in `src` (comments left out), the first 6 of 16:

- `src/components/dark-mode-toggle/dark-mode-toggle.css:33` box-shadow: var(--focus-ring-shadow, var(--dock-ring));
- `src/components/dock/styles/index.css:261` --dock-ring-width: var(--focus-ring-width);
- `src/components/dock/styles/index.css:262` --dock-ring-offset: var(--focus-ring-width);
- `src/components/dock/styles/index.css:263` --dock-ring-color: color-mix(in srgb, var(--focus-ring-color) 48%, transparent);
- `src/components/dock/styles/index.css:274` --dock-ring-reserve: calc(var(--dock-ring-width) + var(--dock-ring-offset));
- `src/components/dock/styles/index.css:309` ~~'box-shadow: var(--dock-ring); outline: none;'~~ — 'box-shadow' is ONE property


**Home Assistant** (1 line):

- `tests/frontend/unit/tiles/views_r11_look.test.ts:75` expect(tabs).not.toMatch(/--dock-ring-offset/); [master, apx/ui-r16]

**value.js** (8 lines):

- `demo/shell/dock/Dock.vue:480` trigger's '--dock-ring' (a geometric ring on a geometric [origin/master, val-431]
- `demo/shell/dock/Dock.vue:560` '--dock-ring-color' hook, the control set its rule names. */ [origin/master, val-431]
- `demo/shell/dock/Dock.vue:572` --dock-ring-color: var(--focus-ring-color); [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:88` * UIA-V-7: glass consumes '--dock-ring' as a whole 'box-shadow' (its default is [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:123` seam ('--dock-ring') is re-wired off the live accent onto the view [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:132` :style="{ '--dock-ring': viewRing }" [origin/master, val-431]
- `e2e/smoke/oracles/o15-dock-register.spec.ts:113` // shared dock focus ring is now an OUTLINE drawn '--dock-ring-offset' [origin/master, val-431]
- `e2e/smoke/oracles/o15-dock-register.spec.ts:115` // var(--dock-ring-width) solid …; outline-offset: … }'), no longer a [origin/master, val-431]

**fourier** (2 lines):

- `web/src/style.css:601` '--focus-ring-width' · '--control-edge-ring' · '--dock-ring' · …, and no [origin/master]
- `web/src/style.css:596` '--focus-ring-width' · '--control-edge-ring' · '--dock-ring' · …, and no [f62g]

**daraksha** (6 lines):

- `src/scripture/HeadDock.vue:205` --dock-ring-width: 1.5px; [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:206` --dock-ring-offset: 2px; [origin/master, ship-1204]
- `src/styles.css:104` rings take the same ink through its own tokens: --focus-ring-color, and the dock's --dock-ring-color whole (glass [origin/master]
- `src/styles.css:127` --dock-ring-color: var(--site-ring); [origin/master]
- `src/styles.css:105` rings take the same ink through its own tokens: --focus-ring-color, and the dock's --dock-ring-color whole (glass [ship-1204]
- `src/styles.css:128` --dock-ring-color: var(--site-ring); [ship-1204]

*Keys:* `dock-ring` (lines matching `--dock-ring(?:-color)?(?![-\w])|--dock-ring-(?:width|offset)`).

**Reading.** value.js writes `--dock-ring` inline (`demo/shell/dock/DockViewSelect.vue:132`) and sets `--dock-ring-color` (`demo/shell/dock/Dock.vue:572`); daraksha sets `--dock-ring-color` (`src/styles.css:128`), and `--dock-ring-width` and `--dock-ring-offset` (`src/scripture/HeadDock.vue:205-206`). W-K.4 removes `--dock-ring` and `--dock-ring-color` and says the dock reads the house ring; it does not say whether `--dock-ring-width` and `--dock-ring-offset` stay. The lane decides, and daraksha's two lines follow. `--dock-ring-reserve` (atlas, fourier, gaggle) is a different token and stays.

**MIGRATION.** `--dock-ring` and `--dock-ring-color` are removed; a dock seat's ring is the house ring, set through `--focus-ring-color`. value.js deletes its inline `--dock-ring` and its `--dock-ring-color` line, and daraksha its `--dock-ring-color` line (the ring takes `--focus-ring-color`, which both sites already set to the same ink).

## 4. HandMark (Z-11)


### HandMark, `./handmark`, its pen and its tokens

**Definition on release/11.2.0.** `HandMark` at `src/components/handmark/index.ts:6` (`HandMark.vue`); the subpath `./handmark` (`package.json:359`); the pen in `stroke.ts`: `SHAPES`, `handBand`, `handLine`, `handRing`, `markDuration`, `minJerk`, `serialize`, `strokeRibbon`; the tokens `--hm-ink` (read at `HandMark.vue:111`) and `--hm-band`; the classes `.hm-*`. TextMark is not on release/11.2.0; it ships in 11.3.0.

Glass readers on the tree, by file: demo 2, src 5, tests 7, vite.targets.ts 1, tests-visual 1. Code lines in `src` (comments left out), the first 6 of 61:

- `src/components/easing/EasingCurve.vue:135` THE DRAW-ON, and the mechanism it is NOT. '<HandMark>' draws by
- `src/components/easing/README.md:105` The mechanism is the 'clip-path' WIPE — '<HandMark>''s second draw-on arm — and not
- `src/components/handmark/HandMark.vue:2` HandMark — one pen making four gestures.
- `src/components/handmark/index.ts:6` export { default as HandMark } from "./HandMark.vue";
- `src/components/handmark/HandMark.vue:24` handBand,
- `src/components/handmark/HandMark.vue:25` handLine,


**atlas** (102 lines):

- `src/charts/contract/scene-contract.ts:26` (a picked-out figure, a '<HandMark>'). DISTINCT from the title register ('ChapterTitle', the [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/contract/scene-contract.ts:42` carry a live VNode (a picked-out figure, a '<HandMark>'). */ [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateReading.vue:16` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateReading.vue:95` {{ lead.before }}<HandMark v-if="lead.mark" :draw="false">{{ lead.mark }}</HandMark>{{ lead.after }} [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/VizPlate.vue:68` import put its dock's glass DropdownMenu (reka's menu, 48.7 kB), its HandMark and its table in every [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/glyph/EChartOrnament.vue:8` /** The ornament ring around the anchored mark. glass 9 re-cut '<HandMark>' into a pen that marks [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/glyph/InkStroke.vue:5` // glass-ui 9.0.0 re-cut '<HandMark>' into one pen that marks SLOTTED TEXT (it measures the word's [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/glyph/InkStroke.vue:12` import { handLine, handRing, strokeRibbon, type Point } from "@mkbabb/glass-ui/handmark"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/usePaperCallout.ts:19` // The leader's 'd' (tiers ③④) is the arbitrary SVG path the SHIPPED '@mkbabb/glass-ui/handmark' [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:397` text and 'HandMark'; every arm paints whole at full opacity (U/B7 · PLAN §4.2). */ [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:401` HandMark run; the brackets are literal-stripped for the aria name and for every [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:405` run with a HandMark; without a bracket it renders as plain. The illuminated [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/tokens/color.css:635` the inherited text colour. Every glass HandMark on the page takes it as '--hm-ink', set here once. */ [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/AnimatedRule.vue:8` // glass 9 re-cut '<HandMark>' into a pen that marks SLOTTED TEXT and retired the free-standing [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:15` // the one HandMark underline in '--hero-ink', the same register DashboardHero sets — U/FOLD A1/2); the 'pill' is the optional [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:17` // sweep its verdict clause with a HandMark). The figure tints via 'colorKind' (the page palette, on [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:36` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:62` prose (a HandMark verdict clause) rather than a plain string. */ [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 84 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (16 lines):

- `dashboards/demand/features/crossover/CrossoverPlate.vue:387` cap-box) + the Newsreader gloss + the verdict HandMark; this only SPACES it above the chart. The [u/p3-sci]
- `dashboards/home/HomeView.vue:15` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/p3-sci]
- `dashboards/home/HomeView.vue:43` <HandMark shape="underline" color="var(--ncsu-red)" trigger="in-view">get online</HandMark>, [u/p3-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:111` for (const a of tags(src, "HandMark")) [u/p3-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:112` if (/\s(variant\|:?draw-ms\|boil\|progress)=/.test(a)) dead.push('${rel(p)} <HandMark>'); [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:17` // U/OW: glass's rule-and-band HandMark paints the band as the highlight ink's own fill [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:25` // Read the template's elements, never its comments: a comment that quotes '<HandMark ...>' [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:28` const marks = template.match(/<HandMark\b[^>]*>/g) ?? []; [u/p3-sci]
- `tests/unit/u-dp5-sci.spec.ts:24` expect(home).toMatch(/How North Carolina's schools and homes\s+<HandMark[^>]*>get online<\/HandMark>,\s+and who pays for it\./); [u/p3-sci]
- `tests/unit/u-fold-s1.spec.ts:178` expect(src("home/HomeView.vue")).toMatch(/<HandMark shape="underline" color="var\(--ncsu-red\)" trigger="in-view">/); [u/p3-sci]
- `dashboards/sci/DashboardBody.vue:274` text's own ink through glass's '--hm-ink' hook; its stroke still finds the phrase that carries the number. */ [u/p3-sci]
- `dashboards/sci/DashboardBody.vue:276` --hm-ink: var(--foreground); [u/p3-sci]
- `tests/browser/hf15-r2-design.browser.spec.ts:66` const ink = lead?.querySelector(".hm-ink"); [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:4` // '--hm-band: light-dark(...)' to lightningcss polyfill variables that nothing declares, so the value [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:18` // (no --hm-band variable), still a native light-dark(). [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:19` expect(css).toMatch(/\[data-shape=highlight\] \.hm-ink[^{]*\{fill:light-dark\(/); [u/p3-sci]

**value.js** (3 lines):

- `demo/shared/ui/watercolor-dot/WatercolorDot.vue:20` * + caches (the HandMark 'texture.ts' idiom) and NEVER re-rasterizes per frame; the [origin/master, val-431]
- `demo/shared/ui/watercolor-dot/WatercolorDot.vue:174` blend to wall (unlike HandMark's highlighter). */ [origin/master, val-431]
- `demo/shared/ui/watercolor-dot/useWatercolorBlob.ts:60` * touching the cached filter — the HandMark static-filter idiom. The wobble is driven [origin/master, val-431]

**speedtest** (1 line):

- `src/features/speedtest/ui/CompleteBadge.vue:40` 'stroke-dashoffset' draw, NOT glass-ui 3.10's HandMark. [glass-10.1]

Built copies of glass, not readers: value.js 1 file.

*Keys:* `HandMark`, `handmark-pen`, `handmark-css`.

**Reading.** atlas imports HandMark from glass in four files at its newest ref (`src/charts/frame/PlateReading.vue:16`, `src/editorial/CrownFigure.vue`, `src/editorial/DashboardHero.vue`, `src/editorial/EssayTitle.vue`; mounted at `PlateReading.vue:95`, `CrownFigure.vue:150`, `DashboardHero.vue:457`, `EssayTitle.vue:77`), imports the pen (`src/charts/glyph/InkStroke.vue:12`: `handLine`, `handRing`, `strokeRibbon`, the type `Point`) and sets `--hm-ink` (`src/design/tokens/color.css:641`). The sci dashboards mount it (`dashboards/home/HomeView.vue:43`, with `shape`, `color` and `trigger`) and set `--hm-ink` (`dashboards/sci/DashboardBody.vue:276`); their tests read `.hm-ink` and match the template. value.js and speedtest name it in comments only. Atlas's R-322 moves EChartOrnament to TextMark; the pen's three functions still need a home in atlas before the tag.

**MIGRATION.** HandMark and `./handmark` are removed. Use `TextMark` from `./text-mark` with the same `shape` (underline or highlight); the strike and the ring have no successor. `--hm-ink` becomes `--mark-ink` and `--hm-band` `--mark-band`. The pen (`handLine`, `handRing`, `strokeRibbon` and the rest) has no successor: copy `stroke.ts` into the site. atlas changes its mounts, `InkStroke.vue` and `color.css:641`; the sci dashboards change `HomeView.vue:43`, `DashboardBody.vue:276` and the tests that match `<HandMark` or `.hm-ink`.

## 5. Stylesheet paths and the aurora's palette maths (W-G.7, Z-8)

W-G.7, as its addendum reconciles it: each component entry gets its own stylesheet, `dist/styles/<entry>.css`, exported as `./styles/<entry>`; `./styles` delivers the foundation only (tokens, theme, typography, glass, base, transitions, utilities, accessibility); `./styles.css` and `dist/component-styles.css` are removed; the `@source "../*.js"` backstop is deleted; `deriveAurora` and `paletteToCssGradient` move to `./aurora-palette`. On the tree, `dist/styles/*` and `dist/components/*` are copies of the `src/` stylesheets in the style closure (`vite.style-fold.ts:421-422`).

### `./styles.css` (`dist/component-styles.css`)

**Definition on release/11.2.0.** `package.json:475`.

Glass readers on the tree, by file: package.json 1, scripts 2, src 1, tests 2. No code line in `src` outside comments.


**value.js** (1 line):

- `demo/styles/foundation.css:70` @import "@mkbabb/glass-ui/styles.css"; [origin/master, val-431]

*Keys:* `styles.css-entry`.

**Reading.** One site imports it: value.js `demo/styles/foundation.css:70`, the line after its `@import "@mkbabb/glass-ui/styles"` (`:69`).

**MIGRATION.** Removed. Import `@mkbabb/glass-ui/styles` once, and `@mkbabb/glass-ui/styles/<entry>` for each part a page renders. value.js deletes `foundation.css:70` and adds its entries' imports.

### `./styles` becomes the foundation only

**Definition on release/11.2.0.** `./styles` (`package.json`, `exports`) delivers every component's stylesheet today (`src/styles/index.css`).

Glass readers on the tree, by file: scripts 1, src 1, tests 1. No code line in `src` outside comments.


**atlas** (27 lines):

- `src/vite/preset.ts:17` // @import "@mkbabb/glass-ui/styles"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `styles/index.css:7` @import "@mkbabb/glass-ui/styles"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/browser/glass-root.css:5` @import "@mkbabb/glass-ui/styles"; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/unit/laws/styles-contract.spec.ts:23` const ROOT = '@import "tailwindcss";\n@import "@mkbabb/glass-ui/styles";\n@import "./index.css";\n'; [u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/vite/fixtures/direct/styles.css:2` @import "@mkbabb/glass-ui/styles"; [u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/vite/fixtures/indirect/styles.css:2` @import "@mkbabb/glass-ui/styles"; [u/o68-figs-atlas, u/rc4-atlas]
- and 21 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (2 lines):

- `dashboards/styles.css:6` @import "@mkbabb/glass-ui/styles"; [u/p3-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:56` '@import "@mkbabb/glass-ui/styles"', [u/p3-sci]

**Home Assistant** (1 line):

- `tests/frontend/unit/core/glass_css_route.test.ts:43` expect(sheet).not.toContain('@import "@mkbabb/glass-ui/styles"'); [master, apx/ui-r16]

**value.js** (1 line):

- `demo/styles/foundation.css:69` @import "@mkbabb/glass-ui/styles"; [origin/master, val-431]

**keyframes.js** (3 lines):

- `demo/app/App.vue:138` // ('view-transition.css', loaded via '@import "@mkbabb/glass-ui/styles"'). The [origin/master, kf662]
- `demo/app/transition/useSceneTransition.ts:17` * (loaded via '@import "@mkbabb/glass-ui/styles"') owns the LOOK of the swap (the [origin/master, kf662]
- `demo/styles/style.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, kf662]

**fourier** (1 line):

- `web/src/style.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, f62g]

**daraksha** (2 lines):

- `src/styles.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.css:5` @import "@mkbabb/glass-ui/styles"; [origin/master, ship-1204]

**gaggle** (12 lines):

- `dashboard/proto/F0/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F1/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F2/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F3/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F4/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F5/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- and 6 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/styles/index.css:13` @import "@mkbabb/glass-ui/styles"; [npig]

**invitation and tracker** (1 line):

- `admin/style.css:5` @import "@mkbabb/glass-ui/styles"; [refine, master]

**speedtest** (2 lines):

- `src/design/index.css:42` @import "@mkbabb/glass-ui/styles"; [glass-10.1]
- `vite.config.mjs:160` // by '@import "@mkbabb/glass-ui/styles"') declared '@font-face' [glass-10.1]

*Keys:* `glass-styles-import` (lines matching `@import\s+["']@mkbabb/glass-ui/styles["']`).

**Reading.** Every site that renders glass parts imports `./styles` and relies on it for each part's CSS: atlas (`styles/index.css:7`), the sci dashboards (`dashboards/styles.css:6`), value.js (`demo/styles/foundation.css:69`), keyframes.js (`demo/styles/style.css:3`), fourier (`web/src/style.css:3`), daraksha (`src/styles.css:3`), gaggle (`dashboard/src/style.css:3`, `dashboard/src/report/styles/kit.css:3`, and its prototypes), slides (`src/styles/index.css:13`), the tracker (`admin/style.css:5`), speedtest (`src/design/index.css:42`). Home Assistant and the invitation import by `dist/` path instead (next sections).

**MIGRATION.** `@mkbabb/glass-ui/styles` carries the foundation only. Beside it, import `@mkbabb/glass-ui/styles/<entry>` for each part the page renders (for a dock, `@mkbabb/glass-ui/styles/dock`). A part rendered without its stylesheet paints unstyled. Every site above adds its entries' imports under its `./styles` line.

### Tailwind `@source` lines over glass's `dist`

**Definition on release/11.2.0.** Glass deletes its own `@source "../*.js"` backstop (`src/styles/index.css:283-313` as W-G.7 read it; the comment remains at `:295`); component utilities ship compiled in each entry's stylesheet.

Glass readers on the tree: none.


**Home Assistant** (81 lines):

- `frontend/src/core/sheet.css:68` @source "../../node_modules/@mkbabb/glass-ui/dist/DialogContent-CIBSaDRh.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:69` @source "../../node_modules/@mkbabb/glass-ui/dist/DisclosureChevron-of9kGa3i.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:70` @source "../../node_modules/@mkbabb/glass-ui/dist/DotRing-Blh4Mc3Q.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:71` @source "../../node_modules/@mkbabb/glass-ui/dist/DropdownMenuTrigger-uhSXgEfK.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:72` @source "../../node_modules/@mkbabb/glass-ui/dist/Surface-C7wq2j0A.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:73` @source "../../node_modules/@mkbabb/glass-ui/dist/_plugin-vue_export-helper-B3ysoDQm.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:74` @source "../../node_modules/@mkbabb/glass-ui/dist/asElement-CRnm6A2v.js"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:75` @source "../../node_modules/@mkbabb/glass-ui/dist/badge-l95nEdMg.js"; [master, apx/ui-r16]
- and 73 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**gaggle** (12 lines):

- `dashboard/proto/F0/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F1/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F2/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F3/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F4/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F5/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F6/style.css:9` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/M/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/styles/index.css:15` @source "../../node_modules/@mkbabb/glass-ui/dist"; [npig]

**invitation and tracker** (1 line):

- `admin/style.css:7` @source "../node_modules/@mkbabb/glass-ui/dist"; [refine, master]

*Keys:* `source-over-glass` (lines matching `^\s*@source`).

**Reading.** gaggle (`dashboard/src/style.css:5`, `dashboard/src/report/styles/kit.css:9`, ten prototypes), slides (`src/styles/index.css:15`) and the tracker (`admin/style.css:7`) scan `node_modules/@mkbabb/glass-ui/dist`. Home Assistant lists 81 `dist/*.js` files one by one, most of them content-hashed chunks, (`frontend/src/core/sheet.css:68-148`), checked by its `frontend/src/core/glass_css_route.ts`; those names change on every glass build.

**MIGRATION.** No `@source` line over glass's `dist` is needed, since each entry's stylesheet carries its compiled utilities. gaggle, slides and the tracker delete theirs; Home Assistant deletes its `@source` block and the route check that lists it.

### Stylesheets imported by `dist/` path

**Definition on release/11.2.0.** `dist/` paths sit outside `exports`; a site reaches them through a relative `node_modules` path. The table at the end of this file maps each of Home Assistant's 44 imported paths and the invitation's 10 to the source file it copies on the tree.

Glass readers on the tree: none.


**Home Assistant** (48 lines):

- `frontend/src/core/sheet.css:23` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/tokens.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:24` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/typography.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:25` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/theme.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:26` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:27` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/track-well.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:28` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass-specular-track.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:29` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/paper.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:30` @import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:31` @import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:32` @import "../../node_modules/@mkbabb/glass-ui/dist/components/card/styles.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:33` @import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/feedback-tone.css"; [master, apx/ui-r16]
- `frontend/src/core/sheet.css:34` @import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/dot-ring.css"; [master, apx/ui-r16]
- and 36 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**invitation and tracker** (10 lines):

- `src/styles.css:5` @import "../node_modules/@mkbabb/glass-ui/dist/styles/tokens.css"; [refine]
- `src/styles.css:6` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/radius.css"; [refine]
- `src/styles.css:7` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/bridges.css"; [refine]
- `src/styles.css:8` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/dark.css"; [refine]
- `src/styles.css:9` @import "../node_modules/@mkbabb/glass-ui/dist/styles/glass.css"; [refine]
- `src/styles.css:10` @import "../node_modules/@mkbabb/glass-ui/dist/styles/utilities/base.css"; [refine]
- `src/styles.css:11` @import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css"; [refine]
- `src/styles.css:12` @import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css"; [refine]
- `src/styles.css:13` @import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css"; [refine]
- `src/styles.css:14` @import "../node_modules/@mkbabb/glass-ui/dist/components/dark-mode-toggle/dark-mode-toggle.css"; [refine]

*Keys:* `glass-dist-path` (lines matching `@import`).

**Reading.** Home Assistant imports 44 stylesheets by path (`frontend/src/core/sheet.css:23-66`, the same on `master` and `apx/ui-r16`), the invitation 10 (`src/styles.css:5-14` at `refine`). atlas reads three `dist/` files in tests only. Under W-G.7 the foundation partials keep their paths, the component sheets (`dist/components/…`) and the per-entry Vite sheets (`dist/switch.css` and kin) move into `dist/styles/<entry>.css`, and two of Home Assistant's paths are removed outright: `styles/glass-specular-track.css` (Z-7, section 9) and `components/tabs/styles/drag.css` (section 1). BM.md's rule holds each moved path to a MIGRATION row and a line in Home Assistant's message.

**MIGRATION.** Component stylesheets move from `dist/components/<part>/…` and `dist/<entry>.css` to `dist/styles/<entry>.css`, exported as `./styles/<entry>`. Home Assistant and the invitation replace each component path with its entry's `./styles/<entry>` import (table at the end), keep the foundation paths, and delete the `glass-specular-track.css` and `drag.css` imports.

### deriveAurora, paletteToCssGradient, resolveRenderMode

**Definition on release/11.2.0.** `deriveAurora` and `paletteToCssGradient` on `./aurora` (`src/components/aurora/index.ts`); `resolveRenderMode` at `src/components/aurora/constants/renderMode.ts`, called by `Aurora.vue:116`.

Glass readers on the tree, by file: demo 2, src 12, tests-visual 2, tests 5. Code lines in `src` (comments left out), the first 6 of 16:

- `src/components/aurora/Aurora.vue:11` import { resolveRenderMode, type AuroraRenderMode } from "./constants/renderMode";
- `src/components/aurora/Aurora.vue:116` const resolvedRenderMode = resolveRenderMode(props.renderMode, {
- `src/components/aurora/README.md:13` deriveAurora,
- `src/components/aurora/README.md:18` palette: deriveAurora("#4f46e5", {
- `src/components/aurora/README.md:63` deriveAurora,
- `src/components/aurora/README.md:64` resolveRenderMode,


**atlas** (1 line):

- `src/platform/chrome/background/composables/useAtmosphereTier.ts:7` // WHY THE LADDER IS ATLAS-SIDE NOW (the TREE governs). glass-ui 4.2.0's 'resolveRenderMode' [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**value.js** (29 lines):

- `demo/app/composables/boot/atmosphere-calibration.ts:36` * 'lightnessScheme' → 'deriveAurora''s 'scheme' and 'lBand' → 'lBand', both [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:8` * 'deriveAurora(seed, { scheme: "dark" })' — was the second half of the [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:30` import { deriveAurora, type AuroraAtoms } from "@mkbabb/glass-ui/aurora"; [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:38` export type GroundPalette = ReturnType<typeof deriveAurora>; [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:105` deriveAurora(seed); // throws iff un-parseable (useAtmosphere's seed gate) [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:9` * atom derives the atmosphere's OKLCh palette via 'deriveAurora' (glass-ui [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:26` deriveAurora, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:27` resolveRenderMode, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:28` paletteToCssGradient, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:68` // the palette via 'deriveAurora(seed)', which THROWS on an un-parseable [origin/master, val-431]
- and 19 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**speedtest** (33 lines):

- `playwright.config.ts:164` * PRM makes the library's OWN 'resolveRenderMode("auto")' pick the [glass-10.1]
- `scripts/check-route-weight.mjs:61` // 'deriveAurora' import. A pure derive subpath is an open glass-ui ask; when [glass-10.1]
- `scripts/probes/wc-spectrum-evidence.mjs:22` // glass-ui's color core (deriveSpectrum, a deriveAurora sibling) — emitted into the [glass-10.1]
- `scripts/w16-witness.mjs:98` // authoritative render-mode signal is resolveRenderMode("css")=>"css" [glass-10.1]
- `src/App.vue:370` // The documented harness escape ('?aurora=css'): 'resolveRenderMode''s '"auto"' [glass-10.1]
- `src/App.vue:375` // ASK-GU-AURORA-SWRASTER (a software-raster signal inside 'resolveRenderMode'); [glass-10.1]
- `src/config/auroraConfig.ts:3` import { deriveAurora, type AuroraConfig } from "@mkbabb/glass-ui/aurora"; [glass-10.1]
- `src/config/auroraConfig.ts:64` // shipped 'deriveAurora' root (DDR-AS-RC-2 / §8-H10 promise honored) ────── [glass-10.1]
- `src/config/auroraConfig.ts:67` // compact '{seed, options}' intent via 'deriveAurora' ('@mkbabb/glass-ui/aurora'). [glass-10.1]
- `src/config/auroraConfig.ts:71` // WHY: AS-6's own marker named this: "The GU root ('deriveAurora' + OKLab LUT) [glass-10.1]
- and 23 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `aurora-derive`.

**Reading.** value.js imports all three from `./aurora` (`demo/app/composables/boot/useAtmosphere.ts:26-28`, `seeded-ground.ts:30`), and speedtest imports `deriveAurora` (`src/config/auroraConfig.ts:3`). atlas names `resolveRenderMode` in a comment. W-G.7's MIGRATION says W-G.1 deletes `resolveRenderMode`; W-G.1 is in the blob run (13.0.0, RELEASE-TRAIN §1.7), so in 12.0.0 `resolveRenderMode` stays on `./aurora`.

**MIGRATION.** `deriveAurora` and `paletteToCssGradient` move to `@mkbabb/glass-ui/aurora-palette`, which carries no renderer; `./aurora` no longer exports them. value.js and speedtest change their import lines. `resolveRenderMode` is unchanged in 12.0.0.

## 6. The reserve attribute (Z-14)


### [data-reserve]

**Definition on release/11.2.0.** `src/components/dock/styles/dock.css:260` (`[data-reserve] { … }`), documented at `:255-259`. 11.1.2 narrowed it to wrappers that hold a dock; the dock-owned name is M-23's (the next minor).

Glass readers on the tree, by file: demo 1, src 1. Code lines in `src` (comments left out):

- `src/components/dock/styles/dock.css:255` plate + control run. Opt-in via a class-neutral '[data-reserve]' wrapper a genuine
- `src/components/dock/styles/dock.css:259` plain '[data-reserve]' attribute, never the retired escape frame. */
- `src/components/dock/styles/dock.css:260` [data-reserve] {
- `src/components/dock/styles/dock.css:264` [data-reserve] > .glass-dock,
- `src/components/dock/styles/dock.css:265` [data-reserve] .dock-plate,
- `src/components/dock/styles/dock.css:266` [data-reserve] .dock-controls {


**value.js** (1 line):

- `e2e/smoke/c60s-space-pages.spec.ts:142` // styles a bare '[data-reserve]' with 'pointer-events: none'), the road grew [origin/master, val-431]

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `data-reserve`.

**Reading.** No site sets it. value.js names it in an e2e comment.

**MIGRATION.** Removed; use the dock-owned reserve attribute the dock release adds. No site changes a line.

## 7. The overlay layer, the material and the radius tokens (Z-18, Z-19, Z-20, Z-21)


### data-reveal becomes data-glass-reveal (Z-19)

**Definition on release/11.2.0.** Written by the overlay seam (`src/components/_shared/overlay/content.ts:53`, `:78`) and read by `reveal.css` and `overlay-plate.css`; `vReveal` writes the same attribute for its own entrance (`src/composables/motion/reveal/vReveal.ts:21`). The deck's capture rules read `[data-reveal]` (`deck/styles/capture.css:73-74`).

Glass readers on the tree, by file: demo 1, src 12, tests 4. Code lines in `src` (comments left out), the first 6 of 43:

- `src/components/_shared/overlay/content.ts:53` "data-reveal": "tooltip" \| "menu" \| "overlay";
- `src/components/_shared/overlay/content.ts:78` "data-reveal": ROLE_REVEAL[o.role],
- `src/components/deck/styles/capture.css:73` [data-deck-capture="export"] [data-reveal],
- `src/components/deck/styles/capture.css:74` [data-deck-capture="freeze"] [data-reveal],
- `src/components/deck/styles/capture.css:75` [data-deck-capture="print"] [data-reveal] {
- `src/components/deck/styles/reveal.css:2` The directive deliberately writes only two hooks ('[data-reveal]' and the '--d'


**atlas** (3 lines):

- `src/design/tokens/motion.css:17` '.glass-reveal[data-reveal]' register (the panel row reads '--enter-overlay-spring', the [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/masthead/GalleryMasthead.vue:51` // load-clock draw the mark carried is replaced by the existing [data-reveal] masthead reveal — [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/masthead/GalleryMasthead.vue:58` <div class="masthead__head" data-reveal :style="{ '--d': 0 }"> [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (3 lines):

- `web/e2e/f-w14-uia-r2.spec.ts:200` plate: el.classList.contains("glass-overlay-plate") && el.getAttribute("data-reveal") === "menu", [origin/master, f62g]
- `web/src/components/paper/search/PaperSearchDropdown.vue:191` data-reveal="menu" [origin/master, f62g]
- `web/src/components/paper/search/PaperSearchDropdown.vue:253` [data-reveal=menu]': '--radius-card', '--overlay-pad'), which [origin/master, f62g]

**slides** (26 lines):

- `scripts/slide.mjs:103` ' <span class="eyebrow" data-reveal style="--d:0">New deck</span>\n' + [npig]
- `scripts/slide.mjs:106` ' <h1 class="text-display-2 display-clean" data-reveal style="--d:1">${esc(title)}</h1>\n' + [npig]
- `scripts/slide.mjs:108` ' <footer class="slide__footer" data-reveal="fade" style="--d:2">\n' + [npig]
- `src/deck/reveal.ts:3` /* v-reveal — declarative entrance choreography. Sets the [data-reveal] hook plus [npig]
- `src/deck/reveal.ts:5` 'data-reveal style="--d:N"'. Usage: [npig]
- `src/deck/reveal.ts:11` el.setAttribute("data-reveal", binding.arg === "fade" ? "fade" : ""); [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleInvoice.vue:180` (The deck-global suppressions key off [data-reveal]; these scoped receipt [npig]
- `src/styles/deck-theme.css:7` layout/behavioral rule (the .deck/.slide stage, the cqi ladder, [data-reveal], [npig]
- `src/styles/deck.css:1009` that out-ranked the old bare [data-reveal] still does): glass-ui 9.0+ stamps its [npig]
- `src/styles/deck.css:1010` own 'data-reveal="menu\|overlay\|tooltip"' on every .glass-reveal overlay, and a [npig]
- and 16 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 9 files, value.js 2 files.

*Keys:* `data-reveal`.

**Reading.** fourier writes `data-reveal="menu"` on its own dropdown to take glass's menu register (`web/src/components/paper/search/PaperSearchDropdown.vue:191`) and reads it in an e2e test (`web/e2e/f-w14-uia-r2.spec.ts:200`). slides has its own `[data-reveal]` entrance (`src/deck/reveal.ts:11`, its deck CSS), and atlas its own (`src/platform/chrome/masthead/GalleryMasthead.vue:58`); both are the collision the rename ends.

**MIGRATION.** Glass's overlay register is `data-glass-reveal`, with the same values (`menu`, `tooltip`, `overlay`). An element of your own that took glass's register with `data-reveal` writes `data-glass-reveal`. fourier changes `PaperSearchDropdown.vue:191` and its test; slides and atlas change nothing, and their own `[data-reveal]` rules stop reaching glass's plates.

### vReveal (W-L.6's wire or delete)

**Definition on release/11.2.0.** `src/composables/motion/reveal/vReveal.ts:25`, published on the root (`src/index.ts:515`) and `./motion-core` (`core/index.ts:54`).

Glass readers on the tree, by file: src 5, tests 2. Code lines in `src` (comments left out):

- `src/composables/motion/core/index.ts:54` export * from "../reveal/vReveal";
- `src/composables/motion/reveal/vReveal.ts:25` export const vReveal: ObjectDirective<HTMLElement, number> = {
- `src/index.ts:515` export { vReveal } from "./composables/motion/reveal/vReveal";


**slides** (95 lines):

- `src/deck/reveal.ts:3` /* v-reveal — declarative entrance choreography. Sets the [data-reveal] hook plus [npig]
- `src/deck/reveal.ts:6` v-reveal="1" → rise, step 1 (the default entrance) [npig]
- `src/deck/reveal.ts:7` v-reveal:fade="6" → fade, step 6 [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:44` <header class="slide__header" v-reveal="0"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:66` <h2 class="cta__head balance" v-reveal="1"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:70` <p class="cta__body text-prose pretty" v-reveal="2"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:73` <p class="cta__trust" v-reveal="3"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:76` <p class="cta__terms" v-reveal="4"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:81` <ul class="cta__functions" v-reveal="6"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:93` <div class="ask-callout glass-quiet" v-reveal="5"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:99` <PresenterCard variant="close" tag="Technology Infrastructure Lab" v-reveal="7" /> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:103` <SlideFooter v-reveal:fade="8" /> [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleFanin.vue:25` <header class="slide__header" v-reveal="0"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleFanin.vue:33` <h2 class="poster__head balance" v-reveal="1"> [npig]
- and 81 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `vReveal`.

**Reading.** No site imports it and no demo story reads it (`readings/p6.tsv`). slides' 95 `v-reveal` lines are its own directive (`src/deck/reveal.ts`). By W-L.6's rule (a function with no reader and no caller in `src`) the verdict is DELETE, which also leaves the rename one writer fewer.

**MIGRATION.** Removed, no successor. No site changes a line.

### DialogContent's `scroll` (Z-19)

**Definition on release/11.2.0.** `src/components/dialog/DialogContent.vue:60` (`scroll?: boolean`, default `false`). SheetContent has its own `scroll` (`SheetContent.vue:58`), which Z-19 does not name.

Glass readers on the tree: none.


**value.js** (2 lines):

- `demo/palettes/browser/dialog/FlagReportDialog.vue:14` <DialogContent scroll> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/dialog/MigratePalettesDialog.vue:14` <DialogContent scroll> (imported from glass) [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/app/dock/menu/KeyboardShortcutsModal.vue:91` <DialogContent scroll> (imported from glass) [origin/master, kf662]

**fourier** (4 lines):

- `web/src/components/gallery/GalleryCardModal.vue:121` <DialogContent scroll> (imported from glass) [origin/master]
- `web/src/components/visualization/ExportModal.vue:93` <DialogContent scroll> (imported from glass) [origin/master, f62g]
- `web/src/components/visualization/FullscreenViewer.vue:119` <DialogContent :scroll="false"> (imported from glass) [origin/master, f62g]
- `web/src/components/gallery/GalleryCardModal.vue:120` <DialogContent scroll> (imported from glass) [f62g]

**daraksha** (1 line):

- `src/portraits/PortraitsGallery.vue:92` <DialogContent scroll> (imported from glass) [origin/master, ship-1204]

**gaggle** (1 line):

- `dashboard/src/report/page/PopupHost.vue:115` <DialogContent scroll> (imported from glass) [site-r-w6]

**invitation and tracker** (1 line):

- `admin/parts/ReplyEditor.vue:67` <DialogContent scroll> (imported from glass) [refine, master]

*Keys:* `DialogContent-scroll`.

**Reading.** Seven sites set it: value.js (two dialogs), keyframes.js (`KeyboardShortcutsModal.vue:91`), fourier (`GalleryCardModal.vue:121`, `ExportModal.vue:93`, and `FullscreenViewer.vue:119` with `:scroll="false"`), daraksha (`PortraitsGallery.vue:92`), gaggle (`PopupHost.vue:115`), the tracker (`admin/parts/ReplyEditor.vue:67`).

**MIGRATION.** Removed: every Dialog is capped to the viewport and scrolls its body. Delete `scroll` (and `:scroll="false"`) from `DialogContent`: value.js two lines, keyframes.js one, fourier three, daraksha one, gaggle one, the tracker one.

### --z-fullscreen and useModalShortcutBarrier (Z-19)

**Definition on release/11.2.0.** `--z-fullscreen` at `src/styles/tokens/scheme-motion.css:188`, bridged as `--z-index-fullscreen` (`theme/bridges.css:275`). `useModalShortcutBarrier` at `src/components/_shared/overlay/shortcuts.ts:24`, exported from `_shared/overlay/index.ts:44`, which is not a package entry, so it is not a public name.

Glass readers on the tree, by file: src 8, tests 1. Code lines in `src` (comments left out), the first 6 of 12:

- `src/styles/theme/bridges.css:275` --z-index-fullscreen: var(--z-fullscreen);
- `src/styles/tokens/scheme-motion.css:188` --z-fullscreen: 150;
- `src/components/_shared/overlay/index.ts:44` export { useModalShortcutBarrier } from "./shortcuts";
- `src/components/_shared/overlay/shortcuts.ts:24` export function useModalShortcutBarrier(active: () => boolean): void {
- `src/components/dialog/DialogContent.vue:34` useModalShortcutBarrier,
- `src/components/dialog/DialogContent.vue:98` useModalShortcutBarrier(() => dialogRoot.open.value && dialogRoot.modal.value);


**atlas** (1 line):

- `src/charts/frame/ChartFrame.css:493` z-index: var(--z-fullscreen, 150) !important; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (2 lines):

- `web/src/components/visualization/FullscreenViewer.vue:24` * 'FV-1'/'FV-6' — THE Z-TIER WAS A LOCAL INVENTION. '--z-fullscreen' (150) [origin/master, f62g]
- `web/src/components/visualization/FullscreenViewer.vue:165` deleted '--z-fullscreen' backdrop is exactly the local invention 'FV-1' [origin/master, f62g]

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `z-fullscreen`, `useModalShortcutBarrier`.

**Reading.** atlas reads `var(--z-fullscreen, 150)` (`src/charts/frame/ChartFrame.css:493`), whose fallback keeps it working. fourier names the token in comments. No site imports the barrier.

**MIGRATION.** `--z-fullscreen` and `--z-index-fullscreen` are removed; an overlay inside an expanded ExpandableContainer portals into it. atlas may delete its fallback reader. `useModalShortcutBarrier` needs no row.

### The material tokens Z-18 removes

**Definition on release/11.2.0.** `--dock-fg-on-aurora` (`src/styles/tokens/glass.css:149`; `dock/styles/adaptive-legibility.css:47`, `:71`); `--glass-veil-ink` (`tokens/glass.css:34`, `tokens/dark-arm.css:284`); `--glass-backdrop-luma` (`adaptive-legibility.css:82`) with `--glass-backdrop-luma-knee` (`tokens/glass-fx.css:145`); `--control-surface-blur` (`tokens/glass.css:264`); `--input-on-glass` (`tokens/on-glass-fg.css:37`, `dark-arm.css:318`); `--ink-perimeter` (`tokens/color-radius.css:147`), which changes role.

Glass readers on the tree, by file: src 35, tests-visual 10, tests 9. Code lines in `src` (comments left out), the first 6 of 87:

- `src/components/dock/styles/adaptive-legibility.css:26` engages is the FOREGROUND: '--dock-fg-on-aurora' and the muted body register,
- `src/components/dock/styles/adaptive-legibility.css:47` --dock-fg-on-aurora: var(--foreground);
- `src/components/dock/styles/adaptive-legibility.css:60` plate so the warm-dark '--dock-fg-on-aurora' clears ~17:1 over white at the 18%
- `src/components/dock/styles/adaptive-legibility.css:71` --dock-fg-on-aurora: contrast-color(var(--card));
- `src/components/dock/styles/controls/icon-button.css:61` var(--dock-fg-on-aurora, var(--foreground))
- `src/components/dock/styles/controls/icon-button.css:224` color: var(--dock-fg-on-aurora, var(--foreground));


**atlas** (3 lines):

- `src/platform/chrome/background/composables/atmosphere.ts:48` measured backdrop luminance ('--glass-backdrop-luma') and inks its foreground with [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/tokens/elevation.css:130` --control-surface-blur: none; [u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/design/tokens/rc1-blur-register.spec.ts:34` for (const k of ["--glass-blur-floating", "--control-surface-blur", "--liquid-fill-blur"]) [u/o68-figs-atlas, u/rc4-atlas]

**Home Assistant** (9 lines):

- `frontend/src/styles/tokens.css:33` --glass-veil-ink: var(--l-color-veil); [master, apx/ui-r16]
- `frontend/src/tiles/css/plate.css:22` --glass-veil-ink: var(--l-color-plate-veil); [master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:54` /--glass-veil-ink: var\(--l-color-plate-veil\);/ [master, apx/ui-r16]
- `frontend/scripts/gates/library_reach_rows.ts:191` why: '${HOOK}s (\'--glass-blur-floating\', \'--control-surface-blur\'): a button, a field and a control surface draw no lens of their own', [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:56` --control-surface-blur: none; [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:84` --control-surface-blur: none; [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:27` --input-on-glass: var(--l-color-input-on-glass); [master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:130` /--input-on-glass: var\(--l-color-input-on-glass\);/ [master, apx/ui-r16]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (14 lines):

- `demo/shared/ui/api-status/ApiStatusChip.vue:63` * '--dock-fg-on-aurora' is glass's band-ink seam; Dock.vue hands this seat the [origin/master, val-431]
- `demo/shared/ui/api-status/ApiStatusChip.vue:67` color: var(--dock-fg-on-aurora); [origin/master, val-431]
- `demo/shell/dock/Dock.vue:205` // '.glass-dock' itself ('--dock-fg-on-aurora' and '--muted-foreground' from [origin/master, val-431]
- `demo/shell/dock/Dock.vue:220` "--dock-fg-on-aurora": ink, [origin/master, val-431]
- `demo/color-session/ink.ts:49` * + 'dark-arm.css'): every plate is '--glass-veil-ink' at the rung's alpha [origin/master, val-431]
- `test/ink-real-composite.test.ts:4` * glass 10's veil-ladder recut paints every plate as '--glass-veil-ink' at a [origin/master, val-431]
- `test/ink-real-composite.test.ts:95` ink: token(light, "--glass-veil-ink"), [origin/master, val-431]
- `test/ink-real-composite.test.ts:100` ink: token(dark, "--glass-veil-ink"), [origin/master, val-431]
- and 6 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `demo/app/dock/ChromeDock.vue:105` // so on the trigger it rides the rest→hover ladder and the '--dock-fg-on-aurora' [origin/master, kf662]

**daraksha** (3 lines):

- `src/scripture/HeadDock.vue:202` --dock-fg-on-aurora: var(--hd-ink); [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:395` --dock-fg-on-aurora: var(--foreground); [origin/master, ship-1204]
- `src/gilt/gilt.css:14` /* A glass veil warmed by the gold, not greyed (glass's --glass-veil-ink). */ [origin/master, ship-1204]

**gaggle** (4 lines):

- `dashboard/proto/F5/style.css:254` background: var(--glass-veil-ink); [site-r-w6]
- `dashboard/proto/R/kit/tokens.css:30` --glass-veil-ink: var(--paper); [site-r-w6]
- `dashboard/proto/kit/tokens.css:39` --glass-veil-ink: var(--paper); [site-r-w6]
- `dashboard/src/report/styles/dock.css:73` --glass-veil-ink: oklch(0.96 0.006 220); [site-r-w6]

**slides** (3 lines):

- `src/decks/parkway-lab/theme.css:39` /* the dock plate is a glass veil (glass-ui dock.css: --glass-veil-ink at [npig]
- `src/decks/parkway-lab/theme.css:41` --glass-veil-ink: light-dark(var(--pk-stock), var(--pk-night-plate)); [npig]
- `src/decks/parkway-lab/theme.css:61` --glass-veil-ink: light-dark(oklch(0.985 0.012 88), oklch(0.255 0.024 212)); [npig]

**invitation and tracker** (4 lines):

- `admin/style.css:114` --glass-veil-ink: oklch(99% 0.006 84); [refine, master]
- `admin/style.css:168` --glass-veil-ink: oklch(23% 0.05 356); [refine, master]
- `src/styles.css:1786` --control-surface-blur: none; [refine]
- `src/styles.css:1830` --control-surface-blur: none; [refine]

**speedtest** (3 lines):

- `src/components/survey/SurveyStep.vue:46` '--input-on-glass' well rung (A10b) is NOT minted at dispatch — the [glass-10.1]
- `src/components/survey/SurveyStep.vue:165` survey-local color. The deeper A10b '--input-on-glass' rung is the [glass-10.1]
- `src/components/survey/SurveyStep.vue:167` ships (deletion trigger: A10b '--input-on-glass' lands → re-point off [glass-10.1]

Built copies of glass, not readers: Home Assistant 9 files, value.js 2 files.

*Keys:* `--dock-fg-on-aurora`, `--glass-veil-ink`, `--glass-backdrop-luma`, `--control-surface-blur`, `--input-on-glass`, `--ink-perimeter`.

**Reading.** Writers and readers per token: `--dock-fg-on-aurora` at value.js (reads it in `ApiStatusChip.vue:67`, writes it inline in `Dock.vue:220`) and daraksha (`HeadDock.vue:202`, `PhraseTray.vue:395`); `--glass-veil-ink` at Home Assistant (`styles/tokens.css:33`, `tiles/css/plate.css:22`), value.js tests, gaggle (`report/styles/dock.css:73` and prototypes), slides (`parkway-lab/theme.css:41`, `:61`) and the tracker (`admin/style.css:114`, `:168`); `--control-surface-blur` set to `none` at atlas (`design/tokens/elevation.css:130`), Home Assistant (`styles/tokens.css:56`, `:84`) and the invitation (`src/styles.css:1786`, `:1830`); `--input-on-glass` at Home Assistant (`styles/tokens.css:27`) and value.js (`styles/shell.css:367`, `GenerateControls.vue:449`); `--ink-perimeter` read in a `color-mix()` at value.js (`styles/utils.css:166`) and Home Assistant's a11y test. No site reads `--glass-backdrop-luma`. The successors are the route's tokens in D3's converged spec, which B32 builds; until it names them the rows below say what leaves.

**MIGRATION.** The five tokens are removed and `--ink-perimeter` changes meaning; the successor names come with the material's spec. A declaration that sets a removed token becomes dead: Home Assistant, gaggle, slides, the tracker, atlas, the invitation, value.js and daraksha delete or re-point theirs (counts in the finding). value.js re-points its two readers of `--dock-fg-on-aurora` and `--ink-perimeter`.

### GlassDock's `backgroundCanvas` and `backdropMode` (Z-18)

**Definition on release/11.2.0.** `backgroundCanvas` in `DockProps` (`src/components/dock/composables/useDockShellProps.ts:151`), read at `GlassDock.vue:305`. `backdropMode` (`"live" | "static"`) on GlassDock, Surface and Card.

Glass readers on the tree, by file: demo 1, src 9, tests-visual 10, tests 12. Code lines in `src` (comments left out), the first 6 of 24:

- `src/components/dock/GlassDock.vue:305` backgroundCanvas: (): HTMLCanvasElement \| null => {
- `src/components/dock/GlassDock.vue:306` const bc = props.backgroundCanvas;
- `src/components/dock/README.md:46` \| 'backgroundCanvas' \| canvas, getter, selector, or 'null' \| 'null' \|
- `src/components/dock/composables/useDockShellProps.ts:151` backgroundCanvas?:
- `src/composables/glass/useGlassBackdropLuminance.ts:39` backgroundCanvas?: BackgroundCanvasSource;
- `src/composables/glass/useGlassBackdropLuminance.ts:247` if (options.backgroundCanvas != null) return true;


**atlas** (17 lines):

- `src/charts/frame/PlateControls.vue:154` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateDock.vue:462` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateReadingDock.vue:68` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/StickyScene.vue:181` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/StoryCard.vue:115` <!-- The plate samples no backdrop (glass 'backdropMode: "static"', U/B8 PF P-3). It sits in the [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/StoryCard.vue:137` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:126` opaque card under a static (unblurred) glass plate (Dock.vue 'backdrop-mode="static"'). Glass's [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:596` backdrop-mode="static" [u/o68-figs-atlas, u/rc4-atlas]
- and 9 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (4 lines):

- `dashboards/home/hero/HeroStage.vue:97` backdrop-mode="static" [u/p3-sci]
- `dashboards/sci/update/parts/UpdateFrontMatter.vue:80` backdrop-mode="static" [u/p3-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:9` // MATERIAL — composed, not re-invented: a shipped <Surface tier="resting" backdrop-mode="static"> [u/p3-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:74` <Surface tier="resting" backdrop-mode="static" class="taxon__panel"> [u/p3-sci]

**Home Assistant** (25 lines):

- `frontend/src/cards/glass-house/GlassHouse.ts:59` backdropMode: "static", [master, apx/ui-r16]
- `frontend/src/cards/glass-room/GlassRoom.ts:82` backdropMode: "static", [master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:9` * ('data-backdrop-mode="static"'): a page of them samples no backdrop. The swap to the real part [master, apx/ui-r16]
- `frontend/src/tiles/plate_card.ts:3` * whose cast the library composes), static ('backdropMode': a plate in the page flow over a still [master, apx/ui-r16]
- `frontend/src/tiles/plate_card.ts:17` { as: "section", ...attrs, backdropMode: "static", class: 'plate ${attrs.class}' }, [master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r11_material.component.ts:43` expect(plate.dataset.backdropMode).toBe("static"); [master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r11_material.component.ts:49` expect(device.dataset.backdropMode).toBe("static"); [master, apx/ui-r16]
- `tests/frontend/e2e/gates/blur_roots.spec.ts:7` * the page flow and blur nothing ('backdropMode: "static"'). [master, apx/ui-r16]
- and 17 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (4 lines):

- `demo/app/composables/boot/useAtmosphereBoot.ts:44` * glass surface) auto-discovers THIS canvas as its 'backgroundCanvas' and [origin/master, val-431]
- `demo/shell/dock/Dock.vue:302` :background-canvas="fieldCanvas" [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:238` data-backdrop-mode="static" [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:287` backdrop-mode="static" [origin/master, val-431]

**keyframes.js** (2 lines):

- `demo/app/dock/ChromeDock.vue:259` // D-23 / C-5 handed glass the home hero's Aurora <canvas> ('backgroundCanvas'), [origin/master, kf662]
- `demo/app/dock/ChromeDock.vue:270` // ('HERO_AURORA_OPACITY_CEILING'). 'backdrop-mode="static"' would also stop the [origin/master, kf662]

**daraksha** (3 lines):

- `src/scripture/HeadDock.vue:86` <GlassDock :collapse="false" backdrop-mode="static" dir="ltr" role="group" aria-label="Surah" class="hd" data-testid="head-dock"> [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock :collapse="canPaste ? 'closed' : false" expand-on="press" backdrop-mode="static" fit-content dir="ltr" aria-label="Phrase" collapsed-label= [origin/master, ship-1204]
- `src/shell/PageCard.vue:25` <Card v-else :shadow="false" backdrop-mode="static" class="page-card" data-page-card> [origin/master, ship-1204]

**gaggle** (7 lines):

- `dashboard/proto/R/page/PageDock.vue:67` <GlassDock shape="pill" :collapse="false" fit-content backdrop-mode="static" collapsed-label="Show the page controls"> [site-r-w6]
- `dashboard/proto/R/page/Tip.vue:99` <Surface tier="floating" backdrop-mode="static" class="r-tip__surface"> [site-r-w6]
- `dashboard/src/report/page/PageDock.vue:320` <GlassDock v-else class="r-dock" shape="pill" :collapse="false" fit-content backdrop-mode="static"> [site-r-w6]
- `dashboard/src/report/page/Tip.vue:106` <Surface tier="floating" backdrop-mode="static" class="r-tip__surface"> [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:143` backdrop-mode="static" [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:87` <GlassDock class="r-dock r-pill" shape="pill" :collapse="false" fit-content backdrop-mode="static" data-pill="search"> [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:100` <GlassDock class="r-dock r-pill" shape="pill" :collapse="false" fit-content backdrop-mode="static" data-pill="theme"> [site-r-w6]

**invitation and tracker** (3 lines):

- `src/deck/Leaf.vue:29` backdrop-mode="static" [refine]
- `src/parts/SiteDock.vue:262` backdrop-mode="static" [refine]
- `src/parts/SiteDock.vue:309` backdrop-mode="static" [refine]

Built copies of glass, not readers: Home Assistant 13 files.

*Keys:* `backgroundCanvas`, `backdropMode` (lines matching `background-canvas|backgroundCanvas|backdrop-mode=|backdropMode`).

**Reading.** value.js binds `:background-canvas="fieldCanvas"` (`demo/shell/dock/Dock.vue:302`). keyframes.js has dropped its binding (one comment remains at `demo/app/dock/ChromeDock.vue:259`). `backdrop-mode="static"` is set at atlas, the sci dashboards, Home Assistant, daraksha, gaggle, the invitation and keyframes.js; W-H.1's route A renames the values to `"glass" | "opaque"`, routes C to E rename them per their spec, so its rows wait on D3's route.

**MIGRATION.** `backgroundCanvas` is removed: the dock samples no canvas. value.js deletes `:background-canvas`. `backdropMode`'s row is written with the route D3 takes.

### --radius and controlSizeClass (Z-20, W-C.4)

**Definition on release/11.2.0.** `--radius` at `src/styles/theme/radius.css:115` (0.625rem). `--control-pill-h` has no declaration; `glass/control-surfaces.css:41` and `utilities/components.css:33` read it as a knob. `controlSizeClass` is already gone (`src/components/_shared/control.ts:13`), so W-C.4's row for it is met.

Glass readers on the tree, by file: demo 5, src 9, tests 2, tests-visual 1. Code lines in `src` (comments left out), the first 6 of 15:

- `src/components/alert/index.ts:8` '--radius' → 10px). An alert IS a presented plate — the same rank as Card,
- `src/components/tooltip/TooltipContent.vue:74` '--radius-tooltip → --radius-lg → --radius' 0.625rem chain. */
- `src/styles/glass/overlay-plate.css:119` '--radius-panel'; the '--radius-tooltip → --radius-lg → --radius'
- `src/styles/theme/radius.css:51` command) (= --radius) NOT the Input pill
- `src/styles/theme/radius.css:115` --radius: 0.625rem;
- `src/styles/theme/radius.css:137` --radius-lg: var(--radius);


**atlas** (2 lines):

- `src/filter/ui/VizOptionsBand.vue:186` border-radius: var(--radius, 6px); [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/EasterEgg.vue:154` border-radius: var(--radius, 6px); [u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:119` --radius: 10px; [master, apx/ui-r16]

**value.js** (3 lines):

- `e2e/smoke/a11y-control-targets.spec.ts:275` * search.js --control-pill-h: var(--control-h-{sm,lg}) [origin/master, val-431]
- `e2e/smoke/a11y-control-targets.spec.ts:293` "--control-pill-h", [origin/master, val-431]
- `e2e/smoke/mobile/a11y-control-targets.spec.ts:257` "--control-pill-h", [origin/master, val-431]

**fourier** (1 line):

- `web/src/components/visualization/ContourEditorCanvas.vue:942` border-radius: var(--radius); [origin/master, f62g]

**slides** (1 line):

- `src/styles/deck.css:86` (--glass-bg/blur/border-*), --radius/--radius-pill, AND a .dark variant — [npig]

**invitation and tracker** (1 line):

- `admin/style.css:119` --radius: 0.875rem; [refine, master]

**dns-analysis** (6 lines):

- `frontend/src/components/reports/ReportSidebar.vue:95` border-radius: calc(var(--radius) - 2px); [origin/master]
- `frontend/src/styles/style.scss:72` --radius: 0.5rem; [origin/master]
- `frontend/src/styles/style.scss:73` --radius-xl: calc(var(--radius) * 2); [origin/master]
- `frontend/src/styles/style.scss:74` --radius-lg: var(--radius); [origin/master]
- `frontend/src/styles/style.scss:75` --radius-md: calc(var(--radius) * 0.75); [origin/master]
- `frontend/src/styles/style.scss:76` --radius-sm: calc(var(--radius) * 0.5); [origin/master]

*Keys:* `--radius`, `--control-pill-h` (lines matching `--radius(?![-\w])|--control-pill-h|controlSizeClass`).

**Reading.** fourier reads `var(--radius)` with no fallback (`web/src/components/visualization/ContourEditorCanvas.vue:942`); atlas reads it with a fallback (`src/filter/ui/VizOptionsBand.vue:186`). Home Assistant (`styles/scale.css:119`) and the tracker (`admin/style.css:119`) set their own. dns-analysis declares its own scale. value.js's e2e lists `--control-pill-h`. W-C.4's Tailwind override rows (`--radius-lg` and the five shadows go back to Tailwind's values) change the paint of `rounded-lg` and `shadow-*` at every site; this census does not count those utilities.

**MIGRATION.** `--radius` is removed; read the role token you mean (`--radius-button`, `--radius-card`). fourier changes `ContourEditorCanvas.vue:942`; atlas's fallback reader and the two sites that set `--radius` change nothing that paints. `rounded-lg` paints 8 px and `shadow-*` paints Tailwind's shadows. W-C.4's row points to `--shadow-plate` and `--shadow-raised`, which are not declared on the tree; the library's shadow roles are `--shadow-card`, `--shadow-elevated` and `--shadow-modal`.

### Chip's `mode` becomes booleans (Z-21)

**Definition on release/11.2.0.** `src/components/chip/types.ts:18-48` (`mode` per variant), `ChipMode` at `:5`, exported at `chip/index.ts:3`.

Glass readers on the tree, by file: demo 1, src 4. Code lines in `src` (comments left out), the first 6 of 8:

- `src/components/chip/Chip.vue:23` <Chip mode="selectable"> (glass)
- `src/components/chip/README.md:8` <Chip mode="selectable"> (glass)
- `src/components/chip/README.md:9` <Chip mode="action"> (glass)
- `src/components/chip/README.md:10` <Chip mode="removable"> (glass)
- `src/components/chip/Chip.vue:13` import type { ChipMode, ChipProps } from "./types";
- `src/components/chip/Chip.vue:34` const mode = computed<ChipMode>(() => props.mode ?? "static");


**value.js** (3 lines):

- `demo/palettes/browser/search/SearchFilterBar.vue:53` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/search/TagChipSet.vue:21` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]
- `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:113` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]

**gaggle** (3 lines):

- `dashboard/src/components/ItemFilters.vue:22` <Chip mode="selectable"> (imported from glass) [tranche-c]
- `dashboard/src/components/ItemFilters.vue:32` <Chip mode="selectable"> (imported from glass) [tranche-c]
- `dashboard/src/components/ItemFilters.vue:45` <Chip mode="selectable"> (imported from glass) [tranche-c]

**speedtest** (3 lines):

- `src/components/survey/SurveyField.vue:91` <Chip mode="selectable"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyField.vue:110` <Chip mode="selectable"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyField.vue:120` <Chip mode="selectable"> (imported from glass) [glass-10.1]

*Keys:* `Chip-mode`, `ChipMode`.

**Reading.** value.js (`SearchFilterBar.vue:53`, `TagChipSet.vue:21`, `EasingSpecimenStrip.vue:113`), gaggle at `tranche-c` only (`dashboard/src/components/ItemFilters.vue:22`, `:32`, `:45`) and speedtest (`SurveyField.vue:91`, `:110`, `:120`) set `mode="selectable"`. W-E.6 wrote "no sibling repo imports `./chip`"; that no longer holds. No site imports `ChipMode`.

**MIGRATION.** `mode` is replaced by booleans: `<Chip mode="selectable">` becomes `<Chip selectable>`, and likewise `removable` and `action`; `data-mode` becomes `data-selectable`, `data-removable` or `data-action`; `ChipMode` is removed. value.js, gaggle (`tranche-c`) and speedtest change three lines each.

### --radius-panel and --radius-strip (Z-21)

**Definition on release/11.2.0.** `--radius-panel` and its `rounded-panel` utility at `src/styles/theme/radius.css:139`; `--radius-strip` at `:174`.

Glass readers on the tree, by file: demo 2, scripts 1, src 10, tests-visual 5, tests 3, vite.utility-emit.ts 1. Code lines in `src` (comments left out), the first 6 of 17:

- `src/components/command/styles.css:10` take '--radius-panel' 12, which made the one corner a consumer sees at the
- `src/components/configurator/Configurator.vue:236` "glass-floating rounded-panel border border-border/60 overflow-hidden",
- `src/components/configurator/Configurator.vue:334` "--radius-ctx": detached.value ? "var(--radius-card)" : "var(--radius-panel)",
- `src/components/music-staff/styles.css:64` border-radius: var(--radius-panel);
- `src/styles/glass/overlay-plate.css:119` '--radius-panel'; the '--radius-tooltip → --radius-lg → --radius'
- `src/styles/glass/overlay-plate.css:137` --radius-ctx: var(--radius-panel);


**atlas** (4 lines):

- `src/interaction/HoverCard.vue:1191` border-radius: var(--radius-panel); [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/VizAppendixDock.vue:389` border-radius: var(--radius-panel, 1rem); [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/unit/laws/dp1-dock.spec.ts:96` expect(rule(sfc, ".hover-card-readout")).toMatch(/border-radius:\s*var\(--radius-panel\)/); [u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/dp1-dock.spec.ts:96` expect(rule(sfc, ".hover-card-readout")).toMatch(/border-radius:\s*var\(--radius-panel\)/); [u/lv-atlas]

**sci dashboards** (1 line):

- `dashboards/ecf/features/districts/DistrictChoropleth.vue:954` which owns its OWN positioning + skin (280px docked glass card, '--radius-panel' 12px). This [u/p3-sci]

**Home Assistant** (2 lines):

- `frontend/src/tiles/css/home.css:49` border-radius: var(--radius-panel); [master, apx/ui-r16]
- `frontend/src/styles/scale.css:123` --radius-strip: 12px; [master, apx/ui-r16]

**value.js** (14 lines):

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:9` radius stays the in-plate panel rung ('rounded-panel' over the [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:29` class="sliders-console rounded-panel" [origin/master, val-431]
- `demo/picker/debug/PointerDebugOverlay.vue:175` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/scenes/about/SpaceCode.vue:142` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/scenes/about/SpaceMix.vue:271` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/scenes/about/SpaceRoad.vue:172` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/shared/ui/ActionFeedback.vue:8` 'feedback-chip flex items-center gap-2 px-3 py-1.5 rounded-panel text-caption font-mono', [origin/master, val-431]
- `demo/styles/foundation.css:453` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/styles/utils.css:241` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/test/extract/image-drop-zone.test.ts:77` expect(w.get("img").classes()).toContain("rounded-panel"); [origin/master, val-431]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `demo/app/embed/EmbedCube.vue:442` border-radius: var(--radius-panel, 12px); [origin/master, kf662]

**fourier** (12 lines):

- `web/e2e/f-w13-radius.spec.ts:66` expect(panel.radius).toBe(await tokenPx(page, "--radius-panel")); [origin/master, f62g]
- `web/e2e/f-w14u-eq.spec.ts:250` /** The glass popover surface's corner ('.popover-content' → '--radius-panel'), resolved. */ [origin/master, f62g]
- `web/e2e/f-w14u-eq.spec.ts:254` d.style.borderRadius = "var(--radius-panel)"; [origin/master, f62g]
- `web/e2e/f-w14v-u4.spec.ts:285` probe.style.borderRadius = "var(--radius-panel)"; [origin/master, f62g]
- `web/src/components/equation/ConvergencePlot.vue:870` '--radius-panel' corner — instead of a second hand-rolled plate. */ [origin/master, f62g]
- `web/src/components/equation/ConvergencePlot.vue:873` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:994` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:1024` glass's popover canon: the '--radius-panel' corner of '.popover-content'. [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:1029` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/paper/PaperTocDrawer.vue:333` --radius-ctx: var(--radius-panel); [origin/master]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (2 lines):

- `src/deck/DeckSettings.vue:27` 'glass-floating rounded-panel border' (a frosted plate); this surface lays [npig]
- `src/deck/DeckSettings.vue:171` plate ('glass-floating rounded-panel border p-1'). */ [npig]

Built copies of glass, not readers: Home Assistant 6 files, value.js 2 files.

*Keys:* `--radius-panel`, `--radius-strip`.

**Reading.** `--radius-panel` or `rounded-panel` is read at atlas (`HoverCard.vue:1191`, `VizAppendixDock.vue:389`, a test), Home Assistant (`tiles/css/home.css:49`), value.js (about a dozen components and `foundation.css:453`), keyframes.js (with a fallback, `EmbedCube.vue:442`) and fourier (`ConvergencePlot.vue:873`, `EquationView.vue:994`, three e2e tests). Home Assistant sets `--radius-strip` (`styles/scale.css:123`).

**MIGRATION.** `--radius-panel`, `rounded-panel` and `--radius-strip` are removed. Read `--radius-card` for a plate, `--radius-button` for a panel inside one. atlas, Home Assistant, value.js, keyframes.js and fourier re-point each reader; Home Assistant deletes its `--radius-strip` line.

### Command's `open`, `defaultOpen` and `update:open` (Z-21)

**Definition on release/11.2.0.** `src/components/command/types.ts:9`, `:13`; defaults at `Command.vue:35-36`.

Glass readers on the tree, by file: tests 2. No code line in `src` outside comments.


**fourier** (4 lines):

- `web/src/components/paper/search/PaperSearchModal.vue:92` <Command :open="search.isExpanded.value"> (imported from glass) [origin/master]
- `web/src/components/paper/search/PaperSearchModal.vue:93` <Command @update:open="setOpen"> (imported from glass) [origin/master]
- `web/src/components/paper/search/PaperSearchModal.vue:91` <Command :open="search.isExpanded.value"> (imported from glass) [f62g]
- `web/src/components/paper/search/PaperSearchModal.vue:92` <Command @update:open="setOpen"> (imported from glass) [f62g]

*Keys:* `Command-open`.

**Reading.** fourier binds both on Command (`web/src/components/paper/search/PaperSearchModal.vue:92-93`, `:91-92` at `f62g`).

**MIGRATION.** Removed: a Command is always rendered and its host (a Dialog or Popover) owns open. fourier moves `:open` and `@update:open` to the dialog that holds the Command.

### Sheet's `side` takes `start` and `end` (Z-21)

**Definition on release/11.2.0.** `src/components/sheet/SheetContent.vue:44` (`side`, default `"right"` at `:65`).

Glass readers on the tree, by file: demo 3, src 2, tests 4. Code lines in `src` (comments left out):

- `src/components/sheet/styles.css:5` <SheetContent side> (glass)
- `src/index.ts:305` <SheetContent side> (glass)


**atlas** (8 lines):

- `src/filter/ui/FilterPanel.vue:474` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/o68-figs-atlas]
- `src/interaction/EntityDetail.vue:455` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/o68-figs-atlas]
- `src/platform/provenance/DataViewerRoute.vue:361` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/o68-figs-atlas, u/rc4-atlas]
- `src/filter/ui/FilterPanel.vue:473` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/rc4-atlas]
- `src/interaction/EntityDetail.vue:456` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/rc4-atlas]
- `src/filter/ui/FilterPanel.vue:479` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]
- `src/interaction/EntityDetail.vue:458` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]
- `src/platform/provenance/DataViewerRoute.vue:358` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]

**value.js** (2 lines):

- `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6` <SheetContent side="right"> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:19` <SheetContent side> (imported from glass) [origin/master, val-431]

**keyframes.js** (3 lines):

- `demo/components/instrument/pane/ControlsPaneWrapper.css:29` <SheetContent side="bottom"> (not imported from glass in this file) [origin/master, kf662]
- `demo/components/instrument/pane/ControlsPaneWrapper.vue:5` <SheetContent side="bottom"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/pane/ControlsPaneWrapper.vue:253` <SheetContent :side="sheetSide"> (imported from glass) [origin/master, kf662]

**daraksha** (1 line):

- `src/palette/PickerDrawer.vue:95` <SheetContent :side="wide ? 'right' : 'bottom'"> (imported from glass) [origin/master, ship-1204]

**gaggle** (14 lines):

- `dashboard/proto/F0/App.vue:332` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F1/App.vue:795` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F5/App.vue:576` <SheetContent :side="narrow ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F6/RecordSheet.vue:26` <SheetContent :side="wide ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/M/App.vue:960` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/Lamp.vue:58` <SheetContent side="bottom"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/page/Page.vue:1132` <SheetContent :side="narrow ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- `dashboard/proto/kit/Lamp.vue:69` <SheetContent side="bottom"> (imported from glass) [site-r-w6]
- `dashboard/proto/kit/Specimen.vue:619` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/src/App.vue:108` <SheetContent :side="phone ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**speedtest** (3 lines):

- `src/components/dashboard/DashboardMapControls.vue:11` <SheetContent side="bottom"> (imported from glass) [glass-10.1]
- `src/components/dashboard/DashboardMapControls.vue:39` <SheetContent side="bottom"> (imported from glass) [glass-10.1]
- `src/components/dashboard/ResultDetailSheet.vue:27` <SheetContent side="right"> (imported from glass) [glass-10.1]

**dns-analysis** (1 line):

- `frontend/src/App.vue:290` <SheetContent side="left"> (not imported from glass in this file) [origin/master]

*Keys:* `Sheet-side`.

**Reading.** `"right"` is set at atlas (three sheets, in a ternary with `'bottom'`), value.js (`VersionHistoryDrawer.vue:6`), daraksha (`PickerDrawer.vue:95`), gaggle (its prototypes and report sheets) and speedtest (`ResultDetailSheet.vue:27`). dns-analysis's `side="left"` is on a SheetContent it does not import from glass. The default also changes, from `right` to `end`.

**MIGRATION.** `side="left"` and `side="right"` become `side="start"` and `side="end"`; `top` and `bottom` are unchanged. atlas, value.js, daraksha, gaggle and speedtest change each `'right'`.

## 8. The aurora's medium names and atoms (Z-23)


### AuroraMedium's values, the atoms helpers, vividness and huePath

**Definition on release/11.2.0.** `AuroraMedium` at `src/components/aurora/constants/presets.ts:79` (`smooth`, `pastel`, `watercolor`, `oil`, `crayon`, `vangogh`, `oil-pastel`, `kuwahara`, `metal`, `metal-gradient`); the atoms helpers in `src/components/aurora/composables/atoms.ts`.

Glass readers on the tree, by file: demo 5, src 15, tests 3, tests-visual 3. Code lines in `src` (comments left out), the first 6 of 71:

- `src/components/aurora/README.md:62` resolveAtoms,
- `src/components/aurora/README.md:92` 'resolveAtoms()' is the concise authoring door for ordinary consumers. Direct
- `src/components/aurora/composables/atoms.ts:68` export interface AuroraZones {
- `src/components/aurora/composables/atoms.ts:194` zones?: AuroraZones;
- `src/components/aurora/composables/atoms.ts:216` export type AuroraAtoms = AuroraAtomsBase &
- `src/components/aurora/composables/atoms.ts:243` export const DEFAULT_ATOMS: AuroraAtoms = {};


**atlas** (9 lines):

- `src/contract/types.ts:259` 'AuroraHuePath'/value.js 'HueInterpolationMethod', declared here so the contract owns no glass-ui [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:32` type AuroraHuePath, [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:313` get huePath(): AuroraHuePath \| undefined { [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:312` get huePath(): AuroraHuePath \| undefined { [u/lv-atlas]
- `src/platform/chrome/background/Aurora.vue:101` <Aurora :config> (not imported from glass in this file) [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:197` <Aurora :config> (not imported from glass in this file) [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:196` <Aurora :config> (not imported from glass in this file) [u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:291` ...PAPER_WASH_GROUND, // MOVE 1 — medium:"crayon", granulation .30, canvasGrain .5, strokeAmount .35, … [u/o68-figs-atlas, u/rc4-atlas]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (59 lines):

- `demo/app/composables/boot/atmosphere-calibration.ts:35` * 7.0.0 packed bytes that is FALSE: 'resolveAtoms' forwards [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:48` * → seed watch → resolveAtoms) is untouched — the app's best living moment [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:55` resolveAtoms, [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:57` type AuroraAtoms, [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:118` export function seedChroma(seed: AuroraAtoms["seed"]): number { [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:130` * Resolve the atoms over the CALIBRATED base (the 'resolveAtoms(atoms, base)' [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:132` * the atom touch). Throw contract UNCHANGED from bare 'resolveAtoms': the [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:138` export function resolveCalibratedAtmosphere(atoms: AuroraAtoms): AuroraConfig { [origin/master, val-431]
- and 51 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (4 lines):

- `demo/app/hero/HeroAurora.vue:69` resolveAtoms, [origin/master, kf662]
- `demo/app/hero/HeroAurora.vue:172` ...resolveAtoms({ [origin/master, kf662]
- `test/demo/instrument/aurora-opacity-ceiling.test.ts:58` resolveAtoms: (atoms: unknown) => atoms, [origin/master, kf662]
- `demo/app/hero/HeroAurora.vue:29` <Aurora :config="config"> (imported from glass) [origin/master, kf662]

**daraksha** (1 line):

- `src/palette/HerGround.vue:27` <Aurora :config="aurora"> (not imported from glass in this file) [origin/master, ship-1204]

**gaggle** (5 lines):

- `dashboard/src/field.ts:1` import { resolveAtoms, type AuroraConfig, type AuroraNucleus, type OklchStop } from "@mkbabb/glass-ui/aurora"; [site-r-w6, tranche-c]
- `dashboard/src/field.ts:20` ...resolveAtoms({ motion: "drifting" }), [site-r-w6, tranche-c]
- `dashboard/proto/F5/App.vue:525` <Aurora :config="field"> (imported from glass) [site-r-w6]
- `dashboard/proto/F6/Field.vue:12` <Aurora :config="field"> (imported from glass) [site-r-w6]
- `dashboard/src/App.vue:86` <Aurora :config="field"> (imported from glass) [site-r-w6, tranche-c]

**speedtest** (1 line):

- `src/App.vue:52` <Aurora :config="auroraConfig"> (not imported from glass in this file) [glass-10.1]

*Keys:* `aurora-atoms`, `Aurora-medium`, `aurora-medium` (lines matching `resolveAtoms|configToAtoms|DEFAULT_ATOMS|AuroraHuePath|AuroraAtoms|AuroraZones|DEFAULT_VIVIDNESS|VIVID_TARGET|"(?:pastel|crayon|watercolor|vangogh|oil-pastel|kuwahara|metal-gradient)"|:config`).

**Reading.** W-G.4's MIGRATION removes `resolveAtoms` with the atoms types. `resolveAtoms` is imported by value.js (`demo/app/composables/boot/atmosphere-calibration.ts:55` and more), keyframes.js (`demo/app/hero/HeroAurora.vue:69`, `:172`) and gaggle (`dashboard/src/field.ts:1`, `:20`, both refs); atlas imports `AuroraHuePath` (`useAuroraConfig.ts:32`); value.js lists the medium names in its picker (`demo/scenes/atmosphere/AuroraPane.vue:78-83`). atlas and keyframes.js spread `PAPER_WASH_GROUND`, whose medium is `crayon`. Z-23 is a design-first lane, so its names may change before it builds.

**MIGRATION.** The medium names change: `pastel` and `crayon` become `chalk`, `watercolor` `wash`, `oil` and `vangogh` `dab`, `oil-pastel` `stick`, `kuwahara` `knife`, and `metal` and `metal-gradient` take `{ medium: "knife", finish: "metal" }`. The config is the atoms shape, so `resolveAtoms`, `configToAtoms`, `DEFAULT_ATOMS` and the atoms types are removed, with `vividness` and `huePath`. value.js, keyframes.js, gaggle and atlas change their aurora configs.

## 9. Restraint's removals (Z-7, W-R.1)

Z-7 is a 12.0.0 row with its own deletion list (W-R.1 §2.1 and §2.2). Its names are censused here because they are 12.0.0 removals that share files with the rows above.

### The specular gleam: vSpecular, createSpecularWriter, useSpecularTracking, .glass-specular-track, --glass-specular-*

**Definition on release/11.2.0.** Root exports (`src/index.ts`) from `src/composables/glass/index.ts:9-12`; the class and tokens in `src/styles/glass-specular-track.css` and `src/styles/tokens/property-regs-specular.css`.

Glass readers on the tree, by file: scripts 1, src 17, tests-visual 4, tests 4. Code lines in `src` (comments left out), the first 6 of 76:

- `src/components/dock/styles/controls.css:82` --glass-specular-size: var(--dock-control-specular-size, 22%);
- `src/composables/glass/index.ts:10` useSpecularTracking,
- `src/composables/glass/index.ts:11` createSpecularWriter,
- `src/composables/glass/index.ts:12` } from "./useSpecularTracking";
- `src/composables/glass/index.ts:14` UseSpecularTracking,
- `src/composables/glass/index.ts:15` SpecularWriter,


**atlas** (4 lines):

- `src/platform/chrome/dock/components/DockCrest.vue:74` class="usf-dock__crest glass-specular-track" [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:94` 'glass-specular-track' is glass's material-less hover specular (the '::before' glint), [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:68` class="usf-dock__crest glass-specular-track" [u/lv-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:88` 'glass-specular-track' is glass's material-less hover specular (the '::before' glint), [u/lv-atlas]

**Home Assistant** (13 lines):

- `frontend/scripts/gates/library_reach_rows.ts:185` why: '${HOOK}s (\'--glass-specular-intensity-hover\', \'--glass-specular-capsule-hover\') at 0 on the kit's box, which glass-ui sets again under \'.da [master, apx/ui-r16]
- `frontend/src/core/sheet.css:28` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass-specular-track.css"; [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:58` --glass-specular-intensity-rest: 0; [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:66` * 'glass-root dark' ('core/define.ts'). '--glass-specular-intensity-active' stays: it is also the [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:71` --glass-specular-intensity-hover: 0; [master, apx/ui-r16]
- `frontend/src/styles/tokens.css:72` --glass-specular-capsule-hover: 0; [master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r10_fix1.component.ts:100` getComputedStyle(card).getPropertyValue("--glass-specular-intensity-rest").trim() [master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r10_fix1.component.ts:106` expect(style.getPropertyValue('--glass-specular-intensity-${state}').trim()).toBe( [master, apx/ui-r16]
- `tests/frontend/component/core/blur_block.component.ts:150` getComputedStyle(host).getPropertyValue("--glass-specular-intensity-rest").trim() [master, apx/ui-r16]
- `tests/frontend/e2e/witness/r14/u3_shell.ts:247` intensity: style.getPropertyValue("--glass-specular-intensity-hover").trim(), [master, apx/ui-r16]
- and 3 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `scripts/observe/demo/live-session.mjs:807` const sels = ["[data-surface='glass']", ".glass-specular-track", ".dock-icon-button", ".glass-card"]; [origin/master, kf662]

**gaggle** (6 lines):

- `dashboard/proto/R/page/style.css:431` --glass-specular-intensity-rest: 0; [site-r-w6]
- `dashboard/proto/R/page/style.css:432` --glass-specular-intensity-hover: 0; [site-r-w6]
- `dashboard/proto/R/page/style.css:433` --glass-specular-intensity-active: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:13` --glass-specular-intensity-rest: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:14` --glass-specular-intensity-hover: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:15` --glass-specular-intensity-active: 0; [site-r-w6]

**speedtest** (4 lines):

- `src/design/register.css:21` (the WC LIQUIDHOVER consumer; useSpecularTracking is [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:14` class="complete-badge glass-specular-track" [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:85` 'glass-specular-track': the medallion carries glass-ui's pointer- [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:89` '.glass-specular-track' now owns. 'isolation: isolate' keeps the [glass-10.1]

Built copies of glass, not readers: Home Assistant 6 files, value.js 2 files.

*Keys:* `specular`.

**Reading.** No site imports the three functions. `.glass-specular-track` is on atlas's `DockCrest.vue:74` (`:68` at `u/lv-atlas`) and speedtest's `CompleteBadge.vue:14`. Home Assistant sets `--glass-specular-intensity-*` and `--glass-specular-capsule-hover` to 0 (`styles/tokens.css:58`, `:71-72`, with tests and gate rows), as does gaggle (`report/styles/page-seats.css:13-15`, prototypes). Home Assistant imports `styles/glass-specular-track.css` by path (`core/sheet.css:28`).

**MIGRATION.** The gleam is removed: `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, `.glass-specular-track`, every `--glass-specular-*` token, and `dist/styles/glass-specular-track.css`. atlas and speedtest delete the class; Home Assistant and gaggle delete their zeroing lines (and Home Assistant its tests and the stylesheet import).

### The press indent: useLiquidPress, tap-squish, --scale-press*, interactive-item's press

**Definition on release/11.2.0.** `useLiquidPress` on `./motion` (`src/composables/motion/index.ts:26`); `--scale-press`, `--scale-press-sm`, `--scale-press-dock` (`tokens/scale-paper.css:10-26`); `tap-squish` and the press leg of `interactive-item` (`utilities/base.css:255-333`).

Glass readers on the tree, by file: demo 2, scripts 1, src 50, tests-visual 4, tests 11. Code lines in `src` (comments left out), the first 6 of 113:

- `src/components/_shared/menu/menu.css:16` '.interactive-item' (utilities/base.css) and is imported AFTER it by the
- `src/components/_shared/menu/menu.css:21` '.button'/'.tap-squish' already carry against the same trap (see base.css
- `src/components/_shared/menu/menu.css:22` §tap-squish, the live-readback RED that left every button transitioning only
- `src/components/_shared/menu/menu.css:29` spatial vocabulary '.interactive-item:active' writes into. */
- `src/components/_shared/menu/menu.css:69` fill and never keeps it. (It is NOT '.tap-squish:active': not one of the six rows
- `src/components/_shared/menu/menu.css:70` that compose '.interactive-item' composes '.tap-squish'.) The lift is pointer-only


**atlas** (20 lines):

- `src/charts/frame/PlateDial.vue:94` class="plate-dial tap-squish" [u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateDock.vue:517` <span class="plate-dock__handle tap-squish" data-plate-dock-handle :data-subject="id"> [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockRoster.vue:36` class="dock-roster__row tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockRoster.vue:54` colour only; the press is glass's tap-squish. The row's colour beats glass's seat ink (a seat [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSavedViews.vue:39` class: face === 'row' ? 'dock-saved dock-saved--row dock-roster__row tap-squish' : 'dock-trigger dock-select-trigger dock-saved', [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSavedViewsLive.vue:59` :class="face === 'row' ? 'dock-saved dock-saved--row dock-roster__row tap-squish' : 'dock-saved'" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:101` class="dock-search-field tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:172` class="provenance-bar__appendix-link hit-slop tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:186` class="provenance-bar__handle hit-slop tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:225` class="provenance-bar__appendix-link hit-slop tap-squish" [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 10 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (3 lines):

- `frontend/src/core/sheet.css:136` @source "../../node_modules/@mkbabb/glass-ui/dist/useLiquidPress-BJCmJFAG.js"; [master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:7` * sign of on, at the library's band strength. The press is the library's ('tap-squish'), the focus [master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:34` class: '${chipVariants({ interactive: true, shape, size: "lg" })} tap-squish chip-form', [master, apx/ui-r16]

**value.js** (5 lines):

- `demo/palettes/inspector/PaletteInspector.vue:186` import { useLiquidPress } from "@mkbabb/glass-ui/motion"; [origin/master, val-431]
- `demo/palettes/inspector/PaletteInspector.vue:292` const press = useLiquidPress({ [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:13` * 'useLiquidPress', wrapped only to observe its keyboard leg. [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:25` useLiquidPress: (...args: Parameters<typeof actual.useLiquidPress>) => { [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:26` const r = actual.useLiquidPress(...args); [origin/master, val-431]

**keyframes.js** (8 lines):

- `demo/app/dock/menu/MbabbMenu.vue:53` align-items:center' (unlayered) and '.interactive-item' carries [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:40` class="control-surface glass-control-edge glass-capsule-hover tap-squish focus-ring transition-control flex h-(--control-h-md) w-full min-w-0 cursor-p [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:122` 'data-icon-only') and takes glass's CSS press, '.tap-squish' [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:123` ('--scale-press', uniform), the same press the trigger beside it [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:130` class="button tap-squish focus-ring absolute inset-y-0 end-1 my-auto" [origin/master, kf662]
- `demo/components/instrument/transport/composables/usePlayActuation.ts:38` * 'useLiquidPress' releases on blur/pointerleave for the same reason. [origin/master, kf662]
- `demo/styles/playback-idiom.css:84` Button already presses with its own spring scale (useLiquidPress), so the [origin/master, kf662]
- `test/demo/instrument/channel-options-render-edge.test.ts:27` * ('useDragMorph'), and 'number-field' (its stepper 'Button' → 'useLiquidPress' [origin/master, kf662]

**fourier** (2 lines):

- `web/e2e/f-w14v-c3.spec.ts:158` bare.className = "menu__item interactive-item glass-menu-row"; [origin/master]
- `web/e2e/f-w14v-c3.spec.ts:159` bare.className = "menu__item interactive-item glass-menu-row"; [f62g]

**daraksha** (2 lines):

- `src/styles.css:107` rings cut in and out (outline is in none of its transition lists); its .focus-ring, .interactive-item, [origin/master]
- `src/styles.css:108` rings cut in and out (outline is in none of its transition lists); its .focus-ring, .interactive-item, [ship-1204]

**gaggle** (9 lines):

- `dashboard/proto/R/kit/press/plate.css:39` --scale-press: 1; [site-r-w6]
- `dashboard/proto/R/kit/press/plate.css:40` --scale-press-sm: 1; [site-r-w6]
- `dashboard/proto/R/kit/press/plate.css:48` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]
- `dashboard/proto/kit/press/plate.css:39` --scale-press: 1; [site-r-w6]
- `dashboard/proto/kit/press/plate.css:40` --scale-press-sm: 1; [site-r-w6]
- `dashboard/proto/kit/press/plate.css:48` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]
- `dashboard/src/report/styles/plate.css:43` --scale-press: 1; [site-r-w6]
- `dashboard/src/report/styles/plate.css:44` --scale-press-sm: 1; [site-r-w6]
- `dashboard/src/report/styles/plate.css:52` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]

**speedtest** (15 lines):

- `src/components/admin/AdminDataSourceToggle.vue:110` class="text-small tap-squish pointer-coarse:min-h-11 pointer-coarse:min-w-11" [glass-10.1]
- `src/components/survey/AddressAutocomplete.vue:74` class="tap-squish w-full cursor-pointer rounded-xl px-3 py-2 text-left text-prose transition-colors hover:bg-accent/10 data-[highlighted]:bg-accent/10 [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:113` class="result-dock-pill tap-squish" [glass-10.1]
- `src/components/survey/SurveyReview.vue:57` bound via pre-allocated Map (R5: NEVER call useLiquidPress [glass-10.1]
- `src/components/survey/SurveyReview.vue:108` import { useLiquidPress } from "@mkbabb/glass-ui/motion"; [glass-10.1]
- `src/components/survey/SurveyReview.vue:125` // R5 — NEVER call useLiquidPress inside v-for. Pre-allocate one instance [glass-10.1]
- `src/components/survey/SurveyReview.vue:131` // 'useSpringPress' into 'useLiquidPress'); the pill's 5% scale is bound below. [glass-10.1]
- `src/components/survey/SurveyReview.vue:132` const pressMap = new Map<string, ReturnType<typeof useLiquidPress>>(); [glass-10.1]
- `src/components/survey/SurveyReview.vue:135` pressMap.set(step.id, useLiquidPress({ squish: false })); [glass-10.1]
- `src/design/animations.css:327` transform: scale(var(--scale-press, 0.97)); [glass-10.1]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 18 files.

*Keys:* `press` (lines matching `useLiquidPress|tap-squish|--scale-press|interactive-item`).

**Reading.** `useLiquidPress` is imported by value.js (`demo/palettes/inspector/PaletteInspector.vue:186`, its test) and speedtest (`SurveyReview.vue:108`). `tap-squish` is on atlas (several plates and `DockSearch.vue:101`), Home Assistant (`tiles/chip.ts:34`), keyframes.js (`EasingField.vue:40`, `:130`) and speedtest. gaggle sets `--scale-press` and `--scale-press-sm` to 1 in its prototypes. fourier writes `interactive-item` in an e2e fixture.

**MIGRATION.** Controls no longer shrink on press. `useLiquidPress` is removed; `tap-squish` and `--scale-press*` are removed. Delete the class and the import; a press shows in the control's fill. value.js and speedtest delete their `useLiquidPress` calls; atlas, Home Assistant, keyframes.js and speedtest delete `tap-squish`; gaggle deletes its `--scale-press` lines.

### --spring-press and its family (W-R.1 OQ-5, conditional)

**Definition on release/11.2.0.** `--spring-press`, `--spring-press-duration`, `--spring-press-exit-duration` and kin, generated from the `press` preset. W-R.1 OQ-5 removes the preset and `--spring-press` only "if no reader remains".

Glass readers on the tree, by file: src 21, tests-visual 1, tests 7. Code lines in `src` (comments left out), the first 6 of 59:

- `src/components/_shared/field/control.css:86` Liquid weight on every channel the field can change. '--spring-press'
- `src/components/_shared/field/control.css:88` clock '--spring-press-duration'. The invalid rung re-points BOTH below.
- `src/components/_shared/field/control.css:95` --field-control-duration: var(--spring-press-duration);
- `src/components/_shared/field/control.css:96` --field-control-ease: var(--spring-press);
- `src/components/dialog/styles.css:136` background-color var(--spring-press-duration) var(--spring-press),
- `src/components/dialog/styles.css:137` scale var(--spring-press-duration) var(--spring-press);


**atlas** (30 lines):

- `src/charts/geo/GeoChoropleth.css:87` transition: opacity var(--spring-press-exit-duration) var(--ease-out); [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/geo/HexPointLayer.vue:456` transition: opacity var(--spring-press-exit-duration) var(--ease-out); [u/o68-figs-atlas]
- `src/charts/geo/HexPointLayer.vue:470` fill var(--spring-press-exit-duration) linear, [u/o68-figs-atlas]
- `src/charts/geo/HexPointLayer.vue:471` stroke var(--spring-press-exit-duration) linear; [u/o68-figs-atlas]
- `src/charts/geo/HexPointLayer.vue:477` transition: opacity var(--spring-press-exit-duration) linear; [u/o68-figs-atlas]
- `src/design/recipes/affordance.css:55` transition: scale var(--spring-press-exit-duration) var(--ease-out); [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 24 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (3 lines):

- `dashboards/demand/features/product-mix/ProductMixPlate.vue:480` transition: transform var(--spring-press-duration) var(--spring-press); [u/p3-sci]
- `dashboards/vft-germination/features/germination/CensusBrush.vue:298` transform var(--spring-press-duration) var(--spring-press); [u/p3-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:518` transition: transform var(--spring-press-duration) var(--spring-press); [u/p3-sci]

**Home Assistant** (14 lines):

- `frontend/src/styles/motion/tokens.css:24` --spring-press: var(--l-motion-spring-press); [master, apx/ui-r16]
- `frontend/src/styles/motion/tokens.css:32` --spring-press-settle: var(--l-motion-spring-press-settle); [master, apx/ui-r16]
- `frontend/src/styles/motion/tokens.css:69` --spring-press-settle: 0s; [master, apx/ui-r16]
- `frontend/src/tiles/css/home.css:86` transition: translate var(--spring-press-duration) var(--spring-press); [master, apx/ui-r16]
- `frontend/src/tiles/css/slide.css:155` clip-path var(--spring-press-duration) var(--spring-press); [master, apx/ui-r16]
- `frontend/src/tiles/css/slide.css:199` transition: transform var(--spring-press-duration) var(--spring-press); [master, apx/ui-r16]
- and 8 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (11 lines):

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:394` transition: transform var(--spring-press-duration) var(--spring-press), [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:394` * scale — a SPATIAL press leg, so it rides '--spring-press' at the [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:397` transform var(--spring-press-duration) var(--spring-press); [origin/master, val-431]
- `demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:548` scale var(--spring-press-duration, 120ms) var(--spring-press, ease-out); [origin/master, val-431]
- `demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:555` scale var(--spring-press-duration, 120ms) var(--spring-press, ease-out); [origin/master, val-431]
- `e2e/smoke/oracles/o16-computed-cascade.spec.ts:110` * The live rail-item press leg — transform '--spring-press' @ the [origin/master, val-431]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (8 lines):

- `web/src/components/equation/EquationResult.vue:259` transition: opacity var(--duration-control) var(--ease-out), transform var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/EquationView.vue:1054` transition: color var(--duration-control) var(--spring-press), background-color var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/convergence/ConvergenceLegend.vue:109` background-color var(--duration-control) var(--spring-press), [origin/master]
- `web/src/components/equation/convergence/ConvergenceTimeline.vue:155` transition: opacity var(--duration-control) var(--ease-out), transform var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/morph/HarmonicLevelGrid.vue:372` transition: color var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/EquationView.vue:1054` transition: color var(--spring-press-duration) var(--spring-press), background-color var(--spring-press-duration) var(--spring-press); [f62g]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**gaggle** (4 lines):

- `dashboard/proto/F2/style.css:196` fill var(--spring-press-duration, 0.12s) var(--spring-press, ease-out); [site-r-w6]
- `dashboard/proto/F4/style.css:227` background-color var(--spring-press-duration) var(--spring-press); [site-r-w6]
- `dashboard/proto/F4/style.css:342` background-color var(--spring-press-duration) var(--spring-press); [site-r-w6]
- `dashboard/scripts/capture/timings-tsv.mjs:29` if (/^hover/.test(n)) return ["small state: --spring-press / --duration-control", 120, exit]; [site-r-w6]

**invitation and tracker** (20 lines):

- `src/deck/Card.vue:96` transition: transform var(--spring-press-ms) var(--spring-press); [master]
- `src/deck/Card.vue:228` translate 420ms var(--spring-press), [master]
- `src/deck/faces/MenuFace.vue:57` transition: translate 420ms var(--spring-press); [master]
- `src/deck/faces/Reply.vue:411` grid-template-rows 360ms var(--spring-press), [master]
- `src/deck/faces/Reply.vue:412` margin 360ms var(--spring-press), [master]
- `src/deck/faces/Reply.vue:465` scale var(--spring-press-ms) var(--spring-press); [master]
- and 14 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `press` (lines matching `--spring-press`).

**Reading.** The family has wide site use: atlas, the sci dashboards, Home Assistant, value.js, fourier, gaggle and the invitation's `master` time their own transitions with it. OQ-5's condition reads glass's own readers; at the sites it does not hold.

**MIGRATION.** Proposal: keep `--spring-press` and its durations through 12.0.0, or give each site line its replacement curve in the row if the lane removes them.

### --scale-hover, the grain, the enter blurs, --lq-stretch-*, the second slide, .is-cel

**Definition on release/11.2.0.** `--scale-hover` (`tokens/scale-paper.css:9`); `--glass-grain-opacity` (`tokens/glass-fx.css:10`) and `--glass-grain-engage-duration` (`:22`); `--lq-enter-blur` (`glass/liquid-enter.css:48`), `--glass-reveal-blur` (`glass/reveal.css`), `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-tooltip-blur` (`tokens/motion-registers.css:73-87`), `--top-layer-enter-blur` (`tokens/scroll-tokens.css:70`); `--lq-stretch-x` and `--lq-stretch-y` (`liquid-enter.css:52-53`, `reveal.css:84-85`); `--enter-overlay-slide` and `--enter-menu-slide` (`motion-registers.css:74`, `:81`); `.is-cel` and `gl-cel-slam` (`liquid-enter.css:122-126`).

Glass readers on the tree, by file: src 23, tests-visual 4, tests 5, demo 4. Code lines in `src` (comments left out), the first 6 of 68:

- `src/components/dialog/styles.css:145` scale: var(--scale-hover);
- `src/components/dock/styles/controls/tab-button.css:76` gleam. It never scales (U/B8r I-2, atlas MO-09): the '--scale-hover-dock'
- `src/components/dock/styles/shell.css:81` instant the morph it preceded began. '--scale-hover-dock' itself is a
- `src/components/timeline/Timeline.vue:73` const raw = getComputedStyle(el).getPropertyValue("--scale-hover").trim();
- `src/components/timeline/Timeline.vue:491` '--scale-hover' and paired reciprocally so the swell preserves volume. It is
- `src/components/timeline/Timeline.vue:675` scale: var(--scale-hover);


**atlas** (1 line):

- `src/design/tokens/color.css:437` glass-ui 4.2.0 RETIRED the old 3.10.0 '--glass-grain-opacity-plate' rung (grep the dist: [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:9` --enter-overlay-slide: 8px; [master, apx/ui-r16]

**value.js** (2 lines):

- `demo/shell/dock/Dock.vue:536` tile at 0.04 alpha, under '--glass-grain-opacity' 0.025): about 0.1 % ink, [origin/master, val-431]
- `demo/shell/dock/Dock.vue:546` --glass-grain-opacity: 0; [origin/master, val-431]

**fourier** (2 lines):

- `web/src/components/visualization/VisualizationView.vue:1373` transform: translateX(var(--enter-overlay-slide, 0.5rem)); [origin/master]
- `web/src/components/visualization/VisualizationView.vue:1375` transform: translateX(var(--enter-overlay-slide, 0.5rem)); [f62g]

**daraksha** (9 lines):

- `src/scripture/HeadDock.vue:181` --glass-grain-opacity: 0; [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:380` --glass-grain-opacity: 0; [origin/master, ship-1204]
- `src/shell/Gloss.vue:180` --enter-overlay-blur: 0px; [origin/master]
- `src/shell/Gloss.vue:183` --lq-stretch-x: 1; [origin/master]
- `src/shell/Gloss.vue:184` --lq-stretch-y: 1; [origin/master]
- `src/shell/Gloss.vue:180` --lq-stretch-x: 1; [ship-1204]
- and 3 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (4 lines):

- `src/deck/DeckSettings.vue:159` hover / open growth ('--scale-hover-dock', '--dock-active-scale' on [npig]
- `src/deck/DeckSettings.vue:165` --scale-hover-dock: 1; [npig]
- `src/views/HomeView.vue:126` opacity: var(--glass-grain-opacity, 0.025); [npig]
- `src/views/HomeView.vue:147` opacity: var(--glass-grain-opacity, 0.045); [npig]

**invitation and tracker** (1 line):

- `src/parts/tokens.css:96` @keyframes glass-reveal-out{from{scale: 1 1;opacity: 1;filter: blur(0);}to{scale: calc(var(--glass-reveal-enter-scale,0.94) * var(--lq-stretch-x,1.06) [refine]

**speedtest** (1 line):

- `src/design/index.css:316` scale: var(--scale-hover); [glass-10.1]

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `--scale-hover`, `glass-grain`, `enter-blur`, `--lq-stretch`, `enter-slide`, `is-cel`.

**Reading.** speedtest reads `--scale-hover` (`src/design/index.css:316`). value.js and daraksha set `--glass-grain-opacity: 0`; slides reads it with fallbacks. daraksha sets `--enter-overlay-blur: 0px` at `origin/master` only, and `--lq-stretch-x`/`-y: 1` (`src/shell/Gloss.vue`). Home Assistant sets `--enter-overlay-slide: 8px` (`styles/scale.css:9`), daraksha `4px`, fourier reads it with a fallback. The invitation's `src/parts/tokens.css:96` is a copied keyframe of its own. No site uses `.is-cel`.

**MIGRATION.** Removed: the hover lift's scale, the plate grain, every enter blur, the squish channels, the second slide of an overlay that scales, and `.is-cel`. Each site line above sets or reads a token that no longer exists and is deleted: speedtest one, value.js one, daraksha up to five, slides two, Home Assistant one, fourier one.

## 10. Specular's two deprecations

`design/specular/RULING.md` item 4 left both in place through 11.x as deprecated, and BM-9's list did not carry them.

### .glass-capsule-hover outside a dock

**Definition on release/11.2.0.** Matched only inside a dock, by the dock clip (`src/styles/glass/glass-capsule.css:124`, `.glass-dock .dock-icon-button.glass-capsule-hover`). Glass still writes it on Button (`Button.vue:120`), Chip (`chipVariants.ts:6`), Configurator's preset chips (`Configurator.vue:431`), DockControl (`DockControl.vue:93`) and others.

Glass readers on the tree, by file: src 9, tests-visual 1, tests 5. Code lines in `src` (comments left out), the first 6 of 12:

- `src/components/button/Button.vue:120` interactiveGlass.value && "glass-capsule-hover",
- `src/components/chip/chipVariants.ts:6` "glass-chip--interactive glass-capsule-hover focus-ring cursor-pointer disabled:pointer-events-none disabled:cursor-not-allowed disabled:opa
- `src/components/configurator/Configurator.vue:431` 'configurator-preset-chip glass-capsule glass-capsule-hover shadow-cartoon focus-ring shrink-0 px-3 py-1 text-micro font-medium text-foregro
- `src/components/dock/DockControl.vue:93` "dock-icon-button glass-capsule-hover",
- `src/components/select/SelectTrigger.vue:46` field) + '.glass-capsule-hover' (names a hover-answering capsule; the hover is
- `src/components/select/SelectTrigger.vue:64` 'control-surface glass-control-edge glass-capsule-hover h-(--control-h-md)',


**Home Assistant** (1 line):

- `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5` * ('.glass-capsule-hover:hover') raises the capsule's specular catch-light, which lifts the band [master, apx/ui-r16]

**value.js** (1 line):

- `demo/shared/ui/ColorSpaceSelector.vue:320` * '.glass-capsule-hover'). The colour-space TITLE is not a picker plate (the [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/components/instrument/pane/channel-controls/EasingField.vue:40` class="control-surface glass-control-edge glass-capsule-hover tap-squish focus-ring transition-control flex h-(--control-h-md) w-full min-w-0 cursor-p [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 11 files.

*Keys:* `glass-capsule-hover` (lines matching `glass-capsule-hover`).

**Reading.** keyframes.js writes it on a control outside a dock (`demo/components/instrument/pane/channel-controls/EasingField.vue:40`), where it matches nothing. Home Assistant's chips carry it through glass's `chipVariants` (`frontend/src/tiles/chip.ts:34`), and its hover witness's comment names it (`tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5`). value.js names it in a comment.

**MIGRATION.** Glass writes `.glass-capsule-hover` only on a dock seat, and the class means nothing elsewhere. keyframes.js deletes it from `EasingField.vue:40`; Home Assistant corrects its witness's comment.

### The Button's --glass-btn-press-t write

**Definition on release/11.2.0.** Written by Button through `useLiquidPress` (`src/components/button/Button.vue:112`), registered at `src/styles/tokens/property-regs-specular.css:46`, read only under `.glass-specular-track` (`glass/material.css:231`).

Glass readers on the tree, by file: src 5, tests-visual 5, tests 2. Code lines in `src` (comments left out), the first 6 of 8:

- `src/components/button/Button.vue:112` pressVar: "--glass-btn-press-t",
- `src/styles/glass/material.css:220` '--glass-btn-press-t' spring drive, which an armed surface's own press
- `src/styles/glass/material.css:223` rest. '--glass-btn-press-t' defaults 0 (property-regs.css), so an unwritten
- `src/styles/glass/material.css:231` var(--glass-btn-press-t, 0)
- `src/styles/glass/material.css:287` dark arm mirrors the base press-couple 'max()' so the '--glass-btn-press-t'
- `src/styles/glass/material.css:294` var(--glass-btn-press-t, 0)


**value.js** (2 lines):

- `demo/shared/ui/SwatchButton.vue:151` fine pointers only) and glass's press ('--glass-btn-press-t', which the [origin/master, val-431]
- `demo/shared/ui/SwatchButton.vue:175` --watercolor-wet: max(var(--swatch-hover), var(--glass-btn-press-t, 0)); [origin/master, val-431]

Built copies of glass, not readers: Home Assistant 5 files, value.js 2 files.

*Keys:* `--glass-btn-press-t`.

**Reading.** value.js reads it for its swatch's wet look: `var(--glass-btn-press-t, 0)` at `demo/shared/ui/SwatchButton.vue:175`. After the removal the fallback 0 holds, so the swatch keeps its hover wetness and loses its press wetness.

**MIGRATION.** Button no longer writes `--glass-btn-press-t` (it goes with the press and the gleam). value.js reads the press from the Button's `:active` state instead (`SwatchButton.vue:175`).

## 11. The `./sidebar` demotion (COLO-2)


### ./sidebar

**Definition on release/11.2.0.** `package.json:243` publishes `src/composables/sidebar/index.ts`: `useScrollTracker`, `useSidebarFollow`, `useSidebarState`, `useTreeIndex`, `buildTreeIndex`, `isActive`, `isInActiveChain`, `useScrollTo`, `useClickDelegate`, `useLazyLoader`, and their types. No `src` file outside the module imports it (L13's premise holds).

Glass readers on the tree, by file: demo 2, scripts 1, tests 6. No code line in `src` outside comments.


**fourier** (2 lines):

- `web/src/components/paper/PaperView.vue:12` import { useSidebarState } from "@mkbabb/glass-ui/sidebar"; [origin/master, f62g]
- `web/src/components/paper/paperToc.ts:25` import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar"; [origin/master, f62g]

*Keys:* `sidebar`.

**Reading.** **fourier imports it**: `useSidebarState` (`web/src/components/paper/PaperView.vue:12`) and the type `GenericSidebarState` (`web/src/components/paper/paperToc.ts:25`), on both refs. COLO-2's "zero importers" counted glass's `src` only.

**MIGRATION.** Proposal: demote every name but `useSidebarState` and its types, which keep their door, or demote all and give fourier the row: `./sidebar` is removed; copy `useSidebarState` and the tree index it uses into the site. fourier changes `PaperView.vue:12` and `paperToc.ts:25`.

## 12. Z-27's removal halves


### --configurator-stage-min

**Definition on release/11.2.0.** `src/styles/tokens/sizing-config.css:49`, read at `configurator/styles.css:321`.

Glass readers on the tree, by file: demo 1, src 3. Code lines in `src` (comments left out):

- `src/components/configurator/styles.css:321` minmax(var(--configurator-stage-min, 18rem), auto)
- `src/styles/tokens/sizing-config.css:49` --configurator-stage-min: 18rem; /* 288px — the mobile live-specimen stage floor */

Site readers: none at any ref read.

Built copies of glass, not readers: Home Assistant 3 files, value.js 2 files.

*Keys:* `--configurator-stage-min`.

**Reading.** No site reads or sets it.

**MIGRATION.** Removed: the Configurator's stage yields to its controls. No site changes a line.

### disableTransitions and setDisableTransitions

**Definition on release/11.2.0.** DarkModeToggle's prop at `src/components/dark-mode-toggle/DarkModeToggle.vue:14`; `useGlobalDark().setDisableTransitions` at `src/composables/dark/useGlobalDark.ts:43`, `:171`.

Glass readers on the tree, by file: src 2, tests-visual 1, tests 1. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dark-mode-toggle/DarkModeToggle.vue:14` disableTransitions?: boolean;
- `src/components/dark-mode-toggle/DarkModeToggle.vue:19` disableTransitions: false,
- `src/components/dark-mode-toggle/DarkModeToggle.vue:24` const { isDark, toggleDark, setDisableTransitions } = useGlobalDark();
- `src/components/dark-mode-toggle/DarkModeToggle.vue:37` watchEffect(() => setDisableTransitions(props.disableTransitions));
- `src/composables/dark/useGlobalDark.ts:41` disableTransitions: Ref<boolean>;
- `src/composables/dark/useGlobalDark.ts:43` setDisableTransitions: (value: boolean) => void;


**atlas** (26 lines):

- `src/platform/chrome/dock/Dock.vue:100` disableTransitions?: boolean; [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:108` disableTransitions: true, [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:663` :disable-transitions="disableTransitions" [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:675` <DockThemeToggle hint="right" :disable-transitions="disableTransitions" /> [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:729` :theme="themeInList ? { disableTransitions } : undefined" [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:762` <DockThemeToggle v-if="!themeInList" data-dock-cell="theme" :disable-transitions="disableTransitions" /> [u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockFoot.vue:25` const { ctx, disableTransitions } = defineProps<{ [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockFoot.vue:29` disableTransitions: boolean; [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 18 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (1 line):

- `web/src/components/layout/DarkModeToggle.vue:66` * "dock") and 'disableTransitions'. That is the WHOLE surface — no slot, no [origin/master, f62g]

**gaggle** (3 lines):

- `dashboard/scripts/test/report/rw5shell.test.ts:10` // 5.1 the theme seat: no word "Theme", an accessible name, and glass's disable-transitions never passed [site-r-w6]
- `dashboard/scripts/test/report/rw5shell.test.ts:183` it("no seat says Theme; the toggle is named and never passes disable-transitions", () => { [site-r-w6]
- `dashboard/scripts/test/report/rw5shell.test.ts:186` expect(code).not.toMatch(/disable-transitions\|disableTransitions/); [site-r-w6]

**invitation and tracker** (2 lines):

- `admin/App.vue:54` <DarkModeToggle size="md" :disable-transitions="false" class="theme" /> [refine, master]
- `admin/App.vue:54` <DarkModeToggle :disable-transitions="false"> (imported from glass) [refine, master]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `disableTransitions`, `DarkModeToggle-disableTransitions` (lines matching `disable-transitions|disableTransitions|setDisableTransitions`).

**Reading.** atlas passes `:disable-transitions` to glass's DarkModeToggle (`src/platform/chrome/dock/components/DockThemeToggle.vue:29`) and threads a `disableTransitions` prop of its own through its dock (`Dock.vue:100-762`). The tracker passes `:disable-transitions="false"` (`admin/App.vue:54`). fourier names it in a comment; gaggle asserts its absence in a test. The removal waits for BM-1's crossfade (T-27).

**MIGRATION.** Removed: every theme flip is one crossfade; mark an element `data-allow-motion` to keep its own transition through the flip. atlas deletes `:disable-transitions` at `DockThemeToggle.vue:29` and may retire its own prop; the tracker deletes its attribute.

### WARP_RESPONSE, WARP_ZETA and the warp's response and zeta options

**Definition on release/11.2.0.** `src/components/constellation/constants.ts:48-49`, exported from `./constellation`; `ConstellationWarpConfig.response` and `.zeta`.

Glass readers on the tree, by file: src 3, tests 1. Code lines in `src` (comments left out), the first 6 of 11:

- `src/components/constellation/constants.ts:48` export const WARP_RESPONSE = 0.55;
- `src/components/constellation/constants.ts:49` export const WARP_ZETA = 1.0;
- `src/components/constellation/constellationInteraction.ts:19` WARP_RESPONSE,
- `src/components/constellation/constellationInteraction.ts:20` WARP_ZETA,
- `src/components/constellation/constellationInteraction.ts:48` const warp: ConstellationWarpConfig = { response: WARP_RESPONSE, zeta: WARP_ZETA };
- `src/components/constellation/constellationInteraction.ts:59` warp.response = readNum("--constellation-warp-response", WARP_RESPONSE);

Site readers: none at any ref read.

*Keys:* `warp`.

**Reading.** No site reads them.

**MIGRATION.** Removed; the warp takes `ConstellationWarpConfig.spring`, a spring preset name. No site changes a line.

### DISSOLVE_DIALECTS, dissolveDialect and their types

**Definition on release/11.2.0.** `src/composables/motion/dissolve/dissolveGrammar.ts:27-52`, on `./motion-core`.

Glass readers on the tree, by file: src 1, tests 1. Code lines in `src` (comments left out):

- `src/composables/motion/dissolve/dissolveGrammar.ts:27` export type DissolveDialect =
- `src/composables/motion/dissolve/dissolveGrammar.ts:40` export interface DissolveDialectRow {
- `src/composables/motion/dissolve/dissolveGrammar.ts:41` readonly dialect: DissolveDialect;
- `src/composables/motion/dissolve/dissolveGrammar.ts:52` export const DISSOLVE_DIALECTS: readonly DissolveDialectRow[] = [
- `src/composables/motion/dissolve/dissolveGrammar.ts:96` export function dissolveDialect(dialect: DissolveDialect): DissolveDialectRow {
- `src/composables/motion/dissolve/dissolveGrammar.ts:97` const row = DISSOLVE_DIALECTS.find((r) => r.dialect === dialect);

Site readers: none at any ref read.

*Keys:* `dissolve-dialects`.

**Reading.** No site reads them.

**MIGRATION.** Removed, no successor; the toast's vaporize (`VAPORIZE_CONSTANTS`) is the dismissal glass builds. No site changes a line.

### SelectTrigger's `w-full` and EasingCurve's `travel`

**Definition on release/11.2.0.** `w-full` in SelectTrigger's class list (`src/components/select/SelectTrigger.vue:71`); `travel` at `src/components/easing/EasingCurve.vue:48`. Both are W-L.1's 11.0.0 rows, still unbuilt on release/11.2.0.

Glass readers on the tree, by file: src 1. Code lines in `src` (comments left out):

- `src/components/easing/EasingPicker.vue:447` <EasingCurve :travel="travel"> (glass)

Site readers: none at any ref read.

*Keys:* `EasingCurve-travel`.

**Reading.** No site sets `travel`. Every SelectTrigger at every site fills its container today; this census does not read which of them rely on it.

**MIGRATION.** SelectTrigger sizes to its content; add `class="w-full"` where a full-width trigger is meant (a LabeledField still fills). EasingCurve's `travel` is removed; its marker sits on the stroke at `progress`. Each site reads its Select triggers at the release candidate.

### The cut cap's tokens (W-I.1)

**Definition on release/11.2.0.** `--dock-cap-rest` and `--dock-cap-cut` (`src/components/dock/styles/run.css:760-780`), the `gl-dock-cap-*` keyframes, the `--dock-run` scroll timeline.

Glass readers on the tree, by file: src 4, tests-visual 3, tests 3. Code lines in `src` (comments left out), the first 6 of 104:

- `src/components/dock/styles/capsule.css:67` --_dock-capsule-corner: var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:199` border-start-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
- `src/components/dock/styles/capsule.css:200` var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:201` border-end-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
- `src/components/dock/styles/capsule.css:202` var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:205` border-start-start-radius: var(--dock-cap-rest)


**Home Assistant** (1 line):

- `tests/frontend/unit/tiles/views_r11_look.test.ts:71` expect(tabs).not.toMatch(/--dock-cap-cut/); [master, apx/ui-r16]

**value.js** (3 lines):

- `e2e/smoke/fixtures/dock.ts:94` // animations (the dock plate's 'gl-dock-cap-inline-*', endTime "100%"), [origin/master, val-431]
- `e2e/smoke/fixtures/dock.ts:218` // animations (the dock plate's 'gl-dock-cap-inline-*', endTime "100%"), [origin/master, val-431]
- `e2e/smoke/oracles/o18-contrast-census.spec.ts:1515` // ('gl-dock-cap-inline-*') run on a scroll/view timeline, whose [origin/master, val-431]

**gaggle** (1 line):

- `dashboard/src/App.vue:175` --dock-cap-cut: var(--radius-dock); [tranche-c]

*Keys:* `cut-cap` (lines matching `--dock-cap-(?:rest|cut)|gl-dock-cap-|--dock-run(?![-\w])`).

**Reading.** gaggle sets `--dock-cap-cut` at `tranche-c` only (`dashboard/src/App.vue:175`); Home Assistant's test asserts its absence; value.js names the keyframes in e2e comments. `--dock-run-gap` and the other `--dock-run-*` tokens are different names and stay.

**MIGRATION.** Removed: the plate is a stadium at every rest. gaggle's `tranche-c` deletes its `--dock-cap-cut` line.

### R-314: exports removed in earlier majors with no MIGRATION row

**Definition on release/11.2.0.** `critical-partition`, `useBloomUp`, `useDockFission`, `useDockContextSilhouette`, `useLiquidSpine` and `docs/canon/primitives.json` are not published on release/11.2.0; glass names some of them in comments only.

Glass readers on the tree, by file: demo 1, src 2, tests 1. No code line in `src` outside comments.

Site readers: none at any ref read.

*Keys:* `earlier-major`.

**Reading.** No site reads any of them.

**MIGRATION.** One row each in the earlier major's section, each "removed, no successor". No site changes a line.

### R-338: MetricStack and the metric files move to speedtest

**Definition on release/11.2.0.** `./metric` (`package.json:379`) publishes `Metric`, `MetricRow`, `MetricStack`, `coalesceMetric`, `metricPolarity` (`src/components/metric/index.ts:1-4`) and `components/metric/styles.css`.

Glass readers on the tree, by file: demo 1, src 6, tests 3. Code lines in `src` (comments left out):

- `src/components/metric/MetricStack.vue:6` defineOptions({ name: "MetricStack" });
- `src/components/metric/README.md:4` '@mkbabb/glass-ui/metric'.
- `src/components/metric/README.md:11` <MetricStack density="compact">
- `src/components/metric/README.md:14` </MetricStack>
- `src/components/metric/README.md:22` 'MetricRow' and 'MetricStack' are pure layout composers: subgrid placement and one
- `src/components/metric/index.ts:3` export { default as MetricStack } from "./MetricStack.vue";


**atlas** (1 line):

- `src/interaction/HoverCard.vue:50` // facility, sourced from 'selectedKeys'; the J-ABSORB MetricStack-absorption residual is UNCHANGED). [u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (8 lines):

- `frontend/src/tiles/climate.ts:19` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/detail.ts:19` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/dial.ts:25` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/room_presence.ts:16` import { Metric } from "@mkbabb/glass-ui/metric"; [master]
- `frontend/src/tiles/row_reading.ts:10` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/schedule/rings.ts:23` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/zone.ts:14` import { Metric } from "@mkbabb/glass-ui/metric"; [master, apx/ui-r16]
- `frontend/src/tiles/room_presence.ts:18` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/ui-r16]

**fourier** (5 lines):

- `web/src/components/equation/EquationTools.vue:23` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/gallery/GalleryAdminBanner.vue:7` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/morph/MorphShapePreview.vue:106` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/visualization/EditorControlsDock.vue:14` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/visualization/EquationPanel.vue:15` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]

**gaggle** (6 lines):

- `dashboard/src/App.vue:13` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/ItemsView.vue:12` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:11` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:157` <MetricStack v-else-if="split.length"> [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:159` </MetricStack> [site-r-w6]
- `dashboard/src/roles/total/RunView.vue:10` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]

**invitation and tracker** (6 lines):

- `admin/pages/MessagesPage.vue:10` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [refine, master]
- `admin/pages/MessagesPage.vue:77` <MetricStack class="ledger"> [refine, master]
- `admin/pages/MessagesPage.vue:80` </MetricStack> [refine, master]
- `admin/pages/RepliesPage.vue:9` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [refine, master]
- `admin/pages/RepliesPage.vue:96` <MetricStack class="ledger"> [refine, master]
- `admin/pages/RepliesPage.vue:99` </MetricStack> [refine, master]

**speedtest** (9 lines):

- `src/components/dashboard/ResultDetailSheet.vue:7` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:185` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/ResultStack.vue:147` import { Metric, type MetricSize } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/SharedResultView.vue:122` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/SpeedtestResults.vue:639` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `tests/features/speedtest/ui/SharedResultView.test.ts:24` vi.mock("@mkbabb/glass-ui/metric", () => ({ [glass-10.1]
- `vite.config.mjs:500` // AV.W15 — '@mkbabb/glass-ui/metric' (Metric: the running loading plate and the stacked results [glass-10.1]
- `vite.config.mjs:512` include: ["@mkbabb/glass-ui/metric"], [glass-10.1]
- `vite.config.mjs:821` "@mkbabb/glass-ui/metric", [glass-10.1]

*Keys:* `MetricStack` (lines matching `glass-ui/metric|<MetricStack|MetricStack\b`).

**Reading.** **MetricStack has two readers outside speedtest**: gaggle (`dashboard/src/roles/total/NowView.vue:11`, `:157`, at `site-r-w6`) and the tracker (`admin/pages/MessagesPage.vue:10`, `:77`; `admin/pages/RepliesPage.vue:9`, `:96`). `Metric` is imported by Home Assistant (seven tiles), fourier (five files), gaggle (four files), the tracker and speedtest, and Home Assistant imports `components/metric/styles.css` by path (`core/sheet.css:66`). A move to speedtest breaks four sites.

**MIGRATION.** Proposal: strike R-338's move, or narrow it to a part no other site reads; nothing in `./metric` qualifies at today's refs. If the lane moves MetricStack anyway, gaggle and the tracker each copy it into their source and change their import lines.

### F-26's dropped picker prop

**Definition on release/11.2.0.** F-26 replaces EasingPicker with keyframes.js's newer picker in 11.4.0, and a prop the new picker drops is Z-27's.

**Reading.** No prop is named until F-26 is built; this census reads it at the next round.


## 13. Home Assistant's and the invitation's stylesheet paths, mapped

Each `dist/` path a site imports, the source file it copies on the tree (`vite.style-fold.ts:421-422`), and where W-G.7 puts it. "Foundation" paths stay (W-G.7 item 3). "Entry" paths move into the entry's `dist/styles/<entry>.css`. "Built" paths are emitted by the build, with no source file of the same name.

| site | line | `dist/` path | source on the tree | under W-G.7 |
| --- | --- | --- | --- | --- |
| Home Assistant | `frontend/src/core/sheet.css:23` | `styles/tokens.css` | `src/styles/tokens.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:24` | `styles/typography.css` | `src/styles/typography.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:25` | `styles/theme.css` | `src/styles/theme.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:26` | `styles/glass.css` | `src/styles/glass.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:27` | `styles/track-well.css` | `src/styles/track-well.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:28` | `styles/glass-specular-track.css` | `src/styles/glass-specular-track.css` | removed with the gleam (Z-7) |
| Home Assistant | `frontend/src/core/sheet.css:29` | `styles/paper.css` | `src/styles/paper.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:30` | `components/dock/styles/index.css` | `src/components/dock/styles/index.css` | entry: `./styles/dock` |
| Home Assistant | `frontend/src/core/sheet.css:31` | `components/dock/styles/controls.css` | `src/components/dock/styles/controls.css` | entry: `./styles/dock` |
| Home Assistant | `frontend/src/core/sheet.css:32` | `components/card/styles.css` | `src/components/card/styles.css` | entry: `./styles/card` |
| Home Assistant | `frontend/src/core/sheet.css:33` | `components/_shared/feedback/feedback-tone.css` | `src/components/_shared/feedback/feedback-tone.css` | shared partial; carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:34` | `components/_shared/feedback/dot-ring.css` | `src/components/_shared/feedback/dot-ring.css` | shared partial; carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:35` | `styles/transitions.css` | `src/styles/transitions.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:36` | `styles/animations.css` | `src/styles/animations.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:37` | `styles/viz-reveal.css` | `src/styles/viz-reveal.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:38` | `styles/scroll-driven.css` | `src/styles/scroll-driven.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:39` | `styles/scroll-choreography.css` | `src/styles/scroll-choreography.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:40` | `components/card/scroll.css` | `src/components/card/scroll.css` | entry: `./styles/card` |
| Home Assistant | `frontend/src/core/sheet.css:41` | `styles/scroll-chrome.css` | `src/styles/scroll-chrome.css` | keeps its path (BM-9) |
| Home Assistant | `frontend/src/core/sheet.css:42` | `styles/utilities.css` | `src/styles/utilities.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:43` | `components/_shared/menu/menu.css` | `src/components/_shared/menu/menu.css` | shared partial; carried by `./styles/menu` and `./styles/select` |
| Home Assistant | `frontend/src/core/sheet.css:44` | `components/button/styles.css` | `src/components/button/styles.css` | entry: `./styles/button` |
| Home Assistant | `frontend/src/core/sheet.css:45` | `components/tabs/styles/segmented.css` | `src/components/tabs/styles/segmented.css` | entry: `./styles/tabs` |
| Home Assistant | `frontend/src/core/sheet.css:46` | `components/tabs/styles/drag.css` | `src/components/tabs/styles/drag.css` | removed with the drag (BM-9) |
| Home Assistant | `frontend/src/core/sheet.css:47` | `components/sheet/styles.css` | `src/components/sheet/styles.css` | entry: `./styles/sheet` |
| Home Assistant | `frontend/src/core/sheet.css:48` | `components/dialog/styles.css` | `src/components/dialog/styles.css` | entry: `./styles/dialog` |
| Home Assistant | `frontend/src/core/sheet.css:49` | `components/slider/styles.css` | `src/components/slider/styles.css` | entry: `./styles/slider` |
| Home Assistant | `frontend/src/core/sheet.css:50` | `styles/components.css` | none | built (compiled component utilities); replaced by each entry's compiled utilities |
| Home Assistant | `frontend/src/core/sheet.css:51` | `styles/accessibility.css` | `src/styles/accessibility.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:52` | `index.css` | none (a Vite sheet) | built (the root entry's Vite sheet); entry: `./styles/<entry>` per part |
| Home Assistant | `frontend/src/core/sheet.css:53` | `switch.css` | none (a Vite sheet) | built; entry: `./styles/switch` |
| Home Assistant | `frontend/src/core/sheet.css:54` | `control.css` | none (a Vite sheet) | built (a shared chunk's sheet); carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:55` | `toggle-group.css` | none (a Vite sheet) | built; entry: `./styles/toggle-group` |
| Home Assistant | `frontend/src/core/sheet.css:56` | `data-table.css` | none (a Vite sheet) | built; entry: `./styles/data-table` |
| Home Assistant | `frontend/src/core/sheet.css:57` | `collapsible.css` | none (a Vite sheet) | built; entry: `./styles/collapsible` |
| Home Assistant | `frontend/src/core/sheet.css:58` | `checkbox.css` | none (a Vite sheet) | built; entry: `./styles/checkbox` |
| Home Assistant | `frontend/src/core/sheet.css:59` | `radio-group.css` | none (a Vite sheet) | built; entry: `./styles/radio-group` |
| Home Assistant | `frontend/src/core/sheet.css:60` | `separator.css` | none (a Vite sheet) | built; entry: `./styles/separator` |
| Home Assistant | `frontend/src/core/sheet.css:61` | `status-dot.css` | none (a Vite sheet) | built; entry: `./styles/status-dot` |
| Home Assistant | `frontend/src/core/sheet.css:62` | `label.css` | none (a Vite sheet) | built; entry: `./styles/label` |
| Home Assistant | `frontend/src/core/sheet.css:63` | `labeled-field.css` | none (a Vite sheet) | built; entry: `./styles/labeled-field` |
| Home Assistant | `frontend/src/core/sheet.css:64` | `progress.css` | none (a Vite sheet) | built; entry: `./styles/progress` |
| Home Assistant | `frontend/src/core/sheet.css:65` | `number-field.css` | none (a Vite sheet) | built; entry: `./styles/number-field` |
| Home Assistant | `frontend/src/core/sheet.css:66` | `components/metric/styles.css` | `src/components/metric/styles.css` | entry: `./styles/metric` |
| invitation | `src/styles.css:5` | `styles/tokens.css` | `src/styles/tokens.css` | foundation |
| invitation | `src/styles.css:6` | `styles/theme/radius.css` | `src/styles/theme/radius.css` | foundation (a theme partial) |
| invitation | `src/styles.css:7` | `styles/theme/bridges.css` | `src/styles/theme/bridges.css` | foundation (a theme partial) |
| invitation | `src/styles.css:8` | `styles/theme/dark.css` | `src/styles/theme/dark.css` | foundation (a theme partial) |
| invitation | `src/styles.css:9` | `styles/glass.css` | `src/styles/glass.css` | foundation |
| invitation | `src/styles.css:10` | `styles/utilities/base.css` | `src/styles/utilities/base.css` | foundation |
| invitation | `src/styles.css:11` | `components/button/styles.css` | `src/components/button/styles.css` | entry: `./styles/button` |
| invitation | `src/styles.css:12` | `components/dock/styles/index.css` | `src/components/dock/styles/index.css` | entry: `./styles/dock` |
| invitation | `src/styles.css:13` | `components/dock/styles/controls.css` | `src/components/dock/styles/controls.css` | entry: `./styles/dock` |
| invitation | `src/styles.css:14` | `components/dark-mode-toggle/dark-mode-toggle.css` | `src/components/dark-mode-toggle/dark-mode-toggle.css` | entry: `./styles/dark-mode-toggle` |

## 14. W-L.6's whole-surface P-6 pass (proposals only)

**The census.** On release/11.2.0 the 64 JS entries publish 614 entry and name pairs, 477 distinct runtime names (`readings/surface.tsv`; types left out). Joined to every named import at the refs above (`readings/imports.tsv`) and to the demo's files: 199 names are read by a site, 40 by the demo only, and 238 by nobody (`readings/p6.tsv`). W-L.6 read 227 of 468 unread at 10.1.0, over a roster that also held chicago, scaena, bbnf-buddy, muster, words and bbnf-lang; this roster is the brief's ten sites plus the sci dashboards, speedtest and dns-analysis.

**The rule** is W-L.6 §3.2's, by kind: a component a site would mount is WIRED into a demo story; a composable or function is UNEXPORTED if `src` still calls it and DELETED if nothing does; a constant or table is UNEXPORTED; an entry left with no published name leaves `exports`. Read against BM's precepts (restraint, P5's compositor rule, the one selection mark), a few names carry a second reason, given in the last column.

**The names beyond the lists above** (201; the names sections 1 to 12 already remove are left out). The `src` column counts other `src` files that name it, barrels left out.

| entry | name | kind | `src` files | verdict | precept note |
| --- | --- | --- | --- | --- | --- |
| `.` | `alertVariants` | function | 1 | UNEXPORT |  |
| `.`, `./badge` | `badgeVariants` | function | 1 | UNEXPORT |  |
| `.`, `./command` | `CommandSeparator` | component | 2 | WIRE |  |
| `.`, `./menu` | `DropdownMenuGroup` | component | 2 | WIRE |  |
| `.`, `./select` | `SelectScrollButton` | component | 2 | WIRE |  |
| `.`, `./status-dot` | `STATUS_DOT_STATES` | constant | 0 | UNEXPORT |  |
| `.` | `TableEmpty` | component | 1 | WIRE |  |
| `.`, `./toast` | `ToastClose` | component | 2 | WIRE |  |
| `.`, `./toast` | `ToastDescription` | component | 2 | WIRE |  |
| `.`, `./toast` | `ToastTitle` | component | 2 | WIRE |  |
| `.`, `./configurator` | `CONFIGURATOR_SIZE_KEY` | constant | 0 | UNEXPORT |  |
| `.`, `./configurator` | `provideConfiguratorSize` | composable | 1 | UNEXPORT |  |
| `.`, `./configurator` | `useOptionalConfiguratorSize` | composable | 1 | UNEXPORT |  |
| `.`, `./reactive` | `useInterval` | composable | 0 | DELETE |  |
| `.`, `./dom` | `resolveTokenColor` | function | 2 | UNEXPORT |  |
| `.`, `./dom` | `useDragVelocity` | composable | 1 | UNEXPORT | its one caller is the Slider's velocity bridge for the loupe (`Slider.vue:579-586`), which leaves with the loupe (Z-2) |
| `.` | `useCanvas2D` | composable | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `useLiquidFlex` | composable | 4 | UNEXPORT | writes `--lq-stretch-*` per frame, a squish; P5 bars a custom property written per frame to drive motion, and W-R.1 keeps it only for the drag morph and the pager worm |
| `.`, `./motion-core` | `useRoutePointer` | composable | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `blobPullMapping` | function | 0 | DELETE |  |
| `.`, `./motion-core` | `auroraCursorMapping` | function | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `constellationWellMapping` | function | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `snapshotField` | function | 2 | UNEXPORT |  |
| `.` | `supportsScrollTimeline` | function | 2 | UNEXPORT |  |
| `./tokens` | `minWidthInputSm` | function | 0 | DELETE |  |
| `./tokens` | `motionStagger` | function | 0 | DELETE |  |
| `./tokens` | `tokenDomains` | function | 0 | DELETE |  |
| `./dark` | `DARK_MODE_STORAGE_KEY` | constant | 0 | UNEXPORT |  |
| `./keyboard` | `suspendShortcuts` | function | 1 | UNEXPORT |  |
| `./keyboard` | `isMac` | function | 0 | DELETE |  |
| `./carousel` | `useCarousel` | composable | 4 | UNEXPORT |  |
| `./carousel` | `useProvideCarousel` | composable | 1 | UNEXPORT |  |
| `./carousel` | `memberDistance` | function | 0 | DELETE |  |
| `./carousel` | `memberScale` | function | 0 | DELETE |  |
| `./carousel` | `memberLag` | function | 0 | DELETE |  |
| `./carousel` | `MEMBER_SCALE_DROP` | constant | 0 | UNEXPORT |  |
| `./carousel` | `MEMBER_LAG_TAU_S` | constant | 0 | UNEXPORT |  |
| `./carousel` | `MEMBER_LAG_CEIL` | constant | 0 | UNEXPORT |  |
| `./motion` | `asElement` | function | 5 | UNEXPORT |  |
| `./motion` | `ENGAGE_ENVELOPES` | constant | 0 | UNEXPORT |  |
| `./motion` | `ENGAGE_ATTACK_CLASS` | constant | 0 | UNEXPORT |  |
| `./motion` | `ACKNOWLEDGE_WINDOW_MS` | constant | 0 | UNEXPORT |  |
| `./motion` | `engageEnvelope` | function | 0 | DELETE |  |
| `./motion` | `engageAttackT90Ms` | function | 0 | DELETE |  |
| `./motion` | `ENGAGE_LADDER` | constant | 0 | UNEXPORT |  |
| `./motion` | `CHANNEL_BUDGET` | constant | 0 | UNEXPORT |  |
| `./motion` | `HOVER_GEOMETRY_BUDGET` | constant | 0 | UNEXPORT |  |
| `./motion` | `LADDER_EXIT_LAW` | constant | 0 | UNEXPORT |  |
| `./motion` | `engageRung` | function | 0 | DELETE |  |
| `./motion` | `rungsForEnvelope` | function | 0 | DELETE |  |
| `./motion`, `./motion-core` | `FRAME_MS` | constant | 2 | UNEXPORT |  |
| `./motion` | `useSpring` | composable | 3 | UNEXPORT |  |
| `./motion` | `useDragMorph` | composable | 2 | UNEXPORT | its callers are the SegmentedTabs drag and the switcher drag, both removed in 12.0.0 (sections 1 and 2) |
| `./motion` | `lockSpatialTransition` | function | 0 | DELETE | part of the same morph machinery |
| `./motion` | `prefersReducedMotion` | function | 9 | UNEXPORT |  |
| `./motion` | `useElementMorph` | composable | 3 | UNEXPORT | the morph machinery of the CTA seat and the drags; after section 1 its readers are internal |
| `./motion-core` | `cascadeStaggerMs` | function | 1 | UNEXPORT |  |
| `./motion-core` | `VIZ_ENTRANCE` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `STAGGER_DEFAULT_MS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `useScrollProgress` | composable | 1 | UNEXPORT |  |
| `./motion-core` | `useIntersectionPause` | composable | 3 | UNEXPORT |  |
| `./motion-core` | `useYieldToMain` | composable | 1 | UNEXPORT |  |
| `./motion-core` | `routeNav` | function | 0 | DELETE |  |
| `./motion-core` | `foregroundCurveToken` | function | 0 | DELETE |  |
| `./motion-core` | `foregroundClockToken` | function | 0 | DELETE |  |
| `./motion-core` | `worldClockToken` | function | 0 | DELETE |  |
| `./motion-core` | `ROUTE_GRAMMAR` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_CONSTANTS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_WINDOW_NAME` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_LABEL_NAME` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_LABEL_ATTR` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_DIRECTION_PROP` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `channelFraction` | function | 0 | DELETE |  |
| `./motion-core` | `inkBlurFraction` | function | 0 | DELETE |  |
| `./motion-core` | `backdropOutlivesPanel` | function | 0 | DELETE |  |
| `./motion-core` | `cornerAffordanceOffset` | function | 0 | DELETE |  |
| `./motion-core` | `VAPORIZE_CONSTANTS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `CORNER_AFFORDANCE` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `BLOB_LEAD_K` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `BLOB_STRETCH_GAIN` | constant | 0 | UNEXPORT | a stretch gain; restraint keeps stretch to the spatial morphs the owner ruled, and the blob run is 13.0.0's |
| `./motion-core` | `BLOB_STRETCH_MAX` | constant | 0 | UNEXPORT | as `BLOB_STRETCH_GAIN` |
| `./motion-core` | `AURORA_CURSOR_RADIUS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `writeVelocityWeight` | function | 1 | UNEXPORT | writes a motion weight onto an element per frame (P5) |
| `./motion-core` | `motionWeightOf` | function | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./motion-core` | `capAtWeight` | function | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./motion-core` | `effectiveCap` | function | 0 | DELETE | part of the same per-frame weight writer |
| `./motion-core` | `MOTION_WEIGHT_REST` | constant | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./infinite-scroll` | `useInfiniteScroll` | composable | 1 | UNEXPORT |  |
| `./axes` | `SURFACES` | constant | 0 | UNEXPORT |  |
| `./axes` | `BACKDROP_MODES` | constant | 0 | UNEXPORT |  |
| `./axes` | `SURFACE_TIERS` | constant | 0 | UNEXPORT |  |
| `./axes` | `ORIENTATIONS` | constant | 0 | UNEXPORT |  |
| `./axes` | `MOTIONS` | constant | 0 | UNEXPORT |  |
| `./axes` | `PLACEMENTS` | constant | 0 | UNEXPORT |  |
| `./axes` | `TRIGGERS` | constant | 0 | UNEXPORT |  |
| `./axes` | `BACKDROPS` | constant | 0 | UNEXPORT |  |
| `./blob-config`, `./blob` | `BLOB_HERO` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `LIGHTNESS_FLOOR_BRACKET` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `LIGHTNESS_FLOOR_DEFAULT` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `clampLightnessFloor` | function | 1 | UNEXPORT |  |
| `./color`, `./aurora` | `oklchToLinear` | function | 3 | UNEXPORT |  |
| `./color` | `warmCatchLight` | function | 1 | UNEXPORT |  |
| `./color` | `oklchToGammaRgb` | function | 1 | UNEXPORT |  |
| `./color` | `deriveHue` | function | 1 | UNEXPORT |  |
| `./color` | `useAccentTone` | composable | 2 | UNEXPORT |  |
| `./aurora` | `isSoftwareWebGLRenderer` | function | 1 | UNEXPORT | the WebGL tier probe; W-G.1 (13.0.0) removes the tier resolver |
| `./aurora` | `AURORA_SETTLE_MS` | constant | 0 | UNEXPORT |  |
| `./aurora` | `createAurora` | function | 1 | UNEXPORT |  |
| `./aurora` | `IMAGE_BLUR_MIN_DEFAULT` | constant | 2 | UNEXPORT | the aurora's image source, which W-L.6 retires through W-G.4 (Z-23) |
| `./aurora` | `IMAGE_BLUR_MAX_DEFAULT` | constant | 2 | UNEXPORT | as `IMAGE_BLUR_MIN_DEFAULT` |
| `./aurora` | `MAX_NUCLEI` | constant | 11 | UNEXPORT |  |
| `./aurora` | `nucleiPrior` | function | 1 | UNEXPORT |  |
| `./aurora` | `flattenPalette` | function | 2 | UNEXPORT |  |
| `./aurora` | `auroraGroundKey` | function | 1 | UNEXPORT |  |
| `./aurora` | `sampleAuroraField` | function | 0 | DELETE |  |
| `./aurora` | `nucleiFieldStatic` | function | 0 | DELETE |  |
| `./aurora` | `relativeLuminance` | function | 0 | DELETE |  |
| `./badge` | `BADGE_AXIS_DEFAULTS` | constant | 1 | UNEXPORT |  |
| `./blob` | `useBlobMood` | composable | 3 | UNEXPORT |  |
| `./blob` | `useBlobPointer` | composable | 6 | UNEXPORT |  |
| `./blob` | `useBlobSatellites` | composable | 6 | UNEXPORT |  |
| `./constellation` | `stepField` | function | 1 | UNEXPORT |  |
| `./constellation` | `refitField` | function | 1 | UNEXPORT |  |
| `./constellation` | `buildEdges` | function | 1 | UNEXPORT |  |
| `./constellation` | `appendPointerWeb` | function | 1 | UNEXPORT |  |
| `./constellation` | `parallaxNodePos` | function | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_K_FLOOR` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PARALLAX` | constant | 1 | UNEXPORT |  |
| `./constellation` | `MAX_NODES` | constant | 1 | UNEXPORT |  |
| `./constellation` | `MAX_DEGREE` | constant | 0 | UNEXPORT |  |
| `./constellation` | `E_MAX` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WELL_CONFIG` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WANDER_IDLE` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WANDER_JITTER` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_FRAC` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_DUR` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_IDLE` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_JITTER` | constant | 1 | UNEXPORT |  |
| `./constellation` | `stepWell` | function | 1 | UNEXPORT |  |
| `./constellation` | `nearestNode` | function | 0 | DELETE |  |
| `./constellation` | `readInteractionConfig` | function | 1 | UNEXPORT |  |
| `./constellation` | `setWarpTarget` | function | 1 | UNEXPORT |  |
| `./constellation` | `warpSettled` | function | 2 | UNEXPORT |  |
| `./constellation` | `pickWanderTarget` | function | 1 | UNEXPORT |  |
| `./constellation` | `stepPinnedDrift` | function | 1 | UNEXPORT |  |
| `./constellation` | `makePinnedDrift` | function | 1 | UNEXPORT |  |
| `./constellation` | `fireBurst` | function | 1 | UNEXPORT |  |
| `./constellation` | `BURST_FIRE_THRESHOLD` | constant | 0 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PALETTE` | constant | 2 | UNEXPORT |  |
| `./deck` | `useDeckSnap` | composable | 2 | UNEXPORT |  |
| `./deck` | `useDeckHashSync` | composable | 0 | DELETE |  |
| `./deck` | `useDeckSwipe` | composable | 0 | DELETE |  |
| `./deck` | `DECK_SWIPE_THRESHOLD_PX` | constant | 0 | UNEXPORT |  |
| `./deck` | `useEdgeZones` | composable | 0 | DELETE |  |
| `./deck` | `useDeckCapture` | composable | 0 | DELETE |  |
| `./deck` | `deckCaptureMode` | function | 0 | DELETE |  |
| `./deck` | `DECK_SETTLED_ATTR` | constant | 0 | UNEXPORT |  |
| `./deck` | `provideDeck` | composable | 1 | UNEXPORT |  |
| `./deck` | `useDeckStage` | composable | 1 | UNEXPORT |  |
| `./deck` | `provideSlideContext` | composable | 2 | UNEXPORT |  |
| `./deck` | `CONTROL_SELECTOR` | constant | 1 | UNEXPORT |  |
| `./easing` | `useEasingPicker` | composable | 1 | UNEXPORT |  |
| `./fading-scroll` | `useFadingScroll` | composable | 1 | UNEXPORT |  |
| `./music-staff` | `engraveMusicStaff` | function | 1 | UNEXPORT |  |
| `./music-staff` | `musicPitchName` | function | 0 | DELETE |  |
| `./music-staff` | `noteEventsFromParsedMidi` | function | 0 | DELETE |  |
| `./pager-dots` | `elongationCeil` | function | 0 | DELETE |  |
| `./pager-dots` | `DEFAULT_DOT_PX` | constant | 0 | UNEXPORT |  |
| `./pager-dots` | `DEFAULT_PITCH_PX` | constant | 0 | UNEXPORT |  |
| `./pager-dots` | `DEFAULT_MAX_STRETCH` | constant | 0 | UNEXPORT | the pager worm's stretch; W-R.1 keeps the worm's flex, so UNEXPORT, not DELETE |
| `./sheet` | `sheetSlideTransform` | function | 1 | UNEXPORT |  |
| `./sheet` | `scrimOpacity` | function | 2 | UNEXPORT |  |
| `./sheet` | `scrimDetentOpacity` | function | 0 | DELETE |  |
| `./sheet` | `settleHorizon` | function | 0 | DELETE |  |
| `./sheet` | `throwDistance` | function | 0 | DELETE |  |
| `./sheet` | `projectRest` | function | 0 | DELETE |  |
| `./sheet` | `nearestRung` | function | 1 | UNEXPORT |  |
| `./sheet` | `resolveRelease` | function | 1 | UNEXPORT |  |
| `./sheet` | `springOmega` | function | 0 | DELETE |  |
| `./sheet` | `useSheetDetents` | composable | 0 | DELETE | the detent engine BM-10's native scroller replaces for detented sheets (Z-3); it stays only if a sheet without detents still runs it |
| `./timeline` | `accentFor` | function | 1 | UNEXPORT |  |
| `./timeline` | `HUE_OFFSET` | constant | 0 | UNEXPORT |  |
| `./timeline` | `HUE_STRIDE` | constant | 0 | UNEXPORT |  |
| `./timeline` | `HUE_STOPS` | constant | 0 | UNEXPORT |  |
| `./typewriter` | `useTypewriter` | composable | 1 | UNEXPORT |  |
| `./typewriter` | `DEFAULTS` | constant | 1 | UNEXPORT |  |
| `./typewriter` | `getAdjacentKeys` | function | 0 | DELETE |  |
| `./typewriter` | `pickTypoChar` | function | 1 | UNEXPORT |  |
| `./typewriter` | `QWERTY_MAP` | constant | 0 | UNEXPORT |  |
| `./typewriter` | `calculateKeyDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `PAUSE_PATTERNS` | constant | 1 | UNEXPORT |  |
| `./typewriter` | `getPauseDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `createCancellationToken` | function | 1 | UNEXPORT |  |
| `./typewriter` | `sleep` | function | 2 | UNEXPORT |  |
| `./typewriter` | `stochasticDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `backspaceDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `pickNgramSize` | function | 1 | UNEXPORT |  |
| `./typewriter` | `randomInRange` | function | 1 | UNEXPORT |  |
| `./typewriter` | `createTypoContext` | function | 1 | UNEXPORT |  |
| `./typewriter` | `nextTypoAction` | function | 1 | UNEXPORT |  |
| `./typewriter` | `DEFAULT_TYPO_CONFIG` | constant | 1 | UNEXPORT |  |

**Entries the rule would empty.** none. `./fourier-math` and `./handmark` already leave (sections 1 and 4).

**Each proposal still needs**, before a lane builds it: a re-read at the sites' newest refs on the day; for a component, the demo story that wires it or the owner's word to delete it; and its MIGRATION row, "removed, no successor" for a DELETE and "no longer exported" for an UNEXPORT.

## 15. Open points this census hands to the 12.0.0 lanes

- **The SegmentedTabs drag.** BM-9 removes it; BM-0's drafted affordance row keeps "drag where the host opts in". Settle before building (section 1).
- **`#search`.** gaggle's newest line fills the slot; question 12's "no site uses it" no longer holds (section 2).
- **DockControl's `as`.** Three sites render a link seat with it; the census proposes keeping it (section 2).
- **R-339.** Proposed struck, with its reason (section 2).
- **`--dock-ring-width` and `--dock-ring-offset`.** W-K.4 does not say whether they stay; daraksha sets both (section 3).
- **`resolveRenderMode`.** Its deletion is W-G.1's, which is 13.0.0; it stays on `./aurora` in 12.0.0 (section 5).
- **`--spring-press`.** OQ-5's condition fails at the sites; the census proposes keeping the family (section 9).
- **`./sidebar`.** fourier reads `useSidebarState`; demote around it or give fourier the row (section 11).
- **R-338.** MetricStack and Metric are read by four sites besides speedtest; the census proposes striking the move (section 12).
- **Z-18's successor names.** They come with D3's converged spec (B32); the rows here say what leaves.
- **F-26's dropped prop.** Read at the next round, once F-26 is built.
