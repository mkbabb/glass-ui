# Landing: the scroll edge, the bar and the strip (12.0.0)

Build seat, model claude-opus-5-6. Round 1: 2026-12-24, 03:28 to 04:29. Round 2: 04:41 to 05:01. Round 3: 05:39 to 08:41.

Base: v11.4.0, `380ec2b57` (2026-12-21 13:46:31). At 05:39 it was still the newest tag; 11.4.1 (`9898ed065`, 03:31) and 11.5.0 (`6596754d0`, 05:31) are on their branches with no tag. Both lanes ahead in the merge order have a `cure.patch`: paths-1200 (07:34:12) and names-1200 (05:32:20, and again 08:25:49). This patch was put on each and read there: see Merge notes.

## Round 3: the critic's two points

1. **value.js's specimen strip.** The letter now asks for the clear edges at `:71-78`, with the code. It also asks for a feather as wide as the panel's inset, since that panel clips closer than 1rem; round 2's "nothing if there's 1rem clear" is gone. MIGRATION's row on measuring names `getBoundingClientRect()` beside `clientWidth` and `clientHeight`, with the lines to write, and the README says that `scrollIntoView()` needs none of it.
2. **"Change nothing" where the page moves.** MIGRATION and the README now have a row for a margin or `space-y-*` on the scroll axis and a row for a set size with padding or a border on the other. The first says `gap` or a `<div>` around the port; the second says to drop the `w-full` or take `border-box`, and that `border-box` makes a cap count the feathers.

The same two questions were then put to every port of every site. Two more letters change:

- **sci-report's year strip** (`YearTimeline.vue:186`, `:218`, `:219`) centres a year with `clientWidth` and uses it to ask whether a year is in view. The critic took it as needing nothing because it centres. It comes to rest 16 px off centre, and it counts a year as in view with up to 32 px of it faded or cut off.
- **keyframes.js's drawer** has margins of its own at its foot (`EasingTarget.css:58`, `:70`) and stands 12 px under a divider, so round 2's "the fold lands 1rem lower" was wrong. The letter gives its margin and takes out the 1rem of end room that the port now brings.

`rules` is the new witness cell for all of this: each shape as it breaks, and as the row or the letter says to write it.

## Round 2: the critic's five points

1. **speedtest's letter.** Its scroller is 100% of a card that clips, so the end feather was cut off. The letter now also asks for `my-0 box-border`, and says that the step's body ends 1rem above the card's foot. The survey port in the witness stands in a host that clips, is no longer exempt from "stays in its plate", and is read by its pixels: the last 20 px run from solid to clear. The moving fade was glass's own: `card-scroll-host` ran its animation on a FadingScroll that wore it. Its mask and animation now leave a FadingScroll alone (`card/scroll.css`).
2. **The bar near the top.** Reaching the top now sets the direction to "up", so the next collapse needs the flip distance again. The separate `pastTop` state is gone and the bar collapses on direction alone. The two walks write twice each, in both engines; the unit case that asserted the re-collapse is replaced by both walks, and a second case covers a flip distance shorter than the top is deep.
3. **The type's name.** MIGRATION and CHANGELOG say `UseFadingScrollControls`.
4. **sci-report's year strip.** The request for `inline-size: max-content` is out of the letter and the census. The gutter check stays.
5. **Padding of the list's own.** Cured in the shared recipe, not in the Command: a mask layer clipped to the content box keeps the content opaque, so no feather passes the padding under it, on any port. With atlas's 4 px and 8 px, and with none, a list at rest reads as it does on the base (`readings/list-padding-chromium.log`). MIGRATION has the line and atlas a letter, because its feather is narrower than before.

The first and fifth points sent the other ports back for a second reading against what clips or stands beside them. Two letters changed. fourier's coefficient list stands 4 px under its heads and 8 px over a button, so it takes a margin of 0 and an 8 px feather; round 1 said it needed nothing. keyframes.js's matrix rows and spring sliders stand in a ConfiguratorLayer, whose body clips at 8 px, and its shortcut list 12 px under a header; each takes an 8 px feather.

## What to apply

