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

## Round 2

Critic seat, `claude-opus-5-5`, asserted from its own system identity. Written 2026-12-06 from 00:23 EST by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**What was read.** `CENSUS.md` (all 4,243 lines) and `MIGRATION.md` in full, `tools/r2/*`, `readings/fourier-witness.txt`, and round 1 above. The lane builds nothing, so there is no `LANDING.md` and no patch to apply or stack. Against them: the placement's Z-18 to Z-28 and its Z-2, Z-10 and Z-15 additions, `RELEASE-TRAIN-ATLAS-1204.md`'s changed Z rows, W-B.16's rename table, BM-9, and the base source behind each row I tested.

**Base.** release/11.2.0 is at `24cb192d1` now (`git -C ~/Programming/.glass-release-1120 log`). The two commits past the census's `3c9481d29` are rc.5's version, CHANGELOG and bundle ratchet (`git diff --stat`: `.bundle-ratchet`, `CHANGELOG.md`, `package.json`, `package-lock.json`), so no `src` line moved. My own `git archive` of it (`docs/` left out) went into `trees/c2-24cb192d1`, its own git root, `node_modules` a link. The permission system refused my `rm -rf` of that tree and of `trees/c2-fourier-f62g` once the readings were taken, so both are still on disk (28 MB and 60 KB) with no deletion line logged, and round 1's `trees/c1-544f552aa` (28 MB) is still there too, unlogged. The orchestrator deletes the three and logs them.

**Sites.** Every ref in the census's table is still each repo's newest, except one: the wedding repo has `text-1205` (`a8d8b1e`, 2026-12-06 00:08), read below. Read with `git -C <repo> grep` and `git show` only.

