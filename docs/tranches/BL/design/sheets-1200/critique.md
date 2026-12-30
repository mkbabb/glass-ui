# Critique

## Round 1 (2026-12-29, 04:31 to 05:22, claude-opus-5-6)

**Verdict: does not hold.** Nine faults block. The base does better on every one but the last two parts
named below (the jump in B2 with no detents, and B9), and B1, B3 and B4 break atlas's filter sheet, the shape the brief names.

Base: a git archive of `ef67abfac` without `docs/`, with overlay-1200's `cure-on-1150.patch`. The three rows apply
in order and give the same tree as the seat's `master` (`992d6774`). My cells are in `critic1/`, run on my own
builds of the base and the cure. Chromium, headless, with real touches (CDP).

### What blocks

**B1. A control in the sheet that sets the detent does nothing under a finger.** `scroller.ts` holds
`touched` from the pointer's press until the rest, 150 ms after the finger lifts. The click comes inside that
time, so `at()` returns nothing, the page's value is dropped, and the rest writes the old one back.
A tapped row that sets 0.85 from 0.4: the sheet stays at 506 px and `update:detent` says 0.4. The base goes to 0.85.
The same in light, dark and Reduce Motion; a mouse works, and so does a value set 400 ms later.
Sites that do this: atlas `src/filter/ui/drawer/DrawerHead.vue:186` to `FilterPanel.vue:203` (its own grip), and sci-report
`dashboards/school-grades/year/place/preview/SheetHost.vue:218` (its lower button). Both go dead on a phone.
Cells: `attack2.mjs`, A1. A value set after the finger has lifted has to win.

**B2. A tap that changes the body's height jumps, and can lower the sheet.** The same `touched` makes `resolve()`
return early, so the browser snaps the sheet in one frame. With no detents, 240 px more moves 240 px in one frame, as it does on the base.
With detents 0.4 and 0.9 at 0.9 and seven rows, the sheet falls from 383 to 506 in one frame, says 0.4, and leaves the new rows
past the edge (334 px). Closing the row again leaves it at 0.4. The seat's cell "a body that grows takes the sheet up in a
glide" grows it by script, which passes; a reader opens a row with a finger. Cells: A2, by tap and by script.

**B3. atlas's filter sheet does not work.** Built from its own boxes and rules (`FilterPanel.vue:524-690`), at 0.5 and 0.92,
its detents at `u/o95-r12-atlas`, and again at 0.9 and 1:

- Its button, "Show 464 schools", stands at 1129 to 1177 px of an 844 px screen at half, and at 859 to 907 at 0.9.
  Only a `dialog-footer` sticks to the visible edge, and atlas's foot is its own element. The base shows it at both.
- A finger on the rows scrolls the list and never raises the sheet. The list is four boxes deep with
  `overscroll-behavior: contain`, and the rule that stops the body scrolling reaches the region's own children only.
  Four swipes end with the list at its foot and the sheet at half, the last rows past the edge. The base raises it at the first.
- Its grip is dead (B1).

So the letter's "a finger anywhere on the filters raises the sheet" is untrue of atlas, and nothing in it
speaks of the button. The brief's cell in the shape of FilterPanel was read on a plain list. Cells: `atlas.mjs`, `atlas-half.mjs`.

**B4. The same for any list inside a wrapper.** A field over a list, in one block (A6): the first swipe at half
scrolls the list 526 px and the sheet stays. With `contain`, four swipes never raise it. CHANGELOG, MIGRATION and LANDING say a
drag anywhere below the top detent moves the sheet, that the body does not scroll, and that below the top `contain`
holds nothing. All three are false here. Take the scroll from every box in the plate below the top rung, and test it two and four
deep and in an open shadow root.

