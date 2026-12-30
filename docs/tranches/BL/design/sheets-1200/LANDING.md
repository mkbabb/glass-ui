# sheets-1200: the Sheet on native scroll (12.0.0)

## What round 3 cured

The six are round 2's (`critique.md`). The cells are `witness/round3.mjs`, 112 in Chromium, with the critic's own as `witness/k-attack3.mjs` to `k-attack6.mjs`.

| | the root | the cure |
|---|---|---|
| C1 | the scroller stands round every list, so a key the list can't take went on to it, and glass had only taken that away where there is no touch. The lists held for a finger took no key either | the sheet hears the scroll keys (`scroller.ts`, `takes.ts`), last of all, so a key a site or the grip has used is left. It gives the lists back their scroll, lets the browser scroll the one that has room, and cancels the key where none has. A control with a use of its own for the key keeps it: a field, a slider, a select, a button's Space. If such a key still reaches the scroller, the sheet is put back ahead of the frame's paint. A press or a wheel holds the lists again |
| C2 | as the critic says: `overscroll-behavior: contain` on `scroll`'s region | the region is `auto` on a scroller. The page is held by the scroller, so nothing is lost |
| C3 | daraksha's own rule, `contain` on `.picker-drawer *`, reaches glass's region too | the region's `auto` is inline, so it stands over a site's rule. `contain` on a list of the site's own still holds, as LF-16's answer says. The letter is written again. The slice's page is on another origin, which the letter now says and the cells hold |
| C4 | a frame's events go to the frame's document, and the rest was read as no finger's | the sheet listens in the documents of the frames in it, for the finger, the keys and the wheel, and again after each load. A frame of another origin lets nothing in: there, on a device with no mouse, a sheet scrolled to its closed end closes, and a flick isn't put back as a stray scroll |
| C5 | the step was taken from every wheel but a vertical list's: the drift was summed alone, `listIn` read `overflow-y` alone, and `keepWheel` hid the site's `preventDefault` behind its own | one place decides. `keepWheel` leaves a wheel a site has used, then one a box can take, and hands on the rest (`turn`). A gesture steps the sheet only if it goes further along the sheet's way than across it, and a list that goes the sheet's way keeps it, whichever way that is |
| C6 | `--_sheet-over` was played on the region, which only a bottom sheet reads | it is played on the plate on the other three edges, for the padding and the ✕ that read it. The padding's own transition is off there, since it would trail the scroll |

Also cured, from the critic's notes and found on the way:

- **A second finger.** The sheet counts the touches that began on it, so one resting on the page doesn't keep it from its rest.
- **A site's own `@wheel` on `SheetContent`** was replaced by glass's: on a live sheet in the base as well, and on every sheet on a scroller here. Both are heard now, glass's first.
- The CHANGELOG and MIGRATION say which edges hold the lists, and what `contain` does.
- The letters to atlas, sci-report, keyframes.js, gaggle and Home Assistant name the line where a `contain` of their own keeps a pull at the top detent.

**Left as the engine has it.** With one finger already resting on the page, a second one on the sheet doesn't scroll it: Chromium takes the two as one
gesture on the first one's target. The base can be dragged shut there, since it moves the sheet by script; that is lost.

**G-2 needs a ruling from whoever holds the gate.** On the way between two stops the browser plays a length, `--_sheet-over`, from the scroll itself:
the region's `max-block-size` on a bottom sheet, and the plate's padding and the ✕'s inset on the other three edges. None of these
is among G-2's five properties, and none is a clocked effect of 200 ms or less. No script writes a frame of it, and it moves only while the sheet does. The cost of a drag from 0.4 to 0.85 in Chromium:

| rows | layouts | layout | style | script |
|---|---|---|---|---|
| 40 | 49 | 8 ms | 15 ms | 6 ms |
| 800 | 38 | 19 ms | 68 ms | 7 ms |

The base laid the same plate out on each frame by script. A transform in its place needs glass to know which box is the foot, and atlas's isn't one of glass's.
The G-2 cells now read a sheet at rest and between two stops, and list what they find. The grip's mark also changes its width over 210 ms there, as it does in the base.

## What round 2 cured

The cells are `witness/round2.mjs`, 77 in Chromium and 69 in WebKit. The nine are round 1's (`critique.md`).

