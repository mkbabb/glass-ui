# Critique: what is pressed grows into what it opens

## Round 1, 2026-12-31 10:41 EST

Critic: claude-opus-5-6 by its own system identity; wrote none of this. Read: `family.patch` of 09:02 and `ready/index.html` of 09:02, in Chromium's GPU lane between 09:54 and 10:45. Verdict: **does not hold.** The expanded card shows an empty plate.

### Blocking

1. **An expanded card is empty.** From about 200 ms at a fifth of the speed to the close, the window holds the plate's ground and nothing else: no title, no figure, no close button. Seen at 1440 on paper and dark and at 390 (`critic/s-card.jpg`, `critic/s-card-390.jpg`; films in `critic/film/*-card`). The content is there and holds focus ("Close Mathematics", `critic/card.log`), under the plate. Plate and container share `z-index: var(--z-modal)` (`expandable-container/styles.css`), and at rest `body` holds container, scrim, plate in that order (`critic/unit.log`, ORDER), so the plate paints last. At full speed too, 1.2 s after the press: `critic/rest.jpg`, left as built, right with the plate alone moved under the content, which then shows (dim, since the scrim is still over it; both have to move). Vue places the container's teleport target when the component mounts, ahead of the plate's, which mounts at the open. Cure: scrim and plate stand before the container in `body`, or the order is stated in `z-index`, with `coveredZ` kept in step. Then one picture at rest, looked at.
2. **A Sheet has square corners in flight.** In the middle of the page its right side is cut straight, top and bottom of the travel, out and back (`critic/z.jpg`, top left; `critic/s-sheet.jpg`, second and third rows). The cut lands 28 px past the plate's own box (`home()` in `grow-away.ts`), which paints nothing there, while the plate is still carried away from the window's edge. The log shows a cut 399.9 wide on a plate of 384 at 100 ms. This is the owner's rule 1. Cure: the cut may pass the plate's box only by as much as the carry has left the plate past the window's edge; until then it stays inside.
3. **The Select shows its value twice.** The field's 2023 and the copy stand 3 px apart in the first frames and the last ones (`critic/z.jpg`, middle; `critic/s-select-dark.jpg`). Measured at rest: the value at 137.0, the option at 140.0 (`critic/card.log`, "value at rest"). The gate allows 0.5. `set()` in `select/grow.ts` reads the field's box through `restingAnchor` and its words raw, while the field is pressed in. A press of 0.96 about the field's middle puts the words at 212 - 75 x 0.96 = 140.0. Cure: read the words at rest as the box is.
4. **A plate that rests away from its trigger leaves it while both are showing.** At 50 ms the Dialog's plate is at 0.98 and ends at y 695; its button starts at 716 and is still at 0.52. The Sheet's starts at x 751; its button ends at 704, also at 0.52 (`gates/look-chromium.log`). On the way back the plate is at 0.10 while still 14 px above and 19 px wider than the button. At 390 the record is over the rows above while the pressed row stands half inked below it (`critic/s-row-390.jpg`, frames 3 and 4, and the close). It reads as a panel that appears nearby, which is what the owner asked to end. Cure: no carry until the pressed thing is gone (the cut opens over it first), or the pressed thing is carried with the plate; the same on the way back, with the glass whole until it is over the trigger.
5. **A second row pressed while the first record goes back: the wrong row is hidden.** Row 5 opened and closed, row 3 pressed 60 ms later: row 3's record opens, grown from row 5, and row 5 is missing from the table for as long as it is out (`critic/break.log`, "other rest"; the same for a Sheet, `critic/unit.log`). `begin()` turns the old trip round and never reads the origin again. `FAMILY.md` says "the second opens from its own origin"; that is false here. Cure: when the origin is another one at `begin()`, give the old one back and set out from the new.

### Notes

- At 1440 the row's first box is x 464 to 703 of a row from 125 to 703, so the name pressed (Edgecombe, at 139) is outside it and fades by itself to the left. This follows rule 2 of `DESIGN.md`. To the eye the record comes from beside the row. Starting from the whole row and carrying is worth one picture.
- Layouts, press to 700 ms, the row: 5 out and 4 back; styles 82 each way (`gates/look-chromium.log`, count). The gate says 0 between first and last frame; the count takes in the mount, so the gate is not settled.
- `tools/look.mjs` never read the card: `[data-part=trigger]` matches the expand and the collapse button, and the turn, count, film and Reduce Motion parts stop there too. Use `[data-mode=expand]`.
- A row drawn anew while its record is out is in view until the close, then goes in one frame. Read in the source (`fromOrigin`), not filmed.

### What holds

