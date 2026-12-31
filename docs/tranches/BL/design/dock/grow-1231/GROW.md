**14:29, 31 December 2026: `ready/index.html` and `ready/new-dock/index.html` are rebuilt. A theme pressed in the open panel now changes its glass too, in both docks and both engines, and the way back after it carries the new colours. The shape holds and the dock does not flash, as before. The new dock's corners inside the panel are this page's own values until the 11.5.0 corners reach that tree. He can look again.**

Written 2026-12-31 14:29 EST, build seat, claude-opus-5-6, round 3; what round 2 read is kept below and marked so. Paths are under this folder; `grow.ts`, `GrowPlate.vue` and `grow.css` are the piece, in `trees/warm/src`. The critic's readings are in `critique.md`; its scripts of round 2 ran again from `round3/`.

**Gate 1, for the session that waits for it: nested windows are dropped, in both engines.** Playwright's WebKit drew the plate's edge as a square past the round glass (`shots/film/webkit-before-desk-dark-3-2open-small.png`), and Chromium cuts a blur by a window's sides and not by its corners (`gates/cut-chromium.log`: 11 px past the box). The piece is one `clip-path` in every engine, drawn on the page's thread: 60 frames a second at most in Safari, and a page busy at that moment makes it wait. A site with uneven corners gets one even corner.

## The three blocks of round 2

| The critic saw | Cause | Cure | Read again |
|---|---|---|---|
| A theme pressed in the open panel leaves the plate in the old theme, and the way back carries it over the new page | `dress()` wrote the dock's and the plate's colours inline once, at the first open | Both are read from their own sheets again whenever either changes, and before the way back. An unseen element (`.grow-tell`) wears the plate's sheet, and the dock's hidden glass wears its own; a 1 ms transition on each says when it turns (`transitionrun`), however the site turns it. At rest the glass crosses to the new theme in 180 ms; in flight the trip goes on from what is drawn, in the new colours (`turned`, `again` in `grow.ts`). The look the button had under the mouse is dropped, since it was the old theme's | In each of six cases (three turns, both docks) the glass, wash and line are the strings a panel opened in that theme has (`round3/theme.log`). Filmed, press and close: Chromium `round3/f2.png`, `f3.png`, `f4.png`, with a close 60 ms after the press in `f4.png`; WebKit `round3/f7.png`, `f8.png`. Turned in flight, out and back: `round3/cures.log`, `f1.png`. SUNDAY.md's own component over the patched tree, a command that turns the theme as its menu closes, and Reduce Motion: `round3/f6.png` |
| Forced colours: no edge while the plate moves | The moving line is a background, which forced colours paint as the page's | `forced-color-adjust: none` on the edge, with `CanvasText` (`grow.css`) | From pictures in flight, out and back, both docks: a black line on the sides sampled (`round3/f1.png`, `round3/shots/chromium-forced-*.png`) |
| The closing plate's hold is a fixed 1.2 s | It did not follow `--motion-tempo` | `calc(1.2s * max(1, var(--motion-tempo, 1)))`: a slow page holds longer, and a fast one keeps 1.2 s because the fade in place does not follow the speed. A plate taken away early hands the button back as its picture was drawn (`end`) | At a fifth of the speed the trip ends by itself at about 1.37 s on the dock's box, 0 px to go, in both docks; at five times the speed too (`round3/cures.log`). Taken away early: one dock, nothing lent, focus on Menu (`round3/more.log`) |

**Found on the way:** after a theme turn WebKit drew the plate's line one frame late as the way back began, 3 or 4 trips in 4. The cause was this round's own crossfade of the edge's opacity; the edge now crosses by its colour alone. 0 of 8 after, both docks (`round3/edgew.log`; a frame of 245 or more at the side is no line).

**While the theme crosses** the words change at once and the glass over 180 ms, so for about four frames the list is hard to read (`round3/f2.png`, 221 to 244 ms). Glass's other floating plates ease their ground over `--duration-fast` as well (`styles/glass/ladder.css`, `.glass-floating`).