| | the root | the cure |
|---|---|---|
| B1 | one flag, `touched`, stood for a finger down, a finger that has moved the sheet and the 150 ms after it, and it dropped what the page set in all three | three facts now (`down`, `panned`, `hand`; `scroller.ts`). Only a finger that is moving the sheet has the say. A detent the page sets under a finger that taps or holds waits for the lift; one set after it goes at once |
| B2 | the same flag sent `resolve()` away after the stops had already been measured again, so the browser's snap moved the sheet | the stops aren't touched under a finger; the lift takes the sheet to them in a glide. The model's detent, not the stop the sheet stands at, says where it goes, so a sheet opened at half on a short body no longer runs to full as the body loads |
| B3 | the plate is as long as its top stop at every stop, and only a `dialog-footer` was stuck to the visible edge | the plate's region ends on the visible edge (`room.ts`): `max-block-size: calc(100% - …)`, a share of the plate's row, which counts for nothing in the plate's own height. A site's own boxes lay themselves out in what shows, as they did in 11. The foot's sticking, its cut and `foot.ts` are gone |
| B4 | a rule in the stylesheet stopped the scroll on the region's children only | every box in the plate that scrolls is held, however deep and in any open shadow root, at a rest, and at a press for a box drawn since (`lists.ts`). Each gets back what the site wrote at the top stop |
| B5 | the closed end was inside a wheel's reach, and was undone after it | the sheet cancels a wheel that nothing in it can take, so none scrolls it by pixels. Such a wheel moves it one stop a gesture, never past the lowest, and what is left of the gesture is spent. Over a list that scrolls it is the list's |
| B6, B7 | rows stood past the edge or under the foot, and the browser's focus scroll moved the scroller | nothing stands past the edge now, so focus scrolls the list and the sheet stays. A page's `scrollIntoView` also scrolls the sheet's scroller; that is put back ahead of the frame's paint |
| B8 | `touchend` was heard on the scroller only | it is heard on the touch's own target too |
| B9 | `homeOf` gave the outermost node no slot | the layer takes the slot that draws the way down to the opener |

Also from round 1's notes: a body that grows under Reduce Motion goes behind the same 150 ms fade as a change
of detent. The comment in `dissolveGrammar.ts` that named `projection.ts` is not touched here: names-1200 has already taken it out.

In Safari before 26 and Firefox, which have no scroll timeline, the body and the ✕ move at the rest, on a short transition.

## What Home Assistant's three drag values do on the scroller (LF-16), stated before the build

No release has ever had this prop: `grip`, `chrome` and `all` are the request's names
(`hassio-config` `docs/restart/apotheosis/tranches/T6/r12/asks/glass-ui-lf16-sheet-gestures.md`).

| value | on the native scroller | ruling |
| --- | --- | --- |
| `all` | what the scroller does. A drag that starts anywhere on the plate moves the sheet. Below the top rung no list in it scrolls, so every drag is the sheet's. At the top rung a list scrolls, and a pull down from its top goes on to the sheet | kept, as the only behaviour, with no prop |
| `chrome` (grip and header) | not honoured. The browser gives a drag to the scroller wherever nothing under the finger scrolls: on a body that fits, between two rows, on the padding. A list that overflows could be let scroll with `contain` on it, but the rest of the body could be kept from the sheet only by a listener that cancels touches, which is the script this row removes | leaves, with a MIGRATION row and a line in Home Assistant's letter |
| `grip` | the same, and the header with it | leaves, the same way |

What a site can still have: at the top rung, `overscroll-behavior: contain` on its own list keeps a
pull there from moving the sheet. In Safari it holds only while the list has something to scroll; in Chromium a short one holds too
(`scroll · a list of the site's own`). Below the top rung, nothing does.
The request's second item, a press near the screen's side edge, needs no option now: the scroller
takes vertical pans only and captures no pointer, so a sideways swipe is the browser's.

Round 1 gave another reason, that the rest of the body stood past the edge. That stopped being true with B3's cure; the
ruling stands on the reason above.

## What each row changed

