# The growing: what the reviews found

## Before the next verdict: the owner's flash is still in the film (2026-12-31 09:44, from the orchestrator)

I read your films of 09:28 and 09:3x (`film/chromium-now-*`, `film/webkit-now-*`). The shape holds in both engines: round in every frame, and no square line at rest. **The flare is not cured**: in dark, the brick still lights up red through the plate in the first frames of the way out and all through the way back. `OWNER-0740.md` now has a section FILMED (08:47), which the build seat had not opened by 09:46: item 2 is the flare and its cure to try first, item 3 the new dock's page, which is SQUARE and flares. **Both block.** A light brick over White or Paper is to be read too.

## Read again on the films of 10:45 to 10:48 (2026-12-31 11:24, from the orchestrator)

The new dock's page is right in both engines: round in every frame, and the brick stays dull. On today's dock the way out is right too. **One thing is left of his flash: on today's dock, dark, the way back still lights the brick up red inside the plate** (`film/chromium-now-desk-dark-3` and `film/webkit-now-desk-dark-3`, the 3close frames about two thirds through), where the new dock's stronger glass hides it. The cure to try first is in OWNER-0740.md, FILMED 2: the wash stays whole until the plate is within about two dock-heights of the dock. It blocks.

Seen beside it: on the new dock's page the three theme pages are drawn as narrow tall pills with the picture cut, not as pages (its base lacks the cell shape's cure). Say whether 12.0.0-dock.1's own ToggleGroup does that.

## Round 1 (2026-12-31 11:33 EST, the critic, claude-opus-5-6): holds after fixes

Read on the pages of 10:47 (`ready/index.html`, `ready/new-dock/index.html`) and 10:02 (`ready/sunday/index.html`), copied to `critic/page/`. Films are of every painted frame at full speed in Chromium's GPU lane, and a third of the speed in Playwright's WebKit (about 20 frames a second is all it films). Scripts, films and sheets are in `critic/`.

### His three faults

| Fault | Today's dock | The new dock |
|---|---|---|
| The shape | cured: round in every frame, out, back and turned round twice, both engines, 390 and 1440, dark and White (`critic/read.py`, 0 of 1,109 Chromium frames flagged; `critic/readwk.log`, 0 of 328 in WebKit) | the same |
| The flash | **not cured** (1 and 2) | the flare is gone; **a disc blinks** (2) |
| The open panel's corners | the plate is cured | the plate is cured; **what it holds is square and broken** (4) |

### Blocks

1. **Today's dock still flares in dark.** A red block beside the dock, read through the plate 100 px left of it: on the way out 128, 119, 97, 86, 75, then 73 at rest; on the way back 74, 82, 96, 120, 135, 148, 162 of 255, then the bare block (`critic/red.py`, film `chromium-today-1440-dark-blocks-1`; `critic/s3.png`). WebKit shows the same: 121 then 70 out, 74 then 147 back (`critic/w3.png`). On the page itself the brick's own fade hides the way back in Chromium, and the way out still opens with a lit red patch (`critic/p-today.png`, frames 015 to 018). Any other strong colour under a panel has no such fade. The cause is `firms(q)` in `grow.ts`: the wash comes up over the first 40 % of the trip and leaves over the last 40 %. The new dock, with a denser plate, holds 73 in every frame. OWNER-0740.md item 2 has the cure to try: whole wash until the cut is within two dock-heights of the dock. Read it with the brick's fade off.
2. **The seat blinks at the end of the way back, in both docks and both engines.** The picture of the button carries another fill than the button has when it is back.
   - New dock, 390, no pointer over it: a lighter disc comes up behind the bars, 44 to 62 of 255, stands for about 360 ms, and goes in one frame (`critic/seat.py`; `critic/w6.png`, frames 012 to 016).
   - Today's dock, 1440, the mouse on the button: the disc is missing all the way back and jumps in at the end, 26 to 41 in one frame (`critic/s5.png`, frames 071 and 072).
   - Likely cause: `[data-lent] & *` in `grow.css` stops the eases of elements and not of a `::before`, so `picture()` copies the open button's fill on its way out; and a lent button is not under the mouse. `gates/hand.log` compares the dock before and after a whole trip and the held last frame, on a phone, without the mouse, on today's dock; it can't see either.