- The patch applies with no fuzz to 88d748fe6 with `grow-1150.patch`, same bytes as `trees/work`, and with no reject to the release head of today, 2cf870eca. Types of `src` are clean. No public name went: every `index.ts` and `package.json` is unchanged, no class or custom property left the stylesheets, and the one export that went, `originFrame`, was internal.
- Focus and trips, the card's included, though its content could not be seen. Three turns in flight (20, 70, 160 ms) for card, Select, Dialog, Sheet and row end where they were sent and leave nothing behind.
- Escape brings focus back to the row's button, the card's button, the field and both triggers. A removed row: the record fades where it stands. A row scrolled inside its table: the plate lands on where it is now. A record that grows by 203 px carries its head with it, both ways.
- The card's neighbours, the rows and the headings move in none of 181 frames. The longest frame there was 13.7 ms.
- Reduce Motion: in place, nothing hidden, for row, Select, Dialog and Sheet at 390.

### Unread

- WebKit, all of it, including whether it fades a `tr`. Worth its one run once 1 to 5 are cured.
- The card's content coming in, its corners and its landing, which the plate covers; an origin half out of its scroller; right to left; Dialog, Sheet and Select in dark at 390.

The scripts are `critic/break.mjs`, `critic/card.mjs`, `critic/rest.mjs` and `critic/unit.test.ts`.

## Round 2, 2026-12-31 11:39 EST

Critic: claude-opus-5-6 by its own system identity; wrote none of the build. Read: `family.patch` of 11:20 and `ready/index.html` of 11:15, in Chromium's GPU lane at 11:34 (`critic/r2/run.log`) and after it (`critic/r2/dark.out`), and the seat's films of 10:58 to 11:05. Verdict: **holds after fixes.** The five of round 1 are cured. Two things stand in the way; each is a small change.

### Blocking