| row | in the base before | what the patch does | seen by |
|---|---|---|---|
| 0, the overlay's tree | overlay-1200's third critic, R3-B1: where a shadow root lies between the trigger and the native box, the overlay went into the box's own tree, with no stylesheet, or into a component that draws no children | `homeOf` (`_shared/overlay/layer.ts`) takes the outermost node of the trigger's own tree still inside the box, and the slot there that draws the way down to the trigger | `witness-overlay/tree.mjs`, 48 cells, and overlay-1200's own 331 |
| Z-3, BM-10 | a 988-line drag engine (`detents/use.ts`) that wrote the size on every frame | the plate stands in a native snap scroller. Each stop is a 1 px snap area. `v-model:detent` is set at `scrollend`, or 150 ms after the last scroll where an engine has none. The scroller takes no pointer; the plate does. The scrim's opacity follows a `ScrollTimeline`, and is written at rests where there is none. No script runs per frame of a drag | `rest`, `live`, `throw`, `wheel`, `drag`, `set`, `glide`, `redrawn` |
| MB-13 | a bottom sheet with neither `scroll` nor detents already stopped at the screen (`aa180856a`). One control under a 0.9 detent still stood 90 % tall | the stops are resolved against the sheet's own length | `size`, `ladder`, `body` |
| LF-16 | | above | `list`, `region`, `site`, `filters` |
| Z-24, W-E.3 | the header and a list at its top dragged the sheet | `ladder.ts`: stops in px, none lower than the head and a line of the body, those within 44 px merged and named by the higher fraction. Below the top stop nothing in it scrolls, so any drag moves the sheet. At rest nothing shows past the anchored edge, and the scroller draws no rubber band. A sheet taken off its edge, or set down on it, goes there in a glide | `ladder`, `lift`, `reach`, `grip` |
| T-39 | a bottom sheet with no detents took no drag | one stop, its own height, and the closed end, with `scroll` or without | `no detents`, `scroll` |
| W-F.3's throw | two laws of its own, one for a pull and one for a throw | the browser's. A finger that stops before it lifts lands on the nearest stop | `throw` |
| R-22 | a swipe on the page above a live sheet at half did nothing on touch: the page was held (`cec95c8e5`) | a live sheet on the scroller doesn't hold the page. A swipe on the sheet can't reach it | `live` |
| W-F.5, `side` | `left`, `right` | `start`, `end`, mirrored in a right-to-left page | `side` |
| `bm/study` | | **It can be deleted once this lands.** Nothing here reads it | |

Two more:

- **The foot** and **focus**: the region ends on the visible edge (B3, B6 and B7 above).

## What the base had already met

The eight 11.1.2 faults stay met: a sheet at 1 fills the screen, a swipe on a sheet or on its scrim moves the
page 0 px (`cec95c8e5`, `b3939cbb8`), a refused close springs back (`ead767fbb`), a wide row gives no sideways
scroll and a ring at the edge is whole, a control in the header takes its press (`121063eec`), a tap is a
tap (`f62032287`), a no-detent sheet stops at the screen (`aa180856a`), and an edge sheet's corners are
square on its edge (`9cb4ac354`). Those that are cells here pass on the base and with the patch.

## A sheet with no ladder

A bottom sheet with no `detents` stands on the same scroller with one stop: its own length, or the
screen's if it is longer, and then its body scrolls. It has no slider role, no value and no `update:detent`; the grip is
a mark, drawn for a coarse pointer only. A drag of 270 px closes one 485 px tall and one of 90 px goes back. The threshold is half its
height, so a sheet as tall as the screen wants 422 px on a phone, or a flick. Top, start and end
sheets with no detents stand `fixed` on their edge as before, and take no drag.

## The dock's reach

Nothing under `src/components/dock/` is edited, and no `--dock-reach-*` is read or written. The seam is `place()` in
`SheetContent.vue`: it hands the plate's computed `top`, `right`, `bottom` and `left` to the scroller. A `bottom` on
`[data-slot="sheet-content"]` that reads `var(--dock-reach-block-end, 0px)` lifts the sheet, its stops
and its scrim together, and a change of it is heard and played as a glide. dock-plate-1200 writes that rule.

## Readings

Taken 2026-12-29, Chromium and Playwright's WebKit, headless.

