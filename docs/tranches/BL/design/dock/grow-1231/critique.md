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

## Round 2 (after the build of 13:08, patches of 13:38; 2026-12-31 14:04 EST, the critic, claude-opus-5-6): holds after fixes

Read on `ready/index.html`, `ready/new-dock/index.html` and `ready/sunday/index.html` of 13:08, copied to `critic/r2/page/`; scripts, logs and sheets are in `critic/r2/`. All five blocks of round 1 are cured. One new fault is large, and he would meet it on his first press of the theme row.

### Blocks

1. **A theme pressed in the open panel leaves the plate in the old theme.** In both docks, from Dark to White, White to Dark and Paper to Dark, the page, the words and the rows change and the glass, its wash and its edge do not: dark words on dark brown, or cream words on white, where the list can't be read (`critic/r2/t1.png`, `critic/r2/theme.mjs`: the glass's colour is the same string before and after the press, and right once the panel is closed and opened again). Then the way back carries a dark disc over the white page to where the light dock comes up (`critic/r2/x1.png`, first two): the flash he named. SUNDAY.md's own component does it as soon as `grow` works (`critic/r2/s1.png`, third and fourth; on published 11.4.2 it changes as it should, first and second). Cause: `dress()` in `grow.ts` writes the lender's and the plate's colours as inline styles once, at the first open. Cure: read them again when the theme turns (or, once landed, let the sheet give them), at rest and in flight, and again before the way back. Film the theme row being pressed, and the close after it, in both docks and both engines.
2. **Forced colours: no edge while the plate moves.** At 80 ms the plate is a white sheet with no line over a white page; the line comes only once it has landed (`critic/r2/x5.png`, `critic/r2/x1.png` third to fifth). In flight `.grow-edge[data-cut]` draws the line as a background, which forced colours paint as the page's ground; `grow.css` sets only `color` there. GROW.md says "forced colours keep the edge" and DESIGN.md "a 1 px edge in every frame"; `gates/access.log` read the edge's opacity, not its paint. A background of `CanvasText` with `forced-color-adjust: none` on the edge is the likely cure.
3. **The fixed 1.2 s hold is still there**, reported at 11:39 above and not named in GROW.md. On the page's own switch, "A fifth", the plate is taken away at 1.21 to 1.22 s with about 5 px still to go each way, and the dock takes its place in one step, in both docks (`critic/r2/extra.mjs`). `grow.css`, `.grow-surface[data-state="closed"]`: multiply by `var(--motion-tempo, 1)`, and end the trip if the plate leaves early.

### Holds

- **His three faults, with the theme left alone.** Round in every frame over dots, out, back and turned round: 0 of 1,290 Chromium frames flagged (both docks, 390, panel and menu, White and dark, full speed and, on today's dock, a fifth; SUNDAY.md's page on 11.4.2 among them). WebKit, five films, springs three or five times slower: 0 flagged but two, in which the whole picture, page and dock together, stands 51 px to the right (`critic/r2/w3.png`). They are read as the recorder's; no other film has it.
- **The flash.** Dark, 1440, brick's fade off: the red block reads 74 at 100 px from the dock in every frame it is covered, out and back, but one of 81 as the edge passes; 73 on the new dock; Paper 228 of green (`critic/r2/red.py`). WebKit 66 (`webkit-today-1440-dark-blocks-1`).
- **The seat.** No step over 3 of 255 at the hand-over in Chromium, both docks at 1440 with the mouse; WebKit, today's dock, 6, over 50 ms (`critic/r2/seat.py`).
- **A second press on a growing menu** runs nothing: 0 of 16, and a row still picks (`critic/r2/menu.log`). A growing menu on a phone is round in WebKit too, which GROW.md lists as not read (`critic/r2/w1.png`).
- **SUNDAY.md on published 11.4.2**, from the file's three blocks in a site of mine: dock 60 by 60, panel 16 16 374 828 and 1066 16 1424 828, the close within 1 px of the bars, the theme and the search work, focus goes in and back, no console line (`critic/r2/sites.mjs`). Over 11.5.0 with the patch the same markup grows, and `menu-1142.css` stands down as the file says.
- **Two docks on one page:** pressing the second while the first is open closes one and opens the other; one plate, one dock lent, focus right (both versions).
- **Patches**, applied to clean trees with no fuzz: `grow-1150.patch` on 5b473187d and on 4da7093f5, `grow-1150-changelog.patch` on 5b473187d, `grow-dock.patch` on lens/trees/arm. `grow-dock.patch` also applies to release/12.0.0-dock in a dry run. Not type-checked by me.
- **Broken on purpose** (`critic/r2/break.log`, `extra.mjs`): resized open, in flight and while closing; a phone turned; scrolled in flight; a dock scrolled off; Escape at 70 ms by keys alone; Reduce Motion; a window cut to 508 px as a keyboard would, where the field stays at 76 px and the foot comes up to 492. Each trip back ends with one dock, no plate and focus on Menu.