1. **At a fifth of the speed a Select loses its value and does not get it back.** Open the grown Select, press Escape or pick a year: the field is empty and stays empty (`critic/r2/z-value.png`; `critic/r2/run.log`, "value slow 5": the value's span is `hidden`, `held=true`, 1.9 s after the close). The page has that speed as a button, so the owner will see it. Cause, read in the source: `grow.css:18` holds a closing list for a fixed 1.2 s, and the trip back follows `--motion-tempo`, which a site can set. At 5 the trip is the longer, reka takes the list away first, and `gone()` never runs, so `drop()` never does. The value comes back at 1, 2, 3 and 4 (`critic/r2/run.log`, `critic/r2/dark.out`). The seat's own film showed it: "1440-paper-select ... marks 1" in `gates/film.out` and an empty field in the first frame of `film/1440-paper-dialog`; `FAMILY.md` does not say so. Cure: the hold takes the tempo too, `calc(1.2s * var(--motion-tempo, 1))`, and a list that leaves the page before its trip ends calls `away.end()` and `drop()`. `GrowPlate.vue:51` stands on the same hold, so tell the dock lane.
2. **In dark, a Dialog or a Sheet from a button is half clear while it grows, and the page is read through it twice.** At 47 ms the Dialog is 304 by 74 at 0.54 and the Sheet 191 by 174 at 0.49; at 63 ms the Sheet is 273 by 295 at 0.74; neither is whole before 80 (`critic/r2/dark.out`, 1440). "Delete the view" and "Filters" stand sharp inside the plate and blurred round themselves, out and back, and then go in a step (`critic/r2/z-blur-out.png`, frames 2 to 5; `z-blur-back.png`, frames 5 to 7). That is the owner's rules 1 and 2: blur with the fill, and nothing that blinks. `FAMILY.md` says the glass is whole at 14% of the way; that is so on paper, where the plate's ground is opaque, and false here. Cause: `matched()` keeps the two grounds on one line over the button. The dark plate's ground is 0.22 and the button's 0.94, so the whole plate is thinned until the button is gone, long after the cut has opened past it. A row, which has no ground, is at 0.97 by 39 ms. Cure: the plate takes `arrives` once the cut opens, whatever its ground; match the two only while the plate is no larger than the button. Then one film of the Dialog and the Sheet in dark.

### Notes

- With a mouse, a row's focus goes back to the table's scroller, which then draws its ring round the whole table. The page gives that scroller a `tabindex` and puts the press on the `tr`, so the ring is the page's; a site that does the same will have it.
- The way back takes longer than it looks: at a fifth the Dialog and the Sheet are still in the page 1.9 s after the close, 380 ms at full speed, with the page's scroll locked (`critic/r2/run.log`, "phone").
- A Sheet at 390 cuts its own words at the left until the last third, since it opens to the left from a button at the right.
- The Dialog's and the row's foot come first, as `FAMILY.md` says. The row's name at 1440 fades partly outside the first box.

### What holds

- Round 1's five, each seen: the card shows its title, figure and close button at 1440 and 390; the Sheet is round on all four corners wherever they are in the window; the value stands once and still; a plate stays over its button until the button is nearly gone; a second row pressed in flight opens from its own place and the first comes back (`critic/r2/run.log`, "second row": row 3 away, row 5 at 1).
- The patch gives `trees/work` byte for byte on `trees/base`, and applies with no reject to a copy of the release head 5e6dfe3a9 with the dock lane's patch under it. No `index.ts` and no `package.json` is in it, so no public name went.
- At full speed: a row scrolled 64 px in its table, one half out of its table, one scrolled out of view and one removed (the last two fade where they stand); a record that grew 200 px at 100 ms, whose title moved with no step back; a card turned round at 90 ms; a window made smaller under an open card. Each leaves nothing behind and no error.
- Reduce Motion, for the row, the card, the Select and the Sheet: at rest size at once, nothing hidden after.
- The Select in dark at 390, but for item 1.

### Unread

- WebKit by this seat; the build seat's held frames of 11:25 are on paper alone, so item 2 is unread there. Right to left. The count of layouts. The suites were not run again here.

## Round 3, 2026-12-31 15:16 EST

Critic: claude-opus-5-6 by its own system identity; wrote none of the build. Read: `ready/index.html` of 15:03, the six patches in `rows/`, the packed 12.0.0-dock.3 of 15:02 in a page of mine (`critic/r3/site/`), all in Chromium's GPU lane at a fifth of the speed where not said otherwise. Verdict: **holds after fixes.** The cures asked for are there. One fault in the shared piece blocks.

### Blocking

1. **A menu that grows from a button at its left has its line drawn 20 px off the glass, for the whole way out.** In the side dock of the packed build ("Tools", six rows, `side="bottom" align="start"`) a second, empty outline stands to the right of the plate from the first frame; from half way the panel has no right edge and its top and bottom lines run on past it, until it lands (`critic/r3/z-white-side.png`, `z-dark-side.png`; 390 the same, `z-w390-side.png`). At full speed: the glass ends at 114.3 px and the line at 134.1 at 31 ms, 130.2 and 150 at 248 ms, both at 130.2 only at rest (`critic/r3/side.log`). The way back is right. Cause, read in the source: `GrowPlate.vue`, `go()`, calls `seat()` and then `growth.open()` in the same task. `seat()` moves the close from the end to the start; that is drawn only after the trip has been measured, and `grow.css` takes the name's start padding away for it, 20 px. Where the button's line is the widest row, the plate is then 20 px narrower than the width the line was cut for. With a longer row ("Rename this view", "Download the whole table") the two agree to 0.2 px, and from a button at the end (the bottom dock) as well. So it is every short menu in a left dock or a left corner. The same lines are in `dock/grow-1231/grow-1150.patch`, whose rounds did not have a menu this narrow; it is in all three trees, so it would ship in 11.6.0 and in 12.0.0-dock.3. Cure to try, not tried here: let the head be drawn before the measure (`await nextTick()` between the two, with the check that it is still open), then cut the patches again and put it on the dock's branch as one more commit. One reading: `critic/r3/side.mjs`, first case.

### The cures, read

- **Dialog and Sheet in dark and light, 1440 and 390, out and back:** the plate is whole as it opens past the button; no page words are read through it and the two sets of words are never there together (`s-*.png`, `z-dark-back.png`, `z-paper-back.png`). Round in every frame looked at. Each goes back into its button, with nothing left behind and no error (`film.log`).
- **Select at a fifth:** 2023 after Escape, 2021 after a pick, 2023 with the list taken away 300 ms into the close; the value stands still all the way (`z-select-escape.png`, `z-select-pick.png`, `film.log`).
- **The title first:** yes for the record at 1440 and 390 and the Dialog at 1440 (`z-dark-row.png`, `z-390-row.png` out of the build seat's film, `s-dark-dialog.png`).
- **A theme pressed in the open panel,** packed build, 390, both ways, full speed: glass and words are the new theme's in the first frame after the press, no empty frame, and the way back carries it (`t-wD.png`, `t-dW.png`).
- **Turned round at 30, 90 and 200 ms,** the Dialog at full speed: opens again, closes, nothing left.

### The patches and the commits

- On clean trees out of git (`critic/r3/apply.sh`), with `-F0`: `grow-1150` and `family` on v11.5.0 at 5fd06aea8; `grow-1150`, `family-1160` and `changelog-1160` on release/11.6.0 at 551e81916; `grow-dock` and `family-dock` on a558b6453. No reject, no fuzz, no offset. The five shared files are the same bytes on all three. The sums in `ORDER.md` are right.
- `src` on the branch is what the two dock patches give, byte for byte. Five commits, no attribution line, no tag. `last.sh`'s units: 3,525 pass, 4 expected to fail, 1 failed (the boot ceiling), so CLOSE-RECORD's "3529 of 3530" counts the four; the file was raised after and the whole suite not run again, as it says.

### The bottom dock's menu, packed

Round in every frame looked at, out and back, dark and white, 1440 and 390; the close is on the seat's centre; a second press closes it and picks nothing; a row picks; focus goes back to the seat (`menus.log`, `m-dark-foot.png`, `z-w-foot.png`).

### Not blocking

- **At 390 the title is not the first thing read** when the button is at the right: the Dialog shows "w?", then "his view?", and the Sheet "count." and its close; the whole title comes in the last third, about 95 ms in at full speed (`s-dark-390-dialog.png`, `s-paper-390-sheet.png`). `CHANGELOG.md`'s "Its title comes first" and CLOSE-RECORD's row are true at 1440 only. `heads` carries the plate by its top; carrying it by its start edge too would cure it.
- A trigger that keeps `DockTrigger`'s chevron has its glyph 10 px left of the seat's centre, so the gear and the close cross side by side for about 30 ms at full speed. A round seat of one glyph, as MIGRATION writes it, does not.
- After Escape the button's focus ring comes up while the plate still covers most of it, so a dark arc stands at one end (`z-paper-back.png`, close 613 to 747).

### Unread

WebKit by this seat (I looked at the build seat's `r3/w-menu.png` alone, which is right); types and suites on 11.6.0; the card; Reduce Motion after these edits.

## Round 4, 2026-12-31 15:40 EST

Critic: claude-opus-5-6 by its own system identity; wrote none of the build. It reads the one cure of build round 2 (`GrowPlate.vue`, `go()`) and what was cut again for it. Verdict: **clean.** Nothing blocks.

### The cure, read on the packed 12.0.0-dock.3 of 15:28

The package's `dist` is the same as the `dist` in the dock's tree, file by file. Page: `r4/site-out/index.html`, the same bytes as `ready/menu.html`.

| Menu | Line off its glass, most in any frame, full speed | Film at a fifth, out and back |
|---|---|---|
| Side dock, "Tools", dark, 390 | 0.20 px of 86 frames | `critic/r4/s-side390.png` |
| Side dock, white, 1440 | 0.19 px of 85 (it was 20) | `critic/r4/s-side1440.png` |
| Bottom dock, "More", dark, 1440 | 0.09 px of 85 | `critic/r4/s-foot1440.png` |
| Bottom dock, white, 390 | 0.27 px of 85 | `critic/r4/s-foot390.png` |
| Side dock, dark, 390, WebKit 26.5 | 0.45 px of 43 | `critic/r4/s-wk.png` |

Numbers: `critic/r4/read.log` and `wk.log`. In the frames looked at there is one outline, round, and it goes back into its button. Each run left no plate behind and gave no error.

**WebKit's pictures show the page's words sharp through the plate, and that is the picture, not the glass.** A bare `div` with a 16 px backdrop blur in the same page shows them sharp as well (`critic/r4/ctl.png`), and the plate computes to `blur(22px) saturate(1.5)` (`ctl.log`). `design/dock/REGISTRY.md:504` has the same of `page.screenshot()`. So those pictures settle shape, line and trip in WebKit and say nothing of its blur.

### The patches and the commits

- Clean trees out of git, `-F0`, in the order of `ORDER.md`: v11.5.0 at 5fd06aea8, release/11.6.0 at 551e81916, and a558b6453. That branch moved at 15:36 to e67aef5f3 (the grounds and the lens); the same three apply there too with no reject, no fuzz and no offset, tried after. Types and suites were not run on that head. No reject, no fuzz, no offset; the six sums are the ones in `ORDER.md` and `CLOSE-RECORD.md`; the five shared files are the same bytes on all three (`critic/r4/apply.log`).
- `src` and `tests` on the dock's branch are what the two dock patches give, but for the boot ceiling in `boot-graph.test.ts`, which has its own commit.
- cb37ffb67 is the head, the tree is clean, nothing is pushed (the remote branch stands at a558b6453) and there is no dock.3 tag. The units file of `last.sh dock3-2` has 3531 of 3531 and no failure.
- `ready/index.html` is the same bytes as the page read in round 3, so that round's reading of the Dialog, the Sheet, the Select and the record stands for it.

### Not blocking

- Round 3's three notes are as they were: part of the title first at 390 (CHANGELOG now says "opens from its title down"), the gear and the close crossing side by side in a trigger that keeps its chevron (`s-side390.png`, open 408), the focus ring early.
- Right to left, read in the source and not tried: a menu whose site gives reka `dir="rtl"`, from a button at the right, also becomes 20 px narrower in `go()`, but there the plate hangs from its right edge, and the popper moves it only after its next measure. The trip may be measured 20 px off for a frame. With `dir` on `html` alone the plate stays left to right and is right (`critic/r4/rest.log`).

### Unread

The theme press in WebKit; Reduce Motion after these edits; the whole suites on 11.5.0 and 11.6.0, which the joining lane runs; a phone.
