# Phone register, round 3: the build

Model: claude-opus-5-5 (Opus). Atlas's hotfix rows for 11.2.0 (O-448): G-HS-2, G-HF-SCROLL-2,
G-SCROLL-1, and G-hover-1 with G-HF-MAP-1. Round 1 built them; round 2 cured round 1's critic;
round 2's critic found the lane holds after fixes, with four to fix (S1 to S4, `critique.md`).
Round 3 cures them, built and read on 2026-12-03 from 04:45. Round 2's record is at
`84753bce2` (`git show 84753bce2:docs/tranches/BL/design/phone-register/ROOT.md`).

## Round 4 (cured by the sheet-rows seat)

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat, on 2026-12-03 from 06:00, at the
orchestrator's brief of 05:58. Round 3's critic found the lane holding after fixes, with three
to fix (`critique.md`, round 3, S1 to S3). Round 4 cures them here, since the sheet-rows lane
builds on this lane's `cure.patch`. Only `src/components/sheet/styles.css` and SITES change;
the lock row and the type row are round 3's bytes.

**Base.** `release/11.2.0` at `d515ec44b`, its log read at 06:00: unchanged, and the merge of
11.1.4 has not landed. The tree is `sheet-rows/trees/pr`: the archive (`ac77721`), round 3's
`cure.patch` (`79aca46`), round 4 (`b26a7e1`). Round 3's patches are kept as `rows/round3/` and
`cure-round3.patch`; from that tree they reproduce byte for byte.