| File | Over | What it holds |
|---|---|---|
| `rows/1-fading-scroll.patch` | v11.4.0 | FadingScroll's fixed feathers; the Command, Select and Configurator that compose them |
| `rows/2-scroll-chrome.patch` | row 1 | the collapsing bar as a state |
| `rows/3-strip-drag.patch` | row 2 | the strip's drag, its `motion` prop, `useSelectionIndicator`'s export |
| `rows/4-scroll-reveal.patch` | row 3 | the scroll reveal and the cascade |
| `cure.patch` | v11.4.0 | the four together. `tools/rows.sh` checks that both routes rebuild the same tree |
| `docs.patch` | v11.4.0's `docs/` | four live docs that describe what leaves. **Apply it with row 4**: `tests/design/drive-tokens.test.ts` reads `docs/design/tunable-anim.md` and fails on its two cascade rows without it |

The CHANGELOG section is `CHANGELOG-12.0.0.md`, the MIGRATION section `MIGRATION-12.0.0.md` (the census's rows for the indicator, the bar and the tabs rewritten; the feather and the scroll reveal new), the letters `SITES.md`.

## What changed, per row

**FadingScroll.** The port pads itself by `--fade-scroll-width` on each side that feathers and reaches out by the same negative margin, and its mask never changes. The component has no script beyond its props. A second mask layer, clipped to the content box, holds the content opaque whatever padding the port has. `useFadingScroll`, its two types, `constants.ts`, the two keyframes and the `@supports (animation-timeline: scroll())` block are gone.

`fadeStart` and `fadeEnd` keep their names. The sketch draws the feather on a fixed edge, and at rest that edge lies over the port's own padding. So a reader still sees content fade at an end only once it has scrolled past it. What is new is the room: a side that feathers takes it, and a side set `false` gives it up. The README says where a port must take the reach back.

Command and Select feather over the inset their list already has (12 px and 4 px), so nothing in them moves. The Configurator's controls feather at the foot alone, under its header.

Read on the base: a port that ran right to left faded its content at rest at both ends. `parts-minor` cures the same thing for its own reason.

**The collapsing bar.** `useScrollChrome` writes `data-collapsed` once per change of direction, over the one scroll reader (the top counts as a turn up), and `scroll-chrome.css` plays it. The options that shaped the scrub go with `velocityGate`: `snapMidpoint`, `collapseRangePx`, `scrollStopMs`, `respectReducedMotion`, and the returned `collapseT`.

One ruling to check. The bar no longer dims or rises. The design study's second pass had scale, rise, dim and shadow; its fifth pass dropped the dim, because a word on the bar at 0.72 falls under 4.8:1 in dark, and `restraint.md` allows two properties to a change. The study's last sketch keeps scale alone and changes nothing under Reduce Motion. This lane's gate asks for a fade there, so the shadow's opacity is the second property and the one that remains. If the owner wants scale alone, delete the `::after` rules and `--chrome-shadow-lift`.

`useDockSearch.ts` still compiles against the new signature and was left alone. Its three comments naming `--chrome-collapse-t` go with the file.

**The strip.** `useTabDragMorph` is deleted, with the strip's `motion` prop, its drag classes and its `data-motion`. The port is 11.4.0's. `useSelectionIndicator` stays in its file, unexported; `SelectionOption` is still exported as a type, since `useSelectionGroup`'s signature names it. The owner's sixth question is built on its default, removed. If he keeps the drag as an option, leave row 3's `SegmentedTabs.vue`, `types.ts` and `useTabDragMorph.ts` hunks out and rename the prop.

**This row removes the strip's use of `useDragMorph.ts` and does not edit that file.** The dock's layer switcher keeps its own use of it, so the minor's cure for a cancelled drag still has a reader until the dock redesign.

`tabs/styles/drag.css` keeps both classes, and this lane leaves its path; paths-1200 folds it into `styles/tabs.css`, and `card/scroll.css` into `styles/card.css`. Home Assistant's letter names only the three sheets that stay. After the redesign `.glass-drag-lift` has no reader; `.glass-drag-grabbable` still has one, the sortable list's handle.

**The scroll reveal.** `[data-scroll-reveal]`, `.scroll-cascade` and their variants, keyframes and tokens are gone. `--scroll-reveal-rise` stays as `v-latch`'s rise.

**Already met by the base:** `v-latch` (11.4.0), the strip's port and its feathers (11.4.0), and `--scroll-reveal-rise` at 6 px.

## Merge notes

- **paths-1200** (07:34:12, over upkeep-minor's 03:40:52). One file conflicts, `styles/index.css`, in its opening comment alone: take paths-1200's file whole. `scripts/data/surface.json`, the record of the package's exports, still names `useFadingScroll` and `useSelectionIndicator`; run `scripts/surface.mjs` after the build. `tools/onpaths.sh` builds the merge.
- **names-1200** (05:32:20, over upkeep-minor's 03:40:52). Two files conflict, each where both lanes delete neighbouring lines. In `glass/liquid-enter.css` take this lane's scroll line and names' trigger line. In `tokens/property-regs-specular.css` both `@property` rules leave, `--glass-btn-press-t` with names and `--chrome-collapse-t` with this lane, and the file's head loses the clause about them. `tools/onto.sh` builds the merge and `tools/resolve.py` holds the resolution.
- **The minor.** With each lane's `cure.patch` of today under this one: `material-minor` applies clean. `a11y-minor` (`BottomDock.vue`, `CommandList.vue`, `overlay-plate.css`) merges three-way with no conflict. `defaults-minor` conflicts in `SegmentedTabs.vue` (delete the `useMotionAxis` import, keep `installPress`) and in `liquid-enter.css` (a comment; take the minor's and name `v-latch` for the scroll line). `parts-minor` conflicts in `base-misc.css` (take this lane's block whole; it carries the right-to-left cure under another name). `upkeep-minor` merges with no conflict. `tile-minor` merges with no conflict. Read again at 05:40 (`tools/merges.sh`).
- **paths-1200 and names-1200 do not go on one another**: names' patch fails in `metric/MetricRow.vue` and `MetricStack.vue`, conflicts in `overlay-plate.css`, and looks for `tests/styles/component-sheets.test.ts`, which paths deletes. None of that is this lane's. So the patch was read over each and not over both; the landing re-runs the witness there.
- **corners-1200** takes `useBarShape` out of `SegmentedTabs.vue` after this; it is untouched here.
- **The dock redesign** (`bl/dock/wi8`, `70aa91a54`) was cut before 11.4.0's latch, so row 4 and the hunks in `SegmentedTabs.vue`, `tabs/README.md`, `core/index.ts`, `index.css`, `scroll-driven.css`, `scroll-choreography.css`, `scroll-tokens.css` and the demo's scroll page do not apply to it as it stands. Merge the branch onto the release first. Three of its comments then need a word: `dock/styles/density.css:44`, `dock/styles/run.css:10`, and the one that names `gl-fade-start-in` (`run.css:1077` on this base), a keyframe that leaves.
- **overlay-1200** (after this one in the order) shares ten files. Put on top of this patch, its patch of round 1 conflicted in `command/styles.css` and `demo/capture/capture.css`; it does not apply to v11.4.0 alone, and was not tried again.
- Nothing under `src/components/dock/` changed.
- `supportsViewTimeline` has no reader left in the library. It is a public export (`src/index.ts:597`), so its removal is a row for a lane that owns the root's names; it stays here.
- **For the owner's eye:** a Select's feather is 4 px, its list's inset, where it was 16. On the phone sheet a cut row is what says there is more.

## Readings

`red on base` is the same witness on the unpatched base.

| Witness | Cells | Cure, Chromium | Base, Chromium | WebKit |
|---|---|---|---|---|
| `fade` | 14 shapes and directions (`x`, `y`, a block child, full width, a cap, fits, one side alone, a margin of 0; ltr and rtl), light and dark, 390 and 1440: 56 | 56 green | 48 red | 56 green; base 48 red |
| `quiet` | `x` and `y`, as the browser is and with scroll timelines denied: 16 | 16 green | 16 red | 16 green; base 16 red |
| `bar` | full motion and Reduce Motion, with the two walks across the top: 8 | 8 green | 8 red | 8 green; base 8 red |
| `strip` | offsets (12), choosing by press and keys (12), end paint (4): 28 | 28 green | 12 red, each the pull | 28 green; base 12 red, each the pull |
| `rules` | the MIGRATION rows and letters for margins, sizes and scrolls measured by hand, each as it breaks and as written (space-y, gap, a div, a margin, side padding, a set height); value.js's strip, sci-report's year strip and keyframes.js's drawer: 40 | 40 green | not meaningful | 40 green |
| `sites` | nine site ports under the rule their letter gives, and a Command list with padding of 4 and 8 px and with none, by layout and by pixels: 44 | 44 green | not meaningful | 44 green |
| `versus` | every tab's offset, `scrollWidth` and the mark at each width, and the solid strip's pixels at both ends and midway: 24 | 24 the same as the base | | 24 the same as the base |

- **`fade` on the base** is red mostly by geometry: the cell samples the feather outside the port's place, where the base never drew one. The cell that shows the script leaving is `quiet`.
- **Quiet.** On the base a port runs two animations through a scroll, and with timelines denied it keeps a scroll listener and writes its style. On the cure there is no listener, no write, no animation and one mask over 41 scroll positions.
The cure was rebuilt and read whole in round 3: 192 cells green in each engine, Chromium 149 and WebKit 26.5. The base's figures are round 1's, before the walks, the new site cells and `rules`.

- **On the lanes ahead.** The whole witness again, the same 192 cells. Over names-1200: 192 green in Chromium and 192 in WebKit. Over paths-1200: 192 green in Chromium, and in WebKit the 92 of `sites`, `rules` and `bar`; `fade`, `quiet` and `strip` were refused there for disk. These are names-1200 as it stood at 05:32. Its 08:25 patch meets this one in the same two files with the same resolution, and changes four files of its own (the Configurator's component and sheet, `EasingCurve` and its README). Both typecheck. The whole unit suite fails the same cases with this patch as without it: 33 over names-1200 (3,534 pass before, 3,543 after) and 44 over paths-1200 (3,593 and 3,602). `comment-ratio` failed once under load and passed alone and in the next whole run. The strip's offsets, mark and end pixels are the base's over both.
- **Measured by hand** (`rules`, both engines). As value.js writes it today the last tile rests at 492 of 508 with its last 16 px fading from 27 to 245; to the clear edges it rests at 508 of 508, whole, and the first tile the same at 0. sci-report's year strip centres 16 px off and counts years as in view with up to 32 px faded or cut; with the clear width, 0 and none. A `y` port first in a `space-y-4` column: content 16 px down, the next block 136 to 168; with `gap-4`, or a `<div>` around the port, 0 and 136. Side padding with `w-full`: 332 px in 300, and 300 with no width or `border-box`. A 48 px strip with 8 px of block padding: 64, and 48 with `border-box`.
- **A port's end padding** past an inline, flex, grid or fixed child is kept in both engines (`tools/endpad.mjs`).

- **The bar.** One write down, none while the scroll goes on, one write up. Scale and shadow play over 210 ms on `cubic-bezier(0.211, 0, 0.304, 0.856)`; the largest frame is 26 % of the travel over at least 12 moving frames, both engines (G-5 allows 40 % and asks for five). Under Reduce Motion the shadow alone fades, in 120 ms. The base writes its style six times down and five up.
- **A site's strip measure.** At nine widths from 240 to 900, `scrollWidth <= host` turns where the strip's own overflow turns, with the base's numbers.
- **The parts that wear the feather** were read by eye at 390 and 1440, light and dark: Command, Select, the Configurator and a code block (`readings/look/`). The demo dock's strip was read at 390 only; at 1440 the dock did not open under the probe's hover.
- **Types:** the library and the tests typecheck clean, with `dist/` built.
- **Units:** the whole suite, both sides with `dist/` built. Base 3,461 passed and 30 failed, cure 3,470 passed and the same 30 failed (`readings/unit-*.txt`). The 30 need `docs/` or a demo build, which the tree leaves out. `drive-tokens` is one of them, so run it at landing with `docs.patch` in.
- **The package check** passes on the base. On the cure it stops at its last step, the bundle ratchet, which asks for a rebind down: 3,427,117 to 3,413,629 B.
- **The tree's own specs** on the cure's build, Chromium: `fading-scroll` 2 of 2, `tabs-keys` 2 of 2 (horizontal and vertical), `motion-axis` 4 of 4, `motion-demo` 4 of 5. The fifth, the spring playground's slider, times out on the base too (`readings/specs-*.log`). `tabs-keys` is the keyboard arm of `drag-morph.spec.ts` rewritten: the old one sought a second strip and an `aria-pressed` that the tabs page no longer has. `drag-morph.spec.ts` and `scroll-motion.spec.ts` leave, since what they read is gone; `css-critical.spec.ts` lost two names from a pattern. Round 2 ran it with `config-chassis.spec.ts` on both builds: the same seven cases fail on the base and on the cure (`readings/specs-r2*.log`).

## Bytes

`dist/`, gzip in brackets: JavaScript 1,172,247 to 1,167,391 (414,365 to 412,209), CSS 569,615 to 567,505 (210,282 to 209,817). By chunk, gzip: `fading-scroll` 1,484 to 555, `tabs` 3,146 to 2,683, `useScrollChrome` 1,935 to 1,644. The strip's chunk no longer loads `useDragMorph` (4,679), which now sits in the dock's.

## Census, 2026-12-24 05:43

Every name at each site's newest ref (`tools/refs.txt`, `readings/census/hits.tsv`), built files and benches left out.

| Site | Read at | FadingScroll | The bar | The strip's drag | The scroll reveal |
|---|---|---|---|---|---|
| atlas | `be90b8da` | none of its own; its Find list sets its own padding, so its feather narrows | its own `useScrollChrome` | none | none |
| sci-report | `6944eca90`, `0e29a45c0` | five ports; two chip strips, a table and the year strip each need a line | a comment | none | none |
| value.js | `8d68b2a4f`, master `b447e4304` | four ports, each needs a line | none | its own `:draggable` on a palette card | none |
| keyframes.js | `d1265c38`, master `fae4b7c4` | six ports; one rule for its fold landings, a margin on its drawer, a narrower feather on three | none | none | none |
| fourier | `fdee343`, master `8fa4188` | three ports, each needs a line | none | none | none |
| daraksha | `33b37e7` | none | none | three `draggable="false"` images | none |
| gaggle | `3890dbe9`, `fde26852` | took it out for its animations; can come back | none | none | none |
| Home Assistant | `66d986eca`, `2de4f020e`, `411e70945`, `d89c3e179` | `--fade-scroll-width`, unchanged | the stylesheet's path; a note naming `collapseRangePx` | imports `drag.css` by path | `scale.css:90` |
| speedtest | `4af04ba0` | one port, under a sticky header, in a card that clips | none | none | `SurveyWizard.vue:87` |
| slides, the invitation, parkway | `3cec2cb`; `64bd5ea`, `ee04388`; `cc8e18a` | none | none | none | none |
| gregg | working tree | its own names | none | none | none |
| the wedding tracker | not read | | | | |

No site imports `useFadingScroll`, `useSelectionIndicator` or `useTabDragMorph`, passes `velocityGate` or sets the strip's `motion`.

## File times and commands

| File | Time |
|---|---|
| `cure.patch`, `rows/` | 2026-12-24 06:57:04 |
| `docs.patch` | 2026-12-24 04:16:46 |

For the landing's re-run, from this folder (each run opens one browser):

```
~/.claude/guard/guarded --timeout 20 -- tools/build.sh cure cure
tools/witness-parts.sh chromium cure       # three short guarded runs, joined; it calls the guard itself
tools/witness-parts.sh webkit cure         # the same, each run taking the WebKit lock
tools/onto.sh && python3 tools/resolve.py "$PWD/trees/t"   # the patch on names-1200, then build.sh onto onto
tools/onpaths.sh                           # the patch on paths-1200, then build.sh onpaths onpaths
node tools/versus.mjs chromium cure        # after the same run on a base build, label base
~/.claude/guard/guarded --timeout 20 -- tools/unit.sh cure cure
```

`build.sh` takes a ref of `trees/t`; for another tree, commit it there first. The files the redesign changes and this lane edits are `SegmentedTabs.vue`, `tabs/README.md`, `tabs/styles/segmented.css`, `command/styles.css`, `SelectContent.vue`, `Configurator.vue`, `configurator/styles.css`, `overlay-plate.css`, `base-misc.css`, `base.css` and `core/index.ts`: run `--cells strip`, `--cells fade,quiet,sites,rules` and `look.mjs` for them. `--cells bar` reads `useScrollChrome` alone and skips the old dock.

## Not run


- The wedding tracker: its source is closed to this session and its deployed page was not read. Its letter asks the wedding desk to search.
- The letters' changes on the sites' own pages. Each was tried on a stand-in port in the harness, not in the site.
- The bar on the window rather than a scrolled box, in a browser; the unit cases use a box too. No strip was put on an iPhone.
- `gate:exits`, and the visual battery beyond the specs above.
- The gate on top of the minor: it is not tagged. Its lanes' patches were merged to find conflicts, not built, but for upkeep-minor's, which stands under both lanes ahead.
- WebKit's `fade`, `quiet` and `strip` over paths-1200 (disk refused, 08:17 on), and any reading over names-1200's 08:25 patch, where the Configurator's sheet moved: run `look.mjs --only configurator` there.
- The two lanes ahead together, since they conflict with each other.