**Round 1's items.** Items 4 (HandMark's renames), 5 (the maths table), 6 (DockControl's two forms) and 7 (the keep or strike proposals) are cured. Item 1 (Z-12) is cured in coverage, but its `--dock-morph-t` row fails as written (blocking item 1 below). Item 2 (Z-20 and Z-21) and item 3 (RULINGS-6) are cured in coverage, but the site lines they add miss five sites (blocking items 2 and 3). Round 1's notes are all taken.

**Held.**

- The register lint is clean on every record file. A positive control matched, and `CENSUS.md`, `MIGRATION.md`, `readings/` and `tools/` matched nothing.
- MIGRATION.md's published prose carries no internal id; ids and the word "lane" appear only in "Sites to change" lines, which are cut.
- 44 of 44 round-2 definition lines hold on the base. Among them: `CommandList.vue:50`, `:53`, `CommandDialog.vue:70`, `:102`, `PagerDots.vue:48`, `sizing.css:307`, `menu.css:12`, `responsive.css:5`, `a11y-overrides.css:32`, `ladder.css:61`, `carousel/styles.css:23`, `radius.css:119`, `:137`, `shadow.css:22`, `:30`, `Chip.vue:137`, `glass.css:203`, `bridges.css:28-29`, `package.json:494`, `:513`, `:514`, `fonts.css:36`, `useGlobalDark.ts:227`, `src/index.ts:481`, `LabeledField.vue:133`, `SegmentedTabs.vue:41`, `GlassDock.vue:98`, `useDockShellProps.ts:77`, `:144`, `:194`, `run.css:765`, `:778`, `shell.css:100`, `:129`, `dockMorphMeasure.ts:510`, `:636`, `run.css:123-124` and `DockSeparator.vue:54`.
- The maths row holds. I re-ran the census's witness against my own tree and a fresh copy of the package at fourier `fdee343` under `guarded --light`, and got the same figures at N = 16 and 15: `partialSumAt` = (−0.584547, 0.728969) = the last pair of `chainAt(…, { order: "frequency" })`, against the amplitude-ordered (−0.222813, 1.400153). The package's `spectrumOf` leaves the −N/2 slot zero by construction (`transform.ts`), `chainAt` returns the origin and n points, `BasisComponent` has the same four fields in both, and `@mkbabb/fourier` 0.2.0 is on npm.
- Form A works on the base. DockControl renders one `Primitive` around one `<slot />`, and it drops `type` under `asChild` (`DockControl.vue:122-123`; the template at `:157-174`), so `<DockControl as-child><a …></DockControl>` gives an `<a>` with the seat's classes, state and handlers.
- `--spring-press` has 21 `src` readers on the base, so the keep stands on glass's own grounds.
- The 17 names count to 17. The aurora's medium names have no site reader beyond value.js's `AuroraPane.vue:79-83`, whether quoted with `"` or `'`, `oil` and `metal` included. The census's trees are deleted and logged (`DELETED.tsv:4463-4464`).

### Blocking

1. **The `--dock-morph-t` row gives its script readers no successor that works, and the output-width row does not serve its two readers.** On the base `--dock-expand-t` is set by class rules (`morph.css:51-66`) and is not registered: only `--dock-morph-t` has an `@property` (`index.css:109-113`). Both site scripts read the root's inline style: atlas `useRailPosture.ts:33` (`root.style.getPropertyValue`) and daraksha `SiteDock.vue:100`. My witness (`tools/critic-r2/expand-t.mjs`, the base's rules copied verbatim, one browser and context closed in `finally`) ran under `guarded` in Chromium 149 and under `guarded --exclusive webkit` in Playwright WebKit 26.5, with the same result in both:

   | root | `style.getPropertyValue("--dock-expand-t")` | `getComputedStyle(…)` | today's site formula |
   | --- | --- | --- | --- |
   | collapsed, at rest | `""` | `"0"` | 0 |
   | expanded, at rest | `""` | `"1"` | 1 |
   | folding, morph-t 0.4 | `""` | `"calc(1 - 0.4)"`, which `parseFloat` reads as NaN | 0.6 |
   | opening, morph-t 0.4 | `""` | `"0.4"` | 0.4 |

   No light or dark arm or Reduce Motion applies, since nothing paints. So a site that does what the row says, and reads `--dock-expand-t` where it read `--dock-morph-t`, gets nothing at any time, and even a computed read gets NaN through every fold. The row's own words, "drives paint only; nothing sets it from outside", say the same thing. daraksha's line already computes the successor's value from the morph value and the class. The CSS readers are not renames either:
   - gaggle's `dock.css:79` and `:89` apply only while the dock morphs. The first agrees with `--dock-expand-t` while opening. A straight swap at `:89` (`.collapsed[data-morphing]`) hides the leaving face from the first frame and brings it back at the fold's end, so that line needs `calc(1 - var(--dock-expand-t))`.
   - atlas pins `--dock-morph-t: 1` on `.usf-dock` (`Dock.css:109`), so its plate reads 70 % card and a full rim at every rest. Deleting `:109` and swapping `:119` and `:123` makes its folded rest 62 % and a half rim. The row says so, or tells atlas to drop the term.

   The output-width row's successor ("the dock's own box once it settles, or `--dock-expand-t`") gives neither endpoint during a fold. atlas reads both widths mid-fold to undo glass's size scale (`useRailPosture.ts:47-50`), and its header says the block edge "cannot ride" `--dock-expand-t` (`:10`). daraksha reads both widths in every state for its neck (`SiteDock.vue:105`).

   The rows need either:
   - a script read that works, with the lane registering `--dock-expand-t` as a `<number>` and the row saying "read it with `getComputedStyle`";
   - or the statement that no script successor exists, and what each of the three sites deletes. If 12.0.0's carrier drops the root scale (`W-I.8.md:230`, which CENSUS.md's `shape` section cites), atlas deletes its scale product rather than porting it, and the row says that.

   gaggle's `:89` rewrite and atlas's rest change go in the Sites lines.
2. **Five sites change a line or a layout the rows leave out.** The prop reader parses literal template attributes. Values bound through a computed or a `v-bind` object, and mounts through `h()`, are read only for the six components `tools/tags.mjs` covers.
   - **Popover's `keepDockOpen`: the sci dashboards.** `dashboards/svf/tool/docks/ChangesPopover.vue:51`, `ToolDocks.vue:294` and `:391` set `keep-dock-open` on glass's Popover (imported from `@mkbabb/glass-ui/popover`, `ChangesPopover.vue:7`) at `u/o68-int1-sci`, `u/o68-mapdata-sci` (04:30, newer than the ref the census read and not in its table) and `u/o68-figs-sci`. CENSUS.md quotes these three lines with "(imported from glass)", then its reading says "three sites", and the Sites line and section 0 leave the sci dashboards out.
   - **SheetContent's `side`: keyframes.js.** `demo/components/instrument/pane/ControlsPaneWrapper.vue:672`, `const sheetSide = computed(() => (isShortLayout.value ? "right" : "bottom"))`, is bound at `:253` (`kf662`). It changes `"right"` to `"end"`.
   - **DialogContent's `scroll`: daraksha's second dialog.** `src/veil/pages/Leaf.vue:70`, `<component :is="wide ? DialogContent : SheetContent" v-bind="wide ? { scroll: true, … } : …">`, on both refs (DialogContent from `@mkbabb/glass-ui/dialog`, `:18`).
   - **Chip's `mode`: Home Assistant.** `tests/frontend/e2e/witness/r13/board/u2_marks.ts:131` mounts glass's Chip through `h()` with `mode: "selectable"` (from `dist/chip.js`, `board/lib.ts:13`), at all three Home Assistant refs.
   - **LabeledField's horizontal arm: fourier.** `web/src/components/visualization/ExportModal.vue:107-109` passes `layout="horizontal"` to glass's LabeledSwitch (`f62g`), which forwards it to LabeledField (`LabeledSwitch.vue:39`). The census's "no site sets `layout="horizontal"`" checked LabeledField's own tag only. Inside the export dialog the three rows now stack whenever the dialog is under 36rem, so the row's "Sites to change: none" becomes fourier reading `ExportModal` on the release candidate.

   A run of `tags.mjs` over Popover, SheetContent, DialogContent, Chip, Command, DarkModeToggle, DockLayerGroup and LabeledField's variants, at every newest ref, would close the class.