**S1. A sheet whose region scrolls keeps the grip's row.** The one condition the four rules
key on gains `:not([data-scroll])`. With `scroll` the region is the scroller and the leading
header scrolls with it, so a body whose overflow a site sets visible passed its rows under the
✕. Such a sheet now keeps the grip's row, as a sheet whose header sits in a site's block does.
The rule's comment says so. What it costs: a `scroll` sheet with a leading header keeps its
title a row below the ✕ (37 px off its middle at 390, the base's). No consumer has that shape:
keyframes' controls sheet has `scroll` and no header, atlas's dictionary sheet has no detents.

**S2. Tailwind's `hidden` class.** The `:not()` list reads `.sr-only, .hidden, [hidden],
[style*="display: none"]`. The rule's comment, SITES (both places) and LANDING's changelog line
now say "the `hidden` attribute" where they mean it, and name the class beside it.

**S3. SITES, atlas.** The atlas letter names the phone-head describe in
`FilterPanel.drawer.browser.spec.ts` (508 to 535), which the phone block exists for: after the
lift and the deletion, "the head's row" (519) and "Clear N does not grow the row" (524) read 53
against 24, "Clear N's target is clear of the ✕" (531) reads a 4 px gap against 8, and "the
chrome above the body" (520) reads 66 against 100 and passes.

**One more line.** Round 3's comment said "a control in the header lies outside the handle and
keeps its press". On rc.3 it does not: the header is a drag handle, and a press on a control in
it starts the drag (atlas's G-HS-3, the sheet-rows lane's row). The clause is gone; the header
"drags as the grip does".

**Readings** (`sheet-rows/readings/pr4-chromium.json` and `pr4-webkit.json`, round 3's critic's
page and probe (`critic3/`) built at the three commits, 45 cells a tree, none in error;
Chromium 149 and WebKit 26.5; distances from the sheet's top):

| cell | base | round 3 | round 4 |
| --- | --- | --- | --- |
| `twhidden`, a leading header with Tailwind's `hidden` class, 390: grid, first body line | 44 px + region, 58 (WebKit 58.92) | one row, 14 (14.92) | 44 px + region, 58 (58.92) |
| `scrollvis`, `scroll` with a body set visible, 390 and 320: region's top, controls under the ✕ scrolled 300 px | 57, none | 13, rows 6 and 7 | 57, none |
| `scroll` (three sections in the region), `scrollbody`, at 390, 320, 390 dark and 1440: region's top | 57 (65 at 1440) | 13 (21) | 57 (65) |
| `scrollbody` sheet cell, 390: title to the ✕, first body line | 37, 105.53 (WebKit 37.26, 106.44) | -0.27, 68.27 | 37, 105.53 (37.26, 106.44) |
| `nospace`, `display:none` set without the space | 58 | 14 | 14 (the stated limit) |

In both engines the cells that moved from round 3 to round 4 are exactly these, and each now
reads as the base (`readings/pr4-moved.txt`). The other 35 of 45 read round 3's figures to the
hundredth: the title at 320, 390, 430 and 1440, light, dark, Reduce Motion and right to left,
the site's row, the low detent, Home Assistant's head, atlas's entity sheet and Filters (as it
stands, with and without its phone block, and lifted), `none`, `sr`, `deep`, `v-show`, `v-if`
and the `hidden` attribute, the wrapper and the form, and five shapes without `:has()` (40 rules
dropped on rounds 3 and 4, 37 on the base). The ✕ takes its press at five points on every
cell. atlas's drawer spec's measures on the lifted copy read 53, 66, 4 and 4.5 (the close's
middle against the head's 53 px box, line 419) at 320 and 390 on rounds 3 and 4.

**Units** (`readings/pr4-unit.log`, two workers): `tests/components/sheet`, the token graph and
the proportion register, 12 files and 96 tests, pass on round 4.

**Bytes** (`readings/pr4-lib-bytes.log`, the library build at `b26a7e1`): 3,136,920 B packed,
+108 over round 3 and +4,973 over the ratchet's 3,131,947. The verifier fails the committed
ratchet and is CLEAN at 3,136,920; the file was put back. The sheet's stylesheet is 11,214 B raw
and 2,118 gzip (round 3: 11,106 and 2,113).

**Apply** (`readings/pr4-apply-check.log`, a throwaway index): `rows/g-hs-2.patch` (sha256
`3d887dea2571…`) and `cure.patch` (`ae79b66d2487…`) apply on `d515ec44b`, and the three rows
give `cure.patch`'s tree, which is `b26a7e1`'s. Each stacks in both orders with repin-leave's
`landing.patch` and with the leave fix as it landed (`c55b2add5`), and with the slide's
stylesheet hunks. On dock-hover's merge tree `953beac7` every patch applies, the stylesheet's
hunks 8 lines later (1 to 4) and 13 (5), as in round 3.

**Not run in round 4:** Firefox, the lock's and the type row's cells (their bytes are round
3's), and the public surface against the build (round 4 changes no export).

## The base

- `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at the round's start and again
  before the patches were cut: unchanged. The merge of 11.1.4 has not landed there, so nothing is
  rebased, and every patch is cut against `d515ec44b`.
- **Dock-hover's merge** (`design/dock-hover/merge/MERGE.md`): its resolved tree `953beac7`, read
  from `design/dock-hover/trees/merge-r3` by `git archive` (src, tests, README) into
  `trees/m953`. Every patch of this lane applies there. The sheet stylesheet's hunks move by 8
  lines (hunks 1 to 4) and 13 (hunk 5), which is the leave fix's two hunks in that file; the
  other files' hunks apply at their own lines. That is what the rebase will be when the merge lands.
- **Trees.** `trees/base` (root `3a299fa`, the archive of `d515ec44b`) and `trees/cure` (root
  `62f8f36`, rounds 1 and 2's commits, then round 3's three: `e3834dc`, `965988d`, `c59bac6`).
  `trees/r2` is round 2's cure (`e5bec94`) as its own tree, read beside the cure. Each is its own
  git root without `docs/`, `node_modules` a link to the main checkout's.

`readings/r3/apply-check.log` holds every apply check. Each is a `git apply --check` against a
throwaway index, so no tree's files changed.

## The critic's items

### S1 (G-HS-2): the wrapper arm put a scrolling wrapper's rows under the ✕

**Choice.** The first of the critic's two cures: the shared row belongs to the header glass pins,
the region's first child, and to no header inside a wrapper. A wrapper the site owns can scroll
as a whole (glass's own rule makes every region child that is not a header or footer a
scroller), and no rule on the sheet can keep its rows from passing under the ✕. Keeping the arm
with a stated limit would leave that to every site's markup.

**Cure** (`sheet/styles.css`). The four rules key on one condition:
`[data-slot="sheet-content"][data-detents][data-side="bottom"]:has(> region > [data-slot="dialog-header"]:first-child:not(.sr-only, [hidden], [style*="display: none"]))`.
The gutter and the title's centring take that same header (`> region > header:first-child`).
The rule's comment says why the wrapper keeps the grip's row.

**Readings** (Chromium 149, 390, `readings/r3/chromium.json`; distances from the sheet's top):

| cell | base | round 2 | round 3 |
| --- | --- | --- | --- |
| the critic's scrolling wrapper: its top, a row's control under the ✕ at rest and scrolled 300 px | 57, none, none | 13, row 1's, rows 6 and 7 | 57, none, none (the base's) |
| atlas's Filters as it stands (header in `#filter-drawer-body`, phone block kept): first body line | 78 | 34 | 78 |
| the same, phone block deleted | 102 | 58 | 102 |
| atlas's Filters with its header lifted out of the wrapper, block deleted: title to the ✕, first body line | 43.5, 111 | -0.5, 67 | -0.5, 67 |
| atlas's entity sheet (its header is already the region's first child): name to the ✕, first body line | 40.5, 133.5 | -3.5, 89.5 | -3.5, 89.5 |
| Home Assistant's head: title to the ✕, first body line | 37, 105.53 | -7, 61.53 | -7, 61.53 |