### Not blocking

- Typing in the search takes the panel from 828 to 322 px in one frame, on 11.4.2 and with `grow` alike (`critic/r2/s1.png`). It is a step in the size of an open panel, for the family's lane.
- On the new dock's page in forced colours the chosen theme's name is a white block (`critic/r2/x1.png`, fifth).
- "In the dock" still shows the dock's glass and a red line past the panel (`critic/r2/x4.png`); the page says there that the button grows by itself.

### Not read

A real on-screen keyboard and a finger (no simulator run), a frame's time in Safari, block 1 in WebKit, a trigger with words, gaggle's popup on this piece. The films over dots were deleted after reading; `node film.mjs today,390,white,noise,1` in `critic/r2` makes one again.

## Round 3 (after the build of 14:27; 2026-12-31 14:41 EST, the critic, claude-opus-5-6): clean

Read on `ready/index.html` and `ready/new-dock/index.html` of 14:27, copied to `critic/r3/page/`; scripts, logs and sheets are in `critic/r3/`. The three blocks of round 2 are cured and nothing new blocks.

### The three blocks of round 2

1. **A theme pressed in the open panel.** The glass, wash, line and ink after the press are the strings a panel opened in that theme has, six cases of six (`extra.log`). Filmed, the press and the close after it: Chromium, both docks, 1440 (`t1.png` to `t4.png`), a close 60 ms after the press (`e1.png`), a fifth of the speed (`e3.png`); WebKit, both docks (`w1.png` to `w3.png`). The way back carries the new colours and no dark disc is left on the white page. The same holds when a script turns the theme with every transition switched off, as VueUse does, under Reduce Motion, and after three presses in a row at 50 ms (`new3.log`).
2. **Forced colours.** A black line on the moving plate at 80 ms, both docks (`x1.png`, first and third). Chromium only.
3. **The hold.** At a fifth of the speed the plate goes at 1,381 ms, standing on the dock's box, both docks (`extra.log`).

### His three faults

- **Shape:** 0 of 2,217 Chromium frames flagged over dots (eight films: both docks, 390 and 1440, White, Paper and dark, panel and menu, full speed and a fifth), and 0 of 182 in WebKit (`readwk.py`, springs three times slower).
- **Flash:** dark, 1440, the brick hidden: the red block 100 px from the dock reads 74 of 255 on today's dock and 73 on the new one in every Chromium frame that covers it, out and back; WebKit 66 to 67 (`red.py`).
- **Corners at rest:** round, with the field, the rows and the theme row inside them, both docks.

### Holds

- **Patches,** no fuzz: `grow-1150.patch` and its changelog patch on v11.5.0, release/11.5.0 at 5fd06aea8 and release/11.6.0 at 4d0f2257a; `grow-dock.patch` on release/12.0.0-dock at a558b6453. On 11.6.0 with the patch `vue-tsc -p tsconfig.src.json` reports nothing, and 453 tests pass (popover, menu, dock, shared, motion). One file, `classNames.test.ts`, could not start, because my copy lacked `.published-roster`. The new dock's patch was not type-checked.
- **SUNDAY.md:** its three code blocks are the same bytes I built in round 2. On 11.4.2 the boxes, theme, search, two docks and focus are as the file says, 0 of 155 frames flagged. Over 11.6.0 with the patch the same markup grows, 0 of 152, and a theme pressed in it changes the glass (`sites.log`, `e2.png`).
- **Broken on purpose** (`break.log`, `extra.log`): quick presses, resizes, a turn of the phone, small windows, a scroll, a dock scrolled off, three more corners both ways, Escape at 70 ms, a window cut to 508 px, Reduce Motion. Each ends with one dock, no plate and focus on Menu.
- **A second press on a growing menu** runs nothing, 0 of 16, and a row still picks (`menu.log`).

### Not blocking

- From a light theme to Dark the words turn light at once and the glass follows over 180 ms, so for one or two frames the panel looks empty (`e1.png`, 237 ms; `w3.png`, 196 ms). GROW.md says "hard to read". Easing the words' colour with the glass would close it.
- Today's dark dock is weak glass. Over a light, busy ground its disc turns from grey to near black in the first moving frame (`p1.png`, 267 and 282 ms). GROW.md gives this for his dark page only, 25 to 18; say it for a light picture too.
- 11.5.0 is tagged without the growing (v11.5.0 at d049dc7f2), so it goes in the release after. The patch applies there.
- With a tap in forced colours a grey square stands behind the bars for about 100 ms (`x2.png`). I take it for Chromium's own tap mark; I did not check it without `grow`.
- On the new dock's page in forced colours the chosen theme's name is still a white block, as GROW.md says.

### Not read

A phone's Safari, a real finger or on-screen keyboard, a frame's time in Safari, forced colours in WebKit, a trigger with words. The films over dots and the patched tree were deleted after reading.