**B5. A wheel throws the sheet off the screen.** At its lowest rung, five wheel steps up take the sheet from 540 to 900 of a
900 px screen, the scrim to 0, and it comes back about a tenth of a second later. Modal and live alike (A5). A list wheeled to its top
and wheeled again drops from 0.85 to 0.4. The base holds in all three. CHANGELOG says a wheel never closes a sheet; the
reader sees it close. The seat's wheel cells wheel down, or on a sheet with one stop. The closed end must be out of a
wheel's reach, not undone after it.

**B6. A row focused behind the foot is hidden.** `onFocusin` measures against the rung and leaves out the foot. At 0.4 with a
footer, row 4 has focus at 797 to 844 under a foot that starts at 771; it is cut away, and the sheet does not
move (A4, light and dark). On the base the row is seen. LANDING says focus brings the sheet up to a control.

**B7. Focus past the edge jumps.** Focus on row 12 at 0.4: the sheet goes 452 px in one frame, because the browser
scrolls the scroller for the focus before the glide starts (A3). The seat's focus cell reads only the end. The owner's law is
that nothing changes instantly.

**B8. A row drawn again under a finger strands the sheet.** `touchend` goes to the element the touch began on; once
that has left the page it does not bubble, so `down` stays true and no rest is read. Dragged up, the sheet stands at 0.85 and
the model says 0.4 with the body still held. Dragged shut, `open` stays true 3 s later, with the sheet past the edge
and the scrim at 0: an unseen modal still over the page. The base closes there (`attack.mjs`, both `gone` cells; A7). Lists that fill in
while a finger moves are common. Listen on the touch's own target.