- The wrapper reads the same at 320 and in dark.
- **Atlas's move.** Atlas's Filters keeps the grip's row until it lifts its `DialogHeader`
  (`FilterPanel.vue` 493 to 508) out of `#filter-drawer-body` (488). Its `firstControl()` and
  `seatDrawerFocus()` search that div for the year scope and the body only, and the dock's
  `aria-controls` names the div, so the lift leaves them alone. SITES asks for the lift, with the
  phone block's deletion.
- **The lifted head's box** (`readings/r3/head-chromium.json`). It takes glass's pinned-head
  rule, 8 px of padding and the 1 px seam, so it is 53 px tall and its first body line stands at
  67, not round 2's 58. Its box's middle is 4.5 px below the ✕'s while the title's is 0.5 above.
  Atlas's drawer spec checks the box's middle within 1 px (`FilterPanel.drawer.browser.spec.ts`
  419), so SITES names that check.

### S2 (G-HF-SCROLL-2): a backdrop inside a closed shadow root left the page held past the lift

**The channels, read first** (`events:*` and `tap:*`, Chromium CDP touch at 390; every pointer and
touch event that reaches `window`, with marks for the press's microtask, a posted message and a
`setTimeout(0)`):
- the touch's `touchstart` reaches `window` after the press's microtask and before the posted
  message, in the press's own task, in every cell where the pressed node stays;
- after the pressed node leaves the page, `window` hears `pointercancel` at the pan's start
  (about 70 ms in) and nothing at the lift. `pointerup` reaches `window` only at a tap's lift.

So the pointer stream cannot carry a pan's lift once the implicit capture is lost, and a lock
that waited on it would still wait. The cure is the critic's second: count no finger the lock
cannot hear to its end.

**Cure** (`_shared/overlay/root-scroll-lock.ts`).
- **A press whose start is not heard by the next task counts no finger.** `onPress` posts a
  message on a `MessageChannel`; when it runs, a press whose `touchstart` has not reached the
  lock (on `window` or on the followed element) clears `fingerDown`, and a root at zero lets go.
  A press inside a closed root whose inner node leaves on the press is one: the lock follows only
  the host, and the touch's events go to the detached inner node.
- **A posted message, not a timer.** Chromium held a `setTimeout(0)` set on the press until the
  gesture's first move, about 70 ms in, in every pan cell. With the timer
  (`readings/r3/smoke.json`) the closed root let go after the pan began and the swipe moved 225 px
  of the base's 235. The message runs as the press's task ends (`ran:message` at +0 to 1 ms), and
  the root lets go on the press (`smoke3.json`, then the full run).