| cells | base | with the patch |
|---|---|---|
| `round3.mjs`, Chromium | 60 of 112 | 112 of 112 |
| `round2.mjs`, Chromium | 25 of 77 | 77 of 77 |
| `sheet.mjs`, Chromium | 53 of 102 | 102 of 102 on the build before the last line of source (`r3`), 101 on the last (`r4`): the fade, below |
| the three, Chromium, on the lanes ahead | | 111 of 112, 77 of 77, 102 of 102. The one was a fault of the cell, which held a start sheet's ✕ to the screen and not to the edge that moves; its six pass there in the form it has now |
| the three, Chromium, in paths-1200's cascade | | 112 of 112, 77 of 77, 101 of 102: the fade |
| round 2's critic, `k-attack3` to `6`, Chromium | 42 of 47, 25 of 37, 7 of 9, 0 of 4 | 45 of 47, 36 of 37, 7 of 9, 4 of 4 (below) |
| `round3.mjs`, WebKit | not run | 75 of 75 |
| `round2.mjs`, WebKit | not run | 69 of 69 |
| `sheet.mjs`, WebKit | 39 of 93, round 1's | 89 of 93. The four are below |
| row 0's `tree.mjs`, Chromium | 6 of 48 | 48 of 48 with the whole lane; 48 with row 0 alone, round 2's |
| the same, WebKit | 6 of 40, round 1's | 48 of 48 with the whole lane |
| overlay-1200's `contract.mjs`, Chromium | | 331 of 331 with the whole lane |
| the same, WebKit | 330 of 331 by its own record | **330 of 331 with the whole lane, read whole on this patch, with B9's cure in it**, 12-29 15:14 (`readings/over12-contract-webkit-r3.txt`) |

**The one in WebKit is the base's.** "A press on the page closes a live Sheet, light 390" fails in overlay-1200's own runs, on its base too. It taps plain
text, and WebKit sends a tap's click only to an element that answers one, which reka waits for. overlay-1200's LANDING gives
that as its reading of the source. No page timed out this time.

**The critic's own that still fail.** Two ask a second finger to scroll the sheet while one rests on the page ("Left as the engine has it" above). Two are written to
fail and print the cost. One, a 264 ms pull of 285 px on a sheet as tall as the screen, closes by its speed and not its length. It went back once at a load near 30, and closed six times in six after.

**One `set` cell failed once** in `r4`'s run of `round2.mjs`, a tap whose `touchend` handler never ran. The 12 `set` cells then passed six times in six.

The 48 are round 1's 40 and its critic's 8. `round2.mjs` holds every one of the critic's cases. Two of them are held to another end than the critic's
cells ask: focus on a row down the list moves the list and not the sheet (A3 asked for a glide of the sheet), and a sheet whose body fills later stays at its detent.

**The four in WebKit are not this lane's.** Safari's Tab skips buttons unless the reader turns that on. `loopTab`
(`_shared/overlay/tab-loop.ts`) waits for Tab on the last stop, which here is the footer's button, so Tab goes from
the field out to the page. The base fails the same four with the same steps
(`readings/tab-webkit.txt`). With Option and Tab every stop is reached, and focus leaves the sheet after the last
one there too, since `loopTab` leaves a modified key alone. It holds for a Dialog as well, by the source. The file is
overlay-1200's; it needs a row.

**Loaded machine.** A reduced-motion fade runs 150 ms and its cell wants five moving frames. At a load of 15 to 30 the way out at 1440 read
four in most runs today. Round 2's build and this one do it alike, three runs of each in turn (`readings/fade-r2-r4-chromium.txt`), and nothing in the
fade has changed. The landing should read it on a quiet machine. The guard refused my browser runs for disk from
14:28 to 15:18, and the WebKit runs waited up to two hours for the lock.

**WebKit and the arrow keys.** An arrow pressed and let go at once scrolls nothing in Playwright's WebKit, uncancelled (`wkprobe.mjs`), so there
the key cells hold each key for 200 ms.

**Found by the runs and cured.** A tap that lowered a sheet dropped it to its closed end for a frame in WebKit, and it glided up
from there. WebKit starts a smooth scroll from 0 where the scroller's `overflow` has just changed, and my first cure
of B5 changed it between a mouse and a finger. Nothing changes it now, and `set · and back down again` films it.

In WebKit one press in six on a sheet still sliding in was lost: the hold on the slide
took effect a frame late, and the row moved 28 px between the press and its release. It holds at once now, and 12 of 12
presses land (`twice.mjs`).

In long WebKit runs a few cells time out loading their page, on the base too; alone, they pass.

## Patches

