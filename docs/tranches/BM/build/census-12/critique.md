# Critique of the 12.0.0 removals census

## Round 1

Critic seat, `claude-opus-5-5`, asserted from its own system identity. Written 2026-12-05 from 04:40 EST by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**What was read.** `CENSUS.md` and `MIGRATION.md` in full, the readings' headers, `tools/keys.mjs`, `tools/tree.sh` and `tools/sites.sh`. The lane builds nothing, so there is no `LANDING.md` and no patch to apply, and no browser witness applies (no paint, no motion). Against them: BM-9, the B24 brief, the Z rows of `RELEASE-TRAIN.md`, the placement's Z-18 to Z-28 and its changed rows, `RELEASE-TRAIN-ATLAS-1204.md` section 5, and the waves the Z rows cite (W-I.8, W-R.1, W-K.4, W-K.6, W-I.4, W-B.16, W-G.7, W-G.4, W-F.1, W-C.4, W-E.2, W-E.6 to W-E.9, W-F.5, W-K.2, W-L.6), RULINGS-6, RULINGS-9 and MEASURE-7.

**Base.** release/11.2.0 is still at `544f552aa` (`git -C ~/Programming/.glass-release-1120 log`; nothing landed since the census read it). I took my own `git archive` of it (`docs/` left out) into `trees/c1-544f552aa`, its own git root, `node_modules` a link. The permission system refused my `rm -rf` of that tree after the readings were taken, so it is still on disk (28 MB) and no deletion line was logged; the orchestrator deletes it and logs it.

**Sites.** Read with `git -C <repo> grep` at the census's refs, plus atlas `u/o65-maps-atlas` (`3c13a9b`, 04:19) and sci `u/o68-int1-sci` (`cd0fce63`, 04:20), which moved after the census read them.

**Held.** The register lint is clean on both files. The census tree's deletion is logged (`DELETED.tsv:4454`). Every definition line I spot-checked holds on the base (36 of 36, among them `sizing.css:274`, `slider/types.ts:41`, `DockControl.vue:64`/`:66`, `Popover.vue:25`, `GlassDock.vue:620`/`:811`, `dock.css:260`, `SheetContent.vue:44`/`:65`, `DialogContent.vue:60`, `content.ts:78`, `vReveal.ts:25`, `src/index.ts:515`, `radius.css:115`/`:139`/`:174`, `package.json:243`/`:275`/`:359`/`:379`/`:475`). The BM-9 names have the site readers the census gives (my grep found the same lines). SegmentedTabs has no `draggable` prop and its drag is armed by `motion` (`SegmentedTabs.vue:147`). `.glass-capsule-hover` is read by one CSS rule only (`glass-capsule.css:124`). GlassDock exposes `isHeld` (`GlassDock.vue:619`). The W-G.7 rows match W-G.7's addendum (`W-G.7.md:166-171`). The MIGRATION section is in the package MIGRATION.md's form and carries no internal id outside its "Sites to change" lines.

### Blocking

1. **Z-12, W-I.8's own 12.0.0 row, has no census.** W-I.8 deletes `--dock-morph-t` in 12.0.0 (`W-I.8.md:36`, `:144`, `:222`), and its successor is `--dock-expand-t` (R-10). On release/11.2.0 the dock writes it on its root (`useDockMorph.ts:68`, `:97`; `dockMorphMeasure.ts:328`). Three sites read it at their newest refs:
   - atlas: `src/platform/chrome/dock/Dock.css:109`, `:119`, `:123`, and in script `src/platform/chrome/dock/composables/useRailPosture.ts:39` (`u/o68-figs-atlas`, `u/o65-maps-atlas`).
   - daraksha: in script, `src/shell/SiteDock.vue:100` (`origin/master`, `ship-1204`).
   - gaggle: `dashboard/src/report/styles/dock.css:79` and `:89` (`site-r-w6`).

   Neither CENSUS.md nor MIGRATION.md names the token. The same row's default changes have no rows either: every DockControl becomes a `.plate`, and a press-opened dock lingers when focus leaves. The two stagger tokens W-I.8 lists are already gone on the base (`layers.css:308`), so they need no row.
