# A long Select in an embedded figure

Build seat, round 2, 2026-12-31 01:38 (round 1 was 2026-12-30 22:30). F-1 of `/school-grades` (`RC13-FRAMES.md:14`).

| Patch | Applies to | Holds |
|---|---|---|
| `frame-1150.patch` | release/11.5.0 at 4da7093f5 | the framed list; the page itself is unchanged |
| `frame-1200.patch` | release/12.0.0 at 5d01bf65a | the same change; its file differs |
| `short-list-1150.patch`, `short-list-1200.patch` | on top of the frame patch | INBOUND-SHORT-LIST.md: a short list that fits on neither side takes the sheet |

`witness/patches.sh` writes all four from `trees/` and runs `git apply --check --whitespace=error-all` for the frame patches: both exit 0. The short-list patches were laid over them on an archive of each head and gave the `short-` trees, file for file.

## Round 2: what the critic blocked

1. **A frame that grows under an open list.** Cause: the strip on the reader's screen was kept as a distance from the frame's foot, and the foot moved. `framedRoom.ts` now holds the strip's top and foot as places in the frame, and works out the padding from the present `innerHeight`, read again on each `resize` while a list is open. The critic's cell (85% of 844 px, 500 px down a 700 px frame that becomes 1,200 px) shows the whole list and the chosen option, above its trigger, at 0, 60 and 500 ms. So do a frame that grows with its trigger at 50%, and one that shrinks from 1,200 to 800 px. 18 cells, by finger and by keyboard, in `frame.mjs` ("grow", "shrink"). A frame that grew gives an open list no more room than it had: the strip is read again at the next opening.
2. **The article thrown 623 px in WebKit, in a frame of its own origin.** Cause: reka calls a plain `focus()` on the chosen row once the list is placed (`reka-ui/dist/Menu/utils.js:38`), and WebKit scrolled the article to a list still waiting below its trigger. The waiting list is now `visibility: hidden`, and a hidden row takes no focus, so that call does nothing. `framedRoom.ts` focuses the row itself, with `preventScroll`, once the list is in its place. 16 cells of the article's own origin are in `frame.mjs` ("own"): the article moves 0 px in each, in both engines. The head moved 1,293 px in the critic's 85% cells at 157 px (`critic/own-base-1150-webkit.log`).
3. **INBOUND-SHORT-LIST.md is built, as a patch of its own.** That note asks for a change on the page itself, and this seat's brief says nothing changes there. Two patches keep both: `frame-*.patch` alone leaves the page as it was, and `short-list-*.patch` adds the note's row. Whoever lands them can take the second or leave it. See "The short list" below.

Found on the way: with the focus moved later, a wide list in WebKit opened with its chosen option out of sight (7 of 74 cells, `readings/r2-old-wk-frame-1150.log`). reka's scroll buttons come and go one frame after the scroll and change the list's room. The row is now seated a second time after that frame, and the list shows then.

## What changed

Line numbers are the 11.5.0 patch's.

- **In a frame a long list opens at its trigger**, on the firm plate, and scrolls inside itself. `SelectContent.vue:113` gives the form: `sheet` on the page, `framed` where `window.self !== window.top`. That comparison is read as the list opens (`framedRoom.ts`, the watch) and never on a server.
- **No taller than 20rem** (`overlay-plate.css`, `[data-form="framed"]`). That is seven rows of 44 px and the list's own inset. It is 38% of an 844 px screen and 48% of a 667 px one, so the side with more room holds it whole for most triggers and some of the figure stays in sight round it.
- **It opens toward the reader's room.** One IntersectionObserver report on a box the size of the frame's window gives the strip on the reader's screen, across origins; what lies outside it is added to the collision padding, and the popper picks the side. The choice of side needs it: without a report the frame counts 1,200 px of room, and on the head a five-option list with its trigger at 85% shows 40% of itself (`readings/frame-base-1150-chromium.json`, "short 844 85%").
- **Every Select in a frame uses that report**, short or long, at any width. The same head fault stands at 1100 px: a 40-option list at 85% shows 17% of itself, and the chosen option is out of sight.
- **The chosen option is seated again** once the list has its height: reka scrolls to it before that. Only the list's scroller moves.
- **At least 96 px below the trigger**, a row and a half, when the trigger is at the last edge of the screen and the figure has no room above it.
- **No scroll buttons below 30rem in a frame**, as the sheet has none. In a list three rows tall they took two of the rows.