3. **The `.ios` row regresses keyframes.js on iOS, and the `[data-control-target]` row is missing.**
   - `.ios` is not unused. keyframes.js writes `ios` on `<html>` on an iOS device (`demo/utils/iosTextEntry.ts:16`, `initIOSPlatformClass`), so glass's `.ios input, .ios select, .ios textarea, .ios [contenteditable] { font-size: max(1rem, 1em); }` (`utilities/base-misc.css:33-37`) is live there today. keyframes' own rule covers `.kf-text-entry` alone (`demo/styles/style.css:300`). The census read that rule as keyframes' own and missed the writer, and the row's Sites line names no keyframes change for `.ios`. Once glass's rule goes, any keyframes field under 16 px outside `.kf-text-entry` zooms the page on focus. The row needs keyframes.js to keep the four-selector rule in its own sheet, and it should stop calling the class unused (the census's own reading found `.preserve-3d` used too).
   - CENSUS.md's W-E.2 MIGRATION has "A coarse `[data-control-target]` keeps its rung's box and gains a 44 px hit area around it", and MIGRATION.md has no such row. Glass writes the attribute on its own controls. On a coarse pointer a control's painted box shrinks from the 44 px floor to its rung's size. fourier lays out by that floor (`web/src/components/gallery/GalleryCardModal.vue:263` and `web/src/components/shared/NotFoundCard.vue:114` name the rule), so the row lands in MIGRATION.md with fourier reading those two on the release candidate.

### Notes (not blocking)

- **Two rows meet section 14's proposals, as `VAPORIZE_CONSTANTS` did in round 1.**
  - The `resolveCanvasColor` row says "use `resolveTokenColor`" with no entry, while section 14 unexports `resolveTokenColor` from `.` and `./dom`, its two entries on the base (`src/index.ts:445`). W-C.5 puts it on `./color`. keyframes.js imports from the root today (`demo/scenes/amiga/utils.ts:2`), so the row names `@mkbabb/glass-ui/color`.
  - "`stepField` requires its random source" is published while section 14 unexports `stepField`. One of the two gives way.
- **R-339.** atlas's row allows two outcomes: it lands, or it is struck with its reason. "Lands at nine, one over atlas's eight" is a third. Write it as eight struck at nine, the reason being `pinned`, new in the dock-redesign minor, so its INBOUND row can close.
- **`[data-reserve]`** sits in the published `## 12.0.0` section as "Use the dock's own reserve attribute in its place", which a reader cannot act on. Hold it out of the section until the attribute has its name.
- **The invitation's newest ref, `text-1205`**, moved two cited lines: `--control-surface-blur` is at `src/styles.css:1645` and `:1689` (MIGRATION.md cites `:1786` and `:1830` at `refine`), and `vite.config.ts` no longer names `dock-search-field`. Its other cited lines stand: the ten `dist/` imports (`src/styles.css:5-14`), `SiteDock.vue:272`'s `as="a"`, the tracker's `ReplyEditor.vue:67` and `MetricStack` lines.
- **The aurora row** removes `resolveAtoms` but gives no change for the three sites that spread it into a config (`...resolveAtoms({ motion: "drifting" })`, gaggle `dashboard/src/field.ts:20`). One line on what the spread becomes would do, conditional like the row.
- **The dock types row** sends sites to `ComponentProps` from `vue-component-type-helpers`, a package a site may not have. Say it is installed, or offer `InstanceType<typeof GlassDock>["$props"]`.
- **Small counts.** `shape="pill"`'s "the sci dashboards four" is ten mounts at `u/o68-int1-sci` (two at `u/p3-sci`). fourier's `shape="card"` is at `AnimationControls.vue:395` on both refs (the tag opens at `:392` on `f62g`), not "`:392` at `f62g`, `:395` at `origin/master`".