2. **The placement's Z-20 and Z-21 are censused only in part.** Each wave those rows name carries its own MIGRATION table (`## 7`). The census took four of those rows: Chip's `mode`, `--radius-panel`/`--radius-strip`, Command's `open`, and Sheet's `side`. It left out the rest, and some of them have site readers:
   - W-E.7 removes `--slider-touch-target`. fourier sets it at `web/src/components/shared/FourierTimeline.vue:299` and `web/src/components/visualization/AnimationControls.vue:679` (`origin/master`; `:683` at `f62g`).
   - W-E.7 also removes PagerDots' `windowFit`. daraksha binds it at `src/pages/PortraitsPage.vue:562` (`:window-fit="cramped ? 3 : narrow ? 5 : undefined"`, both refs).
   - W-E.9 removes SegmentedTabs' `breakpoint` and flips `responsive` to `true`, so every SegmentedTabs at every site now folds by its own box.
   - W-K.2 removes CommandList's four dismissal emits and CommandDialog's second `update:open`.
   - W-E.6 moves `--glass-fill-tinted` off `:root` and changes when `@remove` fires.
   - W-E.2 stops the rung classes setting `position: relative` and the floating radius.
   - W-E.8 stops declaring `--radius-xl`.
   - W-F.5 changes reka's root `dir` default and the carousel's snap axis.
   - W-C.4's `--control-pill-h` becomes `--control-h-md`. Its key is in `keys.mjs`, but MIGRATION.md has no row for it.
   - W-C.4 deletes the documented dead classes (`.popover-content`, `.ios`). fourier names `.popover-content` in `web/e2e/f-w14u-eq.spec.ts:250` and `web/e2e/f-w14u-gallery.spec.ts:389`.

   The `--radius` row also says the census "does not count" the sites whose `rounded-lg` and `shadow-sm`…`shadow-2xl` change paint. My count of lines that paint through those overridden scales (the utilities, plus `var(--radius-lg)` and `var(--shadow-*)`): slides 17, daraksha 8, fourier 7, value.js 5, keyframes.js 5, speedtest 5, atlas 2, Home Assistant 1. The row's "Sites to change" names fourier's one `var(--radius)` line only.
3. **RULINGS-6's 12.0.0 row is declined, not censused.** Section 2 says those items "are counted on the wi8 branch, not here". The row (`RULINGS-6.md:196`) lists:
   - the defaults of `collapse` and `fitContent`, which change every mounted GlassDock that does not set them;
   - `shape`'s two unused values and `shape.css` (fourier sets `shape="card"` twice);
   - `fitCurve`, the 14 unused types, about 104 unused custom properties, and the four output names.

   Each is a 12.0.0 removal or default change with no row. R-339's proposed strike ("no record names a further prop") rests on this unread list.
4. **The HandMark row leaves out W-B.16's renames.** W-B.16 renames `color` to the token `--mark-ink` and `weight` to `--mark-weight`, and deletes `trigger`, `seed` and `play()` (`W-B.16.md:110-112`). The row's diff renames only the tag. Sites that pass the props the row leaves out:
   - sci `dashboards/home/HomeView.vue:43`: `color="var(--ncsu-red)" trigger="in-view"`;
   - atlas `src/editorial/CrownFigure.vue:150` and `src/editorial/EssayTitle.vue:77-78`: `trigger="in-view"`; also `DashboardHero.vue:456`.

   A site that follows the row keeps two props TextMark does not take. sci's mark then paints `--primary` instead of its red. The row needs:
   - the `color` → ancestor `--mark-ink` step;
   - `trigger` deleted, since the in-view draw is TextMark's own;
   - `weight` → `--mark-weight`.
5. **The FourierField maths table is not equivalent.** The package truncates in amplitude order, while glass truncates in the caller's array order (`math.ts:35-80` against the package's `evaluate.ts:79-135` at fourier `8fa4188`). `fromComponents` drops the caller's order. A witness ran under `guarded --light`: the exact functions from both trees, on a 16-sample curve at t = 0.37:
   - `partialSumAt(g, t, 3)` = (−0.6845, 0.4374), and `evaluateAt(fromComponents(g), t, 3)` = (−0.5476, 0.1840);
   - `positionsAt`'s tip differs from `chainAt`'s tip by the same amount;
   - `dftFromPoints` returns 0, 1, −1, 2, −2, 3, …, and `toComponents(spectrumOf(…))` returns 1, −2, −1, 2, 3, −3, …;
   - only the untruncated sums agree.

   The row should name:
   - `chainAt(spectrum, t, k, { order: "frequency" })` and its last pair, for both truncated reads of a frequency-ordered list;
   - `harmonics = floor(N / 2)` for the full spectrum;
   - the changed return order of the `dftFromPoints` successor.
6. **Removing `asChild` breaks Z-22's link verb, and the census does not say so.** W-I.4 folds the dock's link verb into W-K.6 (Z-22, 12.0.0): "The verb is `DockControl as-child` around the consumer's router link; no `useDockLink` is minted" (`W-I.4.md:53`; `W-K.6.md:40`). MIGRATION.md's row removes `asChild` and keeps `as`, and Z-15 removes both. The census should surface the conflict between Z-15 and Z-22 and carry one answer: keep `asChild` on W-K.6's merit, or give W-K.6 another verb.
7. **Four keep or strike proposals rest on consumer dependence alone, and MIGRATION.md writes them as the release text.** The four proposals and their reasons:
   - `as`: "a link seat has three sites";
   - `./sidebar`: "fourier reads `useSidebarState`";
   - `--spring-press`: "OQ-5's condition fails at the sites";
   - MetricStack: "a move to speedtest breaks four sites".

   The owner's consumer-updates ruling (2026-07-16) reads "consumer demand alone earns nothing". BM-9 rests on it, and COLO-2 was already recast under it (RU-12 RT11). The main rows here then read "`as` stays", "`./sidebar` keeps `useSidebarState`" and "`MetricStack` stays", and the ruled removals sit behind "Conditional". Each needs one of two forms:
   - a merit reason. `--spring-press` has one: glass's own 21 `src` readers time non-press state changes with it, so OQ-5's own condition fails in glass. `as` and `asChild` have item 6's.
   - the ruled removal as the row, with the keep as the conditional and the owner's word sought.