**Run again after the first two edits, before the edge's last one:** quick presses, resizes, small windows, corners, a scroll and Reduce Motion (`round3/break.log`), and the second press on a menu, 0 of 16 commands run (`round3/menu.log`). The films over dots and the red block were not run again.

## The five blocks of round 1, as read in round 2

| The critic saw | Cause | Cure | Read again |
|---|---|---|---|
| Today's dock lights a red block up through the plate: 128 falling to 73 out, 74 rising to 162 back | The glass was at the dock's weak strength for 40 % of the trip each way | The wash is whole once the cut stands one dock-height past the dock, and leaves over the last 60 px (`whole` in `grow.ts`). Glass that no dock lends does the same | Brick's fade off, dark: 74 in every Chromium frame that covers the spot, out and back; 40 px from the dock, 69, then 81 and 85 in the last two frames before the edge passes it. Paper holds 228 of green, its value at rest, the same way. WebKit 70 and 70 (`round2/red.py`, `round2/a1.png`, `round2/w1.png`) |
| The seat blinks at the end of the way back | The picture copied the open button's fill from a `::before` still in its ease, and a button under the plate is not under the mouse | No ease on a lent button's `::before` (`grow.css`). The picture wears the button's look under the mouse that pressed it while that mouse rests there (`follow`), and the button goes on from its picture in 120 ms (`greet`). The trip ends as the box lands, not 280 ms later (`travel`) | No step over 3 of 255 at the hand-over in four Chromium films, both docks, with and without a mouse (`round2/seat.py`) ; WebKit, both docks at 1440 with the mouse and the new one at 390, eases with none (one frame is 48 ms there, the largest change 5) |
| A second press on a growing menu runs its first command, 16 of 16 | The first row lay on the button, and the guard stood down as a press began | In flight, a press on the button's box turns the plate round. At rest a menu keeps a line there with its name and a close (`GrowPlate.vue`, `head`; the rule is in DESIGN.md, "Role and keys") | 0 of 16, and a row still picks (`round2/menu.log`) |
| The new dock's page is square and broken inside | That tree was cut before the family's corners and has no `shape="cell"` | The page gives it the family's corner values (`page/page.css`) and a theme row that needs no `shape` (`page/panel.css`). This is the page's doing: the tree gets those corners when the warm rows land on it, not from `grow-dock.patch` | field, chosen theme and the three pages are whole and round (`round2/a2.png`) |
| SUNDAY.md's theme row and close are not drawn by 11.4.2 | It named a value 11.4.2 lacks, and left the close's rule out | The file is now a whole component, and the page that was read is built from the file itself (`tools/sunday-md.py`) | `round2/w3.png`, `gates/sunday-md.log` |

**Found on the way**

- **On a phone a growing menu had a square of glass behind its round corners**, in both docks: the thicker plate a dock's menu wears under 480 px was set on the outer box. It is set on the glass now (`DropdownMenuContent.vue`, `data-plate`; before `round2/a4.png`, after `round2/a3.png`). The critic's round had not listed it.
- `size="icon"` on the close was retired before 11.4.2; `vue-tsc` refuses it. SUNDAY.md and the pages say `icon-only`.
- The close was 44 by 50 px on a phone, an oval: glass gives a button a taller least height there. The sheet now holds it to 44 by 44 (`page/panel.css`, `sunday/panel.css`).
- WebKit tells a button about the mouse only after the plate has gone, so the first cure of the seat still blinked there; that is why the look is kept from the press.

## Read in round 2