**Verdict.** The record does not hold in round 2. It has moved far since round 1, and most of it holds: the definitions, the maths, the two forms of the link seat, the keeps and removals on their merits, the lint. But item 1 is a row whose stated successor does not work, witnessed in both engines. Items 2 and 3 are sites that must change, or regress, with no line in their rows. Each cure is a rewrite of one row or one Sites line, with a re-run of the prop reader over the components listed in item 2.

## Round 3

Critic seat, `claude-opus-5-5`, asserted from its own system identity. Written 2026-12-06 from 00:59 EST by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**What was read.** `MIGRATION.md` in full; `CENSUS.md`'s header, sections 0, 2, 2b and 2c, section 7b's W-E.2 and W-C.4 rows, section 14's header and its rows for the names the MIGRATION rows send readers to; `tools/r3/expand-t.mjs` with its two readings; rounds 1 and 2 above. The lane builds nothing, so there is no `LANDING.md` and no patch to apply or stack. Against them: the base; 11.3.0's carrier on `bl/dock/wi8` at `eeda4cc64` (`useDockBody.ts`, `morph.css`, `index.css`, `useDockShellProps.ts`, `GlassDock.vue`, `DockLayer.vue`, `ControlsDock.vue`, `Popover.vue`, its README and its `RULINGS-7.md`); W-I.8's R-10; `RELEASE-TRAIN.md` section 1.4; `RELEASE-TRAIN-ATLAS-1204.md`'s Z-15 row.

**Base.** release/11.2.0 is still at `24cb192d1` (`git -C ~/Programming/.glass-release-1120 log`). My own `git archive` of it (`docs/` left out) went into `trees/c3-24cb192d1`, its own git root, `node_modules` a link. It is deleted and logged now that its readings are taken (`DELETED.tsv`, 01:21). The four trees of the earlier seats (`c1-544f552aa`, `c2-24cb192d1`, `c2-fourier-f62g`, `r3-24cb192d1`) are still on disk for the orchestrator.

**Sites.** Each ref in the census's table is still its repo's newest except in the wedding repo. There, `capsule-rc5` (`a935adf`, 2026-12-06 00:52, pinned to 11.2.0-rc.5) is newest, and `refine` has moved to `1eb08fe` (00:37). I read `capsule-rc5` below. Every site was read with `git -C <repo> grep` and `git show` only.

**Round 2's items.**

1. **The `--dock-morph-t` row: cured.** The carrier lines hold on `eeda4cc64`:
   - `writeExpandT` writes `e.toFixed(4)` on the root (`useDockBody.ts:1005-1009`), called at the first layout read (`:714`), on every frame (`:1019`) and at rest (`:1180`);
   - `--dock-morph-t` is written only while a posture travels (`:1022`) and removed at rest (`:1177`);
   - `morph.css:17-24` keeps the two class values;
   - no `src` line names `--dock-size-scale` or `--dock-region-shift`;
   - `[data-morphing]` is still set (`:833`) and removed (`:1206`), so gaggle's selectors still match.

   Since the carrier writes `--dock-morph-t` as `lastPosture ? e : 1 - e` (`:1022`), gaggle's rewrite equals its rule through every posture travel. atlas's `useRailPosture.ts:37-51` and `Dock.css:107-124` are as cited. Two narrower points are in the notes.
2. **The five sites: cured.** Each is in its row:
   - the sci dashboards' three lines;
   - keyframes.js's computed `side`;
   - daraksha's `Leaf.vue:70`;
   - Home Assistant's `u2_marks.ts:131`;
   - fourier's `ExportModal.vue:107-112`, and Home Assistant's board at `scenes.ts:25` and `:65`.

   My own grep for `keep-dock-open` and `keepDockOpen` over every newest ref finds the same ten mounts.
3. **`.ios` and `[data-control-target]`: cured.**
   - keyframes.js writes `ios` at `demo/utils/iosTextEntry.ts:16`, called at `EditorShell.vue:126`. No other newest ref writes the class.
   - The six components write `data-control-target` at the lines the row gives, and the floor is at `responsive.css:4-8`.
   - The coarse lift holds (`light-dark.css:17-20`, `sizing.css:25-29`), so "a control sized by them stays at least 44 px tall" holds.
   - fourier's `NotFoundCard.vue:126-130` and `GalleryCardModal.vue:263-269` are as cited.

