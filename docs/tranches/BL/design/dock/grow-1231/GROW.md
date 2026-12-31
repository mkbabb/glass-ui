**10:47, 31 December 2026: `ready/index.html` and `ready/new-dock/index.html` are rebuilt with his three faults cured; he can look again.**

Written 2026-12-31 10:49 EST, build seat, claude-opus-5-6. Paths are under this folder; `trees/warm/src/components/_shared/overlay/grow.ts` is `grow.ts` here.

**Gate 1, for the session that waits for it: nested windows are dropped, in both engines.** Playwright's WebKit drew the plate's edge as a square past the round glass, from the first frame to rest (`shots/film/webkit-before-desk-dark-3-2open-small.png`), and Chromium cuts a blur by a window's sides and not by its corners (`gates/cut-chromium.log`: 11 px past the box). The piece is one `clip-path` in every engine. The test with the page's thread held was not run: a `clip-path` is drawn on that thread, so it stops with it. In Safari the growth is therefore 60 frames a second at most, and a page busy at that moment makes it wait. A site with uneven corners gets one even corner.

## His three faults: what they were

| He saw | Cause | Cure |
|---|---|---|
| The shape is lost as it grows | WebKit: the square edge above. The new dock: its glass is cut to an outline and has no `border-radius`, so the plate read a corner of 0 and began as a square (`shots/film/`, the film of 10:14). Both docks: the corner stayed at 28 or 30 px while the box grew, so a circle turned into a box | One cut for fill, blur, edge, words and the button's picture. A dock's end counts as round whatever its glass says (`lenderOf`). The corner follows the box: a circle stays a circle until it is about 100 px, then the corner comes down from 65 px to 30 (`SWELL`, `cut`) |
| The dock flashes | The plate's glass had a rung's own ease on its colour, so its first frame was the menu's dark glass and not the dock's: 23 to 15 of 255 in one frame, and back at the close (`gates/ink.log`: 0.72 where 0.14 was written). The seat's fill went out in the same frame. A trigger outside a dock would also have faded back in from nothing | No ease on that glass (`grow.css`). The button's picture carries its fill, on the element or on its `::before` (`picture`). The dock is back in one frame (`lend`) |
| The open panel is not rounded off | The same two causes, at rest: the square edge in WebKit, 16 px in the new dock | 30 px on all four corners in both docks. The rows are capsules 8 px in from it |

**One more, found on the way:** a `DropdownMenu` that grows lies on its own trigger, so letting go of the press picked its first command and closed it (`click:item`, `pointerup:item` in `gates/menu.log`). That release is now dropped until a press begins on the plate (`GrowPlate.vue`, `drop`); a menu opens and stays by finger and by mouse, and a pick still closes it.

## What was read, after the cures

Films are every frame the browser paints, springs three times slower (`node tools/film.mjs`); the sheets are in `shots/film/`. The build in `ready/` is one edit later than the last films: `drop`'s press flag moved into a function, for `vue-tsc`.

| | Chromium, GPU lane | Playwright's WebKit |
|---|---|---|
| Today's dock, dark, 760 wide: open, close, turned round | round in every frame; glass in every frame (`gates/film-read.log`) | round by eye at rest and in flight; about 20 frames a second is all its screencast gives |
| The new dock, dark, 760 wide | the same | the same |
| Phone, 390 | dark and white, before the last two cures | white, before the last two cures |

- **Hand-over** (`gates/hand.log`): the dock before and after a whole trip is the same picture, 0 pixels changed. Between the dock and the plate's first frame up to 5, 6 and 11 of 255 differ, in 124 to 204 pixels of 30,976. DESIGN.md asked for 2: **not met**. The plate's blur reads what lies past the dock's edge and the dock's does not, so it shows where a word or a picture stands within about 16 px of the dock. The page keeps its text clear and fades the brick.
- **The box** (`gates/box.log`): within 0.29 px of the law's at 844 and 900 tall, 1.23 px at 667, where 0.75 was asked: **not met at 667**. The shared corner moves 0. Words move or change size by 0. It lands at frame 16, 267 ms. A press at 50, 100 or 150 ms turns it round from where it is.
- **Work** (`gates/trace.log`, three runs, phone width): no layout after the first frames. Opening costs 12 to 14 ms of style and 7 to 9 ms of paint over the whole move; today's way costs 8 to 10 and 2. DESIGN.md's gate 5, no style or paint on the page's thread, is **given up** with the windows.
- **Places** (`gates/places.log`, read before the menu's cure): four corners, both directions, twice the text, a 320 px tall window: frame 0 is the button's box, a corner is shared to the pixel, never past the window. From a bottom corner this page's close is at the panel's top, away from the button.
- **Access** (`gates/access.log`, before the flash cure): keys, focus in and back, names, role, Tab kept inside, Escape and a press outside are the same with `grow` and without. Reduce Motion is a crossfade in place; forced colours keep the edge.
- **Code:** 8 tests of the piece and 55 with Popover's and the menu's pass (`gates/unit.log`). `vue-tsc` names two lines, both in `FourierField.smoke.test.ts`, which imports the built package that this copy lacks. The new dock's copy was built, not type-checked or tested.

## Patches

`grow-1150.patch` applies to release/11.5.0's head at 4da7093f5 and to it with the warm lane's rows. `grow-dock.patch` applies to the new dock. The four files of the piece are the same bytes in both, and no dock file changes (`tools/mkpatch.sh`). `grow-1150-changelog.patch` holds the release notes. New names: `grow` on `Popover` and `DropdownMenu`; `playSpring` also takes `clip-path` and a `tolerance`. `rotate` was ruled in and is not there: the bars and the close cross without a turn.

## Choices

- The brick stands beside the dock. The page's own switch draws it inside; there the button grows alone from its seat, and that was not filmed.
- Theme row A, three small pages. B, the strip, is on the same switch.

## Not read

The iOS simulator with a finger, the on-screen keyboard over the search, a frame's time in Safari, gate 10 (gaggle's popup on this piece), and the whole suite. HOUSE-FIRST.md leaves the suite and second engines to the assembled 11.5.0.