| | Chromium, GPU lane, the frames painted at full speed | Playwright's WebKit, about 20 frames a second |
|---|---|---|
| Today's dock | dark at 390 and 1440 and Paper at 1440 on colour blocks; round in 175 of 175 frames over dots | dark at 1440 on blocks; round in 83 of 83 over dots, springs three times slower |
| The new dock | dark at 390 and 1440 on blocks | dark at 390 and 1440, White at 1440, on blocks |
| SUNDAY.md's page on 11.4.2 | round in 153 of 153 over dots | round in 52 of 52 over dots, springs three times slower |
| Broken on purpose (`round2/break.log`: quick presses, resizes, small windows, a scroll, corners, seats, Reduce Motion) | each trip back ends with one dock, no plate and focus on Menu; no command run | not run |


- **The hand-over:** the dock before and after a whole trip is the same picture, 0 pixels changed (`gates/hand.log`). Between the dock and the plate's first frame up to 5, 6 and 11 of 255 differ, in 124 to 204 pixels of 30,976. DESIGN.md asked for 2: **not met**; the plate's blur reads what lies past the dock's edge and the dock's does not.
- **On today's dark dock the glass goes from 25 to 18 of 255 as the panel opens**, in the first moving frame, and comes back over the last 60 px. It goes one way each time. It is the price of the first cure.
- **The box** (`gates/box.log`): within 0.29 px of the law's at 844 and 900 tall, 1.23 px at 667 where 0.75 was asked: **not met at 667**. It lands at frame 16, 267 ms. Words move or change size by 0.
- **Work** (`gates/trace.log`, three runs, 390 px): opening costs 15 to 17 ms of style, 7 to 8 of paint and 8 to 14 of script over the whole move; today's way 14 to 15, 2.5 and 1 to 3. Some layout still runs, 0.6 to 1.6 ms in all, the last of it as the plate lands. DESIGN.md's gate 5, nothing on the page's thread between the first frame and the last, is **given up** with the windows.
- **Access** (`gates/access.log`): keys, focus in and back, names, role, Tab kept inside, Escape and a press outside are the same with `grow` and without. Reduce Motion is a crossfade in place; in forced colours that log read the edge's opacity and not its paint; the pictures of round 3 are what count.
- **Code (round 3):** 89 tests of the piece, Popover, the menu and `playSpring` pass (`gates/unit.log`). `vue-tsc` names two lines, both in `FourierField.smoke.test.ts`, which imports the built package this copy lacks. The new dock's copy is built, not type-checked.

`gates/box.log`, `hand.log`, `trace.log` and `access.log` were read at 11:52, before the last edits to the button's picture (`held`, `greet`) and to the close's sheet. The films over dots in Chromium, today's dock, and Paper are of that time too.

## Patches

`grow-1150.patch` and `grow-1150-changelog.patch` apply to release/11.5.0 at d049dc7f2 (`git apply --check`, round 3); the first also to 4da7093f5 with no fuzz. `grow-dock.patch` applies to the new dock, lens/trees/arm. The four files of the piece are the same bytes in both (`tools/mkpatch.sh`). New names: `grow` on `Popover` and `DropdownMenu`; `playSpring` also takes `clip-path` and a `tolerance`. `rotate` was ruled in and is not there: the bars and the close cross without a turn.

## Choices

- The brick stands beside the dock. The page's own switch draws it inside, and says there that the button then grows by itself.
- Theme row A, three small pages. B, the strip, is on the same switch, and so is a list of commands ("What opens").
- A growing menu is one line taller than before, for the close.

## Not read

New in round 3: forced colours in WebKit; a theme turned in flight in WebKit. On the new dock's page in forced colours the chosen theme's name is still a white block (`round3/f1.png`); its tree is not touched for it here.

A growing menu on a phone in WebKit (the run stood in line from 13:28 to 13:37 and was taken out; its cure is read in Chromium), a phone or the iOS simulator with a finger, the on-screen keyboard over the search, a frame's time in Safari, a trigger with words on it, gate 10 (gaggle's popup on this piece), and the whole suite. HOUSE-FIRST.md leaves the suite and second engines to the assembled 11.5.0. A trigger among others still shows the dock's glass a few px past the panel (`critic/s7.png`).