- **A touch that begins while the root waits at zero lets go when every finger on the screen is
  its own** (`touches.length === changedTouches.length`). The finger the root waited for has then
  lifted unheard. This covers a closed root whose inner node leaves after the touch's start
  (`shadowcs`, closed on `touchstart`): the press is heard, the lift is not, and the next touch
  lets go before it can pan. A second finger beside a held one does not let go.
- The module comment states both reads; the README states both limits beside the export.

**Readings** (Chromium 149, CDP touch at 390, a 250 px swipe):

| cell | base | round 2 | round 3 |
| --- | --- | --- | --- |
| a site's view closed on `pointerdown` beside it (`hold`) | let go on the press, page 235 | held, 0, let go at the lift, next 235 | the same as round 2 |
| the view's own `v-if` backdrop (`backdrop`, also Reduce Motion and dark) | let go on the press, 235 | held, 0, let go at the lift, next 235 | the same as round 2 |
| an open root's backdrop (`shadowo`) | let go on the press, 235 | held, 0, let go at the lift, next 235 | the same as round 2 |
| a closed root's backdrop, closed on the press (`shadowc`, also Reduce Motion and dark) | let go on the press, 235, next 235 | held, 0, `hidden` at the lift and 800 ms after, next swipe 0 | let go on the press, 235, next 235 (the base's) |
| a closed root's backdrop, closed on the touch's start (`shadowcs`) | let go on the press, 235, next 235 | held, 0, `hidden` after the lift, next swipe 0 | held, 0, `hidden` after the lift, next swipe 235 |
| taps on the closed root's backdrop | let go | `hidden` after | let go |
| glass's modal scrim pressed and swiped | held, not closed | the same | the same |
| a site's hold and a modal's scrim, either order | one lock | one lock, public name | one lock, public name |

- **Script order** (`*:script`). In the order engines send (the press, its microtask, then the
  touch's start in the same task), round 3 holds under the finger and lets go at the end for the
  hold, the backdrop and the open root, and lets go on the press for the closed root, as the
  base. In the critic's order (the touch's start a task later, `*:script:task`) Chromium runs the
  posted message before that task, so round 3 lets go on the press there, as the base does;
  WebKit runs the task first and round 3 waits. No engine read here sends that order on its own:
  the touch's start came in the press's task in every touch and tap cell.
- **Units** (`tests/components/_shared/root-scroll-lock.test.ts`, 19 cases). Three are new:
  "counts no finger for a press whose touch's start it never hears", "still waits when the
  touch's start comes in the press's task", and "lets go when a touch begins and no finger from
  before is on the screen". Run against round 2's lock (`readings/r3/unit.log`), the first and
  third fail, and the second fails there only as a knock-on of the first; run alone on round 2
  it passes (`unit-r2-alone.log`).

**What is left** (README, beside the export; the module comment):
- the listener-order limit, as round 2 stated it: a site's own capture `pointerdown` on `window`,
  put on before the hold began, runs before the lock's, so a view it closes lets go under the
  finger. Not witnessed; it follows from listener order on one target and phase;
- a closed root's node that leaves after the touch's start keeps the page held after the lift
  until the next touch begins (`shadowcs`). The next touch's swipe moves the page;
- an engine that sent the touch's start a task after its `pointerdown`, and ran the posted message
  before that task, would count no finger and let go under it, as the base does. Read in Chromium's
  script model only.

Every case the lock cannot hear now ends as the base did, or held until the next touch begins.

### S3 (G-HS-2): a leading header hidden with `v-show` took the shared row

**Cure.** The one condition (S1) excludes `.sr-only`, `[hidden]` and `[style*="display: none"]`,
which is what Vue's `v-show` writes. A header under a false `v-if` is not rendered, and the
region's first child is then the body, which is no header.

**Why the markup and not the box.** A sturdier read would be the header's own box: a
`ResizeObserver` in `SheetContent.vue` setting a data attribute when the leading header renders
one. The leave fix (`c55b2add5`, 11.1.4) and the phone lane's `slide.patch` both rewrite
`SheetContent.vue`'s template, and `slide.patch`'s hunk there already fails on the base. A
template change here would be a third. The markup read stays in the stylesheet, which the three
share without a common hunk.