3. **A second press on a growing `DropdownMenu` runs its first command.** The first row lies on the button. A press at 60, 120, 250 or 900 ms after the first, by finger or by mouse, in both docks, clicks "Copy a link" and closes the menu: 16 of 16. Without `grow` it is 0 of 8 and the menu only closes (`critic/menu.mjs`, `critic/menu.log`). The Popover is safe because its close lies there. If that row were Delete, a double tap would delete. `drop` in `GrowPlate.vue` stands down as soon as a press begins on the plate, which is this press. A press on the trigger's box while the plate is still moving has to turn it round; at rest a menu needs something other than a command on that spot, or a rule that the design states.
4. **The new dock's page is still the broken one inside.** The field and the chosen theme have near-square corners, and each theme page is a cropped sliver beside its name with no "Aa" (`critic/s9.png`, second and third; `critic/w4.png`). OWNER-0740.md item 3 named this ("its items and field are square too"). That tree has no `shape="cell"`. GROW.md's first line tells him to look at this page again with "his three faults cured", and does not mention it. Give the page the family's corners and a theme row its tree can draw, or do not put it before him.
5. **SUNDAY.md's theme row does not work on 11.4.2.** It says to write `shape="cell"`. Published 11.4.2 has no such value (`git grep "'cell'\|\"cell\"" v11.4.2 -- src/components/toggle-group` finds nothing; it came in 11.5.0). Its own page, `ready/sunday/index.html`, shows the same slivers (`critic/s9.png`, fourth), and the file calls it drawn there. Write a row that 11.4.2 draws, and film it. In the same file: the close button in the markup has no corner of its own, so on 11.4.2 its ground is a square tile under a hand or a focus (`critic/s10.png`); the 44 px and the round corner live in `.seat-close` on the build's page and not in SUNDAY.md.

### Holds

- SUNDAY.md's dock and panel, written from the file alone on published 11.4.2 (`critic/site/`): dock 60 by 60, panel 16 16 374 828, the close within 1 px of the bars, no `grow` attribute, no console line, focus in and back, one glass, round in 152 of 152 frames (`critic/site.log`). In Chromium; the build's own Sunday page is round in WebKit as well. The import paths are not in the file; they cost a reader a look.
- Patches with no fuzz: `grow-1150.patch` on 4da7093f5 and on release/11.5.0 as it stands at f56e7e1bf, 64 commits later; `grow-1150-changelog.patch` on f56e7e1bf (it follows the warm rows, so it fails on 4da7093f5, as `mkpatch.sh` says); `grow-dock.patch` on lens/trees/arm. Applied, not type-checked there.
- Broken on purpose, both docks unless said (`critic/break.log`): eight quick presses, a resize while open, in flight and while closing, a phone turned while open (today's), windows of 320 by 240, 240 by 420 and 390 by 180 (today's), the page scrolled in flight, a dock scrolled off the page (the plate goes with it), four corners in both directions, Reduce Motion (a crossfade in 150 ms). Each ends with one dock, no plate, nothing lent and focus on Menu.

### Not blocking

- A trigger among others, or beside the brick in the dock: the plate comes up from nothing over the page's words, so for about 50 ms two texts are read through each other; the X lies 8 to 13 px from the bars; the dock's glass stands out past the panel, with a red line of the brick (`critic/s7.png`, `critic/s8.png`). The page's switch "In the dock" shows him this. Say it beside the switch or take the switch away.
- In the first painted frame on today's dock the glass darkens and the X shows while the box has not moved yet (138 to 103 over dots, `critic/s1.png`, 014): the fades run ahead of the `clip-path` for a frame.
- The box looks landed about 350 ms before the dock is handed back (`critic/seat.py`, 1574 to 1933 ms), which is what makes 2 visible.
- DESIGN.md's gates 3 and 5 stay unmet, as GROW.md says.

### Not read

The keyboard over the search (no simulator run), two such docks on one page, forced colours, a frame's time in Safari, Paper in WebKit.

The Chromium films over dots (with the copied package, about 0.47 GB) were deleted after reading; `node critic/film.mjs today,1440,dark,noise,1` makes one again. `critic/site/node_modules` was a copy of `sunday/node_modules`.

## From the family's last review (2026-12-31 11:39, from the orchestrator)

`grow.css`'s hold for a closing plate is a fixed 1.2 s, while the trip back follows `--motion-tempo`: at a fifth of the speed the plate is taken away before the trip ends and `gone()` never runs (`design/grow-family/critic/r2/run.log`). `GrowPlate.vue:51` stands on the same hold. Multiply it by `var(--motion-tempo, 1)` and end the trip when the plate leaves early.