| patch | sha256 | bytes | applies on |
|---|---|---|---|
| `cure.patch` | `bc5dc74711f4ae45438da0e1322ab1eccf613a89499719ad5e91b7a116c98bee` | 410,302 | `release/11.5.0` at `ef67abfac`, docs left out, with overlay-1200's `cure-on-1150.patch` (12-24 11:52:19). The branch's head, `071c5df3b` of 12-29 18:03, read at 19:02, changes no file this patch does. No 11.5.0 tag exists yet |
| `cure-on-ahead.patch` | `7cc5d33dea27be391ccf79b043354061f1d68d4740ddf2c98874251b6bb6b922` | 410,302 | the same with names-1200 and scroll-1200 under it, corners-1200's of 12-29 03:29 and overlay-1200's; `witness/ahead.sh` lays it |
| `rows/0-overlay-tree`, `rows/1-scroller`, `rows/2-callers` | | | in that order; `witness/rows.sh` cuts them and proves they add up to `cure.patch` |

**The rows are three and not one a row.** Row 0 is its own. The rest is one component written once: the stops, the
drag, the throw and the page's swipe are the same scroller, and a patch that held one of them would not
build. `1-scroller` is the library and its tests; `2-callers` is the demo and the fixtures that say `end`.

**Lanes ahead, by file time.** names-1200 `cure-on-1150.patch` 12-24 11:43:32; scroll-1200 `cure.patch` 12-24 06:57:04;
corners-1200 `cure-on-1150.patch` 12-29 03:29:00; overlay-1200 `cure-on-1150-names-scroll-corners.patch` 12-24 11:52:20;
paths-1200 `cure.patch` 12-29 00:22:32. The stack is laid with these. corners-1200's newer patch meets names-1200 in
two files (`SegmentedTabs.vue`, `tokens/manifest.ts`), which is theirs to settle; `ahead.sh` says how I did. This lane's own patch lands with no conflict.

**paths-1200 conflicts in one file, `src/components/sheet/styles.css`, and the settlement is this.** Keep this lane's file whole, write both of its
`@layer components {` as `@layer components.glass {`, and put paths-1200's two header paragraphs over the ones
they replace. `dialog/styles.css` and `surface.json` take both. No stylesheet is added, so `part-sheets.mjs`
keeps its line. paths-1200's patch is cut from v11.4.0, which has none of the 11.5.0 names this lane is built on
(`isRtl`, `loopTab`, `--pad-room`), so the lane can't be laid on its tree. `witness/layers.sh` reads
the cascade instead: the stack above with every glass rule in `components.glass`. The cells pass there ("Readings").

`CHANGELOG-12.0.0.md` and `MIGRATION-12.0.0.md` are the sections to paste in, in the same commit as the
patch.

## Bytes

The witness page, unminified, gzip at 9: script 505,092 to 494,196 (-10,896), stylesheet 64,806 to 65,226 (+420). Round 3 is 1,969 and 37 of those.
A library build wasn't made here.

## Units and types

- Types: clean, source and tests, on the stack (`readings/types-ahead3.txt` is empty). On the bare base the tests' check gives two lines, both in
  `FourierField.smoke.test.ts`, for a package path that needs `dist/`; this patch doesn't touch that file.