**What it does not see:** a header hidden by a class of the site's own, and an inline style
written by hand without the space (`display:none`). The rule's comment names the first; SITES
asks sites to hide a leading header with `v-show`, `v-if` or `hidden`.

**Readings** (Chromium 149 and Firefox 151, 390): `hidden` (v-show), `vif` and `hiddenattr`
keep the grip's row (`44px` and the region), the body's first line at 58 (58.5 in Firefox), as on
the base. Round 2 read `hidden` and `hiddenattr` at 14, on the ✕'s row. The `sr`, `none` and
`deep` shapes read 58 on every tree.

### S4: notes

- **atlas's charts.** `useVizPalette.ts` sizes a probe at `var(--type-caption)` (line 115, floored
  at 12 at line 121), so on touch every chart's canvas text draws 14 px at the repin. The trend's
  reserves (`useTimeSeriesOption.ts` 207 and 417) grow with it. A chart on a reading plate goes
  through `floorReadingText` (335 to 342) and is at 14 already. SITES names all three.
- **atlas's page-hold spec.** `page-hold.coarse.browser.spec.ts` line 105 reads the attribute;
  SITES names it beside the deletion.
- **"The same way".** SITES now says how glass's lock differs from `usePageHold`: it hears
  touches only while it holds, so a view opened and closed within one touch lets go at once.
- **README.** Its holders now include a non-modal Sheet or Dialog opened by touch.
- **Engines without `:has()`.** All four rules key on the one `:has()` (S1).
  - By selector logic (`readings/r3/has-logic.log`, `tools/r3/has-logic.mjs`, over the built
    stylesheets): the base has 6 rules naming a detented bottom sheet, none on `:has()`. Round 2
    adds 2 on `:has()` and 2 without. Round 3 adds 4, all on `:has()`, so without `:has()` it
    keeps exactly the base's 6.
  - In the page (`nohas:*`): the probe deletes every rule whose selector holds `:has(` from every
    loaded sheet (37 on the base, 40 on round 3). Round 3 then reads as the base in every shape,
    in Chromium and in Firefox 151: grid `44px` and the region, the base's title and first line.
    Round 2 split there: the 48 px gutter without the shared grid, and the title 6.73 px lower.
  - Firefox 114 to 120 themselves were not run; Playwright's Firefox is 151, which has `:has()`.
- **Segmented strips** (`tabs:*`, Chromium, 320 with touch, from copies of each site's labels in
  glass's strip; "needs" is the strip's scroll width, "past" is how far its last tab ends past
  the column):

  | strip | column | base: needs, past | round 3: needs, past | pans |
  | --- | --- | --- | --- | --- |
  | the critic's four options | 288 | 309, 18 | 346, 55 | on both |
  | atlas's year strip | 288 | 229, 0 | 256, 0 | no |
  | value.js's names queue (full width) | 288 | 288, 0 | 288, 0 | no |
  | value.js's mix source | 288 | 140, 0 | 155, 0 | no |
  | fourier's gallery, Gallery and Drafts | 288 | 126, 0 | 140, 0 | no |
  | fourier's gallery as an admin, six tabs | 288 | 376, 85 | 417, 126 | on both |
  | Home Assistant's schedule choice, as glass's strip | 288 | 109, 0 | 119, 0 | no |

  - At 390 the same strips fit or pan the same way. At 1440 under a mouse nothing changes.
  - No label clips: each tab takes its label's width, and a strip that outgrows its column pans
    inside itself (`data-overflow`) on both trees.
  - No cure in the row. The strip already pans when its labels outgrow the column, the 14 px
    step is the owner's ruling, and no consumer's strip crosses its column at 11.2.0 that did not
    already. SITES names each site's strips with these figures. value.js's gradient strip and
    keyframes' catalogue strip are selects below 640 and 1024 px. Home Assistant prints its
    schedule options at its own small step, so the house's strip keeps its size.