### Notes (not blocking)

- **`[data-reserve]`.** The row names no successor ("the dock's own reserve attribute"). M-23 is unbuilt and has no name yet, so the row belongs among the conditional rows.
- **The focus ring.** On the base, `.focus-ring` paints `color-mix(--foreground × --ink-perimeter)`, not `--focus-ring-color` (`utilities/base.css:144-151`). So "`.focus-ring`, or the outline from `--focus-ring-color`" are one ring only once W-K.4 rewrites `.focus-ring` (`W-K.4.md:64`). The row's `outline-offset: 2px` stands in for W-K.4's `--focus-ring-offset`, which the lane still has to settle.
- **value.js's dock ring.** CENSUS.md has value.js deleting its per-view `--dock-ring` (`demo/shell/dock/DockViewSelect.vue:132`). That drops the view-accent ring. The line moves to an inline `--focus-ring-color` instead.
- **Home Assistant's SegmentedTabs.** Home Assistant mounts SegmentedTabs as a pill through `h()` (`frontend/src/tiles/schedule/figure.ts:268`), so it also loses the drag. The drag row's site list leaves it out: the prop parser reads template tags only, and render-function mounts go unseen.
- **SegmentedTabs' `motion`.** It does a little more than arm the drag: `off` writes `--motion-weight: 0` and `data-motion` on the host (`useMotionAxis.ts:97-102`). The tabs' indicator does not read either, so the effect is nil, but "only chose whether the drag ran" overstates it.
- **The aurora mediums.** The row is not marked conditional, though Z-23 is a design-first lane (CENSUS.md says its names may change).
- **vReveal's CSS half.** `deck/styles/reveal.css` is vReveal's CSS half ("the CSS half of `v-reveal`", `:1`), and `deck/styles/capture.css:73-75` reads the same `[data-reveal]`. Deleting vReveal leaves both without a glass writer. The data-reveal row does not say on which side of the rename the deck's hooks fall.
- **`VAPORIZE_CONSTANTS`.** The P-6 table proposes unexporting it, while the DISSOLVE_DIALECTS row points readers to it.
- **The constellation warp.** The documented knobs `--constellation-warp-response` and `--constellation-warp-zeta` (`constellation/README.md:418-419`) leave with `response` and `zeta`. No site reads them, but the row should name them.
- **The dock padding knob.** The rows for `--dock-icon-padding` (daraksha `src/scripture/HeadDock.vue:192`, value.js `demo/shell/dock/ActionBarToggle.vue:168`, slides `src/deck/DeckView.vue:248`) say it "does nothing and can be deleted". Each of those sites' seat padding changes, so the row names the successor (LF-1's base size) or sends the sites to read the release candidate.
- **The earlier majors.** The earlier-major rows do not say which major removed each name, so they cannot be placed.
- **Z-2's O-211 close.** The placement gives Z-2's O-211 close to B24 (`RELEASE-TRAIN-PLACEMENT.md:219`). The census hands it to B19.
- **The stale origin/masters.** The origin/master of atlas, sci, Home Assistant, gaggle, slides and speedtest is months old and was not read. Reading their live lines is the useful choice, but the header's "beside its `origin/master`" overstates it for those six.
- **fourier's FullscreenViewer.** It passes `:scroll="false"` (`FullscreenViewer.vue:119`), and the Dialog's new viewport cap applies to it. It reads on the release candidate.
- **The loupe's class.** `.glass-loupe` leaves with the loupe. Home Assistant's tests name it (`tests/frontend/component/core/unstyled.component.ts:111`, `:116`; `tests/frontend/e2e/witness/r11/u7/rails_probe.ts:45`), and so does daraksha's `e2e/dock.spec.ts:121`. All of them stay harmless.
- **The press variable.** The `--glass-btn-press-t` row sends value.js to `:active`. A bare `:active` swap steps in one frame, so the row says to transition the property it changes.

**Verdict.** The record does not hold in round 1. Items 1 to 3 are 12.0.0 removals or default changes with site readers and no row. Items 4 and 5 are rows whose stated replacement is wrong or incomplete. Items 6 and 7 are rows that contradict a same-release row or the owner's ruling.