**B9. Row 0 still opens an overlay nobody can see.** `homeOf` returns the outermost node in the opener's tree and
gives it no slot. Where that node is itself a component whose only slot is named (a kit's dialog holding a kit's toolbar, the
button in the toolbar's slot), the layer goes into the toolbar with no slot and is 0 by 0. All eight cells fail: Select,
menu, hint, Popover, Dialog, Sheet at 1440 light, menu and Sheet at 390 dark. The button is drawn and takes its press, and the menu and the Sheet
then report open with nothing drawn (`tree-trigger.mjs`). This is the fault the row is for. Cells: `critic1/tree.mjs`,
box `slot-bar`.

### Not blocking, to put right in the same round

- Reduce Motion: a body that grows moves the sheet 240 px in one frame with no fade (A8), while a change of rung fades. `resolve`
  asks for that by name (`"instant"`). State why or use the fade.
- LANDING's table says 102 of 102 on the lanes ahead and in paths-1200's cascade. Both readings on disk say 101 of 102. The
  text below the table says a second run passed; no reading of it is kept.
- `dissolveGrammar.ts:67` still names `sheet/detents/projection.ts`, which the patch deletes.
- hassio-config `master` is at `51923de42` now, and atlas has newer branches on `u/o95-r12-atlas` (`u/r13-k`, `-c`, `-m`), whose
  Sheet lines are unchanged. Restate the refs.

### What held

- `sites.py`: 55 places, none wrong. `cure-on-ahead.patch` lands clean on the four lanes ahead; the conflicts there are between
  those lanes.
- The 196 Sheet and Dialog units pass on my tree. They hold none of B1 to B8.
- A detent swap while open, a reopen part-way out, and growth by script all glide and end at the right rung.
- LF-16's ruling and the way it is put to Home Assistant; the removal list; no new public name.

### Not read

- **WebKit.** My runs (`run2.sh`, `run4.sh`) waited from 04:45 to the end of this round for the WebKit lock, which the
  release landings held, and I stopped them. B1 to B9 are Chromium readings. The seat's four WebKit Tab failures were read from its record only.
- The full unit set, types and overlay-1200's 331 cells were read from the record and not run again.

To run the cells again, lay the base and the rows in `trees/c1` (`critic1/lib.mjs` reads it there), build with
`node lib.mjs cure`, and run `node attack2.mjs chromium --build=cure` through the guard. My tree and builds are deleted and logged.

## Round 2 (2026-12-29, 12:43 to 13:23, claude-opus-5-6)

**Verdict: does not hold.** Round 1's nine are cured in Chromium. Six new faults block, and all six are read against the base.
The base does C1, C5 and C6 right. C2, C3 and C4 are drags the base never had, which the CHANGELOG and the letters promise and the build does not give.

Base: a git archive of `ef67abfac` without `docs/`, with overlay-1200's `cure-on-1150.patch`. The three rows apply in order and
give the seat's own tree (`f4b77c2a`). My cells are `critic2/attack3.mjs` to `attack6.mjs`, on my own builds of the base and
the cure: headless Chromium, with real touches (CDP), the wheel and keys.

### What blocks

**C1. Keys throw the sheet off the screen on any device with touch.** The scroller takes keys wherever `any-pointer: coarse`
holds, which is a touch laptop or a tablet with a keyboard. With a row focused:

| | sheet's top at rest | lowest it goes | base |
|---|---|---|---|
| Home, 0.4, 1440x900 | 540 | 900, off the screen | 540 |
| Home or PageUp, 0.4, 390x844 | 506 | 844, off the screen | 506 |
| Home or PageUp, no detents, 390x844 | 359 | 844, off the screen | 359 |
| ArrowUp, all three sheets, both sizes | | 21 to 83 px down, then back | still |
| End, 0.4, 390x844 | 506 | up to 127, then back to 0.4 | still |

It comes back each time, since `rest` finds no hand. This is round 1's B5 by a key, and `styles.css` names the
key in its own comment ("not a key or a selection dragged past its edge") and guards only a device with no touch. In dark and under Reduce Motion I read one press of Home at 1440 only: 6 px down, where the base stays still.
Cells D: 20 of 30 fail, and the base passes all 30.
The other half: on a screen with a mouse only, PageDown on a list at 0.4 does nothing (list 0, sheet 540). The base scrolls
the list. The lists are held for a finger that device doesn't have (cell G).

**C2. `scroll` turns the drag off.** With `scroll` set, a 300 px pull on the body moves a bottom sheet 0 px, long body or short, and at
the top detent the same. Without `scroll` all of them move. The cause is `overscroll-behavior: contain` on
`[data-scroll] > [data-slot="sheet-content-region"]`, a rule of glass's own. T-39 and the CHANGELOG ("a finger drags the sheet from
anywhere on it", "a pull down from the list's top takes the sheet with it") are false for it, and no cell of the seat's
finger-drags one. Sites that set it on a phone sheet: daraksha `PickerDrawer.vue:95`, gaggle's detented sheets, atlas `DataViewerRoute.vue:362`,
keyframes.js's controls. Cells B, light and dark.

**C3. daraksha's letter is untrue.** It says the picker "can now be pulled down to close". Built from its own shape
(`PickerDrawer.vue:95-165`: `scroll`, `contain` on the plate and on every box in it, an iframe for a body), a 300 px pull moves it 0 px
from the head and from the frame. Taking `scroll` out isn't enough, because of its own `contain`.

**C4. A sheet with an iframe can't be dragged shut.** A pull that begins in the frame sends its events to the frame's document. The browser
still scrolls the sheet: it follows the finger 285 px down, and then goes back up and stays open, because neither `down` nor `hand` was set
and `rest` reads "not by hand". A drag past the closing point must close, whoever heard the finger. Cell I, "a plain sheet"; the base takes no drag there.

**C5. A wheel the sheet should leave alone moves it.** Three cells, and the base passes all three:

- A trackpad swept sideways along a wide row, with 3 px of drift to each 60: the sheet jumps to 0.85 and the row stops at
  840 px, because the rest of the gesture is cancelled. The drift is summed with no look at which way the hand is going.
- A side sheet with detents, over its own wide table: the table moves 60 px and the sheet goes up a rung. `listIn` reads
  `overflow-y` only.
- A box of the site's that takes the wheel for itself (a chart's or a map's zoom, `preventDefault`): it hears 2 of 10 steps, and
  the sheet goes to 0.85. `keepWheel` cancels every wheel too, so the scroller can't tell the site's from its own; it has to look before
  that.

**C6. The close button leaves the screen and jumps, on every sheet with detents on a side or the top edge.** `--_sheet-over` is played from
the scroll on a bottom sheet only (`useSheetRoom` is given no scroller for the rest). On an end sheet from 0.85 to 0.4 at 1440 the
✕ is off the screen for 13 to 16 frames, then moves 648 px in one. At 844x390 it moves 379 px, by a finger too. On a
top sheet it is 405 px. The base has no such jump. It breaks "nothing changes instantly" and G-5, and the
CHANGELOG's "a sheet's body ends on its visible edge at every detent and on the way between them". keyframes.js's landscape rail is this sheet. The seat's `reach` cells read it at rest only.
Under Reduce Motion the fade hides it. Cells E.

### To read before the next round

- **Row 0 in WebKit.** overlay-1200's 331 cells were last run there before B9's cure changed `layer.ts`. The brief asks for them on row 0, so nobody has
  read them on this patch. The last full run on disk is 326 of 331 with four page timeouts and one real-looking failure,
  "a press on the page closes a live Sheet · light 390". Run the file whole on this patch.
- **My cells in WebKit.** I queued them before 13:00 and stopped waiting at 13:23, with several runs ahead. C1 to C6 are Chromium readings.

### Not blocking, to put right in the same round

- **G-2 needs a ruling, not a note.** The gate allows five properties, effects of 200 ms or less, and P5's two orders. The region's
  `max-block-size` is none of those, and the seat's G-2 cell reads the animations 70 ms after opening, before that one exists. The cost
  is small: 47 layouts in a drag, 8 ms in all at 40 rows and 17 ms at 800, with 61 ms of style. Put it to
  whoever holds the gate, and have the cell read a sheet at rest and on its way between stops.
- **A second finger.** `ended` returns while `event.touches` holds any touch, so a sheet's finger that lifts first, with another still
  on the page, is never heard: the sheet stands at 127 px and says 0.4. I could make it by events only. Real touches in
  Chromium passed all 18 of my tries, since it cancels the touch as the scroll starts. Safari keeps the touch, so read
  `targetTouches`, and add it to the phone list.
- MIGRATION and the CHANGELOG say nothing in a sheet scrolls up or down below its top detent. That is so for a bottom sheet only;
  on the other three edges the lists are never held. Say which.
- LANDING gives the 11.5.0 branch's head "at 12:45", in a file last written at 12:43.

### What held

- `round2.mjs` 77 of 77 and `sheet.mjs` 102 of 102 in Chromium on my own build. The 266 Sheet, Dialog and overlay units pass, and the source types are clean.
- The two patch hashes are as LANDING gives them. `sites.py`: 56 places, none wrong, and every ref in the census is still its branch's head.
- Opened, closed and opened in 200 ms; a detent set twice in 80 ms, in both motion modes; two flicks, the second on the way.
- No new public name. The removals and the `side` rows match `surface.json`.

Read from the record only: the seat's WebKit readings (69 of 69, 89 of 93), the full unit set, and the runs on the lanes ahead and in paths-1200's cascade.

To run the cells again: lay the base and the rows in `trees/c2` with a branch `overlay` before the rows and `base` after them, run
`critic2/build.sh`, then `node attack3.mjs chromium --build=cure` through the guard.

**Left on disk.** `trees/c2` (32 MB) and `trees/c2out` (6.6 MB) are mine and can go. The permission check refused my removal of them, so nothing
was deleted and `DELETED.tsv` has no line from me.

## Round 3 (2026-12-29, 19:13 to 20:04, claude-opus-5-6)

**Verdict: does not hold.** Round 2's six are cured in Chromium. Three regressions block. The base passes every cell named under "What blocks".

Base: a git archive of `ef67abfac` without `docs/`, with overlay-1200's `cure-on-1150.patch`. The three rows apply in order and give the
seat's own tree. My cells are `critic3/attack7.mjs` to `attack10.mjs`, on my own builds of the base and the cure, in headless Chromium.

### What blocks

**D1. A sheet narrower than the screen paints its frost across the whole screen.** On a scroller the frost fills the carrier (`position: absolute; inset: 0`,
`styles.css`), and the carrier is as wide as the screen. The base takes the plate's own box, by anchor. At 1440, with the plate made narrower by the site:

| the site's rule on the sheet | plate, left to right | frost, base | frost, patch |
|---|---|---|---|
| `max-width: 480px; margin-inline: auto` | 480 to 960 | 480 to 960 | 0 to 1440 |
| `width: 480px` | 0 to 480 | 0 to 480 | 0 to 1440 |
| `margin: 0 24px` | 24 to 1416 | 24 to 1416 | 0 to 1440 |
| `left` and `right` | 480 to 960 | the same | the same |

All 18 cells of the first three rows fail, with detents and without, in light, dark and Reduce Motion. The page beside the sheet is blurred and tinted from
the sheet's top to the foot of the screen: `critic3/frost-cure-1440-light.png` beside `frost-base1-1440-light.png`. `styles.css` promises that a site's own width
wins, and nothing in MIGRATION says otherwise. I found no site that narrows a bottom sheet today (Home Assistant's 80vw rule is its Dialog's), so this
is the library's promise and not a site's fault. The frost has to take the plate's box on a scroller too. Hold it with a width, a cap and a margin, on a
bottom and a top sheet, at rest and on the way.

**D2. A smooth `scrollIntoView` moves the sheet, and can raise it to the top for good.** The guard looks for a scroll of more than 44 px in one frame, so it
misses a smooth one's small first steps. From 0.4 on a phone, with `behavior: "smooth"`:

- Row 3 or row 30, to `start` or `center`: the sheet goes up 82 to 379 px. Mostly it is then put back in one frame of 82 to 198 px.
- In some runs it is never put back. It ends at 0.85, and `update:detent` says 0.85, though nobody touched it. Which cells do it changes from run to run.
  Five rows brought into view 250 ms apart, as a search steps through its hits, did it in one of two runs.
- At 1440 with a mouse it jolts 16 to 43 px and comes back.

All eight cells at 0.4 fail, and the four in `attack8.mjs` (stepped, light, dark, reduced). `block: "nearest"`, the top detent and a sheet with no
detents pass. LANDING says of B6 and B7 that a page's `scrollIntoView` "is put back ahead of the frame's paint", which is so of an instant one only. The seat's
`focus` cells never ask for a smooth one. No site I read asks for `start` or `center`, smooth, inside a sheet; sci-report and parkway ask for `nearest`.
A scroll with no finger, no aim and no wheel behind it isn't the sheet's at any speed. Whatever tells them apart, the detent must not
change by it.

**D3. A field in a closed shadow root can't take a space.** `usesKey` reads the first box on the event's path. For a closed root that is the component, not
the field, so the sheet takes Space for a scroll key and cancels it. "12 Main St" typed in one comes out "12MainSt", with detents and
without, at 390 and 1440. The base types it whole, and an open root is fine in both. The reader loses what they type, and a site can't see why. LANDING and
MIGRATION say a control in focus that uses the key keeps it. An element that hosts a root the sheet can't see into has to be left its keys. Cells: `type ·` in `attack7.mjs`.

### To read before the next round

- **My cells in WebKit.** I queued them at 19:20 and stopped at 20:03, with the lock still held by others. D1 to D3 are Chromium readings, and the seat's own
  WebKit readings are read from its record.

### Not blocking, to put right in the same round

- A list whose `style` attribute a page writes whole, while the sheet is below its top detent, loses glass's `overflow-y: hidden` and isn't held again: `hold`
  skips a box it already has. A finger then scrolls the list 485 px and the sheet stays at 0.4 (`style ·`). Look at what the box has, not at the map.
- G-2 still waits for its ruling. LANDING puts the question fairly and gives the cost.
- LANDING's row for `round2.mjs` says 77 of 77. The file for the last build, `round2-r4-chromium.txt`, has 76; a second run has 77. Say so in the table.

### What held

- On my build in Chromium: `round2.mjs` 77 of 77, `sheet.mjs` 102 of 102, and `round3.mjs` all 112, over two runs, since my first was cut off by the time limit
  of its shell.
- The 506 Sheet, Dialog and shared units pass. The types are clean.
- Text dragged past the sheet's edge with a mouse, up and down, with touch and without: the sheet stays in all 12. The base goes up from 0.4 when
  the drag goes up, and closes from either detent when it goes down.
- An open sheet that changes edge or gains and loses its detents, one open from the first render, and one the page closes under a moving finger.
- Glass's own Slider under a finger with 25 px of drift, and a Select opened, run to its end and chosen by keys.
- The patch's hash, `sites.py` (66 places, none wrong), the refs of the census, and the 11.5.0 branch's head, which changes none of this patch's files.

Read from the record only: the runs on the lanes ahead and in paths-1200's cascade, the full unit set, row 0's cells and overlay-1200's 331.

To run the cells again: lay the base and the rows in `trees/c3` with a branch `overlay` before the rows and `cure` after them, run
`critic3/build.sh`, then `node attack7.mjs chromium --build=cure` through the guard. My tree and builds are deleted and logged.

## Round 4 (2026-12-30, 05:05 to 06:10, claude-opus-5-6)

**Verdict: does not hold.** D1 and D3 are cured. D2 is cured for a sheet at rest and not for the moments around a rest, where a page is most likely to
scroll a row. A smooth `scrollIntoView` there still sends the sheet to another detent for good and says so in `update:detent`.

My base and my branch tree give the seat's own trees, hash for hash: `cure.patch` and the three rows on `ef67abfac` with overlay-1200's patch, and
`cure-on-ahead.patch` on `5d01bf65a`. My cells are `critic4/attack11.mjs`, 161, and `attack12.mjs`, 84, on my own builds, in headless Chromium.
Unless I say otherwise the reading is of the lane on release/12.0.0.

### What blocks

**E1. The stops are let in when the page is told of a rest, of a lift, and just after opening.** All at 390 on touch, `behavior: "smooth"`, from 0.4 or down to it:

| when the page brings row 30 into view | runs | the sheet |
|---|---|---|
| in its `update:detent` handler, after a finger has pulled the sheet from 0.85 down to 0.4 | 9 of 9 fail: light, dark, reduced | goes back up to 0.85 and says 0.4, then 0.85 |
| in a `watch` on the detent, `flush` pre or post | 18 of 18 fail | the same |
| in a `pointerup` or a `touchend` handler of a row that is tapped | 18 of 18 fail | goes from 0.4 to 0.85 and says 0.85 |
| two ticks after `open` is set | reduced 3 of 3 fail, light 1 of 3 | opens at 0.4, ends at 0.85 and says 0.85 |

With three stops, a pull to 0.6 ends at 1. A reader who lowers a sheet can't, if the page then shows them the chosen row. The base passes each of these cells
that it was given (the handler, the tap, two ticks). On a `click`, or one tick after the detent is heard, this patch passes too, and that is all the seat's cells ask.

The cause is the order of things in `scroller.ts`. `rest()` calls `seatAt`, which writes the model, before the other stops are taken out, and `snap()` lets every
stop in until a `nextTick`. `up()` hears the lift after the row has. A browser picks the stop as the smooth scroll starts, so letting them out later doesn't help.

I tried a cure, `critic4/try.diff`: the one stop is marked on its box at once and the rest taken out before the model is written, and a `pointerup` or `touchend` that moved nothing
is heard on `window` in the capture phase. The 45 cells of the first three rows then pass, and so do the seat's 33 for `throw`, `press` and a tap. I didn't try it on the fourth row, in WebKit, or on the rest of the suite.

**E2. An instant `scrollIntoView` while the sheet glides to a detent ends the glide in one frame.** The page sets 0.85 and scrolls a row 40 ms on: 506, 505, 504, 501, 495, 127. That
is 368 px in one frame, three runs of three. At 100 ms it is 175 to 183 px. It does the same on the way down (373 and 207 px), and 240 px at 40 ms to the middle of three stops. The base glides on, 51 px a frame at most.
Nothing changes instantly is the owner's law. The seat holds the smooth form of this cell and not the instant one. Setting a detent and then showing a row is one act for a page.

**E3. A sheet that holds a frame of another origin is still moved by a page's scroll, on every phone.** LANDING says so, but the ruling makes no exception. Smooth, on touch at 390:

- Two detents, at 0.4: `start` on row 1 or 30, or `center` on row 30, takes it to 0.85, and `update:detent` says 0.85.
- `center` on row 1 at 0.4, and `end` on row 1 with one detent at 0.9 or none: the sheet slides down 83, 154 and 183 px and is put back in one visible frame. The ruling names that too.
  One stop and a frame is daraksha's picker. I found no smooth scroll of a row in it today.

The CHANGELOG tells every site that `scrollIntoView` "leaves the sheet where it stands", with no word of this. Six of the 36 cells fail; the base's sheet stays put in all 36.
One way out: leave such a sheet its one stop at rest, and find the finger by something other than keeping every stop in. If C4's drag from such a frame can't be had with that, it needs a ruling and a line in the CHANGELOG and MIGRATION.

### Not blocking, to put right in the same round

- LANDING's table of witnesses gives `sheet.mjs` as 411 cells and round 4's as 309. They are 435 and 333, as its own readings say.
- `frost · a sheet over a sheet` isn't among the seat's cells. It passes (below); keep it, since every plate has the same anchor name.
- A flick of 60 to 120 ms on a page that is busy for 80 to 160 ms at a time is often lost. Round 3's build loses it alike, and the base takes no such flick. Not a fault of this round.
- tile-1200's cut still meets restraint's in the three files LANDING names. I got the same three. tile has to be cut again before part 2.

### What held

- **D1.** The seat's frost cells pass on my build, and so do my four with a 300 px sheet over another, each frost on its own plate, light and dark, 390 and 1440.
- **D3.** Eighteen of my own: a textarea, an editable box, a number, a select, a slotted field, a closed root in an open one, in a closed one, in a frame and in an `end` sheet. All keep their keys, and the sheet stands still.
- Rows that arrive and are then shown, as a chat does, smooth and instant, with detents and without, and under Reduce Motion.
- On my build of the branch: `sheet.mjs` 435 of 435, and the critic's `k-attack7` to `9` 43 of 52, 16 of 16 and 24 of 25, as LANDING has them. 508 units pass and the source types are clean.
- material-1200 lies clean over the lane; restraint-1200 does with its `CHANGELOG.md` left out.
- The four patches' hashes that LANDING gives, and `cure.patch`'s; `sites.py`, 64 places and none wrong; the register lint. release/12.0.0's head is still `5d01bf65a`.
- The Command in a Sheet: 0 of 7 on the branch, as LANDING says. The cause is as it reads.

**Read from the record only:** all of WebKit. The seat's logs agree with its table: 122 of 170, 84 of 84, 48 of 48, 158 of 164, 69 of 69, 72 of 75. The 48 `type` cells, two `site` cells and three `G-2` cells it calls owed are owed.
My own WebKit run stood in the lock's line from 05:14 to 06:04, behind two runs of a release, and I took it out. Run `attack12.mjs` there once E1 is cured. Row 0's 48 and overlay-1200's 331 are read from the record as well.

To run the cells again: lay the branch and the patch in `trees/c4`, run `critic4/build.sh <branch> <name>`, then `node attack12.mjs chromium --build=<name>` through the guard.
My tree and builds are deleted and logged; `build.sh` wants the tree laid again.