## G-HS-2: a bottom sheet's leading header shares the ✕'s row

**Cause.** A bottom sheet with detents is a grid of two rows: the grip's 44 px operable row, with
the ✕ at its end, then the region. A header in the region starts under that row, so the title sat
a whole row below the ✕: 59 px down the sheet on a phone, 67 px at 1440.

**Cure** (`src/components/sheet/styles.css`, CSS only). When the region's first child is a
`DialogHeader` that shows (S1, S3):
- the grid is one row, and the grip leaves it for the plate's top padding: an absolute band
  across the plate's top, `--space-family` tall (12 px on a phone, 20 px above 768 px);
- the header reserves the ✕'s gutter, `calc(var(--touch-target) + var(--space-atom))`;
- a title that is the header's first child moves down by `max(0px, (44px - 1lh) / 2)`, so its
  first line is centred on the ✕'s row;
- the floor still counts 44 px, now the ✕'s row.

Every other bottom sheet keeps the grip's row, and so does every sheet without `:has()`. The ✕'s
rung (`z-index: 2`) holds on every sheet (`tests/components/sheet/sheet-close-rung.test.ts`).
`SheetContent.vue` does not change.

**Readings** (Chromium 149, `readings/r3/chromium.json`; a phone cell is 844 px tall with touch
and a mobile viewport; 1440 is a mouse):

| cell | base | round 3 |
| --- | --- | --- |
| title, 320 / 390 / 430: top, to the ✕ | 59, 37 | 21.73, -0.27 |
| first body line: title only / title and description | 105.53 / 133.53 | 68.27 / 96.27 |
| a site's 44 px row (title, Clear 2): top, to the ✕, first body line | 68, 43.5, 119 | 24, -0.5, 75 |
| 1440: top, to the ✕, first body line | 67, 39, 127.5 | 27.25, -0.75, 87.75 |
| the low detent (0.15): title to the ✕, first body line | 37, 74 | -0.27, 74 |
| no header, sr-only, deep, `v-show`, `v-if`, `hidden`, a wrapper: grid, first body line | 44 px + region, 58 | the same |

- The header's gutter is 48 px on a phone and 52 px at 1440 (none on the base). The grip is a
  12 px band on a phone (20 px at 1440).
- The ✕ is 44 x 44 and takes its own press on every cell, in light, dark, Reduce Motion and
  right-to-left. In right-to-left (`title:390:rtl`, `row:390:rtl`, `title:320:reduce:rtl`) the ✕
  stands at the left and the gutter goes with it (48 px at the left); every distance reads as in
  the left-to-right cell.
- At the low detent the body's first line stands at 74 on both trees. On the base the title's
  box runs from 59 to 85, so the header's own `overflow: hidden` cuts it at 74; on round 3 it
  runs from 21.73 to 47.73, whole, on the ✕'s row.
- The drags and the ✕'s press points read in round 2 stand: round 3 changed which header takes
  the row, not the row.
- **Firefox 151** (`readings/r3/firefox.json`, 390, a mouse; Playwright's Firefox has no mobile
  viewport). Its range rect for the title reads 8.77 px lower than Chromium's on every tree alike,
  so the move between trees is the reading: the title moves up 37.27 px, the first body line
  37.26 (106.03 to 68.77), the site's row 44 (119.5 to 75.5), and atlas's lifted Filters 44
  (111.5 to 67.5). Every shape that keeps the grip's row in Chromium keeps it in Firefox.
- **WebKit 26.5** reads every cell of this table as Chromium does, within a pixel (see "WebKit"
  below).

## G-HF-SCROLL-2: the counted root lock, public, and its last release waits for the finger

**Cause.** Glass's one counted root lock had no public name, so atlas holds its page with a
second mechanism (`usePageHold`), and the lock let go at once when its count reached zero: a view
a site closes on a press beside it let go of the root under the finger, and the swipe that press
began scrolled the page.

**Cure.**
- `useRootScrollLock(active)` on `/dom` and the root barrel: one count of the same lock while
  `active()` is true, given back when it turns false and when the calling scope ends.