- Units (`tests/components`, `tests/composables/motion`, `tests/styles`, `tests/gates`, `public-surface`) on the
  stack: 3,272 pass and 38 fail. The same 38 fail on the stack without this lane, name for name
  (`readings/unit-ahead3.log`, which has 31, with `public-surface`'s seven read by themselves; `unit-ahead-base2.log`). They read `docs/`,
  `dist/` or `dist-demo/`, which this tree leaves out, so the landing has to run them. The 207 Sheet and Dialog units pass on the last source.
- Seven of the drag engine's test files are deleted with it. `sheet-ladder.test.ts` and `sheet-scroller.test.ts` are new,
  and the second holds B1, B4, B5, B8, C1, C5 and the second finger.

## The census

Taken again on 2026-12-29 by `witness/census.sh` over the refs in `witness/refs.txt`; every line is in
`readings/census-r3.txt`. `witness/sites.py` checks each place `SITES.md` names: 66 places, none wrong.

| site, ref | sheets | `right` or `left` to change | more |
|---|---|---|---|
| atlas `u/o95-r13-atlas` b8f85a55 | FilterPanel, EntityDetail, DataViewerRoute, DataDialog, GlossaryDialog, DockMenu, VizAppendixDock | 3 | two tests read glass's private names |
| sci-report `u/school-grades-sci` 3795c0459, `u/o95-r13-sci` 13e18c671 | two SheetHosts | 1 | `containWheel` on both has nothing left to do |
| value.js `val-431` 8d68b2a4f | VersionHistoryDrawer | 1 | |
| keyframes.js `kf662` d1265c38 | ControlsPaneWrapper | 1, and two types | `useStageReserve` reads the size and a floor that are gone |
| daraksha `origin/master` 33b37e7 | PickerDrawer, Leaf | 1 | right-to-left pages; a colour field in a sheet that now drags |
| gaggle `site-r-w6` 718052e1, `tranche-c` a5a50f3f | five in `src`, nine in prototypes | 4, and 7 in prototypes | `fitSheet` may go |
| Home Assistant `master` a5e39f9bc | `tiles/sheet.ts` | 0; its side sheet went on 29 December | LF-16; `ladderOf` adds the plate's height to the list's content (`:214`) |
| speedtest `glass-10.1` 4af04ba0 | ResultDetailSheet, DashboardMapControls | 1 | |
| parkway `npig/v3` cc8e18a | two drawers, the phone sheet, three dialogs | 2 | `useSheetGesture.ts` would block the scroller; `useOcclusion` hears no detent change |
| fourier, slides, invitation | none | 0 | |

Three lines the plan lists for `side` are not a Sheet's and don't change: atlas `Dock.vue:355` (a list), value.js
`ConsoleRail.vue:84` and fourier `PaperTocDrawer.vue:138-160` (Tooltips). gregg has sheets in built files only. The
wedding tracker's source is closed to this seat; the wedding desk has to read it.

## The witnesses, for part 2

From `witness/`, with the tree at the commit to be read. Each run opens one headless browser through the guard.

| command | cells | what they hold |
|---|---|---|
| `./build.sh <name> -` | | the page, from the tree as it stands |
| `guarded --timeout 45 -- node round3.mjs chromium --build=<name>` | 112 | round 2's six faults: keys, `scroll`, frames of both origins, the wheel, the ✕ of a side and a top sheet frame by frame, and what is animated between two stops (G-2). 75 in WebKit |
| `guarded --timeout 25 -- node round2.mjs chromium --build=<name>` | 77 | round 1's nine faults, in light, dark and Reduce Motion, with atlas's filter sheet from its own boxes and rules. 69 in WebKit |
| `guarded --timeout 25 -- node sheet.mjs chromium --build=<name>` | 102 | the rows of the table above, light and dark, 390 and 1440, touch and mouse, motion full and reduced (G-2, G-5), in reka's Dialog with its focus trap and scroll lock, live and modal |
| `guarded --exclusive webkit --timeout 15 -- node sheet.mjs webkit --build=<name>` | 93 | the same less the cells that need a real scrolling touch, which Playwright's WebKit can't send. There a finger is its events round a scripted scroll |
| `../witness-overlay/run.sh <name> <engine>` | 331 | overlay-1200's contract, on pages whose sheets say `side="end"` |
| `guarded ... -- node ../witness-overlay/tree.mjs <engine> --build=<name>` | 48 | row 0 |
| `guarded ... -- node look.mjs chromium --build=<name>` | 10 | stills. `readings/look/phone.png` sets the base beside the patch |

`./r3all.sh` and `./r3wk.sh` run the whole set as it was read here, Chromium and WebKit.

If part 2's dock changes `useDockExtent` or writes `--dock-reach-*`, run `lift` and `reach` first.

## For the landing, on a built package or a site

- `gate:exits`, all four parts, the release battery, `.published-roster` and `DESIGN.md`'s tables (this tree has no `dist/`).
- **A phone, by hand.** No engine here sends a real finger to WebKit. On an iPhone: a slow drag, a flick up and down, a
  flick past the last detent (the Safari fault before 27.3), a pull on a list at its top, a field with the
  keyboard up, a second finger resting on the page while the sheet is dragged, and a drag that begins in a frame of another origin
  and is held still half-way (in Safari before 26.2, which has no `scrollend`, the sheet may take that for a rest).
- atlas built on the package: the filters and a detail at 390, with `at-rest.ts` as its letter has it.
- keyframes.js built on it: the landscape rail, the one sheet with detents on a side edge.
- Home Assistant's kit: a sheet in a card's shadow root, held open while an act is in flight.
- daraksha at 390: the picker pulled down from its head and from the frame, and its field dragged.
- parkway: the phone sheet with `useSheetGesture` gone, and the map's refit at each detent.
- sci-report at 390: the place sheet, and its lower button under a finger.