**Held.**

- The register lint is clean on `CENSUS.md`, `MIGRATION.md`, `critique.md`, `readings/` and `tools/`, and a positive control matched.
- These definition lines hold on my tree: `index.css:109`, `morph.css:51-66`, `dockMorphMeasure.ts:328`, `:510-513`, `:636`, `GlassDock.vue:98`, `useDockShellProps.ts:194`, `Popover.vue:25`, `PagerDots.vue:48`, `base-misc.css:33-37`, `responsive.css:5`, and the six `data-control-target` lines.
- `./color` is an export on the base, so the `resolveCanvasColor` row's entry exists.
- `isHeld` and `collapse` are exposed on the base (`GlassDock.vue:619`, `:623`) and on the carrier.
- No MIGRATION successor is proposed for removal in section 14. `VAPORIZE_CONSTANTS` is no longer a successor, so round 1's clash is gone.
- The defaults row's site list matches the GlassDock mounts at the newest refs. Only daraksha's `SiteDock.vue:234` relies on today's `collapse`, and the invitation's newest dock sets `collapse="open"`.

### Blocking

1. **`--dock-plate-border-width` is a documented host knob, and the private-names row says no site names it.**
   - Section 2c puts it among "the rest (38)", which the MIGRATION row calls "values the dock computes for its own rules", and the row reads "Sites to change: none".
   - On the base the dock's README tells a host to size the dock's edge with it: "colour it with `--dock-plate-expanded-border` and `--dock-plate-collapsed-border`, and size it with `--dock-plate-border-width`, on `.glass-dock`" (`src/components/dock/README.md:124-126`, added with rc.5's capsule in `a3201a55f`). It is the only one of the 38 that any shipped README names, on the base or in the carrier's README.
   - The invitation's newest line follows that README. It sets all three at `src/styles.css:2014-2016` (`capsule-rc5`), in place of the `border` on the dock it drops.

   A site that reads the row keeps its line, and the hairline falls back to the dock's 1.5 px (`shell.css:137`) once the name goes private. The cure is to take it out of the list (it stays public beside the two edge colours), or to give it its own row with a successor and the invitation's line. The census's table needs `capsule-rc5` either way.
2. **R-339 is struck on a prop that the branch the census reads has already deleted.**
   - Section 2 and section 0 strike R-339 "at nine, with `pinned` its reason", because "the dock-redesign minor adds `pinned` with `update:pinned` (W-I.8)".
   - On `bl/dock/wi8` RU-78 removed both, along with `data-dock-scope`: "`GlassDock`'s `pinned`, `update:pinned` and `data-dock-scope` go" (`RULINGS-7.md:199`), built in `87176ff17` ("`pinned` and `update:pinned` go from GlassDock … 0 app uses").
   - At `eeda4cc64` GlassDock has no `pinned` prop. `DockProps` lists `fitContent`, `backdropMode`, `shape`, `orientation`, `collapse`, `expandOn`, `anchor`, `collapsedLabel` and `backgroundCanvas` (`useDockShellProps.ts:46-125`), and the preset that wraps it says of its own pass-through "`collapse`, `pinned` and `update:pinned` are deleted" (`ControlsDock.vue:24`). W-I.8's own line 87 and table row at `:214` predate the ruling.

   So the census's own proposals (`backgroundCanvas`, `shape` and `hoverIntent` leave) bring 11.3.0's eleven props (the carrier's nine plus `run` and `hoverIntent`, which T-7 keeps) to eight: `fitContent`, `backdropMode`, `orientation`, `collapse`, `expandOn`, `run`, `anchor`, `collapsedLabel`. Those are atlas's eight. As the record stands, R-339 lands with those three removals, and it is struck only if `shape` or `hoverIntent` stays, with that as its reason. Round 2's note suggested `pinned` as the reason, and that note was wrong for the same cause. The atlas INBOUND row should not close on it.

### Notes (not blocking)

- **The mount frame.** The carrier writes nothing at mount. Its first write of `--dock-expand-t` is `sync("mount")` inside a `requestAnimationFrame` (`useDockBody.ts:1257-1260`).
  - My witness (`tools/critic-r3/expand-t-states.mjs`; Chromium 149 under `guarded`, WebKit 26.5 under `guarded --exclusive webkit`; `readings/critic-r3-expand-t-states.txt`) reads an open root before that write. In both engines `style.getPropertyValue` gives `""`, `parseFloat` gives NaN, and `getComputedStyle` gives `"1"` from the class rule.
  - The row's diff drops the NaN guard that daraksha's line has today. In the common case both sites' observers correct the value before paint, since the observer runs right after the frame callback. Still, "when it mounts" should read "from the first frame after it mounts".
  - A `getComputedStyle(dock)` read gives the number in every frame on this carrier, and also on a carrier that derives the token in CSS and registers it. One read would then serve both arms of the row's conditional.
  - Arm C of the census's witness writes the carrier's value itself and reads it back, so it shows nothing beyond the source read. The source read holds.
- **gaggle's "every state".** The census's summary (round 3, item 1) says the rewrite was "witnessed to give the same opacity as today in every state". The witness covers posture travels only.
  - The carrier also sets `[data-morphing]` on a content change (`useDockBody.ts:825-833`; W-I.8 R-10). There it writes no `--dock-morph-t`, which then reads its initial 0, while `--dock-expand-t` rests at 0 or 1. In that state my witness reads the leaving layer at opacity 1 under `:79` as it stands and at 0 under the rewrite, in both engines.
  - In gaggle's dock the inner faces are `.dock-face` (`DockLayer.vue:80` on the carrier), so the only `.dock-layer` that can be leaving outside a posture travel is the press-kept open face of a folded dock (`GlassDock.vue:550`). Under a content change the rewritten `:89` hides that face in one frame, where today's rule keeps it.
  - MIGRATION.md's "at every point of a fold" is accurate. The summary should match it, and gaggle can confine both rules to the dock's own faces (`> .dock-controls > .dock-layers > .dock-layer.is-leaving`, the form of the carrier's `layers.css:152`).
- **atlas's plate constants.** On the base and on the carrier, glass's inline `--dock-morph-t` overrides atlas's pin from the first frame of each travel (`useDockMorph.ts:102` writes 0; the carrier writes `lastPosture ? e : 1 - e`). So today atlas's plate steps to 62 % card and a 0.5 rim on that frame and climbs back. The two constants remove that step, which suits "nothing changes instantly", but it is a change in motion rather than "the faithful port" (section 2b). The Sites line can say the mid-travel dip goes.
- **The rc.5 capsule against the carrier.** `eeda4cc64` (2026-12-01) predates the capsule (`a3201a55f`, 2026-12-05), whose rules ride `--dock-region-shift` and `--dock-morph-t` (`capsule.css:275`, `:281`). "Never writes `--dock-region-shift`" holds on the branch, but 11.3.0's merge has to port the capsule. atlas's deletion of `useRailPosture.ts:43-51` rests on that port writing no region shift on `.dock-persistent-start`. Name it in the row's conditional.
- **keyframes.js's sheet.** The `:side` is at `ControlsPaneWrapper.vue:253` on both refs, not `:252`. `useStageReserve.ts:46` and `:61` also type the side as `"bottom" | "right"`, so returning `"end"` from the computed fails the typecheck unless those two lines change. The Sites line should name them.
- **fourier's `keep-dock-open` lines** are `origin/master`'s (`AppDock.vue:716`, `UserSlugBar.vue:377`). At `f62g`, which the row's other fourier lines cite, they are `:713` and `:375`.
- **The invitation at `capsule-rc5`.**
  - Its second dock is gone, so `shape="pill"` is one dock there (`SiteDock.vue:259`), not two.
  - `as="a"` is at `:269`, inside the DockControl at `:264-277`.
  - The material-token lines `src/styles.css:1787` and `:1831` and the four part sheets at `:11-14` stand.
- **The `.ios` copy.** glass's rule sits in `@layer components` (`base-misc.css:14`). Pasted unlayered, it outranks every layered rule. Wrapping the code block in `@layer components { … }` keeps the rule's place in the cascade.
- **Siblings of the dock.** RU-78 also removed R-10's `data-dock-scope` follower, so daraksha keeps its observer, and the row's one-line read is the right change.

**Verdict.** The record does not hold in round 3. Round 2's three items are cured, and the rows they touched hold on the carrier and at the sites. Two new items block. A private-names row takes a README-documented host knob that the invitation's newest line sets. The R-339 disposition gives a reason that the carrier branch's own rulings contradict. Each cure is one line in section 2c (and its MIGRATION row) and one paragraph in section 2, with the census's table brought to `capsule-rc5`.