- The last release waits while a finger is down. While the root is held the lock listens on
  `window` (capture, passive) to `touchstart`, `touchend`, `touchcancel` and a touch's
  `pointerdown`, and from the press on the pressed element too, so a touch whose element leaves
  the page is heard to its end. At zero with a finger down it lets go as the last finger lifts.
- Round 3: it counts only a finger it can hear to its end (S2).
- README documents the name, its holders and its two limits. The root barrel's runtime set in
  `tests/public-surface.spec.ts` gains it. Nothing is renamed or removed.

Readings: S2's table. Units: `readings/r3/unit.log`.

## G-SCROLL-1: a text field's control rung under a coarse pointer

No patch. The base prints every text field at 16 px under a coarse pointer (`--field-text-floor`).
Round 3 reads `Input` `md` and `sm`, `Textarea`, `NumberFieldInput` and `CommandInput` at 16 px at
320 and 390 under touch on every tree, and 16.4 px at 1440 under a mouse.

## G-hover-1 and G-HF-MAP-1: the caption and small control steps floor at 14 px on touch

Unchanged since round 2 (`rows/g-hover-1-g-hf-map-1.patch`, the same bytes). `--type-caption-floor`
(0.75rem, 0.875rem in the coarse arm) floors the caption step; the coarse `-sm` rung is the
caption step. The 14 px small step is the owner's ruling, kept.

| cell | base: captions / small | round 3: captions / small |
| --- | --- | --- |
| 320, touch | 12.03 / 13.71 | 14 / 14 |
| 390, touch | 12.18 / 13.71 | 14 / 14 |
| 1440, mouse | 14.38 / 14.38 | 14.38 / 14.38 |

Captions are nine readers (`text-caption`, `text-mono-caption`, a Label's requirement, Badge
`sm`, Chip `sm`, Avatar's letters, a Metric's context, unit and delta); small is Button `sm` and
`xs` and ToggleGroup `sm`. A small Button stays 44 px tall. Chip `xs` reads 11 px on every cell
(the micro step, outside this row). Fields read 16.

## WebKit

WebKit 26.5 (`readings/r3/webkit.json`, `run-webkit.log`): queued for the machine's one WebKit
lock at 04:53, run at 05:20, 68 cells on each of base, round 2 and round 3, none in error.
Playwright WebKit has no touch move, so its lock cells are script order and taps; its sheet
cells are read as in Chromium.

- **The sheet,** base to round 3: the title at 320, 390 and 430, top 59.44 to 22.17, to the ✕
  37.26 to -0.01, first body line 106.44 to 69.17 (134.44 to 97.17 with the description); the
  site's row 68.92, 44 and 119.92 to 24.92, 0 and 75.92; 1440, 67.83, 39.74 and 127.71 to 28.08,
  -0.01 and 87.96; the low detent's title to the ✕ 37.26 to -0.01, first body line 74.92 on both.
- **atlas and Home Assistant:** Filters as it stands, 78.92 on both trees (102.92 with the block
  deleted, on both); Filters lifted, title 44 to 0 off the ✕'s middle and first body line 111.92
  to 67.92, its head 53 px tall with its middle 4.5 px below the ✕'s; the entity sheet 41.25 and
  134.42 to -2.75 and 90.42; Home Assistant's head 37.26 and 106.44 to -6.74 and 62.44.
- **What keeps the grip's row:** `none`, `sr`, `deep`, `hidden`, `vif` and `hiddenattr` read the
  grid `44px` and the region and the first line at 58.92 on base and round 3. Round 2 read
  `hidden` and `hiddenattr` at 14.92 on the ✕'s row. The critic's wrapper reads as the base at
  320, 390 and in dark (its top 57, no control under the ✕ at rest or scrolled 300 px); round 2
  had row 1's control 7 px under the ✕ at rest.
- **Without `:has()`** (40 rules dropped on round 3, 37 on the base): round 3 reads as the base in
  every shape. Round 2 split as in Chromium: the 48 px gutter, and the title 43.99 off the ✕ against
  the base's 37.26.