The report and the scroll buttons cost two or three frames, and the list is hidden until then. From the key to the first painted frame, middle of the 12 keyboard cells: Chromium 37 ms on the head, 63 ms with the patch; WebKit 53 and 84 ms.

On the page itself no report is asked for and no attribute is written.

## Readings

`witness/frame.mjs`: an article on one origin holding a 390 px wide, 1,200 px tall frame of another. Two trigger places in the figure (157 and 700 px from its top), at 20, 50 and 85% of 844 and 667 px, by finger and by keyboard, 13 options with the last chosen. Then the fifth chosen, five options, 40 options at 1100 px, and a close turned round. A cell passes when the whole list and the chosen option are on the screen, the list is 4 px from its trigger, it keeps one side from its first painted frame, the article has not moved, and an option can be chosen.

| | head (round 1's cells) | with the patch |
|---|---|---|
| 11.5.0, Chromium | 3 of 43 | 77 of 77 |
| 11.5.0, Playwright WebKit | 3 of 34 | 74 of 74 |
| 12.0.0, Chromium | 3 of 34 | 77 of 77 |

- The head's three are the short list at 20 and 50% and the wide list at 20%, where the list had room below. The head was not read again with this round's cells; the critic's readings of it are in `critic/base-resize.log` and `critic/own-base-1150-webkit.log`.
- 77 is round 1's 43 cells with the 18 of a changing frame and the 16 of the article's own origin. The logs are `readings/r2-*.log`. 12.0.0 was not read in WebKit.
- WebKit has no swipe cells: Playwright gives it no touch drag.
- **A swipe that starts on the list** scrolls the list by 92 to 109 px and the article by 0 (Chromium).
- **The smallest list**: trigger at 85% of 844 px, 20 px from the figure's top. 77 px, all on the screen, the chosen option in it. With the trigger at 95% and 0 to 60 px from the figure's top, 11% of the list is on the screen and none of the chosen option (the critic's reading, `critique.md`): the figure has no room above it. The article scrolls with the list open.
- **The page itself** (`witness/page.mjs`), frame patch alone: 24 cells, 390, 350 and 1100 px, 5 and 13 options, two places, light and dark, every element's computed style. 24 of 24 pictures are the same bytes and 24 of 24 have the same styles, on 11.5.0 and on 12.0.0 (`readings/r2-page-cure-1150.log`, `r2-page-cure-1200.log`).
- **Units**: `framed-list.test.ts`, 12 cells: the frame, the page, the moved foot, the focus, and a close that comes before the report. `tests/components/select` passes 45 of 45 with the frame patch and 50 of 50 with both, on each version. `vue-tsc` on the source is clean on all four trees. The overlay, styles and gates suites were run in round 1 only.

Pictures, head at the left and patch at the right, Chromium, 390 by 844: `pictures/trigger-at-20-percent.png`, `trigger-at-50-percent.png`, `trigger-at-85-percent.png`. `short-list-at-50-percent.png` and `short-list-at-70-percent.png` are the short list, seven options and four.

Not run: the iOS simulator, a phone, and the grades figure itself.

## The other parts in the same frame: rows for 12.0.0

`witness/parts.mjs` on 12.0.0's head, Chromium, 390 by 844, by finger, the trigger 157 px from the figure's top. The share of the part on the reader's screen:

| Part | 20% | 50% | 85% | Seated by | Row |
|---|---|---|---|---|---|
| Dialog | all | 50% | 0 | the middle of the frame's window | Centre it in the strip the reader sees |
| Sheet, bottom | 5% | 0 | 0 | the frame's foot | Stand it at the foot of that strip; its height is a share of `100dvh`, the frame's |
| CommandDialog | all | 83% | 19% | a fixed top in the frame | Hang it from the top of that strip |
| DropdownMenu, 13 rows | all | 67% | 17% | its trigger, with the frame's room | The Select's report, through the shared placement (`_shared/overlay/placement.ts:22`, `DropdownMenuContent.vue:63`) |
| Popover | all | all | 27% | the same | the same |
| A dock at the foot (the site's own `position: fixed`) | 0 | 0 | 0 | the frame's foot | glass does not seat it; the docs should say a dock in a tall frame goes in the figure's flow |
| Toast | 0 | 0 | 0 | the frame's foot (`Toaster.vue:75`) | Show it in the strip, or by the control that caused it |

The menu and Popover were not in the brief's list; they have the fault too. All of them can read `framedRoom.ts`; it moves to `_shared/overlay/` when a second part does. The strip moves as the article scrolls, so a Dialog, a Sheet and a Toast need the report kept up while they are open, which a list does not.

## The short list (`short-list-*.patch`)

Below 30rem, on the page itself:

- A list of seven options or fewer opens on the side of its trigger that holds the whole of it, below first. Where neither does, it is the sheet. `SelectContent.vue` measures the list as it is put in the page, before a frame is drawn, and holds the answer through the exit; a list opened again on its way out keeps the form it wears.
- That sheet stands at the foot of the screen and can cover its trigger, since no place clear of the trigger held the list. The field's name is over the options. A long list's sheet still stands clear.
- Before reka measures, the list had no width bound, so its rows were laid out on one line each, and the side was chosen by a height it did not keep. `overlay-plate.css` gives a phone's list its final width from the start. Without that rule a seven-option list at 50% of 844 px showed five (`readings/r2-old-wk-short-1150.log`).
- In a frame there is no sheet: a short list opens at its trigger on the side with more room, and scrolls. That was not read with options that wrap: `frame.mjs` has a list of five one-line options, and its swipe cells use the long list.

`witness/short.mjs`: four and seven options of one, two and three lines, the trigger at 20, 50 and 85% of 844 and 667 px, by finger and by keyboard, closed and turned round. Four more cells have four options at 70% of 844 px and 60% of 667 px, where the whole list fits above alone: the place of the fault on the map of `/school-grades`. There the head shows two or three of the four, below, and the patch shows four, above (`readings/r2-wrap-*.log`). A cell passes when every option is in sight, the list has one form and one side in all its frames, and an option can be chosen.

| | head | with both patches |
|---|---|---|
| 11.5.0, Chromium | 20 of 28 | 28 of 28 |
| 11.5.0, Playwright WebKit | not run | 28 of 28 |
| 12.0.0, Chromium | not run | 28 of 28 |

A list whose options take one line each opens as it did: `page.mjs` gives 24 of 24 pictures the same with both patches on 11.5.0. In the 16 phone cells one custom property, `--overlay-inline-cap`, has the same value written with other white space, so the styles read 8 of 24 the same (`readings/r2-page-short-1150.log`). `short-list-fit.test.ts` has five cells.

## To read it again

`trees/` (ignored by git) holds `base-`, `cure-` and `short-` copies of both heads and the built pages; `short-` is `cure-` with the short-list patch. `node witness/build.mjs cure-1150`, then `node witness/frame.mjs cure-1150 [webkit]`, `node witness/page.mjs base-1150 cure-1150`, `node witness/short.mjs short-1150 [webkit]`; the parts page is `APP=parts node witness/build.mjs base-1200`, then `node witness/parts.mjs base-1200-parts`. All through the guard. `chain*.sh`, `wk*.sh` and `r2-*.sh` are the runs as they were made.