- **Right-to-left, dark, Reduce Motion:** as in Chromium; in right-to-left the ✕ and the 48 px
  gutter stand at the left.
- **Type and strips:** every reader and every strip reads as in Chromium, to the hundredth.
- **The lock, script order:** the hold and the backdrop and open root wait under the finger and
  let go at the end on round 3; the closed root lets go on the press, as the base. In the critic's
  order (`*:script:task`) WebKit's `setTimeout(0)` runs before the posted message, so the touch's
  start is heard first and round 3 waits there too (Chromium ran the message first and let go).
- **Taps** (`page.touchscreen.tap`): the window hears `pointerdown`, the press's microtask, then
  `touchstart` (where the pressed node stays), and the posted message after the tap's end, the
  order Chromium reads. The closed root's tap lets go on round 3 and the base; round 2 stayed
  `hidden` after it. Glass's scrim stays open through the script press, and the count cells read
  one lock in either order.

## Units, types and bytes

- **Units** (`readings/r3/unit.log`, `--maxWorkers=2`): the critics' set (`_shared`, sheet,
  dialog, expandable-container, Badge, the forms seam, Button, Popover, typography, the token
  graph, the proportion register, the plate height, type hygiene, the public surface) and round
  1's critic's backdrop unit copied in for the run: 37 files, 380 tests, all passed at `c59bac6`.
- **Typecheck:** `vue-tsc --noEmit` exits 0 on the cure (`readings/r3/typecheck.log`).
- **The public surface:** 100 of 100 against round 3's library build
  (`readings/r3/public-surface-built.log`).
- **Bytes** (`readings/r3/lib-bytes.log`, the library build at `c59bac6`). The cure packs
  3,136,812 B: +4,865 over the ratchet's 3,131,947, and +704 over round 2's 3,136,108.

  | file | base | round 2 | round 3 |
  | --- | --- | --- | --- |
  | the lock's chunk, raw / gzip | 1,131 / 584 | 1,941 / 892 | 2,296 / 1,028 |
  | the sheet's stylesheet, raw / gzip | 9,815 / 1,970 | 11,395 / 2,115 | 11,106 / 2,113 |
  | README | 20,098 | 20,768 | 21,406 |

  Round 3's selectors are shorter than round 2's two-arm list (-289 raw); the lock's two reads
  add 355 raw (136 gzip); the README's limits add 638. The verifier fails the committed ratchet,
  as a growth must. With `.bundle-ratchet` at 3,136,812 it is CLEAN; the file was put back.

## Not run

- **Firefox 114 to 120.** Read by selector logic and by deleting every `:has()` rule in the page,
  in Chromium and Firefox 151.
- **Touch in WebKit:** Playwright WebKit has no touch move.
- **Real devices:** Safari, an iPhone or any real phone (no safaridriver, by rule).
- **The consumers' own suites and pages.** SITES names their lines from their code: atlas at
  `u/o45-atlas` (`9ccb920`; its `-l2` and `-l7` lines change none of the files named), Home
  Assistant at its local `master`, and value.js, keyframes, fourier and daraksha at
  `origin/master`. Atlas's side sheet after the lift was not read.
- **daraksha's per-route totals** on 11.2.0.
- **The listener-order limit** and an engine that sends the touch's start a task late: no witness.

## The trees

Every reading was taken by 05:24. The removal of `trees/m953` (16 MB) was refused by the
permission check and is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`; as in rounds 1 and 2, the
trees stay for the owner to remove, with no second attempt:
- `trees/base` (33 MB) and `trees/cure` (33 MB, its `dist/` round 3's library build), the cut's
  two trees;
- `trees/r2` (27 MB), round 2's cure for the side-by-side reads;
- `trees/m953` (16 MB), dock-hover's merge tree for the apply checks;
- `trees/dist3` (9.7 MB), round 3's page builds, and `trees/dist2` (6.4 MB), round 2's.

Each tree's `node_modules` is a link to the main checkout's (`m953` has none). The seat's run
mutex, `trees/.seat-run`, is gone. The critics' trees (`critic1-*`, `critic2-*`) are theirs.
