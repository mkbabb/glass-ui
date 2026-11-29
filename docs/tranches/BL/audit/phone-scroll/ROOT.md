# The page scrolling under glass's phone surfaces: the root, the cure, the witnesses

O-419 (the owner, 2026-11-23: "the dropdowns scroll the entire screen when using them" and
"the filter drawer scrolls the entire screen, too, on mobile"), O-348 (2), O-347 (1). Read
on `release/11.1.1` at `108fd6051` (the tip on 2026-11-23 11:20; both trees below are that
commit's `src`). This record is the first row of 11.1.2: the build takes `cure.patch` alone,
which carries `scrim.patch`'s law (the cure's sixth round, next, and the fifth, fourth and
third rounds under it). The sections after it are the earlier rounds, kept as they stood,
with a line where a later round withdrew a claim.

## The cure's sixth round (2026-11-29)

The fifth round's critic (VERIFY.md, "Round 5 of the cure: the critic") found the fifth
round's three cures holding (atlas's inset drawer, the compositor slide, the lock's side)
and two items blocking, both in the new slide: a release toward the edge that the host
refuses left the sheet out of sight while the dialog stayed open, and a leg that replaced a
running one stood still for a frame or two before it moved. This round cures both at the
root, reads the critic's two host shapes and one more (keyframes.js's upright sheet, which
the first cure costs a visible rise until keyframes.js closes at once; below, for the
orchestrator), and takes the critic's notes. Read on `release/11.1.1` at `82d8691c8` and on
`release/11.1.2` at `952126cf2`.

`cure.patch` is one patch (sha256 `468189f6…1a70`): the same 24 files as the fifth round's
(17 in `src`, 7 tests), three of them changed. It applies with `patch -p1` and no fuzz to a
`git archive` of `release/11.1.1` (no offset), giving the cured tree the witnesses read file
for file, and of `release/11.1.2` at `952126cf2` (offsets only, in the four files 11.1.2
changed that it touches). Beside the other lanes' current patches it applies with
repin-ink's and dock-frames', and not with repin-leave's: seven hunks fail in each order, in
five files (below, "Applying it"). The fifth round's patch is kept beside it as
`cure-round5.patch`. Nothing is committed.

Every table in this round names its trees: `plain` is `release/11.1.1` at `82d8691c8` as it
is; `r5` is it with the fifth round's patch; `cure` is it with this patch; `c1112` is
`release/11.1.2` at `952126cf2` with this patch.

### The iPhone gate (it replaces the fifth round's)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL, and for steps 16 and 17 the URL of keyframes.js's site built on the candidate. Note the
iOS version first (Settings > General > About). Hold the phone upright for steps 1 to 13, 15
and 17; steps 14 and 16 are held sideways. Steps 1 and 5 gate the ship: if either acts, the
build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on the
   options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page does
   not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each closes,
   and nothing under the finger is pressed. Then do the same with a menu and a popover that
   make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe on
   its list, on its header, and on the strip of page above it. The page does not move, and
   the drawer stays open. Then tap the button in the strip above it. The strip is not dimmed
   while the drawer is open; the tap closes the drawer, and the button acts.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it again
   with the list at its top. Note whether the list follows the finger each time, or whether
   the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and as
   it closes, closing it once by its own button or a row, once by a tap beside it or on the
   dim area, and once by the button that opened it where that button is still in reach. Each
   one grows, slides or fades in and out; none appears or vanishes at once, none jumps or
   narrows as it closes, and no strip of it is left on screen in the moment before it goes.
   The drawer and the sheet that rests at several heights slide in and out whole, at the
   height they rest at: neither grows as it rises or shrinks before it slides out, and the
   header, the buttons and the frosted edge travel with the sheet, with no sliver of frost
   ahead of it or behind it as it moves. The dim behind the sheet that rests at several
   heights fades in and out with it. Then close that sheet while it is still rising, and,
   where its button is still in reach, open it again while it is still leaving: each time it
   turns where it stands, with no pause before it moves the other way.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page behind
   moves. It may: iOS lets the page scroll while the keyboard is up, and that is a known
   limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap and
    the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading site's
    filter drawer is a rounded panel about 26rem wide, set in from the screen's top and
    right edges by a small margin, as tall as its content up to the screen's height less two
    margins: open the drawer shaped like it and swipe on its list, its foot and the page
    beside it, and the page does not move. Open and close it by each way it closes: it comes
    in from wholly past the right edge and leaves wholly, and no strip of it shows at the
    edge as it starts to open or in the moment before it goes.
15. Open a sheet that rests at several heights and holds a row a little wider than the
    sheet, and swipe sideways on that row and on the rest of the sheet's body. Nothing moves
    sideways, and the body still scrolls up and down.
16. On keyframes.js's site, open a scene and hold the phone sideways: its controls rest as a
    narrow panel at the right edge. Drag the panel by its header toward the right edge and
    let go quickly. It comes back to where it rested, its header in reach, and the scene
    beside it still takes a tap.
17. On the same site, hold the phone upright, open the controls, and flick the sheet down.
    It leaves downward and is gone; note whether it rises back as it fades first (the
    record's keyframes.js line: it does until the site closes the sheet at once).

### The two items

**1. A refused close parked the sheet out of sight.** Cause: on a release that resolves to
rung 0, the fifth round's engine asked the host to close and slid the sheet out in the same
call, whatever the host answered (`detents/use.ts`, `onPointerup`: `requestClose()`, then
`leave(velocity)`). When the slide landed with the dialog still open, `land(0)` parked the
box past its edge under the close's finished animation, and nothing moved it again unless
the host wrote a new rung. keyframes.js's landscape rail at its peek writes none (its rung
is the peek before and after), and Home Assistant's held sheet takes no request at all. Cure
(`detents/use.ts`): the sheet closes only when the host closes it. A release toward the edge
keeps the finger's speed (`flung`), asks the host, and waits for the host's answer to render
(`nextTick`). A host that closes in its answer, in the call or in its render, turns the
dialog's `open` false, and the open watcher's close slides the box out from where the finger
left it at that speed, as before. A host that keeps the dialog open has the sheet settle
back to its seated rung from where the finger left it, on the rung spring, carrying the
finger's speed into the return. `parked` and its branch in the open watcher are gone (no
close runs while the dialog is open), and `leave` takes no speed of its own.

The held lane (`witness-r8.mjs held`, on the hosts page `hosts-r8/`): keyframes.js's
landscape rail at 844x390 (a non-modal right sheet the host keeps open, ladder 0.36, 0.46
and 0.6, its rung the host's own fact), from its peek by a mouse (`rail-peek`) and by a
finger in Chromium (`rail-peek-touch`; Playwright's WebKit drives no finger), and from its
open rung, where the host's answer writes the peek (`rail-open`); Home Assistant's held
phone sheet at 390x844 (a modal bottom sheet at 0.5 of 0.5 and 1 whose host takes no request
to close), by a mouse (`held`). The header is dragged toward the edge in 16 ms steps (260 px
on the rail, 300 px on the held sheet) and let go; every frame from the press is read, and
the sheet 1.5 s after the release. Every cell asked its host to close once.

| cell | engine | tree | px at the release; fewest after | 1.5 s after: px on screen (at rest before), `--detent-t`, grip in reach | frames to where it ends | scrim: fewest after; 1.5 s after | a click on the page's button |
|---|---|---|---|---|---|---|---|
| rail-peek | chromium | plain | 44; 42 | **42** (rest 304), 0, yes | 1 | none | - |
| rail-peek | chromium | r5 | 44; 0 | **0** (rest 304), 0, no | 3 | none | - |
| rail-peek | chromium | cure | 44; 24 | 304 (rest 304), 0.36, yes | 31 | none | - |
| rail-peek | chromium | c1112 | 44; 29 | 304 (rest 304), 0.36, yes | 31 | none | - |
| rail-peek | webkit | plain | 109; 42 | **42** (rest 304), 0, yes | 1 | none | - |
| rail-peek | webkit | r5 | 109; 0 | **0** (rest 304), 0, no | 2 | none | - |
| rail-peek | webkit | cure | 109; 15 | 304 (rest 304), 0.36, yes | 17 | none | - |
| rail-peek | webkit | c1112 | 109; 19 | 304 (rest 304), 0.36, yes | 17 | none | - |
| rail-open | chromium | plain | 128; 103 | 304 (rest 388), 0.36, yes | 31 | none | - |
| rail-open | chromium | r5 | 128; 102 | 304 (rest 388), 0.36, yes | 31 | none | - |
| rail-open | chromium | cure | 128; 105 | 304 (rest 388), 0.36, yes | 31 | none | - |
| rail-open | chromium | c1112 | 128; 102 | 304 (rest 388), 0.36, yes | 31 | none | - |
| rail-open | webkit | plain | 193; 99 | 304 (rest 388), 0.36, yes | 16 | none | - |
| rail-open | webkit | r5 | 128; 99 | 304 (rest 388), 0.36, yes | 16 | none | - |
| rail-open | webkit | cure | 128; 99 | 304 (rest 388), 0.36, yes | 17 | none | - |
| rail-open | webkit | c1112 | 193; 99 | 304 (rest 388), 0.36, yes | 16 | none | - |
| rail-peek-touch | chromium | plain | 109; 42 | **42** (rest 304), 0, yes | 2 | none | - |
| rail-peek-touch | chromium | r5 | 109; 0 | **0** (rest 304), 0, no | 4 | none | - |
| rail-peek-touch | chromium | cure | 109; 24 | 304 (rest 304), 0.36, yes | 32 | none | - |
| rail-peek-touch | chromium | c1112 | 109; 25 | 304 (rest 304), 0.36, yes | 32 | none | - |
| held | chromium | plain | 122; 0 | **0** (rest 422), 0, no | 13 | 0.28; 0.28 (auto) | scrim, does not act |
| held | chromium | r5 | 122; 0 | **0** (rest 422), 0, no | 20 | 0; 0 (auto) | scrim, does not act |
| held | chromium | cure | 122; 104 | 422 (rest 422), 0.5, yes | 31 | 0.082; 0.5 (auto) | scrim, does not act |
| held | chromium | c1112 | 122; 106 | 422 (rest 422), 0.5, yes | 31 | 0.084; 0.5 (auto) | scrim, does not act |
| held | webkit | plain | 182; 0 | **0** (rest 422), 0, no | 6 | 0.28; 0.28 (auto) | scrim, does not act |
| held | webkit | r5 | 182; 0 | **0** (rest 422), 0, no | 5 | 0; 0 (auto) | scrim, does not act |
| held | webkit | cure | 182; 102 | 422 (rest 422), 0.5, yes | 16 | 0.081; 0.5 (auto) | scrim, does not act |
| held | webkit | c1112 | 182; 100 | 422 (rest 422), 0.5, yes | 16 | 0.079; 0.5 (auto) | scrim, does not act |

On 11.1.1 the rail folds to its 42 px floor at the edge and keeps its grip in reach, and the
held sheet goes to 0 px under a scrim that keeps its 0.28 dim and every tap. On the fifth
round's patch both are gone, 0 px while the dialog is open, and the held sheet's scrim fades
to 0 while it still takes every tap. On this patch both come back: the rail dips from where
it was let go to 24 to 29 px in Chromium (15 to 19 px in WebKit) with the finger's speed and
is back at its peek, 304 px, in 31 or 32 frames (17 in WebKit, which paints about half as
many); the held sheet dips to 100 to 106 px and is back at its 422 px rung in 31 frames (16
in WebKit), its scrim back at 0.5 and still taking the tap, so the page's button does not
act. Both engines read alike, row for row. From the rail's open rung the host's answer
writes the peek, so every tree goes to 304 px, as keyframes.js's comment expects. 11.1.2
with this patch reads as this patch on 11.1.1, cell for cell.

**2. A leg that replaced a running one stood still before it moved.** Cause: every leg held
its first sample until the next frame (`travel.ts`, `playTravel`: `pause()`, then `play()`
in a `requestAnimationFrame`), and a played animation is pending until the frame after that,
so a leg started on a box already moving stood for two frames in Chromium and one in WebKit.
The hold is there for a box's first paint, which only a leg that starts wholly past its edge
lacks. Cure (`travel.ts`): a leg from wholly past its edge (an open, or a re-aim of an open
still waiting for its box) holds its first sample to the next frame as before; every other
leg (a close, a turn, a re-aim of a running open) starts its clock at the document
timeline's current time, the plate's, the frost sampler's and the scrim's animations
together, so the next frame shows the box already on its way from where it stood.

The turn lane (`witness-r8.mjs turn`): the non-modal right detented sheet at 1440x900 by
mouse, Escape 160 ms into the open (`right-escape`) and the trigger 160 ms into the close
(`right-reopen`); the non-modal tall bottom detented sheet at 390x844 (a finger in Chromium,
a mouse in WebKit), Escape 160 ms into the open (`tall-escape`); three runs each, px of the
plate on screen on every frame. A stall is a frame on which the box stands still between two
moves the same way; a zero step between moves that go opposite ways is the apex of the turn
and is not counted (`summarize-r8.py`, `stalls`).

| cell | engine | tree | frames around the turn (the bar marks it), px on screen (run 1) | frames stalled around the turn (runs) | first frame the new way (runs) | frames on the old way first (runs) | largest step |
|---|---|---|---|---|---|---|---|
| right-escape | chromium GPU | plain | 736 766 791 \| 815 829 829 819 799 772 736 700 | 0, 0, 0 | 4, 4, 4 | 2, 2, 2 | 144 |
| right-escape | chromium GPU | r5 | 671 704 734 \| 763 763 763 781 785 778 761 737 | **2, 1, 2** | 6, 4, 5 | 3, 2, 2 | 66 |
| right-escape | chromium GPU | cure | 675 705 734 \| 763 782 785 776 759 737 705 671 | 0, 0, 0 | 4, 3, 3 | 3, 2, 2 | 65 |
| right-escape | chromium GPU | c1112 | 671 704 735 \| 756 762 756 741 719 692 659 627 | 0, 0, 0 | 3, 3, 3 | 2, 2, 2 | 66 |
| right-escape | webkit | plain | 582 650 725 \| 776 796 768 718 647 563 475 413 | 0, 0, 0 | 3, 3, 3 | 2, 2, 2 | 112 |
| right-escape | webkit | r5 | 584 664 726 \| 726 753 736 693 619 554 479 410 | **1, 1, 1** | 3, 3, 3 | 1, 1, 1 | 106 |
| right-escape | webkit | cure | 579 651 719 \| 748 731 678 611 542 472 396 331 | 0, 0, 0 | 2, 2, 2 | 1, 1, 1 | 106 |
| right-escape | webkit | c1112 | 579 651 723 \| 751 735 687 617 548 477 405 335 | 0, 0, 0 | 2, 3, 2 | 1, 2, 1 | 105 |
| right-reopen | chromium GPU | plain | 304 273 245 \| 219 195 173 161 163 176 196 227 | 0, 0, 0 | 5, 6, 5 | 4, 5, 4 | 55 |
| right-reopen | chromium GPU | r5 | 337 304 276 \| 245 245 226 222 230 247 271 300 | **1, 1, 1** | 5, 5, 6 | 3, 3, 4 | 55 |
| right-reopen | chromium GPU | cure | 273 245 219 \| 195 174 163 164 177 198 228 262 | 0, 0, 0 | 4, 5, 4 | 3, 3, 3 | 54 |
| right-reopen | chromium GPU | c1112 | 301 271 243 \| 217 194 180 180 192 212 241 272 | 0, 0, 0 | 5, 4, 5 | 3, 3, 3 | 53 |
| right-reopen | webkit | plain | 440 362 301 \| 239 192 174 166 156 169 213 284 | 0, 0, 0 | 6, 6, 6 | 5, 5, 5 | 113 |
| right-reopen | webkit | r5 | 444 369 300 \| 238 225 222 222 205 228 280 361 | **1, 1, 1** | 6, 6, 6 | 4, 4, 4 | 112 |
| right-reopen | webkit | cure | 361 304 244 \| 191 181 168 192 245 315 397 486 | 0, 0, 0 | 4, 5, 5 | 3, 4, 4 | 110 |
| right-reopen | webkit | c1112 | 374 312 247 \| 191 183 181 168 181 241 305 392 | 0, 0, 0 | 5, 4, 5 | 4, 3, 4 | 106 |
| tall-escape | chromium GPU | plain | 413 431 447 \| 462 476 485 485 478 466 450 432 | 0, 0, 0 | 5, 4, 4 | 3, 2, 3 | 29 |
| tall-escape | chromium GPU | r5 | 393 411 430 \| 447 447 458 461 456 446 432 415 | **1, 1, 1** | 5, 4, 4 | 3, 2, 2 | 30 |
| tall-escape | chromium GPU | cure | 395 414 432 \| 444 447 444 435 422 406 387 367 | 0, 0, 0 | 3, 3, 3 | 2, 2, 2 | 31 |
| tall-escape | chromium GPU | c1112 | 393 412 429 \| 442 445 442 432 420 404 384 364 | 0, 0, 0 | 3, 3, 3 | 2, 2, 2 | 31 |
| tall-escape | webkit | plain | 315 368 408 \| 443 457 444 417 371 329 289 240 | 0, 0, 0 | 3, 3, 4 | 2, 2, 3 | 63 |
| tall-escape | webkit | r5 | 359 401 434 \| 434 449 437 411 369 328 280 240 | **1, 1, 1** | 3, 3, 3 | 1, 1, 1 | 60 |
| tall-escape | webkit | cure | 361 406 438 \| 452 440 407 366 327 279 241 199 | 0, 0, 0 | 2, 3, 2 | 1, 2, 1 | 65 |
| tall-escape | webkit | c1112 | 356 401 438 \| 452 442 409 374 332 282 244 206 | 0, 0, 0 | 2, 2, 2 | 1, 1, 1 | 63 |

The re-aim lane (`witness-r8.mjs reaim`): atlas's entity sheet whose host writes its rung
during the open, lowered to 0.42 and raised to 1, three frames after the trigger (3 px on
screen, the critic's case) and twelve frames after it (about 180 px on screen, the
mid-screen write the critic foresaw for Home Assistant's `fit`), at 390x844 (a finger in
Chromium, a mouse in WebKit), two runs each.

| cell | engine | tree | frames around the write (the bar marks it), px on screen (run 1) | stalls around the write (runs); stands mid-travel in the open (runs) | frames moving back (runs) | largest step |
|---|---|---|---|---|---|---|
| to-0.42-at-3 | chromium GPU | plain | 0 11 24 \| 24 61 83 105 131 154 | **1, 1; 1, 1** | 1, 1 | 37 |
| to-0.42-at-3 | chromium GPU | r5 | 0 3 11 \| 11 23 36 53 69 72 | **1, 1; 2, 2** | 0, 0 | 35 |
| to-0.42-at-3 | chromium GPU | cure | 0 3 11 \| 53 69 87 104 122 139 | 0, 0; 0, 0 | 0, 0 | 42 |
| to-0.42-at-3 | chromium GPU | c1112 | 0 0 3 \| 11 35 50 66 82 101 | **0, 0; 1, 0** | 0, 0 | 24 |
| to-0.42-at-3 | webkit | plain | 0 11 32 \| 32 71 121 166 211 243 | **1, 1; 1, 1** | 1, 1 | 54 |
| to-0.42-at-3 | webkit | r5 | 0 7 31 \| 31 69 101 135 173 202 | **1, 1; 1, 1** | 0, 0 | 41 |
| to-0.42-at-3 | webkit | cure | 0 7 24 \| 56 93 127 160 190 222 | 0, 0; 0, 0 | 0, 0 | 40 |
| to-0.42-at-3 | webkit | c1112 | 0 10 18 \| 47 81 117 152 183 211 | 0, 0; 0, 0 | 0, 0 | 36 |
| to-1-at-3 | chromium GPU | plain | 0 11 24 \| 24 85 133 187 243 301 | **1, 1; 1, 1** | 0, 0 | 61 |
| to-1-at-3 | chromium GPU | r5 | 0 3 11 \| 11 27 51 81 115 149 | **1, 1; 1, 1** | 0, 0 | 45 |
| to-1-at-3 | chromium GPU | cure | 0 3 11 \| 27 50 80 114 153 193 | 0, 0; 0, 0 | 0, 0 | 41 |
| to-1-at-3 | chromium GPU | c1112 | 0 3 10 \| 25 54 81 119 156 196 | 0, 0; 0, 0 | 0, 0 | 47 |
| to-1-at-3 | webkit | plain | 0 11 36 \| 36 100 197 312 410 522 | **1, 1; 1, 1** | 0, 0 | 116 |
| to-1-at-3 | webkit | r5 | 0 6 31 \| 31 78 143 228 310 390 | **1, 1; 1, 1** | 0, 0 | 89 |
| to-1-at-3 | webkit | cure | 0 3 26 \| 68 132 206 288 365 449 | 0, 0; 0, 0 | 0, 0 | 87 |
| to-1-at-3 | webkit | c1112 | 0 4 26 \| 75 140 220 293 374 458 | 0, 0; 0, 0 | 0, 0 | 88 |
| to-0.42-at-12 | chromium GPU | plain | 156 178 197 \| 197 232 250 264 277 288 | **1, 1; 1, 1** | 0, 0 | 36 |
| to-0.42-at-12 | chromium GPU | r5 | 137 156 178 \| 178 197 214 228 244 257 | **1, 1; 1, 1** | 0, 0 | 22 |
| to-0.42-at-12 | chromium GPU | cure | 136 156 178 \| 197 214 230 244 257 269 | 0, 0; 0, 0 | 0, 0 | 23 |
| to-0.42-at-12 | chromium GPU | c1112 | 135 155 178 \| 197 212 230 244 257 269 | 0, 0; 0, 0 | 0, 0 | 25 |
| to-0.42-at-12 | webkit | plain | 291 318 336 \| 336 351 359 363 366 366 | **1, 1; 1, 1** | 9, 8 | 45 |
| to-0.42-at-12 | webkit | r5 | 287 311 335 \| 335 351 355 355 355 355 | **1, 1; 1, 1** | 0, 0 | 45 |
| to-0.42-at-12 | webkit | cure | 288 311 334 \| 351 355 355 355 355 355 | 0, 0; 0, 0 | 0, 0 | 46 |
| to-0.42-at-12 | webkit | c1112 | 282 309 331 \| 348 355 355 355 355 355 | 0, 0; 0, 0 | 0, 0 | 47 |
| to-1-at-12 | chromium GPU | plain | 158 178 197 \| 197 257 299 344 390 435 | **1, 1; 1, 1** | 0, 0 | 60 |
| to-1-at-12 | chromium GPU | r5 | 139 159 179 \| 179 204 231 261 294 327 | **1, 1; 1, 1** | 0, 0 | 35 |
| to-1-at-12 | chromium GPU | cure | 137 158 178 \| 200 224 257 289 323 355 | 0, 0; 0, 0 | 0, 0 | 42 |
| to-1-at-12 | chromium GPU | c1112 | 137 158 178 \| 200 223 257 289 323 356 | 0, 0; 0, 0 | 0, 0 | 35 |
| to-1-at-12 | webkit | plain | 289 317 336 \| 336 376 428 500 567 627 | **1, 1; 1, 1** | 0, 0 | 73 |
| to-1-at-12 | webkit | r5 | 287 311 333 \| 333 363 405 449 501 557 | **1, 1; 1, 1** | 0, 0 | 56 |
| to-1-at-12 | webkit | cure | 282 311 333 \| 363 405 455 507 563 599 | 0, 0; 0, 0 | 0, 0 | 56 |
| to-1-at-12 | webkit | c1112 | 282 309 329 \| 365 408 453 511 556 600 | 0, 0; 0, 0 | 0, 0 | 58 |

On the fifth round's patch every turn stalls one or two frames in Chromium (`763 763 763`
after an Escape, `245 245` after the trigger) and one in WebKit (`726 | 726 753`), and every
re-aim one frame, early or mid-screen, in both engines. On this patch no turn and no re-aim
stalls in any run, in either engine, on 11.1.1 or on 11.1.2: the box carries its speed into
the turn (`763 782 785 776 759` in Chromium, `719 | 748 731 678` in WebKit) and takes the
new rung on the next frame (`178 | 197 214`). 11.1.1 stalls once at a re-aim too, its
scalar's own (`24 | 24 61`), and never at a turn. On 11.1.2 with this patch, Chromium counts
one stand in the open in the cell lowered to 0.42 three frames in, in three of four runs
(none at the write): the run that says where puts it 40 frames after the write, at 352 px of
its 355 px rest. The lane rounds each frame to a whole pixel and counts a stand anywhere
more than 2 px short of rest, so a box moving under a pixel a frame in the settle's last
pixels would read as one; the first read (`data/r8/reaim-first/`) does not say where its two
fell. 11.1.1 with this patch counts none in that cell, nor does WebKit on either.

### keyframes.js's upright sheet: what the rule costs it, for the orchestrator

The rule takes the host's `open` as its answer, and one host keeps the dialog open while it
closes the sheet its own way. keyframes.js's upright phone sheet (`ControlsPaneWrapper.vue`
on `origin/master` at `9ede803f`: the comment at 212-219, `sheetMounted` at 685-687, the
fade at 720-812) answers a close glass asks for by setting its store's fact false and
holding the dialog open (`sheetMounted` keeps `sheetFading`) while it fades the plate out on
its own clock, 180 ms ease-in, a Web Animation on the plate's opacity; a frame after the
fade it lets the dialog close. Its comment gives the reason: glass's close, when it was
written, dropped the plate to its chrome floor and then removed it, and the fade hid that.
With this patch the engine reads that host as one that keeps the sheet open, and settles the
plate back to its rung while the site fades it.

The `kf-upright` cell has that shape (the hosts page; 390x844, a mouse; the header dragged
220 px down and let go):

| cell | engine | tree | px on screen from the release, every frame | opacity, the same frames | rises with more than 0.1 shown; gone after the release |
|---|---|---|---|---|---|
| kf-upright | chromium | plain | 84 52 40 30 21 14 8 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | 1 1 0.99 0.97 0.95 0.92 0.89 0.85 0.81 0.77 0.72 0.68 0.62 0.57 0.51 0.46 0.39 0.33 0.27 0.19 0.12 0.05 | 0; 547 ms |
| kf-upright | chromium | r5 | 84 84 68 55 44 34 28 19 14 9 5 2 0 0 0 0 0 0 0 0 0 0 | 1 1 1 0.99 0.97 0.95 0.92 0.89 0.86 0.81 0.78 0.73 0.68 0.62 0.57 0.51 0.45 0.39 0.34 0.26 0.2 0.12 | 0; 205 ms |
| kf-upright | chromium | cure | 84 67 70 80 92 107 123 137 156 172 187 201 214 225 237 247 255 263 270 275 281 284 | 1 1 0.98 0.97 0.94 0.92 0.89 0.85 0.81 0.76 0.72 0.67 0.62 0.56 0.51 0.45 0.39 0.32 0.27 0.18 0.12 0.04 | **19**; 622 ms |
| kf-upright | chromium | c1112 | 84 68 71 81 93 106 123 137 154 172 185 201 212 227 236 246 254 262 270 275 281 284 | 1 1 0.99 0.97 0.95 0.92 0.89 0.86 0.81 0.78 0.72 0.68 0.62 0.58 0.52 0.46 0.4 0.33 0.27 0.19 0.13 0.06 | **19**; 630 ms |
| kf-upright | webkit | plain | 84 47 19 4 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | 1 0.98 0.94 0.89 0.81 0.73 0.63 0.51 0.4 0.25 0.13 0 0 0 0 0 0 0 0 0 0 0 | 0; 558 ms |
| kf-upright | webkit | r5 | 84 48 20 3 0 0 0 0 0 0 0 0 | 1 0.99 0.94 0.89 0.82 0.71 0.62 0.52 0.39 0.24 0.11 0 | 0; 211 ms |
| kf-upright | webkit | cure | 84 59 70 94 129 160 193 219 240 259 274 283 288 273 248 221 194 164 140 114 94 75 | 1 0.98 0.95 0.88 0.81 0.72 0.62 0.51 0.39 0.24 0.11 0 0 0 0 0 0 0 0 0 0 0 | **9**; 646 ms |
| kf-upright | webkit | c1112 | 84 63 74 103 136 166 200 223 244 262 274 284 287 271 244 218 190 160 137 111 92 76 | 1 0.98 0.94 0.88 0.81 0.71 0.61 0.51 0.38 0.25 0.1 0 0 0 0 0 0 0 0 0 0 0 | **8**; 642 ms |
| kf-upright-now | chromium | plain | 84 52 40 30 21 14 7 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 | 0; 546 ms |
| kf-upright-now | chromium | r5 | 84 67 55 40 30 21 14 8 4 0 0 | 1 1 1 1 1 1 1 1 1 1 1 | 0; 96 ms |
| kf-upright-now | chromium | cure | 67 49 38 27 17 10 4 0 0 | 1 1 1 1 1 1 1 1 1 | 0; 80 ms |
| kf-upright-now | chromium | c1112 | 68 53 40 30 20 13 7 2 0 | 1 1 1 1 1 1 1 1 1 | 0; 78 ms |
| kf-upright-now | webkit | plain | 84 47 18 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 | 0; 562 ms |
| kf-upright-now | webkit | r5 | 84 47 17 0 | 1 1 1 1 | 0; 79 ms |
| kf-upright-now | webkit | cure | 43 19 3 0 | 1 1 1 1 | 0; 80 ms |
| kf-upright-now | webkit | c1112 | 49 17 1 0 | 1 1 1 1 | 0; 80 ms |

On 11.1.1 the plate goes down while it fades and the dialog closes 547 ms after the release
(558 ms in WebKit); on the fifth round's patch it slides out at the finger's speed while it
fades. On this patch it rises from 84 px to about 290 px while it fades from 1 to 0, on
11.1.1 and on 11.1.2 alike: 19 frames on which it rises with more than a tenth of it showing
in Chromium, 8 or 9 in WebKit, which paints about half as many. Then the dialog closes and
the box leaves, unseen in both engines. On a phone that reads as a sheet flicked away that
jumps back up as it vanishes.

Glass cannot tell this host from a refusing one: both keep `open` true and write no rung.
The cure belongs to keyframes.js, and the fade is no longer needed for the reason its
comment gives, since this patch's close slides the whole plate out at its size with no drop
to the floor. The `kf-upright-now` cell is the same sheet whose host closes the dialog at
once on a close glass asks for: the plate slides out from where the finger let go and is
gone 80 ms after the release, with no rise, on this patch, in both engines. keyframes.js
could keep its fade for closes the site starts (the dock's Controls seat) and close at once
on one glass asks for. This record does not change keyframes.js; the orchestrator routes the
line, and gate step 17 watches it on the device.

### The critic's notes

1. **The travel reads `innerWidth` and `innerHeight`.** Kept, for a reason this round did
   not read on a device: on iOS `innerHeight` follows the toolbar, growing as it shrinks,
   and a box fixed to the foot follows the foot it shows, while
   `documentElement.clientHeight` keeps the height with the toolbar shown. Read from that, a
   bottom sheet's travel would stop short of the edge by the toolbar's height whenever the
   toolbar has shrunk, which is gate step 12's case. The pinch-zoom case the note raises
   stays unread (limit 21).
2. **The path is cut at three seconds.** Kept, unchanged: no consumer read sets a tempo
   above 1 (limit 22).
3. **Script resizes the box between rungs.** Still so, and this round adds one case: the
   settle back after a refused close (item 1) is a rung change from where the finger let go,
   on the rung spring. The ruling's "script driving the box only while a finger holds it" is
   met for the open and the close.
4. **A leg that cannot find its plate lands at once, and says nothing.** Not taken. The
   engine is handed no parts on purpose with motion off, and it cannot tell that from a
   plate that is missing without a new contract between SheetContent and the engine; no case
   here or in the critic's reads reached it.
5. **atlas's entity sheet leaves at once.** The note tells atlas, with an ask
   (`EntityDetail.vue:313-323` and its `v-if="item"` at 402-403, on the live line
   `u/lv-atlas` at `da0528f`).
6. **repin-ink's patch fails a hunk on 11.1.2 on its own.** Moot: repin-ink landed on
   `release/11.1.2` as `952126cf2`, and this patch applies on it (below). That commit shares
   no file with this patch.
7. **Name the tree each table was read on.** Every table in this round names its trees:
   `plain` is `release/11.1.1` at `82d8691c8`, `r5` it with the fifth round's patch, `cure`
   it with this patch, and `c1112` `release/11.1.2` at `952126cf2` with this patch. The
   note's "in my readings of 11.1.2" now rests on `c1112`.
8. **WebKit's frost sampler and the plate.** The `halo` lane reads the gap on every frame
   (below).
9. **The cure's slower WebKit runs.** Each cell of witness-r8 records its wall time, and the
   batch each tree's (below).

### What the fifth round said that this round withdraws

- "A close that lands while the host keeps the dialog open (keyframes.js's landscape rail)
  leaves the box past its edge until the next leg" (item 2 there): no next leg came for a
  host at its resting rung, so the rail and Home Assistant's held sheet stayed out of sight
  (the critic's item 1). This patch runs no close while the dialog is open.
- "Each leg holds its first sample until the next frame and runs from there" (item 2 there):
  only a leg that starts wholly past its edge holds it now (item 2 above).
- "A fling to 0 closes by the slide at the finger's speed" (its changes): only when the host
  closes in its answer.
- Its "Applying it" on dock-frames: the two of dock-frames' frame-cap tests that failed on
  the combined tree pass with dock-frames' current patch (below). Its repin-leave hunks:
  restated for repin-leave's current patch (below).

### The rule (the fifth round's, with the release)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not, its
  own trigger included, closes it and presses nothing under it, with one exception: beside a
  menu or a popover opened in a modal Dialog or Sheet, the tap that closes it lands on the
  modal plate and presses what is under it there;
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet, and closes the surface unless the site keeps it open; its strip
  is not dimmed. A sheet that should dim the page and spend the tap beside it on the close
  is a modal one (MB-07, as ruled).

At every width and by every input:

- a sheet without detents slides by its own size plus its gap to the edge it leaves by, so
  it starts and ends wholly past that edge;
- a sheet with detents opens and closes by a slide of the whole box at the size it rests or
  stands at, which the compositor runs, its frost sampler and its scrim on the same clock; a
  leg that takes over from a moving box starts from where it stands on the next frame;
  script moves its box under a finger and between rungs;
- a release toward the edge asks the host to close; the sheet leaves only when the host
  closes it, and otherwise settles back to its rung from where the finger let go;
- the root lock keeps the page's flow where it was on whichever side the bar left.

With a mouse on a fine pointer nothing else changes from 11.1.1 at any width. The scrim's
press change, the scrim law, the exit clock's last frame, the detented region's and body's
block-only scroll and the `scroll` region's `contain` are the fourth round's, unchanged.

### The changes (from the fifth round's patch)

`cure.patch`, 24 files (17 in `src`, 7 tests), the same files as the fifth round's
(`cure-round5.patch`, kept beside it). Three change:

- `sheet/detents/use.ts`: a release toward the edge asks the host, keeps the finger's speed
  for the close the host's answer starts, and once that answer has rendered settles the
  sheet back to its seated rung if the dialog is still open (`onPointerup`); `parked`, its
  branch in the open watcher and `leave`'s own speed argument are gone, and a close that
  lands always lets the box go (`land`). The scope's disposal is remembered, so an answer
  that renders after the sheet is gone does nothing.
- `sheet/detents/travel.ts`: only a leg that starts wholly past its edge holds its first
  sample to the next frame; every other leg starts its clock at the document timeline's
  current time (`playTravel`).
- `tests/components/sheet/sheet-travel.test.ts` (8 tests, three new): a leg from a box on
  screen starts at once and only one from past the edge waits; a release toward the edge
  that the host refuses settles back to its rung and runs no close; one the host accepts in
  its answer closes from where the finger let go, at the size it stood at, moving toward the
  edge. The stand-in for `Element.animate` records `pause` and a set `startTime`.

The two new tests of the cures fail on the fifth round's engine and pass on this one: with
the fifth round's `use.ts` the refused release fails (a close slide runs); with its
`travel.ts` the clock test fails (every leg pauses, none has its start set). Logs:
`harness/logs/r8/mutant-use.log`, `mutant-travel.log`. The third, the accepted release,
passes on both, as it should: that path is unchanged.

### The witnesses

Playwright's headless Chromium shell 149.0.7827.55 and its WebKit 26.5 (not Safari), from
`harness/`, one browser per run and a new context per cell, each closed in `finally`. The
four trees were under `trees/` (`b6-plain`, `b6-r5`, `b6-cure`, `b6-1112`), each a `git
archive` less `docs/`, `tests/docs/` and `tests-visual/`, with `node_modules` linked from
the main checkout and its page built by `build-r8.sh` (the record's page on `?ps=1`, the
hosts page on `?r8=1`). The data are in `harness/data/r8/`, the logs in `harness/logs/r8/`,
and `summarize-r8.py` prints every table here from them. witness-r8's lanes read all four
trees (`halo` three, not `c1112`); G-2's lanes read `cure` and `c1112` (`exits.mjs` and
`witness-r7.mjs frames`; `stall`, in Chromium, `cure` only), against the fifth round's
reading of `plain` (`data/r7/`), whose `src` and `tests` are `b6-plain`'s file for file.
Where a lane says GPU, Chromium ran on ANGLE Metal and every cell recorded `ANGLE (Apple,
ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)`; `held` and `exits.mjs` ran on
Chromium's software lane, as in the earlier rounds.

**G-2, read again on this patch.** Every exit by cell (`exits.mjs`, its routes folded: the
open's first painted frame as px of the plate on screen, the most of the plate seen on a
frame before it unmounts, the painted exit frames, the largest fall between two of them, and
the detented scrim's cuts):

Chromium:

| cell (routes) | 11.1.1 (data/r7): first frame px; last frame seen at most; exit frames; largest fall; scrim | cure | 11.1.2 with the cure |
|---|---|---|---|
| bottom-modal (close, escape, scrim) | 390x0; 0.44 %; 31-32; 0.075; no cut | 390x0; 0.00 %; 32-34; 0.043; no cut | 390x0; 0.00 %; 32-33; 0.044; no cut |
| top-modal (close, escape, scrim) | 390x0; **2.23 %**; 30-31; 0.075; no cut | 390x0; 0.00 %; 33-33; 0.042; no cut | 390x0; 0.00 %; 33-34; 0.045; no cut |
| bottom-free (close, escape, press, trigger) | 390x0; **2.37 %**; 30-32; 0.076; none | 390x0; 0.00 %; 33-33; 0.042; none | 390x0; 0.00 %; 33-34; 0.047; none |
| det-tall (close, drag, escape, scrim) | 390x0; **100.64 %**; 1-95; **1.006**; **cuts** | 390x0; 0.00 %; 48-88; 0.098; no cut | 390x0; 0.00 %; 47-94; 0.104; no cut |
| pdrawer (close, drag, escape, press) | 390x0; 0.00 %; 91-107; 0.05; none | 390x0; 0.00 %; 50-91; 0.053; none | 390x0; 0.00 %; 51-89; 0.055; none |
| right-modal (close, escape, scrim) | 0x900; 0.47 %; 20-21; 0.076; no cut | 0x900; 0.00 %; 24-24; 0.076; no cut | 0x900; 0.00 %; 26-28; 0.076; no cut |
| left-modal (close, escape, scrim) | 0x900; **4.69 %**; 19-21; 0.076; no cut | 0x900; 0.00 %; 24-27; 0.076; no cut | 0x900; 0.00 %; 26-26; 0.076; no cut |
| right-free (close, escape, press, trigger) | 0x900; **4.56 %**; 21-22; 0.076; none | 0x900; 0.00 %; 27-29; 0.076; none | 0x900; 0.00 %; 24-28; 0.076; none |
| drawer (close, escape, trigger) | 0x900; **2.33 %**; 21-22; 0.076; none | 0x900; 0.00 %; 28-28; 0.076; none | 0x900; 0.00 %; 28-29; 0.076; none |
| right-det (close, escape, scrim) | 42x900; **4.17 %**; 52-55; **0.464**; **cuts** | 0x900; 0.00 %; 32-33; **0.419**; no cut | 0x900; 0.00 %; 32-35; **0.338**; no cut |
| left-det (close, escape) | 42x900; **4.28 %**; 49-52; **0.626**; **cuts** | 0x900; 0.00 %; 33-34; **0.352**; no cut | 0x900; 0.00 %; 33-34; **0.357**; no cut |
| det-free (close, escape, press, trigger) | 390x0; 0.00 %; 81-84; 0.147; none | 390x0; 0.00 %; 49-52; 0.097; none | 390x0; 0.00 %; 50-51; 0.099; none |
| pdrawer-bar (trigger) | 390x0; 0.00 %; 93-93; 0.054; none | 390x0; 0.00 %; 52-52; 0.054; none | 390x0; 0.00 %; 52-52; 0.051; none |
| right-det-free (close, escape, trigger) | 42x900; **4.17 %**; 58-60; **0.526**; none | 0x900; 0.00 %; 33-34; **0.404**; none | 0x900; 0.00 %; 34-36; **0.44**; none |
| inset-desk (close, escape, trigger) | 20x743; **7.11 %**; 21-22; 0.076; none | 0x743; 0.00 %; 25-27; 0.08; none | 0x743; 0.00 %; 29-30; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x747; **5.38 %**; 20-23; 0.076; none | 0x747; 0.00 %; 25-29; 0.08; none | 0x747; 0.00 %; 27-29; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **4.84 %**; 31-32; 0.073; none | 0x350; 0.00 %; 32-34; 0.044; none | 0x350; 0.00 %; 32-34; 0.048; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **7.15 %**; 30-31; 0.075; none | 0x350; 0.00 %; 32-33; 0.044; none | 0x350; 0.00 %; 32-33; 0.047; none |

Webkit:

| cell (routes) | 11.1.1 (data/r7): first frame px; last frame seen at most; exit frames; largest fall; scrim | cure | 11.1.2 with the cure |
|---|---|---|---|
| bottom-modal (close, escape, scrim) | 390x0; **3.84 %**; 17-17; 0.076; no cut (did not close: scrim) | 390x0; 0.00 %; 18-18; 0.076; no cut | 390x0; 0.00 %; 18-19; 0.076; no cut |
| top-modal (close, escape, scrim) | 390x0; **2.51 %**; 17-17; 0.076; no cut (did not close: scrim) | 390x0; 0.00 %; 18-18; 0.076; no cut | 390x0; 0.00 %; 18-18; 0.076; no cut |
| bottom-free (close, escape, press, trigger) | 390x0; **3.95 %**; 17-18; 0.076; none | 390x0; 0.00 %; 18-19; 0.076; none | 390x0; 0.00 %; 18-18; 0.076; none |
| det-tall (close, drag, escape, scrim) | 390x0; 0.00 %; 45-47; 0.122; **cuts** (did not close: scrim) | 390x0; 0.00 %; 25-26; 0.105; no cut | 390x0; 0.00 %; 26-26; 0.107; no cut |
| pdrawer (close, drag, escape, press) | 390x0; 0.00 %; 46-47; 0.1; none | 390x0; 0.00 %; 25-25; 0.105; none | 390x0; 0.00 %; 25-26; 0.11; none |
| right-modal (close, escape, scrim) | 0x900; **2.75 %**; 17-18; 0.076; no cut | 0x900; 0.00 %; 18-19; 0.076; no cut | 0x900; 0.00 %; 18-18; 0.076; no cut |
| left-modal (close, escape, scrim) | 0x900; **3.67 %**; 17-18; 0.076; no cut | 0x900; 0.00 %; 18-18; 0.076; no cut | 0x900; 0.00 %; 18-18; 0.076; no cut |
| right-free (close, escape, press, trigger) | 0x900; **3.06 %**; 17-18; 0.076; none | 0x900; 0.00 %; 18-18; 0.076; none | 0x900; 0.00 %; 18-18; 0.076; none |
| drawer (close, escape, trigger) | 0x900; **2.55 %**; 17-18; 0.076; none | 0x900; 0.00 %; 18-18; 0.076; none | 0x900; 0.00 %; 18-18; 0.076; none |
| right-det (close, escape, scrim) | 42x900; **4.17 %**; 45-46; 0.106; **cuts** | 0x900; 0.00 %; 25-26; 0.111; no cut | 0x900; 0.00 %; 25-26; 0.105; no cut |
| left-det (close, escape) | 42x900; **4.17 %**; 46-46; 0.104; **cuts** | 0x900; 0.00 %; 25-26; 0.106; no cut | 0x900; 0.00 %; 25-27; 0.109; no cut |
| det-free (close, escape, press, trigger) | 390x0; 0.00 %; 45-46; 0.106; none | 390x0; 0.00 %; 25-25; 0.111; none | 390x0; 0.00 %; 25-26; 0.106; none |
| pdrawer-bar (trigger) | 390x0; 0.00 %; 46-46; 0.104; none | 390x0; 0.00 %; 26-26; 0.106; none | 390x0; 0.00 %; 26-26; 0.1; none |
| right-det-free (close, escape, trigger) | 42x900; **4.17 %**; 45-47; **0.22**; none | 0x900; 0.00 %; 25-27; 0.111; none | 0x900; 0.00 %; 26-26; 0.104; none |
| inset-desk (close, escape, trigger) | 20x742; **7.26 %**; 17-18; 0.076; none | 0x742; 0.00 %; 18-18; 0.08; none | 0x742; 0.00 %; 18-18; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x746; **7.26 %**; 17-17; 0.076; none | 0x746; 0.00 %; 18-18; 0.08; none | 0x746; 0.00 %; 18-18; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **7.97 %**; 17-18; 0.08; none | 0x350; 0.00 %; 18-18; 0.08; none | 0x350; 0.00 %; 18-19; 0.08; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **6.77 %**; 17-18; 0.076; none | 0x350; 0.00 %; 18-19; 0.08; none | 0x350; 0.00 %; 18-19; 0.08; none |

On this patch and on 11.1.2 with it, in Chromium, the open's first painted frame shows none
of any sheet and the last frame before the unmount shows none, on every cell and route, with
no scrim cut; on 11.1.1 the side detented sheets show their 42 px stub on both, the inset
cells 20 px, and up to 7.15 % on a last frame. The side detented sheets' largest falls in
this software lane, 0.34 to 0.44 of the plate on the cure and on 11.1.2, are where the lane
drops frames, as in the fifth round; on the GPU lane (the frames table below) no fall
between two frames passes 0.06 on either. WebKit reads the same on this patch and on 11.1.2
with it: none of any sheet on the open's first painted frame or on the last frame before the
unmount, on every cell and route, and no scrim cut. On 11.1.1 WebKit shows up to 7.97 % on a
last frame, the side detented sheets' 42 px stub on the first, and a cut scrim on the tall
sheet and the side detented ones.

The frames lane (`witness-r7.mjs frames`; three runs per cell):

| cell | engine | tree | open's first frame px | box along the axis, open / close | largest rise / fall between two frames | last frame px (seen) | gaps over 40 ms |
|---|---|---|---|---|---|---|---|
| right-det-free | chromium GPU | plain | **42** | 42-1010 / **42-1008** | 0.0874 / 0.0521 | **42 (4.17 %)** | 0 |
| right-det | chromium GPU | plain | **42** | 42-1010 / **42-1008** | 0.0603 / 0.0595 | **42 (4.17 %)** | 0 |
| det-tall | chromium GPU | plain | 0 | 591-591 / **171-591** | 0.0571 / 0.0531 | 0 (0.00 %) | 0 |
| pdrawer | chromium GPU | plain | 0 | 760-760 / **171-760** | 0.0574 / 0.0601 | 0 (0.00 %) | 0 |
| right-det-free | chromium GPU | cure | 0 | 1008-1008 / 1008-1008 | 0.0654 / 0.0538 | 0 (0.00 %) | 0 |
| right-det | chromium GPU | cure | 0 | 1008-1008 / 1008-1008 | 0.0513 / 0.0532 | 0 (0.00 %) | 0 |
| det-tall | chromium GPU | cure | 0 | 591-591 / 591-591 | 0.052 / 0.0526 | 0 (0.00 %) | 0 |
| pdrawer | chromium GPU | cure | 0 | 760-760 / 760-760 | 0.0532 / 0.0547 | 0 (0.00 %) | 0 |
| right-det-free | chromium GPU | c1112 | 0 | 1008-1008 / 1008-1008 | 0.068 / 0.056 | 0 (0.00 %) | 0 |
| right-det | chromium GPU | c1112 | 0 | 1008-1008 / 1008-1008 | 0.0572 / 0.0588 | 0 (0.00 %) | 0 |
| det-tall | chromium GPU | c1112 | 0 | 591-591 / 591-591 | 0.0513 / 0.0537 | 0 (0.00 %) | 0 |
| pdrawer | chromium GPU | c1112 | 0 | 760-760 / 760-760 | 0.053 / 0.0512 | 0 (0.00 %) | 0 |
| right-det-free | webkit | plain | **42** | 42-1010 / **42-1008** | 0.1091 / 0.1104 | **42 (4.17 %)** | 0 |
| right-det | webkit | plain | **42** | 42-1010 / **42-1008** | 0.106 / 0.1116 | **42 (4.17 %)** | 0 |
| det-tall | webkit | plain | 0 | 591-591 / **171-591** | 0.1027 / 0.1772 | 0 (0.00 %) | 0 |
| pdrawer | webkit | plain | 0 | 760-760 / **171-760** | 0.1051 / 0.1278 | 0 (0.00 %) | 0 |
| right-det-free | webkit | cure | 0 | 1008-1008 / 1008-1008 | 0.1077 / 0.1114 | 0 (0.00 %) | 0 |
| right-det | webkit | cure | 0 | 1008-1008 / 1008-1008 | 0.1069 / 0.1052 | 0 (0.00 %) | 0 |
| det-tall | webkit | cure | 0 | 591-591 / 591-591 | 0.1098 / 0.1111 | 0 (0.00 %) | 0 |
| pdrawer | webkit | cure | 0 | 760-760 / 760-760 | 0.1056 / 0.1114 | 0 (0.00 %) | 0 |
| right-det-free | webkit | c1112 | 0 | 1008-1008 / 1008-1008 | 0.1049 / 0.1111 | 0 (0.00 %) | 0 |
| right-det | webkit | c1112 | 0 | 1008-1008 / 1008-1008 | 0.1066 / 0.1089 | 0 (0.00 %) | 0 |
| det-tall | webkit | c1112 | 0 | 591-591 / 591-591 | 0.1017 / 0.1279 | 0 (0.00 %) | 0 |
| pdrawer | webkit | c1112 | 0 | 760-760 / 760-760 | 0.1102 / 0.1114 | 0 (0.00 %) | 0 |

The stall lane (Chromium on the GPU lane; a 200 ms task on the page's thread 60 ms after the
trigger or Escape; screencast frames):

| cell | leg | tree | frames in the hold, distinct edges | largest move between two frames (from, to, gap ms) |
|---|---|---|---|---|
| right-det-free | open | plain | 17, 1 | 630 (326, 956, 8) |
| right-det-free | close | plain | 19, 1 | 588 (630, 42, 18) |
| right-det | open | plain | 19, 2 | 670 (286, 956, 8) |
| right-det | close | plain | 18, 1 | 582 (626, 44, 8) |
| det-tall | open | plain | 19, 1 | 397 (163, 560, 8) |
| det-tall | close | plain | 18, 1 | 345 (371, 26, 8) |
| pdrawer | open | plain | 17, 1 | 475 (246, 721, 8) |
| pdrawer | close | plain | 19, 1 | 444 (477, 33, 6) |
| right-det-free | open | cure | 18, 18 | 102 (276, 378, 16) |
| right-det-free | close | cure | 18, 18 | 100 (784, 684, 24) |
| right-det | open | cure | 19, 19 | 94 (228, 322, 16) |
| right-det | close | cure | 18, 18 | 98 (730, 632, 24) |
| det-tall | open | cure | 19, 19 | 56 (248, 304, 17) |
| det-tall | close | cure | 18, 18 | 57 (397, 340, 26) |
| pdrawer | open | cure | 19, 19 | 74 (136, 210, 17) |
| pdrawer | close | cure | 19, 19 | 71 (476, 405, 17) |

On this patch the edge moves on every screencast frame of the hold, by at most 102 px
between two, as on the fifth round's; on 11.1.1 it stands at one or two places and then
lands 345 to 670 px on in one frame.

**The frost sampler on every frame** (`witness-r8.mjs halo`, the critic's note 8; the modal
right detented sheet at 1440 by mouse and the tall bottom one at 390):

| cell | engine | tree | open: frames, largest gap px, frames over 1 px | at rest | close: frames, largest gap px, frames over 1 px |
|---|---|---|---|---|---|
| right-det | chromium | plain | 144, 0, 0 | 0 | 89, 0, 0 |
| right-det | chromium | r5 | 144, 0, 0 | 0 | 51, 0, 0 |
| right-det | chromium | cure | 145, 0, 0 | 0 | 50, 0, 0 |
| right-det | webkit | plain | 73, 0, 0 | 0 | 47, 0, 0 |
| right-det | webkit | r5 | 73, 5.9, 10 | 0 | 27, 5.9, 8 |
| right-det | webkit | cure | 73, 5.8, 12 | 0 | 25, 5.9, 13 |
| det-tall | chromium | plain | 146, 0.1, 0 | 0 | 89, 0.1, 0 |
| det-tall | chromium | r5 | 146, 0, 0 | 0 | 51, 0, 0 |
| det-tall | chromium | cure | 146, 0, 0 | 0 | 51, 0, 0 |
| det-tall | webkit | plain | 73, 0.1, 0 | 0 | 45, 0, 0 |
| det-tall | webkit | r5 | 73, 3.5, 9 | 0 | 27, 3.5, 10 |
| det-tall | webkit | cure | 73, 3.5, 10 | 0 | 26, 3.5, 9 |

In Chromium the sampler's edge meets the plate's on every frame of both legs, on every tree
(0.1 px at most). In WebKit 11.1.1 also meets it (0.1 px); on the fifth round's patch and on
this one the two part in motion, by up to 5.9 px on the side sheet at 1440 and 3.5 px on the
tall bottom sheet, on 8 to 13 frames of each leg, and meet at rest (0 px). This round's
patch reads as the fifth round's, so its change to the start of a leg neither causes nor
cures it: the open, whose plate and sampler hold their first sample and play together on the
next frame, and the close, whose clocks all start at one time, both show it. The critic's
question, a lag in motion or an offset at rest, is answered: in motion only. The gap follows
the speed, largest where the box moves fastest and falling to 0 as it settles, and it reads
0 on some frames between frames that do not, which fits the two boxes read at slightly
different times on some frames rather than a box out of place. Whether WebKit paints them
apart or only reports them apart to the page's read is not read; gate step 8 now watches the
sheet's frosted edge as it moves.

**Unit tests and the typecheck.** The unit suite (`vitest run --maxWorkers=2`) on `b6-cure`:
2453 passed and 41 failed of 2512 tests. 40 of the 41 are 11.1.1's own, the same 40 names it
fails without the patch (`logs/r7/vitest-plain.fails`). The 41st is the boot-graph gate's
freshness test (`tests/gates/boot-graph.test.ts`, "the dist-demo it measures is NEWER than
every source"): the tree's demo build (10:53) is older than its `travel.ts` and `use.ts`
(10:58), which the mutation check above swapped out and back after the build. Those two
files hold the same bytes as before, and the tree's `src` and `tests` equal 11.1.1 with
`cure.patch` file for file (read again at 11:46). On `b6-1112`: 2456 passed and 40 failed of
2514, the same 40 names the fifth round's critic read on 11.1.2 with its patch
(`logs/k5/vitest-1112.fails`). The three new tests in `sheet-travel.test.ts` pass on both
(`logs/r8/vitest-b6-cure.log`, `vitest-b6-1112.log`). `vue-tsc --noEmit -p
tsconfig.src.json` is clean on `b6-cure` and on `b6-1112` (`logs/r8/tsc-*.log`, rc 0).

**Each cell's wall time** (the critic's note 9). In WebKit each cell of witness-r8 took 2.2
to 3.8 s, with the medians by lane (2.2 s for `reaim`, 2.3 s for `turn`, 3.4 s for `halo`,
3.5 s for `held`) within 0.1 s of one another on 11.1.1, the fifth round's patch, this one
and 11.1.2 with it. Each tree's batch took the same time as the others' in every lane (18 to
19 s for `held`, 25 s for `turn`, 18 s for `reaim`, 7 to 8 s for `halo`), and `exits.mjs`
took 195 s on the cure and 196 s on 11.1.2, against the critic's 6.3 min on 11.1.1 and 17.5
min on the cure. The critic's slow runs did not recur on either patch, so their cause stays
unread; the cells' times do not point to the slide costing the page's thread.

### Applying it

`combine-r8.sh` (no browser): fresh `git archive`s of `release/11.1.1` (`82d8691c8`) and
`release/11.1.2` (`952126cf2`) less `docs/` and `tests/docs/`, patched with `patch -p1 -F0
-N` (no fuzz), each lane's patch before and after this one. The log is
`harness/logs/r8/combine.log`; the lanes' patches were copied at 10:20 into
`harness/logs/r8/lanes/`, with their sha256 in `logs/r8/lane-patches.sha`.

| check | result |
|---|---|
| the cure alone on `release/11.1.1` | clean, no offset; the tree is `trees/b6-cure`, file for file |
| the cure on `release/11.1.2` (the colour-mix `c282eb821`, atlas-rows `9cbb5a314`, overflow `45843612b`, the ci commit `5269259a0`, and repin-ink `952126cf2`) | clean, 15 hunks at an offset, in the four files 11.1.2 changed that this patch touches; typecheck clean (`logs/r8/tsc-b6-1112.log`); the full unit suite below |
| repin-ink's `cure.patch` (sha256 `80f404b2…ba77`, 03:51), on 11.1.1, each order | clean, no offset, the same tree either way; on 11.1.2 it is the landed `952126cf2`, which shares no file with this patch |
| dock-frames' `cure-11.1.2.patch` (sha256 `3d738bf8…5b4e`, 10:10; against `v11.1.1`), on 11.1.1 and on 11.1.2, each order | clean, offsets only (3 or 4 hunks on 11.1.1, 8 to 19 on 11.1.2), the same tree either way |
| repin-leave's `cure.patch` (sha256 `9c318fa1…138c`, 07:29, against `v11.1.1`) on 11.1.1, and its `cure-release-11.1.2.patch` (sha256 `47fb857e…efb5`, 10:03) on 11.1.2, each order | 7 hunks of this patch fail in each order, in five files (below) |

The shared hunks:

- **release/11.1.2.** `DialogContent.vue` (`9cbb5a314`, the Dialog body and a Dialog over
  another surface): this patch's two hunks, the overlay import and `useOverlayOutside` after
  the shortcut barrier, take an offset of one line. `SelectContent.vue` (`9cbb5a314`, the
  Select's close): this patch's clear layer at the head of the portal's template takes 19
  lines. `SheetContent.vue` (`9cbb5a314`'s modal layer order and its focus hand-off at the
  logical close's render): this patch's hunks (the `sheetEdgeGap` import, the engine's
  parts, the gap watcher, the translate) sit between them at offsets of 1 to 7 lines.
  `sheet/styles.css` (`45843612b`'s `minmax(0, 1fr)` columns, `9cbb5a314`'s `pan-x` rule in
  the header and the full rung's `max-block-size`): five hunks at 3 to 20 lines. No line is
  changed by both. `952126cf2` (repin-ink) changes nine files, none of them this patch's.
- **dock-frames.** Two files in common, no line changed by both:
  `popover/PopoverContent.vue` (dock-frames' `reference: props.reference ??
  ownTrigger.value` and its `ownTrigger` block; this patch's imports, the barrier's comment,
  the touch hold after the barrier and the layer in the template) and
  `composables/motion/spring/exitClock.ts` (dock-frames' frame step, now capped at one 30 Hz
  frame; this patch's `done` on the frame after the last). The doc comment this patch puts
  on `runExitClock` says the clock "advances by at most one 60 Hz frame per frame", which
  dock-frames' cap changes; whichever lands second restates that line. The fifth round's two
  failing frame-cap tests are gone: dock-frames' current `useDockSpring.frame-cap.test.ts`
  (12 tests) passes on its own and with this patch, with the exit-clock and sheet-travel
  tests (22 of 22; `logs/r8/dock-b6-dock.log`, `dock-b6-dockonly.log`).
- **repin-leave.** It shares eight files with this patch. The failing hunks, the same in
  either base:
  - `dialog/DialogContent.vue` (1): the overlay import list (this patch adds
    `useOverlayOutside`; repin-leave drops `useLeaveFinished`);
  - `popover/Popover.vue` (1): the `modal` prop's doc comment, which both restate;
  - `popover/PopoverContent.vue` (2): the import list, and the clear layer in the template,
    which repin-leave lays for a modal popover and this patch under every click popover
    opened by touch;
  - `sheet/SheetContent.vue` (2): the import list, and the comment over the detented style
    (repin-leave moves the plate's opacity to its sheet root);
  - `sheet/detents/use.ts` (1): `onFrame`, where repin-leave lets a closing sheet go once
    its scalar passes the edge and this patch has no scalar close (the slide's path ends
    where it first reaches the edge, the same rule).

  Beyond the text, the fifth round's three points stand: one of the two clear layers must
  go, the scrim and the frost sampler must be found from repin-leave's sheet root rather
  than as the plate's siblings, and repin-leave's `onFrame` rule has no scalar close to act
  on here. These want one hand, and the orchestrator's call on which lands first.

### The limits (the fifth round's, updated)

1 to 15, 17 and 18 are the fifth round's, unchanged. 16 is restated, and 19 to 22 are new.

16. **A rung change mid-open, and a press mid-slide.** Read in a browser this round: a rung
    written three or twelve frames into the open is taken on the next frame with no stall
    (the re-aim lane), and the fifth round's critic read the press (`grab`). A rung a host
    writes later than that, after the open has landed, settles by script as before.
19. **A refused release settles back by script.** The return from where the finger let go is
    a rung change on the rung spring, so the box takes a new size on each frame of it (31
    frames at 120 Hz in Chromium), and a hard fling dips toward the edge first (the rail: 44
    px at the release, 24 at the least). A host that answers later than its own render (an
    await before it closes) has its sheet settle back first and leave from its rung when it
    closes.
20. **A host that keeps the dialog open while it closes the sheet its own way** sees the
    sheet settle back as it goes: keyframes.js's upright sheet rises from 84 to about 290 px
    while it fades (above). Glass cannot tell that host from one that refuses; the remedy is
    the host's (close at once on a close glass asks for).
21. **The travel reads `innerWidth` and `innerHeight`** (the critic's note 1). Under a pinch
    zoom on iOS, where `innerHeight` may report the visible part only, a detented sheet
    closed on a zoomed page could stop short of the edge by the part out of view. Not read
    on a device; the reason the read stays is in the critic's notes above.
22. **The path is cut at three seconds** (`MAX_STEPS`): above a site `--motion-tempo` of
    about 7.2 the last sample jumps to the end. No consumer read sets a tempo above 1.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari. Every engine reading here is Playwright's
  headless WebKit 26.5 or Chromium 149.0.7827.55, not a shipping browser.
- **A finger swipe in WebKit**: the held lane drags with a mouse there, on the pointer path
  the engine takes for a finger (Chromium reads the rail by a finger too). An iPad, a touch
  laptop, Firefox, Android Chrome: as in the fifth round.
- **The stall and video lanes in WebKit** (limit 18), and **the rtl lane**, whose code this
  round does not change: the fifth round's reads stand.
- **The record's earlier batteries** (`probe.mjs`, `modal.mjs`, `nested.mjs`, `cuts.mjs`):
  this round changes only the detented sheet's release toward the edge and the start of a
  leg, which `exits.mjs`, the frames lane and witness-r8 read.
- **No consumer page on the cure.** keyframes.js's rail and upright sheet, Home Assistant's
  held sheet and atlas's entity sheet are read through cells shaped like them on the hosts
  page; keyframes.js's site was read as deployed in the fifth round.
- **The release battery** on the cured tree.
- **The `halo` lane on 11.1.2**: it read 11.1.1, the fifth round's patch and this one.
- **Any lane with repin-leave's patch beside this one**: seven hunks fail in each order, so
  no tree holds the two.
- **repin-ink's and dock-frames' patches beside this one in a browser.** Both apply with it;
  repin-ink's is part of `c1112`, and dock-frames' was read only by its unit tests and this
  patch's (below, "Applying it").

### Running it again

Four plain directories under `trees/`, each a `git archive` less `docs/`, `tests/docs/` and
`tests-visual/`, with `node_modules` linked from the main checkout: `b6-plain`
(`release/11.1.1` at `82d8691c8`), `b6-r5` (it with `cure-round5.patch`), `b6-cure` (it with
`cure.patch`) and `b6-1112` (`release/11.1.2` at `952126cf2` with `cure.patch`).
`build-r8.sh <tree>` builds the record's page and the hosts page (`hosts-r8/`) into a tree.
`chain-r8.sh` runs, one guarded run after another, `lanes-r8.sh chromium` (the four builds,
then every Chromium lane), `lanes-r8.sh webkit` under `--exclusive webkit`, and the unit
suites of `b6-cure` and `b6-1112`; `chain-b-r8.sh` is its second half, from a Chromium
re-aim read (below). `lanes-r8.sh <engine>` runs `batch-r8.sh <engine> witness-r8.mjs <lane>
[gpu]` for `held`, `turn`, `reaim` and `halo`, then `exits.mjs` and `witness-r7.mjs frames`
on `cure` and on `c1112` (and in Chromium `stall` on `cure`). `batch-r8.sh` serves the trees
in `R8_TREES` (ports 5591 to 5594) as children of the batch and stops them by PID on exit.
`combine-r8.sh` runs the application checks; `summarize-r8.py` prints the tables. New this
round: `witness-r8.mjs`, `hosts-r8/`, `build-r8.sh`, `batch-r8.sh`, `lanes-r8.sh`,
`chain-r8.sh`, `chain-b-r8.sh`, `combine-r8.sh`, `builds-r8.sh` and `summarize-r8.py`.

**Runs stopped; none refused.** The guard refused no run and ended none on its limits. The
seat stopped four runs, each logged where it stopped (`logs/r8/builds.log`,
`logs/r8/chain.log`), and each lane they left unread was read once afterwards:

- `builds-r8.sh` at 10:28:44, after its four builds and as its typecheck began, to keep the
  unit suites behind the browser lanes (one heavy run at a time); the typecheck ran alone at
  10:31.
- `chain-r8.sh` at 10:43:44, during its Chromium lanes, to add a cell to the hosts page and
  rebuild. The guard ended the Chromium run with it, its caller gone, at 10:43:45, after
  `held` on all four trees and `turn` on 11.1.1; the full Chromium run that followed
  replaced those reads.
- `chain2-r8.sh` at 10:44:34, while its one run waited for a slot (nothing run).
  `chain-r8.sh` started again at 10:44:41 and ran the Chromium lanes from the builds.
- `chain-r8.sh` again at 11:06:40, while its WebKit run waited for the WebKit lock (nothing
  run), so that the re-aim lane could be read again in Chromium first: its first Chromium
  read (10:57) tapped a trigger below the fold and opened no sheet on any tree. That read is
  kept in `data/r8/void/` with a note. `chain-b-r8.sh` ran the re-aim read, the WebKit lanes
  (which waited 21 minutes for the lock) and the unit suites.

At 11:47 the re-aim lane ran once more in Chromium on `cure` and `c1112`, to say where the
stand on 11.1.2 falls; the read before it is kept in `data/r8/reaim-first/`.

**Trees deleted**, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: the first
`b6-plain` (12 MB; a slip of `patch -o` wrote the fifth round's cure into it, and it was
made again from a fresh archive), `b6-comb` (181 MB, the application checks' archives, read
into `logs/r8/combine.log`), `b6-dock` and `b6-dockonly` (16 MB each, dock-frames' patch
with and without this one, read by their unit tests), a copy of 11.1.1's `src` and `tests`
with this patch (9.2 MB, compared with `b6-cure`: the same), and, once every reading here
was taken, `b6-plain`, `b6-r5`, `b6-cure` and `b6-1112` (15 MB each). To read again, make
the four trees as above (`git archive`, `patch -p1`, `node_modules` linked) and run
`chain-r8.sh`.

## The cure's fifth round (2026-11-29)

The fourth round's critic (VERIFY.md, "Round 4 of the cure: the critic") found the cure of
the owner's report holding and three items blocking: atlas's inset side sheet left a strip
at full opacity on its last frame; the scope's O-441 rows went unanswered; and the lock's
new padding took the wrong side in a right-to-left page. The orchestrator then ruled on
two lines. MB-07: a non-modal sheet's strip stays live and undimmed, and a modal sheet dims
its strip and spends a tap there on the close; the scope's line is amended, and the note
tells atlas the two ways to a dimmed strip. O-441: the detented sheet's open and close are
built in this patch, as a slide of the whole box at its rung's size that the compositor
runs. This round builds the three cures and takes the critic's four notes. Read on
`release/11.1.1` at `82d8691c8`, whose `src` and `tests` are unchanged since `f4a6ccaca`.

`cure.patch` is one patch (sha256 `092baa49…c538`): 24 files (17 in `src`, 7 tests). It
applies with `patch -p1` and no fuzz to a `git archive` of `release/11.1.1` (no offset) and
of `release/11.1.2` at `5269259a0` (offsets only, in the four files 11.1.2 changed), and the
first tree is the cured tree the witnesses read, file for file. Beside the other lanes'
current patches it applies with repin-ink's and dock-frames', and not with repin-leave's:
seven hunks fail in each order, in four files both patches rework (below, "Applying it").
The fourth round's patch is kept beside it as `cure-round4.patch`. Nothing is committed.

### The iPhone gate (fifth round; replaced by the cure's sixth round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL. Note the iOS version first (Settings > General > About). Hold the phone upright for
steps 1 to 13 and 15; step 14 repeats four of them with the phone held sideways. Steps 1
and 5 gate the ship: if either acts, the build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on
   the options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page
   does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each
   closes, and nothing under the finger is pressed. Then do the same with a menu and a
   popover that make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe
   on its list, on its header, and on the strip of page above it. The page does not
   move, and the drawer stays open. Then tap the button in the strip above it. The strip
   is not dimmed while the drawer is open; the tap closes the drawer, and the button
   acts.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it
   again with the list at its top. Note whether the list follows the finger each time,
   or whether the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and
   as it closes, closing it once by its own button or a row, once by a tap beside it or on
   the dim area, and once by the button that opened it where that button is still in
   reach. Each one grows, slides or fades in and out; none appears or vanishes at once,
   none jumps or narrows as it closes, and no strip of it is left on screen in the moment
   before it goes. The drawer and the sheet that rests at several heights slide in and out
   whole, at the height they rest at: neither grows as it rises or shrinks before it
   slides out, and the header and the buttons travel with the sheet. The dim behind the
   sheet that rests at several heights fades in and out with it.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page
   behind moves. It may: iOS lets the page scroll while the keyboard is up, and that is a
   known limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap
    and the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading
    site's filter drawer is a rounded panel about 26rem wide, set in from the screen's top
    and right edges by a small margin, as tall as its content up to the screen's height
    less two margins: open the drawer shaped like it and swipe on its list, its foot and
    the page beside it, and the page does not move. Open and close it by each way it
    closes: it comes in from wholly past the right edge and leaves wholly, and no strip of
    it shows at the edge as it starts to open or in the moment before it goes.
15. Open a sheet that rests at several heights and holds a row a little wider than the
    sheet, and swipe sideways on that row and on the rest of the sheet's body. Nothing
    moves sideways, and the body still scrolls up and down.

### The three items

**1. An inset side sheet stopped short of its edge.** Cause: a sheet without detents slides
by `p * 100%` of its own size (`sheet/motion.ts:17-28`), so a sheet a site sets in from its
edge stands that gap from the edge at p = 1, still on screen. atlas's filter drawer from 768
px is one: a right, non-modal sheet 26rem wide, set in by its family space from the top and
the inline end (`FilterPanel.vue:560-574` on `u/lv-atlas` at `da0528f` and on `u/n30-atlas`
at `41ef60d`). Its `--sheet-travel` is read by nothing in glass. On the fourth round's patch
the drawer showed 20 px of plate and frost at full opacity on the open's first frame and on
the close's last frame, on every route, at 1440 and at 844x390, in both engines (the
critic's 4.81 %). Cure: the slide travels the box plus its gap to the viewport edge it
leaves by, `calc(p * (100% + gap))`. The gap is read off the box with the slide's own
`translate` and `transform` lifted (`sheetEdgeGap`, `sheet/motion.ts`), each time the sheet
opens or closes, after the render that opens or closes it and before its first frame is
painted. The brief asks for one read at the open; reading at each edge keeps a sheet that a
rotation or a resize moved while it was open (a phone turned upright under atlas's drawer)
from leaving a strip on its way out. The detented sheet's slide takes its length the same
way, as each leg starts (item 2), so no site names a travel length.

`exits.mjs`'s four new cells put atlas's 768 px rule (atlas's declarations, but for the
selector, unlayered; the harness's family space is 20 px) on the harness's right drawer:
`inset-desk` at 1440x900 by mouse, `inset-desk-touch` there by touch, `inset-land` at
844x390 by touch and `inset-land-mouse` there by mouse, each closed by Escape, by its
close button and by its trigger. Folded per cell: the open's first painted frame (px of
the plate on screen), the most of the plate seen on a frame before it unmounts, the
painted exit frames and the largest fall between two of them.

Chromium:

| cell (routes) | 11.1.1: first frame px; last frame seen at most; exit frames; largest fall; scrim | cure: the same |
|---|---|---|
| inset-desk (close, escape, trigger) | 20x743; **7.11 %**; 21-22; 0.076; none | 0x743; 0.00 %; 23-25; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x747; **5.38 %**; 20-23; 0.076; none | 0x747; 0.00 %; 24-30; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **4.84 %**; 31-32; 0.073; none | 0x350; 0.00 %; 31-33; 0.079; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **7.15 %**; 30-31; 0.075; none | 0x350; 0.00 %; 32-33; 0.049; none |

WebKit:

| cell (routes) | 11.1.1: first frame px; last frame seen at most; exit frames; largest fall; scrim | cure: the same |
|---|---|---|
| inset-desk (close, escape, trigger) | 20x742; **7.26 %**; 17-18; 0.076; none | 0x742; 0.00 %; 18-18; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x746; **7.26 %**; 17-17; 0.076; none | 0x746; 0.00 %; 18-18; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **7.97 %**; 17-18; 0.08; none | 0x350; 0.00 %; 18-19; 0.08; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **6.77 %**; 17-18; 0.076; none | 0x350; 0.00 %; 18-19; 0.08; none |

**2. The detented sheet's open and close (O-441).** Cause: SheetContent binds `--detent-t`
and `--_detent-size` from script on every frame of the open and the close, and both the
box's size and the slide past the floor (`--_sheet-below-floor`, `--_sheet-past-edge`) are
layout read from them. So the open and the close are a layout written from the page's thread
each frame: a long task lands as one jump, the close shrinks the box to its floor (760 to
171 px on the phone drawer, 1008 to 42 px on the right sheet at 1440) before the floor's
slide carries it out, and the side sheet opens from that 42 px floor, growing to its rung.
Cure (`sheet/detents/travel.ts`, new, and `sheet/detents/use.ts`): the open and the close
are a slide the compositor runs. The box holds the size of the rung it opens to, or the size
it stands at when it closes (`held`; `--detent-t` and `--_detent-size` bind that size for
the whole leg). The spring's path, the same `bloom` row and tempo the scalar rode, is
sampled at 120 Hz as the leg starts into keyframes of a `transform` translate and played by
`Element.animate` on the plate; its length is the distance from the box's inner edge to the
viewport edge it leaves by, read off the box as the leg starts. Each leg holds its first
sample until the next frame and runs from there: in WebKit a slide played at once showed 31
to 102 px of the plate on the open's first painted frame (`data/r7/c/`), its clock having
started before that frame. (Withdrawn by the sixth round for a leg that starts from a box on
screen: a close, a turn and a re-aim of a running open stood still for a frame or two before
they moved. Only a leg that starts wholly past its edge holds its first sample now.) The
frost sampler (`glass-graded-halo`) is anchored to the plate, and an anchored box follows
its anchor's transform only through the page's own layout, so for the leg it is pinned to
its rest box and given the same keyframes; it is anchored again when the leg lands. The
scrim fades on the same keyframes' clock, its opacity the scrim law of the scalar the slide
stands for. The path is held inside [0, 1] and ends where the spring first reaches its end:
the `bloom` row (response 0.42 s, damping 0.9) first reaches it at 417 ms and settles at 775
ms, overshooting by 0.15 % of the travel, so the open lands at rest with nothing lost to the
eye and the close lets the box go 358 ms sooner than the scalar did on 11.1.1. The close
goes on the frame after the one that shows the box wholly past the edge. Script moves the
box only under a finger and on a rung change (the grip's keys, the model, a fling to a
rung), where the box takes a new size; a finger on the plate mid-slide stops the slide where
it stands and the scalar carries on from there, at its speed; a reopen mid-close turns from
where the box stands, at its size; and a rung written while the sheet slides in (a host that
fits its rung to its body as the body lays out, as Home Assistant does) aims the slide at
that rung's size from where the box stands, the box taking its new size past the edge while
the part on screen holds. A close that lands while the host keeps the dialog open
(keyframes.js's landscape rail) leaves the box past its edge until the next leg. (Withdrawn
by the sixth round: no next leg came for a host at its resting rung, so keyframes.js's rail
and Home Assistant's held sheet stayed out of sight. The sixth round runs no close while the
dialog is open.) Reduced motion is the fade, as before. Where the document has no
`Element.animate` a leg lands at once. A sheet without detents keeps its own spring's slide
(item 1); the engine slides only a detented plate. The side arm's width now reads
`--_detent-size` as the block arms' height does.

The critic's frames lane (`witness-r7.mjs frames`): the right detented sheet at 1440x900 by
mouse, modal and not, and at 390x844 by touch the bottom detented sheet with the 760 px body
and the phone drawer; each opened by its trigger, rested 1.2 s and closed by Escape, three
runs per cell, the plate's box read on every animation frame. Chromium on the GPU lane, and
WebKit:

| cell | engine | tree | open's first frame px | box along the axis, open / close | largest rise / fall between two frames | last frame px (seen) | gaps over 40 ms |
|---|---|---|---|---|---|---|---|
| right-det-free | chromium GPU | plain | **42** | 42-1010 / **42-1008** | 0.0874 / 0.0521 | **42 (4.17 %)** | 0 |
| right-det | chromium GPU | plain | **42** | 42-1010 / **42-1008** | 0.0603 / 0.0595 | **42 (4.17 %)** | 0 |
| det-tall | chromium GPU | plain | 0 | 591-591 / **171-591** | 0.0571 / 0.0531 | 0 (0.00 %) | 0 |
| pdrawer | chromium GPU | plain | 0 | 760-760 / **171-760** | 0.0574 / 0.0601 | 0 (0.00 %) | 0 |
| right-det-free | chromium GPU | cure | 0 | 1008-1008 / 1008-1008 | 0.0659 / 0.0607 | 0 (0.00 %) | 0 |
| right-det | chromium GPU | cure | 0 | 1008-1008 / 1008-1008 | 0.05 / 0.0549 | 0 (0.00 %) | 0 |
| det-tall | chromium GPU | cure | 0 | 591-591 / 591-591 | 0.0552 / 0.055 | 0 (0.00 %) | 0 |
| pdrawer | chromium GPU | cure | 0 | 760-760 / 760-760 | 0.0588 / 0.0601 | 0 (0.00 %) | 0 |
| right-det-free | webkit | plain | **42** | 42-1010 / **42-1008** | 0.1091 / 0.1104 | **42 (4.17 %)** | 0 |
| right-det | webkit | plain | **42** | 42-1010 / **42-1008** | 0.106 / 0.1116 | **42 (4.17 %)** | 0 |
| det-tall | webkit | plain | 0 | 591-591 / **171-591** | 0.1027 / 0.1772 | 0 (0.00 %) | 0 |
| pdrawer | webkit | plain | 0 | 760-760 / **171-760** | 0.1051 / 0.1278 | 0 (0.00 %) | 0 |
| right-det-free | webkit | cure | 0 | 1008-1008 / 1008-1008 | 0.1114 / 0.1115 | 0 (0.00 %) | 0 |
| right-det | webkit | cure | 0 | 1008-1008 / 1008-1008 | 0.1054 / 0.1279 | 0 (0.00 %) | 0 |
| det-tall | webkit | cure | 0 | 591-591 / 591-591 | 0.105 / 0.1087 | 0 (0.00 %) | 0 |
| pdrawer | webkit | cure | 0 | 760-760 / 760-760 | 0.1057 / 0.1114 | 0 (0.00 %) | 0 |

On 11.1.1 the side sheet opens from a 42 px stub that grows to its rung, every detented box
shrinks on the close (1008 to 42 px; 760 and 591 to 171 px), and the side sheet's last frame
shows that stub (4.17 %). On the cure the box holds its size through the open and the close,
the open's first painted frame shows none of it, and the last frame none, on every run in
both engines. WebKit paints about 60 frames a second here against Chromium's 120 (26 to 28
painted frames in a detented close on the cure, against 44 to 52), so its steps between two
frames are about twice as large on both trees: the largest rise or fall is 0.13 on the cure
and 0.18 on 11.1.1. Neither engine has a gap over 40 ms on either tree.

The stall lane (Chromium on the GPU lane; 60 ms after the trigger or Escape a task holds the
page's thread for 200 ms; the CDP screencast's frames, the plate painted flat so its leading
edge reads off the pixels; one run per cell and leg):

| cell | leg | 11.1.1: screencast frames in the hold, distinct edges among them | cure: the same | 11.1.1: largest move between two frames (px, gap) | cure: the same |
|---|---|---|---|---|---|
| right-det-free | open | 17, **1** | 18, 18 | **630** (326 to 956, 8 ms) | 98 (282 to 380, 17 ms) |
| right-det-free | close | 19, **1** | 18, 18 | **588** (630 to 42, 18 ms) | 92 (584 to 492, 17 ms) |
| right-det | open | 19, **2** | 19, 19 | **670** (286 to 956, 8 ms) | 90 (376 to 466, 16 ms) |
| right-det | close | 18, **1** | 18, 18 | **582** (626 to 44, 8 ms) | 90 (678 to 588, 17 ms) |
| det-tall | open | 19, **1** | 17, 17 | **397** (163 to 560, 8 ms) | 56 (220 to 276, 17 ms) |
| det-tall | close | 18, **1** | 19, 19 | **345** (371 to 26, 8 ms) | 55 (371 to 316, 16 ms) |
| pdrawer | open | 17, **1** | 18, 18 | **475** (246 to 721, 8 ms) | 74 (173 to 247, 16 ms) |
| pdrawer | close | 19, **1** | 18, 18 | **444** (477 to 33, 6 ms) | 74 (587 to 513, 17 ms) |

On 11.1.1 the edge stands at one or two places through the hold and then lands 345 to 670 px
on in one frame; on the cure it moves on every screencast frame of the hold, by at most 98
px between two.

The video lane (the same hold, read off the browser's own recorded video at 25 frames a
second, split by ffmpeg; one run per cell and leg). Chromium on the GPU lane:

| cell | leg | 11.1.1: longest run of frames at one edge mid-travel (edge px) | cure: the same | recorder frames, 11.1.1 / cure |
|---|---|---|---|---|
| right-det-free | open | **5 (276)** | 1 (92) | 53 / 47 |
| right-det-free | close | **11 (40)** | 1 (132) | 83 / 77 |
| right-det | open | **5 (276)** | 1 (144) | 53 / 47 |
| right-det | close | **12 (40)** | 1 (56) | 83 / 77 |
| det-tall | open | **5 (128)** | 1 (79) | 52 / 47 |
| det-tall | close | **6 (396)** | 1 (80) | 83 / 77 |
| pdrawer | open | **5 (172)** | 1 (20) | 46 / 46 |
| pdrawer | close | **5 (512)** | 1 (8) | 83 / 77 |

WebKit:

| cell | leg | 11.1.1: longest run of frames at one edge mid-travel (edge px) | cure: the same | recorder frames, 11.1.1 / cure |
|---|---|---|---|---|
| right-det-free | open | 4 (72) | 5 (72) | 66 / 83 |
| right-det-free | close | 12 (44) | 6 (864) | 92 / 112 |
| right-det | open | 5 (88) | 5 (24) | 71 / 67 |
| right-det | close | 13 (44) | 3 (840) | 105 / 99 |
| det-tall | open | 4 (32) | 6 (48) | 68 / 56 |
| det-tall | close | 5 (460) | 6 (526) | 105 / 96 |
| pdrawer | open | 4 (132) | 6 (84) | 55 / 67 |
| pdrawer | close | 6 (568) | 5 (660) | 94 / 88 |

In Chromium, 11.1.1's edge stands still mid-travel for the hold's 5 frames on every open and
close, and for 11 or 12 frames on the side sheet's close, the stub resting at the edge
before it goes; on the cure no two frames mid-travel stand at one edge. In WebKit the lane
does not tell the trees apart: on both, the recorder's frames stand still mid-travel for 3
to 6 frames through the hold (on 11.1.1's side closes 12 and 13, the stub resting at the
edge after it), and the edge then lands 426 to 912 px on in one frame. Either Playwright's
WebKit ran the slide on the page's thread here or its recorder takes its frames from the
page's own paint; this lane cannot say which, so the slide through a held thread is
witnessed in Chromium only (limit 18).

**3. The lock padded the inline end, not the side that moved.** Cause: the fourth round's
lock padded `padding-inline-end` by the width the root's box gained when it hid the root.
In a right-to-left page the inline end is the left, but both engines keep the root's bar on
the right there (`clientLeft` 0), so the box grew at its right and the left was padded: the
centred block moved 15 px, twice 11.1.1's 7.5 px (the critic's table). Cure
(`_shared/overlay/root-scroll-lock.ts`): the lock compares the root box's left and right
edges before and after it hides the root and pads each physical side by the distance that
edge moved, so an engine that draws the root's bar on the left in such a page pads the left.
The last release puts back both sides' own values.

The rtl lane (`witness-r7.mjs rtl`): 1280x800 by mouse, the root's bar styled, a modal Sheet
and a modal Dialog, each with `scroll`, in a left-to-right and a right-to-left page; a
200 px block centred in the page, the root's box and its padding on each side, read before,
while open and after:

| dir | surface | engine | tree | before: centre, root box (left-right), clientLeft, pad L/R | open | after |
|---|---|---|---|---|---|---|
| ltr | sheet | chromium | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| ltr | dialog | chromium | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| rtl | sheet | chromium | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| rtl | dialog | chromium | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| ltr | sheet | chromium | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| ltr | dialog | chromium | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| rtl | sheet | chromium | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| rtl | dialog | chromium | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| ltr | sheet | webkit | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| ltr | dialog | webkit | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| rtl | sheet | webkit | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| rtl | dialog | webkit | plain | 632.5, 0-1265, 0, 0px/0px | 640, 0-1280, 0, 0px/0px | 632.5, 0-1265, 0, 0px/0px |
| ltr | sheet | webkit | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| ltr | dialog | webkit | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| rtl | sheet | webkit | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |
| rtl | dialog | webkit | cure | 632.5, 0-1265, 0, 0px/0px | 632.5, 0-1280, 0, 0px/15px | 632.5, 0-1265, 0, 0px/0px |

Both engines keep the root's bar on the right in both directions (`clientLeft` 0, the root's
box 0 to 1265 before the open). On 11.1.1 the block moves from 632.5 to 640 while a surface
is open, in either direction; on the cure the lock pads the right by 15 px in either
direction and the block stays at 632.5. WebKit reads as Chromium does, row for row. After
each close the padding is gone on both trees. A bar drawn on the left is read only by the
unit test, which moves the root box's left edge.

### The critic's notes

1. **keyframes.js's landscape rail.** Read on the site as it is deployed (`kf-site.mjs`:
   Chromium by touch with a phone's user agent, at 844x390 and 932x430; keyframes.js's
   `origin/master` at `9ede803f` pins glass 11.1.0, and the page names no version). The rail
   is on a scene's route: the home route has no controls and no sheet. On `#/cube` the rail
   is open at load, a non-modal right sheet resting at its smallest rung, 0.36 of the width
   (304 px at 844x390, 336 px at 932x430), 82 px below the top under the site's bar, with no
   dim beside it. The page itself never scrolls: the site sets the root and the body to
   `overflow: hidden`, neither has a range (scrollHeight 390 against 390, 430 against 430),
   and nothing in the rail overflows at that rung. With the cure's hold written by script as
   the lock writes it (`overflow: hidden` on the root, and padding on any side whose edge
   moved), every reading is the one without it: the root keeps its full width, so nothing is
   padded, and a swipe on the stage or on the rail moves nothing, held or not. So the hold
   the cure keeps for the page's life while the rail is open on touch changes nothing a
   reader there sees or can do. WebKit's read is the census only (Playwright's WebKit drives
   no swipe): the same rail at the same size (304 px wide and 81 px below the top at
   844x390, 336 px at 932x430), the same root and body with no range, and the same readings
   with the hold. Not read: the rail at its higher rungs, a reader's own swipe on its rows,
   and the site on the cure.
2. **The atlas lane's GL-11 line, withdrawn here.** The atlas lane's record
   (`design/atlas-rows-1112/ROOT.md`, a closed lane) reads at line 53 "Of GL-11, the gutter
   and the scroll position held", and at lines 152-156 "with a 15 px classic bar in both
   engines, the content does not move (x 36 before and while open)". The gutter half is
   withdrawn. That lane's launch kept Chromium's bars shown on this Mac, which draws overlay
   bars, and its dialog cells styled the root's bar to 15 px in both engines: the case in
   which the lock gives the bar's 15 px back to the page, so a block centred in the page
   moves from 632.5 to 640 at 1280 on 11.1.1 (the fourth round's gutter table, and this
   round's `rtl` lane). Its marker, a block 36 px from the left edge, cannot show a shift at
   the right. The scroll-position half stands (the page at 1000 after each close, read again
   in the fourth round at 1004). The gutter in that case is cured by this patch's lock (the
   fourth round's item 4, and item 3 above for a right-to-left page).
3. **MB-07's line.** The orchestrator ruled it (above). The patch keeps the fourth round's
   behaviour, which the ruling adopts: no layer under a non-modal sheet, its strip live and
   undimmed, a tap there reaching the page; a modal sheet's scrim dims its strip and a tap
   on it closes the sheet and presses nothing. The note's paragraph on the strip names the
   two ways to a dimmed strip.
4. **The atlas line each DD-3 claim was read on.**
   - The drawer's body reaches into the sheet's inline-end padding by the family space and
     pads itself by as much: `.cp-drawer__body`, `FilterPanel.vue:663-673` on `u/lv-atlas`
     at `da0528f`, the live line (`margin-inline-end` at 667, `padding-inline-end` at 669),
     and the same rule at 672-682 on `u/n30-atlas` at `41ef60d`. The harness's `g4atlas`
     cell takes it from there (`witness-r6.mjs`, `ATLAS_BODY`).
   - atlas's `overflow: visible` on the drawer's column (`.cp-drawer__sheet`, the DD-3 fix):
     absent on `u/lv-atlas` at `da0528f`; present on `u/n30-atlas` at `41ef60d`,
     `FilterPanel.vue:600-611` (the declaration at 610), from `943293d`, which the s24 lanes
     carry too (`u/s24-atlas` at `034bb68`, line 610). The `g4atlas` cell's "with the
     override" rows add it (`DD3`). The note's "please keep your override" is about that
     newest line.

The critic's item 1 also asked for the detented side sheet's first frame: on the fourth
round's patch it appeared 27 px on screen (the record's `detopen`). On this patch the open's
first painted frame shows 0 px of it in every frames-lane run and every `exits.mjs` open, in
both engines (the witnesses, below).

### What the fourth round said that this round withdraws

- "On the cure nothing of any Sheet shows on the frame before it unmounts" (the fourth
  round's witnesses). It was false for a sheet set in from its edge: atlas's inset drawer
  showed 4.81 % on the fourth round's patch (the critic's `inset` lane). On this patch the
  inset cells read 0.00 % on every route at 1440 and 844x390, by mouse and by touch, in both
  engines.
- Gate step 14's "no strip of it is left at the edge before it goes", for that drawer: true
  on this patch, and the step is restated (above).
- The note's "in my readings of 11.1.2 no sheet shows any of itself there": restated for the
  inset drawer, now read.
- Limit 11's dropped frames on a wide side sheet: the falls it put down to the software
  lane were also the box written from script on each frame (the critic's item 2). Restated
  as limit 11 below, with the GPU lane read.

### The rule (fifth round; replaced by the cure's sixth round, above)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not,
  its own trigger included, closes it and presses nothing under it, with one exception:
  beside a menu or a popover opened in a modal Dialog or Sheet, the tap that closes it
  lands on the modal plate and presses what is under it there;
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet, and closes the surface unless the site keeps it open; its strip
  is not dimmed. A sheet that should dim the page and spend the tap beside it on the close
  is a modal one (MB-07, as ruled).

At every width and by every input:

- a sheet without detents slides by its own size plus its gap to the edge it leaves by, so
  it starts and ends wholly past that edge;
- a sheet with detents opens and closes by a slide of the whole box at the size it rests
  or stands at, which the compositor runs, its frost sampler and its scrim on the same
  clock; script moves its box under a finger and between rungs;
- the root lock keeps the page's flow where it was on whichever side the bar left.

With a mouse on a fine pointer nothing else changes from 11.1.1 at any width. The scrim's
press change, the scrim law, the exit clock's last frame, the detented region's and body's
block-only scroll and the `scroll` region's `contain` are the fourth round's, unchanged.

### The changes (from the fourth round's patch)

`cure.patch`, 24 files (17 in `src`, 7 tests); against the fourth round's patch
(`cure-round4.patch`, kept beside it) it takes in four more files and changes seven:

- `sheet/detents/travel.ts` (new): the slide. It samples the spring's path into keyframes,
  reads the travel off the box, plays the plate's and the frost sampler's `transform` and
  the scrim's opacity with `Element.animate` from the next frame, pins the sampler for the
  leg, and lands an open on its last frame and a close on the frame after it.
- `sheet/detents/use.ts` (unchanged by the fourth round's patch): the open and the close are
  slides (`slide`, `land`); the size the box holds for a leg is `held` (it was `rising`, for
  the open only); a press on the plate, a rung change and a reopen take a running slide over
  from where it stands (`takeOver`, `sliding`); a rung written mid-open aims the slide at
  that rung; a fling to 0 closes by the slide at the finger's speed; a close that lands
  while the host keeps the dialog open leaves the box past its edge (these two withdrawn by
  the sixth round: a fling to 0 asks the host, and the sheet leaves only when the host
  closes it); the scalar's frame no longer ends a close.
- `sheet/SheetContent.vue`: a detented sheet hands the engine its plate, frost sampler and
  scrim (the plate's siblings in the portal) and the scrim law; a sheet without detents
  reads its gap to the edge at each open and close and slides by it (`edgeGap`).
- `sheet/motion.ts`: `sheetSlideTransform` takes the gap; `sheetEdgeGap` (new) reads it.
- `sheet/styles.css`: the side detented box's width reads `--_detent-size`, as the block
  arms' height does; the floor's comment states the slide; the region's overscroll comment
  sits beside its rule, and the ring-reach property above the seam width, so neither edit
  shares a line with 11.1.2's changes there.
- `dialog/ModalScrim.vue`: `data-slot="modal-scrim"`, by which the sheet finds its scrim.
- `_shared/overlay/root-scroll-lock.ts`: the first acquire pads each physical side by the
  distance its edge moved; the last release puts both sides' own values back (item 3).
- `tests/components/sheet/sheet-travel.test.ts` (new, 5 tests): the open from wholly past
  the edge at the resting size, the scrim from 0 on the same clock, the path ending at its
  first reach; the close at the size it stands at, gone on the frame after its last; a rung
  written mid-open; a sheet without detents left to its own slide; a reopen mid-close.
- `tests/components/_shared/root-scroll-lock.test.ts`: the bar on the right in a
  left-to-right and a right-to-left page, a bar on the left, the gutter holding, nested
  holds.
- `tests/components/sheet/sheet-motion.test.ts`: the slide with a gap, on each side.
- `tests/setup.ts`: the suite's stand-in for `Element.animate` gains `pause`, which the
  slide calls; without it the full suite ends with seven unhandled errors.

`PopoverContent.vue` is the fourth round's again, byte for byte (its touch hold went below
the `leave` block and back during this round; the witnesses read it beside the barrier,
where it is now).

### The witnesses

Playwright's headless Chromium shell 149.0.7827.55 and its WebKit 26.5 (build 2311, not
Safari), from `harness/`, one browser per run and a new context per cell. `r6-plain` is
`release/11.1.1` at `82d8691c8` as it is, its page rebuilt for this round's `app/`;
`r7-cure` is it with `cure.patch`. The data are in `harness/data/r7/`, the logs in
`harness/logs/r7/`, and `summarize-r7.py` prints every table here from them. This round's
lanes (`exits.mjs` with its new cells, and `witness-r7.mjs`) ran on both trees in both
engines. The earlier batteries ran again on the cured tree; their plain columns are the
earlier rounds' (`data/r5/`, `data/r6/`), whose plain tree's `src` and `tests` are this
one's, file for file. The GPU lane is Chromium's headless shell started with
`--use-angle=metal --enable-gpu --ignore-gpu-blocklist`, and every run on it recorded the
renderer `ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)`; every
other Chromium lane is its software lane, as in the earlier rounds.

**Which build each lane read.** Every table here is read on the final source, the patch as
it stands, in one chain (`chain-r7e.sh`): the cured tree's build, its unit suite, then every
Chromium lane and every WebKit lane. Two earlier reads were stopped when the source changed
and are kept for the change they found: `data/r7/b/` (the double slide, next) and
`data/r7/c/` (before each leg held its first sample to the next frame, item 2).

**A defect this round's own battery found.** The first full Chromium `exits.mjs` read of
the cure showed the sheets without detents falling 0.19 to 0.30 of the plate between two
frames, where the fourth round's cure fell 0.07. The detent engine runs for every sheet,
and the first build handed it the plate whatever the sheet, so a sheet without detents slid
twice, by its own spring and by the compositor's slide. SheetContent now hands the engine
its parts only when the sheet has detents. The unit test "leaves a sheet without detents to
its own slide" fails without that line and passes with it, and the read again shows falls
of at most 0.08 (below). The stopped read is kept in `data/r7/b/`.

**Every exit, by cell** (`exits.mjs`, G-2's lane; its routes folded per cell: the open's
first painted frame as px of the plate on screen, the most of the plate seen on a frame
before it unmounts, the painted exit frames, the largest fall between two painted frames,
and the detented scrim's cuts).

Chromium (software lane):

| cell (routes) | 11.1.1: first frame px; last frame seen at most; exit frames; largest fall; scrim | cure: the same |
|---|---|---|
| bottom-modal (close, escape, scrim) | 390x0; 0.44 %; 31-32; 0.075; no cut | 390x0; 0.00 %; 29-33; 0.076; no cut |
| top-modal (close, escape, scrim) | 390x0; **2.23 %**; 30-31; 0.075; no cut | 390x0; 0.00 %; 32-32; 0.072; no cut |
| bottom-free (close, escape, press, trigger) | 390x0; **2.37 %**; 30-32; 0.076; none | 390x0; 0.00 %; 31-35; 0.068; none |
| det-tall (close, drag, escape, scrim) | 390x0; **100.64 %**; 1-95; **1.006**; **cuts** | 390x0; 0.00 %; 44-78; 0.183; no cut |
| pdrawer (close, drag, escape, press) | 390x0; 0.00 %; 91-107; 0.05; none | 390x0; 0.00 %; 51-93; 0.058; none |
| right-modal (close, escape, scrim) | 0x900; 0.47 %; 20-21; 0.076; no cut | 0x900; 0.00 %; 21-23; 0.076; no cut |
| left-modal (close, escape, scrim) | 0x900; **4.69 %**; 19-21; 0.076; no cut | 0x900; 0.00 %; 19-22; 0.076; no cut |
| right-free (close, escape, press, trigger) | 0x900; **4.56 %**; 21-22; 0.076; none | 0x900; 0.00 %; 23-24; 0.076; none |
| drawer (close, escape, trigger) | 0x900; **2.33 %**; 21-22; 0.076; none | 0x900; 0.00 %; 23-23; 0.076; none |
| right-det (close, escape, scrim) | 42x900; **4.17 %**; 52-55; **0.464**; **cuts** | 0x900; 0.00 %; 19-25; **0.53**; no cut |
| left-det (close, escape) | 42x900; **4.28 %**; 49-52; **0.626**; **cuts** | 0x900; 0.00 %; 22-23; **0.531**; no cut |
| det-free (close, escape, press, trigger) | 390x0; 0.00 %; 81-84; 0.147; none | 390x0; 0.00 %; 45-49; 0.191; none |
| pdrawer-bar (trigger) | 390x0; 0.00 %; 93-93; 0.054; none | 390x0; 0.00 %; 52-52; 0.052; none |
| right-det-free (close, escape, trigger) | 42x900; **4.17 %**; 58-60; **0.526**; none | 0x900; 0.00 %; 26-29; **0.556**; none |
| inset-desk (close, escape, trigger) | 20x743; **7.11 %**; 21-22; 0.076; none | 0x743; 0.00 %; 23-25; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x747; **5.38 %**; 20-23; 0.076; none | 0x747; 0.00 %; 24-30; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **4.84 %**; 31-32; 0.073; none | 0x350; 0.00 %; 31-33; 0.079; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **7.15 %**; 30-31; 0.075; none | 0x350; 0.00 %; 32-33; 0.049; none |

WebKit:

| cell (routes) | 11.1.1: first frame px; last frame seen at most; exit frames; largest fall; scrim | cure: the same |
|---|---|---|
| bottom-modal (close, escape, scrim) (did not close: bottom-modal:scrim) | 390x0; **3.84 %**; 17-17; 0.076; no cut | 390x0; 0.00 %; 19-19; 0.076; no cut |
| top-modal (close, escape, scrim) (did not close: top-modal:scrim) | 390x0; **2.51 %**; 17-17; 0.076; no cut | 390x0; 0.00 %; 18-18; 0.076; no cut |
| bottom-free (close, escape, press, trigger) | 390x0; **3.95 %**; 17-18; 0.076; none | 390x0; 0.00 %; 18-19; 0.076; none |
| det-tall (close, drag, escape, scrim) (did not close: det-tall:scrim) | 390x0; 0.00 %; 45-47; 0.122; **cuts** | 390x0; 0.00 %; 26-27; 0.107; no cut |
| pdrawer (close, drag, escape, press) | 390x0; 0.00 %; 46-47; 0.1; none | 390x0; 0.00 %; 26-27; 0.104; none |
| right-modal (close, escape, scrim) | 0x900; **2.75 %**; 17-18; 0.076; no cut | 0x900; 0.00 %; 18-18; 0.076; no cut |
| left-modal (close, escape, scrim) | 0x900; **3.67 %**; 17-18; 0.076; no cut | 0x900; 0.00 %; 18-19; 0.076; no cut |
| right-free (close, escape, press, trigger) | 0x900; **3.06 %**; 17-18; 0.076; none | 0x900; 0.00 %; 18-18; 0.076; none |
| drawer (close, escape, trigger) | 0x900; **2.55 %**; 17-18; 0.076; none | 0x900; 0.00 %; 18-19; 0.076; none |
| right-det (close, escape, scrim) | 42x900; **4.17 %**; 45-46; 0.106; **cuts** | 0x900; 0.00 %; 26-28; 0.106; no cut |
| left-det (close, escape) | 42x900; **4.17 %**; 46-46; 0.104; **cuts** | 0x900; 0.00 %; 27-27; 0.106; no cut |
| det-free (close, escape, press, trigger) | 390x0; 0.00 %; 45-46; 0.106; none | 390x0; 0.00 %; 27-27; 0.111; none |
| pdrawer-bar (trigger) | 390x0; 0.00 %; 46-46; 0.104; none | 390x0; 0.00 %; 27-27; 0.1; none |
| right-det-free (close, escape, trigger) | 42x900; **4.17 %**; 45-47; **0.22**; none | 0x900; 0.00 %; 27-28; 0.11; none |
| inset-desk (close, escape, trigger) | 20x742; **7.26 %**; 17-18; 0.076; none | 0x742; 0.00 %; 18-18; 0.08; none |
| inset-desk-touch (close, escape, trigger) | 20x746; **7.26 %**; 17-17; 0.076; none | 0x746; 0.00 %; 18-18; 0.08; none |
| inset-land (close, escape, trigger) | 20x350; **7.97 %**; 17-18; 0.08; none | 0x350; 0.00 %; 18-19; 0.08; none |
| inset-land-mouse (close, escape, trigger) | 20x350; **6.77 %**; 17-18; 0.076; none | 0x350; 0.00 %; 18-19; 0.08; none |

In Chromium the cure's open shows none of the plate on its first painted frame in every
cell, where 11.1.1's side detented sheets show a 42 px stub and the inset cells 20 px, and
its last frame shows none in every cell and route, where 11.1.1's shows up to 7.15 % (the
inset cells), 4.17 to 4.69 % (the side sheets) and, on the tall detented sheet's Escape
close, the whole plate on the one frame it paints before it goes (100.64 %, the earlier
rounds' G-2 row). The detented scrim cuts on 11.1.1 (0.28 at once, in and out, on the side
detented sheets) and not on the cure. The sheets without detents fall at most 0.08 of the
plate between two painted frames on both trees. The detented closes end sooner: the box
unmounts 428 to 451 ms after the close on the cure, against 694 to 776 ms on 11.1.1 (a drag
close, 782 to 793 against 893 to 962), its path ending where the spring first reaches the
edge (item 2). Their largest falls in this software lane are 0.14 to 0.19 at 390 (0.12 to
0.15 on 11.1.1, whose box also shrinks) and 0.33 to 0.56 on the side sheets at 1440 (0.26
to 0.63 on 11.1.1), where the lane drops frames on both trees (limit 11); on the GPU lane
(the frames table above) no fall between two frames passes 0.07 on either tree.

In WebKit the same holds. The cure's open shows none of the plate on its first painted frame
in every cell (11.1.1: the 42 px stub on the side detented sheets, 20 px on the inset
cells), and its last frame shows none in every cell and route (11.1.1: up to 7.97 % on the
inset cells, 4.17 % on the side detented sheets, 2.51 to 3.95 % on the other sheets). The
detented scrim cuts on 11.1.1 and not on the cure. A tap on a modal scrim closes nothing on
11.1.1 in this engine (the earlier rounds' scrim row) and closes each sheet on the cure; a
drag is not driven (Playwright's WebKit moves no finger). The detented closes unmount 443 to
470 ms after the close on the cure, against 757 to 818 ms on 11.1.1; the largest fall
between two painted frames is 0.11 on the cure (0.22 on 11.1.1's free side sheet), with at
most one gap over 40 ms in any close on either tree.

**The page under each surface, the modal surfaces, nested surfaces, the sheet lane and
painted frames**, on the cured tree. In Chromium: `probe.mjs` by touch at 390x844 and
844x390, every cell: no swipe on a surface or beside it moves the page, the root is held
while each surface is open, and the layer lies under the Select, the menu and the popover,
as in the fourth round. `modal.mjs`: each tap beside a modal popover, menu or context menu
lands on the layer, closes it and presses nothing, at both sizes. `nested.mjs`: each cell as
the fourth round read it (a menu or a popover in a modal Dialog, a menu in a `modal={false}`
Sheet, a menu and a popover in a popover, a Select in a modal and a non-modal Dialog, a chip
row in a detented body, which a 240 px swipe left scrolls 225 to 396 px with the rung held,
a mouse press lifted outside the sheet, and ModalScrim's focus). `cuts.mjs`: 48 cells, no
cut and no jump on the open or the close; the fewest frames a closing plate showed, 14; not
closed, by the harness's design, the same three taps as in the fourth round. The sheet lane
(`witness-r6.mjs sheet`): the detented region and body take no sideways scroll by swipe or
wheel and the ring is whole, atlas's drawer body reaches 8 px past its clip by script only
without the override and none with it, the strip above the phone drawer is live and undimmed
with no scrim, and atlas's entity sheet takes the tap on its figure, as in the fourth round.
In WebKit: `probe.mjs` by wheel and by tap at both sizes: no wheel turn on a surface or
beside it moves the page, the root is held while each surface is open, the layer lies under
the Select, the menu and the popover, and each tap beside closes its surface, where on
11.1.1 a popover stays open after it. `modal.mjs`: each tap beside a modal popover, menu or
context menu lands on the layer and closes it, pressing nothing (on 11.1.1 it lands on the
page and closes nothing). `nested.mjs`: each cell as the fourth round read it. `cuts.mjs`:
48 cells, no cut and no jump; the fewest frames a closing plate showed, 12 (13 in the fourth
round); not closed, by the harness's design, the same four taps as in the fourth round. The
sheet lane: as in Chromium, with the swipes not driven.

**Unit tests and the typecheck.** The full suite with two workers: `r6-plain` 2430
passed, 40 failed; `r7-cure` 2451 passed, 40 failed; the same 40 tests fail on both trees
(the archive has no `docs/`, `dist/` or history, and the harness page's prevent sits under
`demo/`). `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure over `release/11.1.2`
and on the cure with each of repin-ink's and dock-frames' patches over 11.1.1 (next).

### Applying it

`combine-r7.sh` (no browser): each check is a fresh `git archive` of a branch less `docs/`
and `tests/docs/`, patched with `patch -p1 -F0` (no fuzz); `combine-suites-r7.sh` runs the
unit suites on the trees it makes. The logs are in `harness/logs/r7/combine/`, and the
lanes' patches' sha256 in `logs/r7/lane-patches.sha`, each copied from its lane at 04:30.

| check | result |
|---|---|
| the cure alone on `release/11.1.1` (`82d8691c8`) | clean, no offset |
| the cure on `release/11.1.2` (`5269259a0`: the colour-mix commit `c282eb821`, the atlas-rows commit `9cbb5a314`, the overflow commit `45843612b`, then the ci commit) | clean, 15 hunks at an offset, in the four files 11.1.2 changed; typecheck clean; the overlay and motion suites (46 files, 279 tests) pass once the four `.orig` backups that `patch` leaves beside the files it offset are removed (with them, `dialog-dismiss.test.ts` counts `DialogContent.vue.orig` as a second file that binds the dismiss intents) |
| repin-ink's `cure.patch` (sha256 `80f404b2…ba77`, written 03:51), on 11.1.1, before and after the cure | clean, no offset; both orders give the same tree; no file in common; typecheck clean; the overlay, motion and dock suites (76 files, 531 tests) pass |
| dock-frames' `cure-11.1.2.patch` (sha256 `bcb0cd31…e664`, written 04:28), before and after the cure | clean, offsets only (3 hunks one way, 4 the other); both orders give the same tree; typecheck clean; of the overlay, motion and dock suites 549 tests pass and two of dock-frames' own fail (below) |
| repin-leave's `cure.patch` (sha256 `976db3cb…3e76`, written 03:48), before and after the cure | 7 hunks fail in each order |

The shared hunks:

- **release/11.1.2.** `SheetContent.vue`: `9cbb5a314` adds the modal layer order (an import,
  the frost sampler's z-index while a later layer covers the sheet, `useModalLayer`, the
  content's z-index, ModalOverlay's `layer`) and moves the focus handoff to the logical
  close's render; this patch's hunks sit between them (the `sheetEdgeGap` import, the
  engine's parts, the gap watcher, the translate). `sheet/styles.css`: `45843612b`'s
  `minmax(0, 1fr)` columns on the plate and the region, and `9cbb5a314`'s `pan-x` rule in
  the header and the full rung's `max-block-size`; this round moved two of the patch's
  comment edits off those lines, so they apply with no fuzz. `DialogContent.vue`
  (`9cbb5a314`, the Dialog body and a Dialog over another surface) and `SelectContent.vue`
  (`9cbb5a314`, the Select's close) take the patch at an offset.
- **dock-frames.** Two files in common. `PopoverContent.vue`: its `reference:
  props.reference ?? ownTrigger.value` and its `ownTrigger` block after the `leave` block;
  this patch's imports, the barrier's comment, the touch hold after the barrier and the
  layer in the template. `exitClock.ts`: its frame step (the page's own frame,
  `framePace.ts`); this patch's `done` on the frame after the last. No line is changed by
  both. Two things do not merge by text. This patch's doc comment on `runExitClock` says the
  clock "advances by at most one 60 Hz frame per frame", which dock-frames' step changes;
  whichever lands second restates that line. And two of dock-frames' own tests in
  `useDockSpring.frame-cap.test.ts`, which pass on dock-frames' patch alone (15 of 15), fail
  on the combined tree: "ends within its clock and one frame of the call on a page painting
  every 80 ms" (290 ms against its bound of under 260) and "reads an 80 ms page's pace again
  over its first frames after a rest" (440 against under 420). This patch runs `done` on the
  frame after the one that paints the end, so a surface shows its end before it is removed
  (G-2), which on that 80 ms page is one frame more. The two rules cannot both hold there:
  the bounds have to allow one frame more, or this patch's last-frame rule goes. That is the
  orchestrator's call; this record recommends the bounds, since the last frame painted is
  G-2's. During this round both lanes moved their PopoverContent insert to the line after
  the `leave` block; this patch's hold went back beside the barrier, where the fourth round
  had it, so the two no longer meet.
- **repin-leave.** It shares nine files with this patch (`overlay/index.ts`,
  `DialogContent.vue`, `DropdownMenuContent.vue`, `Popover.vue`, `PopoverContent.vue`,
  `SelectContent.vue`, `SheetContent.vue`, `detents/use.ts`, `sheet/styles.css`). The
  failing hunks: `Popover.vue` (1: the `modal` prop's doc comment, which both patches
  restate; the root's binding, which repin-leave drops for reka's non-modal arm, applies),
  `PopoverContent.vue` (2: its imports, and its own clear layer, root lock and focus hold
  for a modal popover after `const dock`, with the template), `SheetContent.vue` (3: the
  reduced-motion fade's comment, the plate's opacity line, and the frost sampler's style,
  which repin-leave replaces by a `display: contents` sheet root that carries the fade),
  `detents/use.ts` (1: a closing sheet let go once the scalar passes the edge). Beyond the
  text: (a) repin-leave's PopoverContent declares an `outsideAttrs` of its own and lays its
  own layer (`data-slot="overlay-outside"`) and root lock for a modal popover, where this
  patch imports `outsideAttrs` from the overlay module and lays the layer under every open
  click popover on touch, so one of the two layers must go; (b) under repin-leave's sheet
  root the scrim is no longer the plate's sibling, and this patch finds the scrim and the
  frost sampler as the plate's siblings, so the merge must find them from the root; (c)
  repin-leave's `use.ts` hunk acts on the scalar's close, which this patch replaces by the
  slide, whose path ends where it first reaches the edge (item 2): the same rule, with no
  scalar close left to carry it. These want one hand, and the orchestrator's call on which
  lands first.

### The limits (the fourth round's, updated)

1 to 7, 9, 10 and 12 are the fourth round's, unchanged. 8 and 11 are restated, and 13 to
18 are new.

8. **The lock's padding and fixed boxes.** Where the page styles its root's bar and the
   system draws overlay bars, the lock keeps the page's flow in place on the side whose
   edge moved, in either direction (item 3), but a fixed box set against that side still
   moves by the bar's width while the lock holds (1257 to 1272 in the fourth round, in both
   engines). With classic bars nothing moves, on 11.1.1 as on the cure (read in Chromium).
11. **The side detented sheet in the software lane.** In headless Chromium's software lane a
    1008 px plate at 1440 drops frames on both trees (9 to 11 gaps over 40 ms per close on
    the cure, 15 to 20 on 11.1.1), and the animation-frame sampler there reads falls of 0.33
    to 0.56 of the plate between two frames on the cure and 0.26 to 0.63 on 11.1.1. On the
    GPU lane neither tree has a gap over 40 ms and no fall passes 0.07; with the page's
    thread held, the cure keeps sliding in Chromium and 11.1.1 stands still (the stall and
    video lanes; WebKit, limit 18). The one step of the dim the third round saw is not seen
    in this round's opens. Gate step 8 watches both on the device.
13. **The open no longer overshoots its rest.** The slide holds its path inside [0, 1]. The
    `bloom` row overshoots by 0.15 % of the travel (under a pixel on a 420 px rise), so
    nothing is lost to the eye; a livelier row would lose its rebound on the way in.
14. **The frost sampler is pinned for a leg**, in px, to the box it rests in. A page that
    scrolls or resizes under a sheet mid-leg moves the plate's rest and not the sampler's
    for at most the leg (417 ms on a full open or close at tempo 1). Unread.
15. **A site's own `transform` on a detented plate** is replaced by the slide for the leg,
    and comes back when an open lands; on a close it does not come back before the box
    goes. No consumer read here sets one (atlas, keyframes.js and Home Assistant on the
    lines named above).
16. **A rung change mid-open** (Home Assistant fits its sheet's rung to its body as the body
    lays out) is unit-tested only: the slide is aimed at the new rung's size from where the
    box stands. A press on the plate mid-slide, which hands the box to the scalar where it
    stands, is not read in a browser.
17. **A turn of the phone while a sheet is open.** The gap and the travel are read at each
    open and close, so a sheet turned while open should leave wholly; not read.
18. **The slide through a held thread in WebKit.** Chromium's screencast and its recorder
    show the cure's slide moving through a 200 ms task on the page's thread. In WebKit the
    only frames this harness has are its recorder's, which stand still through the task
    on both trees (the video lane), so whether Safari keeps sliding through a long task is
    not read; the gate's step 8 watches the open and the close on the device.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari. Every engine reading here is Playwright's
  headless WebKit 26.5 (build 2311) or Chromium 149.0.7827.55, not a shipping browser.
- **A finger swipe in WebKit**, an iPad, a touch laptop (its path is the unit test's),
  Firefox, Android Chrome; classic bars in WebKit; the Select by a fine pointer in WebKit:
  as in the fourth round.
- **The stall lane in WebKit.** Playwright's WebKit has no screencast, and its recorder's
  frames stand still through the held task on both trees (limit 18).
- **The release battery** (the release script's gates and pixel floors) on the cured tree.
- **atlas (d)**, and no consumer page on the cure: atlas's drawers and entity sheet and
  keyframes.js's rail are read through the harness's cells shaped like them; keyframes.js's
  live site was read as deployed, with the cure's hold written by script (the critic's
  notes, 1).
- **The fourth round's fine-pointer lanes** (`probe.mjs fine-chromium`, `critic-r3.mjs
  fine`): this round changes nothing a fine pointer reaches outside the sheet's slide, which
  `exits.mjs` reads by mouse.

### Running it again

Two plain directories under `trees/`, each a `git archive` of `release/11.1.1` at
`82d8691c8` less `docs/`, `tests/docs/` and `tests-visual/`, with `node_modules` linked from
the main checkout: `r6-plain` as it is and `r7-cure` with `cure.patch`. `build-tree.sh`
builds the page into each. `chain-r7e.sh` runs, one after another under the guard, the cured
tree's build and its full unit suite, then `lanes-r7.sh chromium` and, under `--exclusive
webkit`, `lanes-r7.sh webkit`. `lanes-r7.sh <engine>` runs every browser lane for one
engine, one browser at a time: `batch-r7.sh <engine> exits.mjs`, `batch-r7.sh <engine>
witness-r7.mjs <lane> [gpu]` for the frames, stall (Chromium), video and rtl lanes,
`batch-r7-cure.sh <engine>` (the earlier batteries on the cured tree), and keyframes.js's
site by `kf-site.mjs` (its home route, and the cube scene's route, where the landscape rail
is; Chromium's read of that route ran on its own). `batch-r7.sh` serves both trees (5571 and
5572) and `batch-r7-cure.sh` the cured tree (5573), as children of the batch, stopped by PID
on exit. `chain-r7b.sh` ran the plain tree's unit suite. `make-patch-r7.sh <plain> <cure>
<out>` cuts the patch, `combine-r7.sh <patch>` (with `LANES="name=path ..."`) and
`combine-suites-r7.sh` run the application checks, and `summarize-r7.py` prints the tables.
New this round: `witness-r7.mjs` (its `frames`, `stall`, `video` and `rtl` lanes),
`kf-site.mjs`, `bloom-path.mjs` (the spring's path at 120 Hz, item 2), and in `exits.mjs`
the four inset cells and the landscape devices.

**The stops and the refusals.** This seat stopped its own runs eight times, each to run them
again on a changed source or in a better order, and none had been refused: `chain-r7a.sh`
after its frames lane (the scrim and the frost sampler found as the plate's siblings, two
comments moved off 11.1.2's lines); `chain-r7b.sh` once before its unit run had read
anything (the slide's path ending at its first reach) and once after its Chromium rtl lane,
its exits battery having shown the double slide; `chain-r7c.sh` once while its build waited
for a slot (the re-aimed open) and once after its WebKit exits, which showed the open's
first frame (the held first sample), with `chain-r7d.sh`, which waited on it and had read
nothing; and the WebKit lanes twice while they waited for the WebKit lock (a run waiting for
that lock holds no slot and has run nothing), so that the combined trees' unit suites and
Chromium's read of the site's rail ran first and this seat held one heavy run at a time. A
light run of a sampler named `path-probe.mjs` was taken for a browser run by the guard's
name rule and queued in the browser pool; this seat stopped it and ran it again as
`bloom-path.mjs`. The cured tree's unit run waited 19 minutes for a heavy slot (03:44 to
04:03). The WebKit lanes waited for the machine's WebKit lock, which other sessions' runs
held in turn: 10 minutes before the first stop (04:28 to 04:38), 13 before the second (04:41
to 04:55), and 36 on the run that read (05:03 to 05:39). Chromium's read of the site's rail
waited 7 minutes before the guard started it (04:55 to 05:02). The guard refused no run and
stopped none.

**Deleted.** Each line is in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The fourth
round's trees, which that round could not remove: `r6-cure` (15 MB), `r6-comb` (12 MB),
`p4-a`, `p4-ab` and `p4-ba` (9.2 MB each). This round's: a scratch archive of
`release/11.1.2` (`r7-1112`, about 40 MB); the application checks' trees twice, eight of 16
to 17 MB on an earlier patch and nine on the final one (`dock-only` among them), with the
earlier check's logs (228 KB); and, once the readings were taken, `r6-plain` and `r7-cure`
(15 MB each). Nothing of this round is left under `trees/`.

## The cure's fourth round (2026-11-28)

The third round's critic (VERIFY.md, "Round 3 of the cure: the critic") found the cure of
the owner's report holding, and four items blocking in the rows folded in beside it: G-4's
reach made a sideways scroll under `scroll` and moved a body that pads itself; the record
told atlas its `overflow: visible` override was redundant; the scope's MB-07 and MB-11 went
unanswered; and GL-11's gutter was read failing and left uncured. This round answers the
four and the critic's notes. Read on `release/11.1.1` at `82d8691c8`, whose `src` and
`tests` are unchanged since `f4a6ccaca`, where the third round read.

`cure.patch` is one patch (sha256 `062aad68…1caa`): 20 files (15 in `src`, 5 tests). It
applies with `patch -p1` to a `git archive` of `release/11.1.1` with no offset and no fuzz,
and the tree it makes is the cured tree the witnesses read, file for file. With the atlas
lane's patch (`design/atlas-rows-1112/cure.patch`, sha256 `b66d6735…357f`, unchanged since
16:32) it applies in either order with no offset and no fuzz, and both orders give the same
tree; `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured tree and on that
combined tree, and the unit suites pass on the combined tree (the witnesses, below). The
third round's patch is kept beside it as `cure-round3.patch`; `scrim.patch` stays in this
folder unchanged and is carried inside `cure.patch`; `detents.patch` stays out of 11.1.2
(atlas's (d) is still open) and still applies over the cure. Nothing is committed.

One item needs the orchestrator: the scope's line for MB-07 asks for a tap beside a
non-modal sheet that presses nothing, which would take the tap atlas's entity sheet stays
open for. This round keeps the strip live and proposes the line's amendment (item 3).

### The iPhone gate (fourth round; replaced by the cure's fifth round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL. Note the iOS version first (Settings > General > About). Hold the phone upright for
steps 1 to 13 and 15; step 14 repeats four of them with the phone held sideways. Steps 1
and 5 gate the ship: if either acts, the build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on
   the options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page
   does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each
   closes, and nothing under the finger is pressed. Then do the same with a menu and a
   popover that make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe
   on its list, on its header, and on the strip of page above it. The page does not
   move, and the drawer stays open. Then tap the button in the strip above it. The strip
   is not dimmed while the drawer is open; the tap closes the drawer, and the button
   acts.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it
   again with the list at its top. Note whether the list follows the finger each time,
   or whether the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and
   as it closes, closing it once by its own button or a row, once by a tap beside it or on
   the dim area, and once by the button that opened it where that button is still in
   reach. Each one grows, slides or fades in and out; none appears or vanishes at once,
   none jumps or narrows as it closes, and no strip of it is left on screen in the moment
   before it goes. The dim behind the sheet that rests at several heights fades in and
   out with it.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page
   behind moves. It may: iOS lets the page scroll while the keyboard is up, and that is a
   known limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap
    and the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading
    site's filter drawer is a rounded panel about 26rem wide, set in from the screen's top
    and right edges by a small margin, as tall as its content up to the screen's height
    less two margins: open the drawer shaped like it and swipe on its list, its foot and
    the page beside it, and the page does not move. Close it by each way it closes; no
    strip of it is left at the edge before it goes.
15. Open a sheet that rests at several heights and holds a row a little wider than the
    sheet, and swipe sideways on that row and on the rest of the sheet's body. Nothing
    moves sideways, and the body still scrolls up and down.

### The four items

**1. G-4's reach crossed the region's edge.** Cause: the third round gave the detented
body `padding-inline: 4px` and `margin-inline: -4px` so a focus ring at its edge would stay
inside its clip, but the region had no inline padding of its own, so the body's box ran
4 px past the region on each side. Under `scroll` the region is itself a scroller
(`overflow-y: auto`, so `overflow-x` computes to `auto`), and those 4 px became a sideways
range. Cure: the region takes the same reach from the plate's padding, as the body does
from the region's: `padding-inline` of the reach and `margin-inline` of minus the reach
on the detented region, so its rows keep their place and the body's box ends at the
region's padding edge, inside it; and under `scroll` the detented region takes
`overflow-x: hidden`, so it scrolls on the block axis only, as its body does. The reach is
one private custom property on the detented plate, the ring's width and the `.focus-ring`
recipe's 2 px offset (`calc(var(--focus-ring-width) + 2px)`, 4 px).

| arm | engine | tree | region overflow-x, scrollWidth/clientWidth, script reaches | body overflow-x, scrollWidth/clientWidth, script reaches | edge x (header x) | swipe: region, body | wheel: region, body | ring whole |
|---|---|---|---|---|---|---|---|---|
| no scroll | chromium | plain | visible, 364/364, 0 | auto, 374/364, 10 | 13 (13) | 0, 10 | 0, 10 | False (-1 against 13) |
| no scroll, body padded 16 | chromium | plain | visible, 364/364, 0 | auto, 374/364, 10 | 29 (13) | 0, 10 | 0, 10 | True (15 against 13) |
| scroll | chromium | plain | auto, 364/364, 0 | auto, 374/364, 10 | 13 (13) | 0, 10 | 0, 10 | False (-1 against 13) |
| scroll, body padded 16 | chromium | plain | auto, 364/364, 0 | auto, 374/364, 10 | 29 (13) | 0, 10 | 0, 10 | True (15 against 13) |
| no scroll | chromium | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | 0, 0 | 0, 0 | True (9 against 9) |
| no scroll, body padded 16 | chromium | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 25 (13) | 0, 0 | 0, 0 | True (21 against 9) |
| scroll | chromium | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | 0, 0 | 0, 0 | True (9 against 9) |
| scroll, body padded 16 | chromium | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 25 (13) | 0, 0 | 0, 0 | True (21 against 9) |
| no scroll | webkit | plain | visible, 364/364, 0 | auto, 374/364, 10 | 13 (13) | not driven | 0, 10 | False (9 against 13) |
| no scroll, body padded 16 | webkit | plain | visible, 364/364, 0 | auto, 364/364, 0 | 29 (13) | not driven | 0, 0 | True (25 against 13) |
| scroll | webkit | plain | auto, 364/364, 0 | auto, 374/364, 10 | 13 (13) | not driven | 0, 10 | False (9 against 13) |
| scroll, body padded 16 | webkit | plain | auto, 364/364, 0 | auto, 364/364, 0 | 29 (13) | not driven | 0, 0 | True (25 against 13) |
| no scroll | webkit | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | not driven | 0, 0 | True (9 against 9) |
| no scroll, body padded 16 | webkit | cure | visible, 372/372, 0 | hidden, 372/372, 0 | 25 (13) | not driven | 0, 0 | True (21 against 9) |
| scroll | webkit | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | not driven | 0, 0 | True (9 against 9) |
| scroll, body padded 16 | webkit | cure | hidden, 372/372, 0 | hidden, 372/372, 0 | 25 (13) | not driven | 0, 0 | True (21 against 9) |

`witness-r6.mjs` `g4`: a detented bottom Sheet at 390x844 by touch whose body holds a block
10 px wider than the body and a button at its inline-start edge, with and without `scroll`,
and with and without 16 px of the site's own inline padding on the body (an unlayered rule,
as keyframes.js pads its sheet's first row). "Script reaches" is the `scrollLeft` a script
gets by setting it to 20; "edge x" is the button's left edge against the header's; the
swipe is a 200 px sideways CDP touch drag (not driven in WebKit, which has no touch move)
and the wheel five sideways turns of 40 in a touch context without the mobile flag; "ring
whole" reads the left edge of the button's focus ring, focused from the keyboard, against
the left edge of the body's clip, and the focus move scrolled nothing sideways on the cure. On
the third round's patch the critic read the `scroll` region at 368/364 with a `scrollLeft`
of 4 (`data/c3/g4scroll-chromium-cure.json`); on this cure the region is 372/372 with none,
in both engines and every arm. No swipe or wheel moves the region or the body sideways on
the cure, the ring is whole in every arm, and an unpadded body's edge stays at the header's
x 13.

A body that sets its own inline padding is the cost, and it cannot be avoided. The ring
needs the body's clip 4 px outside its content, so the body's box must stand 4 px outside
where its content sits; a body's own padding is measured from its box, and glass cannot
tell a body that pads itself from one that does not. A rule that leaves an unpadded body
in place (padding and a negative margin) moves a body that pads itself 4 px out, because
its own padding replaces glass's and the margin stays; a rule that leaves a padded body in
place (padding, no margin) moves every unpadded body's content 4 px in from its header and
footer. This round keeps the unpadded body in place: glass's own sheets and atlas's two
detented sheets (its filter drawer and its entity sheet), whose region children do not pad
themselves inline. The padded arm above shows the cost: its content sits at x 25 on the cure
against 29 on 11.1.1. keyframes.js is the one consumer read here whose region child pads
itself: its upright-phone controls sheet is `:detents` with `scroll` (`ControlsPaneWrapper.vue:251-256` on `origin/master`), and its
first row, `.sheet-head-row`, pads itself from an unlayered rule
(`ControlsPaneWrapper.css:381-387`), so on the cure that row's Reset and channel Select
stand 4 px further out than its pane's cards, which sit in a `display: contents` slot and
are not the rule's target. Its remedy is `margin-inline: 0` beside its own padding; the
rule's comment in `sheet/styles.css` says so. Home Assistant's phone sheet body sets its
own unlayered `margin-inline`, padding and `overflow` (`tiles/css/sheet.css:73-83` on
`master`), so it is unchanged; its region is not a scroller (no `scroll`), so the body's
reach past the region's padding paints whole inside the plate.

What stays as it was: a body 10 px wider than its region gives no sideways scroll to a
finger or a wheel, but a script that sets its `scrollLeft` still reaches 10, and a focus
move into the wider part can scroll it into view. `overflow: hidden` keeps a scroll
container; only `clip` would remove the range, and `clip` beside `overflow-y: auto`
computes to `hidden`.

**2. atlas's override stays.** The third round said atlas's `overflow: visible` on its
drawer's region child "becomes redundant"; it does not, and that line is withdrawn where it
stands. atlas's drawer body reaches 12 px into the sheet's inline-end padding to run its
scroll bar there (`FilterPanel.vue:663-673` at the live line), and glass's reach is the
ring's 4 px:

| override | engine | tree | child overflow-x | child scrollWidth/clientWidth | script reaches | body past the clip | head x, first row x |
|---|---|---|---|---|---|---|---|
| without | chromium | plain | auto | 376/364 | 12 | 12 | 13, 13 |
| with | chromium | plain | visible | 376/364 | 0 | None | 13, 13 |
| without | chromium | cure | hidden | 380/372 | 8 | 8 | 13, 13 |
| with | chromium | cure | visible | 380/372 | 0 | None | 13, 13 |
| without | webkit | plain | auto | 376/364 | 12 | 12 | 13, 13 |
| with | webkit | plain | visible | 376/364 | 0 | None | 13, 13 |
| without | webkit | cure | hidden | 380/372 | 8 | 8 | 13, 13 |
| with | webkit | cure | visible | 380/372 | 0 | None | 13, 13 |

Without the override the cure clips 8 of atlas's 12 px and leaves an 8 px range a script
or a focus move can scroll; with it nothing is clipped, there is no range, and the drawer's
head and rows stand where they do on 11.1.1 (x 13). Glass cannot take atlas's 12 px as its
reach: that is the plate's whole padding, and a body that pads itself would then move 12 px
out instead of 4. So atlas keeps the override; the note says so, and its third ask is now
to keep it and check the rows at 390.

**3. MB-07 and MB-11: the strip above a non-modal sheet.** The scope's line (2026-11-28,
O-440): "The strip above a sheet: the round reads whether a non-modal detented sheet's strip
dims with the detented scrim law and says so; the tap there closes the sheet and presses
nothing either way."

The read (`witness-r6.mjs` `strip`: atlas's phone drawer at 0.9, 390x844 by touch, with
reka's own outside press and with atlas's `@interact-outside.prevent`):

| outside press | engine | tree | scrims | at the strip | strip pixels the same | root | tap on the press target: pressed, drawer open |
|---|---|---|---|---|---|---|---|
| reka | chromium | plain | 0 | div.ps-block | True | visible | 1, False |
| prevented | chromium | plain | 0 | div.ps-block | True | visible | 1, True |
| reka | chromium | cure | 0 | div.ps-block | True | hidden | 1, False |
| prevented | chromium | cure | 0 | div.ps-block | True | hidden | 1, True |
| reka | webkit | plain | 0 | div.ps-block | True | visible | 1, False |
| prevented | webkit | plain | 0 | div.ps-block | True | visible | 1, True |
| reka | webkit | cure | 0 | div.ps-block | True | hidden | 1, False |
| prevented | webkit | cure | 0 | div.ps-block | True | hidden | 1, True |

The strip does not dim, on either tree, in either engine. A non-modal root renders no
scrim (`dialog/ModalOverlay.vue:70`, `v-if="root.modal.value"`), the point at (150, 40) is
the page's own block, and a screenshot of a band of the strip is the same, byte for byte,
before the open and while open. A tap on the button in the strip presses it in every arm;
with reka's own outside press the drawer closes on that tap, and with atlas's prevent it
stays open (on atlas, atlas's arbiter closes it).

The second half is not built, and this record asks the orchestrator to amend the line. A
tap beside a sheet can press nothing only if glass lays its clear layer under the sheet,
and a layer under a non-modal sheet takes every press beside it, the presses a site keeps
the sheet open for included. atlas's own entity sheet is such a site: it is non-modal, and
its outside press keeps it open when the press lands on a figure (`EntityDetail.vue:326-335`
at the live line), so a tap on the next mark adds that mark while the sheet stays.
`witness-r6.mjs` `chord` builds it:

| engine | tree | after the open | a tap on the figure: open, runs | the same with a clear layer under the sheet: open, runs |
|---|---|---|---|---|
| chromium | plain | open True, root visible | True, 1 | False, 0 |
| chromium | cure | open True, root hidden | True, 1 | False, 0 |
| webkit | plain | open True, root visible | True, 1 | True, 0 |
| webkit | cure | open True, root hidden | True, 1 | True, 0 |

On both trees, in both engines, the tap on the figure runs and the sheet stays. With a clear
layer put under the sheet by the script, as glass lays one under a Select, the same tap
lands on the layer and the figure's tap does not run: in Chromium the sheet closes, and in
WebKit it stays open with nothing run. keyframes.js's controls sheet rests on the same
contract: it is non-modal so that "the page-behind stage stays visible +
interactive" (`ControlsPaneWrapper.vue:194-203`). The live-behind contract in
`sheet/styles.css` promises a `modal={false}` sheet the page's pointer events, and a layer
would break it on every touch screen. Apple's nonmodal sheet is the same: "Without a
dimming view, the undimmed area around the sheet responds to user interaction, allowing for
a nonmodal experience." (UIKit, `UISheetPresentationController.largestUndimmedDetentIdentifier`),
and "When a nonmodal sheet is onscreen, people use its functionality to affect the parent
view without dismissing the sheet." (HIG, Sheets; both read again on developer.apple.com
on 2026-11-28). The sheet that should dim its strip and spend the tap beside it on the close
is the modal sheet: its scrim dims the strip with the detented
scrim law and takes the tap, closing the sheet and pressing nothing (ModalScrim, as the
third round reads it). So the rule stands as the third round wrote it, and the record
proposes this line for the scope in place of the one above:

> The strip above a sheet: a non-modal sheet's strip does not dim and stays live, so a tap
> there reaches the page, and closes the sheet unless the site keeps it open; a sheet whose
> strip should dim and spend the tap on the close opens modal, whose scrim does both with
> the detented scrim law. atlas is told why (its entity sheet's next-mark tap needs the live
> strip) and how (its drawer can open modal on a phone, or its arbiter can spend the click
> that follows the press it closes on).

The note to atlas says this. The rest of MB-07 is this cure: a gesture on a sheet, drawer,
dialog or list, or beside one, does not move the page on touch (the third round, unchanged
here), and "a Dialog or Sheet locks the page with its gutter kept" is item 4. MB-11's
Select, menu and popover are the third round's layer, unchanged; its trays, notes and cards
are atlas's.

**4. GL-11's gutter.** `witness-r6.mjs` `gutter` and `gutter-legacy`: 1280x800 with a
mouse, the page parked at 1000, a modal Sheet with `scroll` and a modal Dialog with
`scroll`, read before the open, while open and after a close by Escape. The root's box
(its laid-out width), its `clientWidth`, the centre of a block centred in the page, the
right edge of a fixed box set against the inline end (the page's press target), and the
root's `padding-inline-end`. Two kinds of bar: the overlay bars this Mac draws by default,
and classic bars, by starting the browser through `harness/bin/legacy-bars.sh`, which
passes Cocoa's `-AppleShowScrollBars Always` to the browser process (a Mac set to always
show its bars; Windows and Linux draw classic bars by default). Nothing is written to the
system's settings.

| bars | root bar | surface | engine | tree | before: root box/clientWidth, centre, fixed right, root padding | open | after Escape |
|---|---|---|---|---|---|---|---|
| overlay | native | sheet | chromium | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | chromium | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | chromium | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | chromium | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | thin | sheet | chromium | plain | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | thin | dialog | chromium | plain | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | styled | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | thin | sheet | chromium | cure | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | thin | dialog | chromium | cure | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | styled | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | native | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | styled | sheet | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | native | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | styled | sheet | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |

Cause: with classic bars, read in Chromium, the gutter holds on 11.1.1 for the engine's own
bar (15 px), `scrollbar-width: thin` (11 px) and a bar the page styles with
`::-webkit-scrollbar`: the centred block and the fixed box stay where they were. WebKit did
not take the classic launch: under it, as under the default one, its own bar and `thin`
take no room and its styled bar behaves as an overlay one, so WebKit's classic case is not
read (below, "Not run"). With overlay bars, in both engines, the engine's own bar and `thin`
take no room, so there is nothing to keep; a bar the page styles takes 15 px, and once the
root is hidden the engine keeps only the system bar's width (none) as its gutter, so the
root's box widens by 15 px and the centred block moves 7.5 px. Cure: the lock measures the root's box as it takes hold and pads the root's inline end by the width
the box gained (`root-scroll-lock.ts`), and puts the page's own value back on the last
release. Where the gutter holds the box gains nothing and nothing is padded. A first try
measured `clientWidth`, which Chromium reports without the kept gutter (1265, then 1280
while the centred block stays at 632.5 with classic bars), so it padded where nothing had
moved and pushed the centred block to 625 (`data/r6/try/`); the root's box is the measure
that tracks the layout. A fixed box set against the inline end still moves by the bar in the
overlay-and-styled case (limit 8). No consumer read here styles its root's bar: value.js,
keyframes.js, fourier-analysis, daraksha and gaggle on `origin/master`, atlas's live line
and Home Assistant's `master` have no `::-webkit-scrollbar`, `scrollbar-width` or
`scrollbar-color` on the root. The atlas lane's reading ("the content does not move (x 36
before and while open)") read a block anchored at the left, which cannot show the shift,
and its launch is this record's overlay case with a styled bar in both engines: it keeps
Chromium's bars shown (it drops `--hide-scrollbars`, as `witness-r6.mjs` does, and this Mac
draws overlay bars), and its dialog cells style the root's bar to 15 px in both engines. So
it read the case that moves, with a marker that could not show it. A block centred in the
page shows it (above).

GL-11's Sheet half, read again with the styled bar (`gutter` lane, `gl11-wheel` and
`gl11-close`, a bottom Sheet with `scroll` and a 40-row body, the page at 1004): eight wheel
turns of 300 over a `modal={false}` sheet's region scroll the page from 1004 to 1904 on
11.1.1, in both engines, and leave it at 1004 on the cure (the region's
`overscroll-behavior` reads `contain`); under the modal sheet the page holds on both trees.
After a close by Escape, by the close button and, on the modal sheet, by the scrim, the
page stands at 1004 on both trees. While the modal sheet is open the centred block stands at 640 on
11.1.1 and at 632.5 on the cure, in both engines.

### The critic's notes

1. **atlas's other two non-modal sheets.** The note now names the entity sheet and the
   dictionary sheet: on touch they hold the page while open, the entity sheet's reveal
   scroll survives the hold (a script still scrolls the page, as the critic read), and the
   next-mark tap still reaches the page (item 3).
2. **Ask 2.** It now names any glass surface opened from the drawer and the layer by its
   slot, `[data-slot="overlay-outside"]`, since atlas's arbiter stands aside only for a
   listbox or a menu and a popover's panel is `role="dialog"`. With no layer under a
   non-modal sheet, every element in that slot belongs to a Select, a menu or a popover,
   so treating it as inside the drawer keeps one tap per surface.
3. **The layer's box** is now inline (`position: fixed; inset: 0` in its `style`, with its
   `zIndex` and `pointerEvents`), so it covers the viewport whatever stylesheet the page
   loads; the `fixed inset-0` classes are gone from it.
4. **G-2's trigger route on the detented sheets.** `exits.mjs` adds three cells where the
   trigger is in reach: a non-modal bottom detented sheet with the 760 px body at its 0.7
   rung (`det-free`: Escape, its close, the page's press target, its trigger), atlas's
   phone drawer with its trigger in a bar over its foot (`pdrawer-bar`, the trigger), and a
   non-modal right detented sheet at 1440 (`right-det-free`: Escape, its close, its
   trigger). Read on both trees (below).
5. **Gate step 14** now reads atlas's sideways drawer as atlas draws it
   (`FilterPanel.vue:560-574`): rounded, about 26rem wide, set in from the top and right
   edges, as tall as its content up to the screen less two margins.
6. **The single-tap switch on a tablet** is stated as limit 4.
7. **A modal menu or popover opened inside a held non-modal sheet** is stated as limit 6.
8. **The touch-laptop path** (a touch on a fine primary pointer) is still read only by the
   unit test; every browser context here matches `(pointer: coarse)` when it has touch.

The critic also found that the record put the cure's one Chromium "appears 0.353" on the
side detented sheet down to a dropped frame, where that cell's gap was 10 ms. The critic is
right, and that cause is withdrawn: the step came on a frame 10 ms after the last. This round
read the side detented sheets' opens again on the cure, ten in Chromium (five in
`exits.mjs`, the routes of `right-det` and `left-det`, and five in the critic's `detopen`
lane) and five in WebKit (`exits.mjs`); none shows the step (the witnesses, below). With
the critic's five Chromium opens, that is one open in twenty in Chromium. Its cause is not
known (limit 11).

And the atlas lane's combined tree reads one effect of the layer this record had not named
(its `pop-touch` cell, RED on the combined tree only): on touch, the tap that closes an open
popover by its own trigger lands on the layer, which covers the trigger too, so the popover
closes but the trigger's own click does not run for that tap (2 runs for 3 taps). That is
the layer's rule (the tap that closes the surface presses nothing, the trigger included).
UIKit's popover documents the same default: "When a popover is active, interactions with
other views are normally disabled until the popover is dismissed."
(`UIPopoverPresentationController.passthroughViews`, read again on 2026-11-28.) It is now
stated in the rule below, in limit 12 and in the note; in atlas, the term card's trigger
hangs nothing on that click and the easter-egg marker pins only with Shift held (the atlas
lane's reading), and the figure note's trigger is not read.

### The rule (fourth round; replaced by the cure's fifth round, above)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not,
  its own trigger included, closes it and presses nothing under it, with one exception:
  beside a menu or a popover opened in a modal Dialog or Sheet, the tap that closes it
  lands on the modal plate and presses what is under it there;
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet, and closes the surface unless the site keeps it open; its strip
  is not dimmed. A sheet that should dim the page and spend the tap beside it on the close
  is a modal one.

With a mouse on a fine pointer nothing changes from 11.1.1 at any width. The scrim's press
change, the scrim law, the exit clock's last frame, the detented region's and body's
block-only scroll, the `scroll` region's `contain` and the lock's width apply to every input
and width.

### The changes (from the third round's patch)

`cure.patch`, 20 files (15 in `src`, 5 tests); against the third round's patch
(`cure-round3.patch`, kept beside it) it changes three files and adds one:

- `sheet/styles.css`: the detented plate names the ring's reach
  (`--_sheet-ring-reach`); the detented region takes it as padding and gives it back as
  margin; the detented region under `scroll` takes `overflow-x: hidden`; the detented body's
  padding and margin read the same property, and its comment states what a body that pads
  itself does.
- `_shared/overlay/root-scroll-lock.ts`: the first acquire measures the root's box before
  and after it hides the root and pads the root's inline end by the width gained; the last
  release puts back the page's own `padding-inline-end` with its `overflow`.
- `_shared/overlay/outside.ts`: the layer's box inline; the comment on the non-modal sheet
  says why it lays no layer.
- `tests/components/_shared/root-scroll-lock.test.ts` (new): the lock pads by the width the
  root's box gains and lets it go, pads nothing where the gutter holds, and measures once
  for nested holds.

Every other file is the third round's, byte for byte.

### The witnesses

The same engines as the third round: Playwright's headless Chromium shell (149.0.7827.55)
and its WebKit (26.5, build 2311, not Safari), from `harness/`, one browser per run and a
new context per cell. `r6-plain` is `release/11.1.1` at `82d8691c8` as it is; `r6-cure` is
it with `cure.patch`. The data are in `harness/data/r6/`, the logs in `harness/logs/r6/`,
and `summarize-r6.py` prints every table here and in the items above from them. The four
items' lanes (`witness-r6.mjs`) ran on both trees in both engines. Every lane the third
round read ran again on the cured tree; in their tables the plain columns are the third
round's tip (`data/r5/`), since `r6-plain`'s `src` and `tests` are `r3-plain`'s, file for
file, and the page's earlier cells are unchanged. The new `exits.mjs` cells ran on both
trees.

**The page under each surface.** `probe.mjs`, as the third round reads it: Chromium by
touch, and WebKit by the wheel, at 390x844 and 844x390. Each cell lists the swipes that
moved the page, or "held", then "list scrolls" when a finger up on the surface's list
scrolled it, and in brackets the root's overflow while open and whether the layer was laid.

Chromium, touch:

| Cell | plain 390x844 | plain 844x390 | cure 390x844 | cure 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -300, page^ +343** (visible, 0) | **pagev -90, page^ +311** (visible, 0) | **pagev -276, page^ +308** (visible, 0) | **pagev -84, page^ +305** (visible, 0) |
| ob-control:0 | held (visible, 0) | held (visible, 0) | held (visible, 0) | held (visible, 0) |
| select:4 | **besidev -331, beside^ +72** (visible, 0) | **besidev -269, beside^ +72**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -305, beside^ +70**, list scrolls (visible, 0) | **besidev -329, beside^ +69**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **besidev -318, beside^ +67** (visible, 0) | **besidev -305, beside^ +64**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **besidev -323, beside^ +69** (visible, 0) | **besidev -332, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -314, beside^ +67**, list scrolls (visible, 0) | **besidev -322, beside^ +64**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -33, plate^ +205, listv -327, list^ +305, besidev -318, beside^ +76** (visible, 0) | **platev -48, plate^ +299, listv -318, list^ +343, besidev -328, beside^ +72** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -28, plate^ +315, listv -310, besidev -308, beside^ +71**, list scrolls (visible, 0) | **platev -48, plate^ +318, listv -330, besidev -321, beside^ +70**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **besidev -341, beside^ +74** (visible, 0) | **besidev -316** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -294, beside^ +69**, list scrolls (visible, 0) | **besidev -313**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls, **closed by besidev**, then on the bare page beside^ +73 (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **besidev -268, beside^ +71** (visible, 0) | **besidev -280, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -294**, list scrolls (visible, 0) | **besidev -289, beside^ +73**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **besidev -280, beside^ +70** (visible, 0) | **besidev -296, beside^ +71**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -321**, list scrolls (visible, 0) | **besidev -294, beside^ +67**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

WebKit, wheel:

| Cell | plain 390x844 | plain 844x390 | cure 390x844 | cure 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) |
| ob-control:0 | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) |
| select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -195, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -40, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **platev -50, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -40, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | **platev -50, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -180, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -140, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

Chromium, a fine pointer at 390:

| Cell | plain 390x844 | cure 390x844 |
|---|---|---|
| select:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| dock-select:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| drawer:3 | **platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68** (visible, 0) | **platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68** (visible, 0) |
| pdrawer:3 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| popover:2 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| dropdown:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |

On the cure every surface holds the page at both sizes in both engines, every long list
still scrolls itself, and the Select, the menu and the popover lay the layer: cell for cell
the third round's cure, but one. In Chromium at 844x390 the modal detented sheet, raised to
its top rung by the swipe up on its list, closed on the probe's next swipe down (which at
the top rung lands on its plate), and the probe's last swipe then moved the bare page. The
third round's two trees settled on the lowest rung there instead. Read again three times on
each tree (`recheck-r6.sh`), the sheet closed on that swipe in three of three on the plain
tree and two of three on the cure, so it is that drag's speed in this lane, on 11.1.1 as on
the cure, and not a change of this round. WebKit by taps (`probe.mjs webkit-touch`, state
only), at both sizes: on the cure each non-modal surface sets the root to `hidden` and the
Select, menu and popover lay the layer, as in the third round.

**A modal Popover, DropdownMenu and ContextMenu, closed by a tap beside them.** `modal.mjs`
on the cure, both engines, both sizes: the tap beside lands on the layer and closes each, a
tap on the press target closes it and presses nothing, and `body` keeps reka's `hidden`
while it is open. The table is the third round's, cell for cell.

**A fine pointer at 390.** Chromium (`probe.mjs fine-chromium`, the table above): the cure
reads as the tip, cell for cell: no hold, no layer, the primary pointer fine, and the wheel
beside each surface moves the page as on 11.1.1. WebKit (`critic-r3.mjs fine`, the critic's
bounded lane): the popover, the menu and the drawer open with no layer and the root
`visible`, and the wheel beside moves the page by 220, as on both trees in the critic's
reading; the Select's click does not return within 10 s, as on both trees there.

**G-2's trigger route, and every exit's frames.** `exits.mjs`, as the third round reads it
(the share of the plate seen on the frame before it unmounts, the plate's size on screen on
that frame, and the painted exit frames), with the three new cells (the critic's note 4):

Chromium:

| Cell:route | plain: seen on the last frame (px on screen), exit frames | cure: the same | scrim plain: first / last / cuts | scrim cure |
|---|---|---|---|---|
| det-free:escape | 0.00 % (390x0), 96 | 0.00 % (390x0), 98 | none | none |
| det-free:close | 0.00 % (390x0), 96 | 0.00 % (390x0), 99 | none | none |
| det-free:press | 0.00 % (390x0), 95 | 0.00 % (390x0), 99 | none | none |
| det-free:trigger | 0.00 % (390x0), 99 | 0.00 % (390x0), 99 | none | none |
| pdrawer-bar:trigger | 0.00 % (390x0), 101 | 0.00 % (390x0), 102 | none | none |
| right-det-free:escape | **4.17 %** (42x900), 75 | 0.00 % (0x900), 79 | none | none |
| right-det-free:close | **4.17 %** (42x900), 75 | 0.00 % (0x900), 72 | none | none |
| right-det-free:trigger | **4.17 %** (42x900), 67 | 0.00 % (0x900), 58 | none | none |

WebKit:

| Cell:route | plain: seen on the last frame (px on screen), exit frames | cure: the same | scrim plain: first / last / cuts | scrim cure |
|---|---|---|---|---|
| det-free:escape | 0.00 % (390x0), 47 | 0.00 % (390x0), 48 | none | none |
| det-free:close | 0.00 % (390x0), 47 | 0.00 % (390x0), 47 | none | none |
| det-free:press | 0.00 % (390x0), 48 | 0.00 % (390x0), 51 | none | none |
| det-free:trigger | 0.00 % (390x0), 48 | 0.00 % (390x0), 47 | none | none |
| pdrawer-bar:trigger | 0.00 % (390x0), 49 | 0.00 % (390x0), 47 | none | none |
| right-det-free:escape | **4.17 %** (42x900), 48 | 0.00 % (0x900), 48 | none | none |
| right-det-free:close | **4.17 %** (42x900), 48 | 0.00 % (0x900), 48 | none | none |
| right-det-free:trigger | **4.17 %** (42x900), 46 | 0.00 % (0x900), 52 | none | none |

On the cure nothing of any Sheet shows on the frame before it unmounts, on all 44 routes in
Chromium and the 42 WebKit drives (its two drag routes need a finger move), the new
cells' trigger routes included. On the tip the two new bottom cells show nothing there
either, and the side detented sheet shows 4.17 % on every route in both engines. The rest
of the table is the third round's on the tip and reads 0.00 % on the cure throughout. Every
exit keeps more than two painted frames (the fewest on the cure: 27 in Chromium, 19 in
WebKit), and the detented scrim shows no cut on the cure in either engine, on the open or
the close. The largest fall in what is seen between two painted frames stays within a fifth
everywhere in WebKit; in Chromium it does too except on the side detented sheets, which
drop 13 to 16 frames per exit in this software lane and fall 0.24 to 0.46 between two
painted frames (0.2 to 0.55 in the third round).
(Withdrawn by the fifth round for a sheet set in from its edge: atlas's inset drawer, which
this table did not read, showed 4.81 % on this patch's last frame; the fifth round cures it.)

**The side detented sheet's open, again.** The critic's `detopen` lane (`critic-r3.mjs`):
the right detented sheet at 1440 with a mouse, opened five times on the cure, every
animation frame read for the plate's width on screen and the scrim's opacity. At rest the
plate is 1008 px wide and the scrim reads 0.588.

| Open | first frame: plate on screen, scrim | largest one-frame scrim step (from, frame) | largest one-frame plate step, share of its width (frame) | frames read, gaps over 40 ms |
|---|---|---|---|---|
| 1 | 27 px, 0.014 | 0.088 (from 0.376, 22 ms) | 0.101 (22 ms) | 63, 13 |
| 2 | 27 px, 0.014 | 0.110 (from 0.362, 9 ms) | 0.142 (9 ms) | 68, 10 |
| 3 | 27 px, 0.014 | 0.093 (from 0.285, 15 ms) | 0.111 (40 ms) | 50, 11 |
| 4 | 27 px, 0.014 | 0.171 (from 0.236, 15 ms) | 0.178 (15 ms) | 56, 10 |
| 5 | 27 px, 0.014 | 0.105 (from 0.384, 43 ms) | 0.175 (43 ms) | 45, 13 |

The scrim starts at 0.014 with the plate 27 px on screen and rises with the plate: on four
of the five opens its largest step falls on the frame where the plate moves furthest, and
no step starts from under 0.02. The five side detented opens in each engine's `exits.mjs`
(the table above) show no cut either.

**The cells VERIFY confirmed fixed.** `nested.mjs` on the cure, both engines, read as the
third round's table, cell for cell: a menu or a popover in a modal Dialog, a menu in a
`modal={false}` Sheet, a menu in a popover, a popover in a popover, a Select in a modal and
a non-modal Dialog, a chip row in a detented body (Chromium; a 240 px swipe left scrolls it
225 to 388 px and the rung holds), a mouse press lifted outside the sheet, and ModalScrim's
focus. The tip's columns are the third round's.

**Painted frames.** `cuts.mjs` on the cure, 390x844 by touch, every surface and route (48
cells per engine): no cut and no jump in either engine, on the open or the close. The
fewest frames a closing plate showed: 14 in Chromium, 13 in WebKit. Not closed, by the
harness's design, as in the third round: a tap on a plain block beside the two
atlas-shaped drawers, and the phone one's tap on the press target; and in WebKit only, the
same tap beside the free phone drawer.

**Unit tests and the typecheck.** `vitest-r6.sh` (the third round's set and
`root-scroll-lock.test.ts`; two workers). The tip (`r6-plain`): 325 passed, 1 skipped,
1 failed. The cure (`r6-cure`): 338 passed, 1 skipped, 1 failed. The combined tree
(`r6-comb`): 339 passed, 1 skipped, none failed. The one failure on the tip and on the cure
is the harness's page, as in the third round: `dialog-dismiss.test.ts` scans `demo/` and
finds the page's `@interact-outside.prevent`. The combined tree's first run failed the same
file's other test, which asks that one file in `src/components/dialog` binds the dismiss
intents, on four `.orig` backups that `patch` had left beside the files both patches touch
(`DialogContent.vue.orig` among them); with those removed it passes
(`logs/r6/vitest-comb-2.log`). `vue-tsc --noEmit -p tsconfig.src.json` is clean on the
cured tree and on the combined tree.

### The limits (the third round's, updated)

1. **The keyboard up, or the page zoomed, on iOS.** WebKit turns the page's pan back on
   (the third round's item 3), so a swipe can move the page under a held surface. Not
   cured; gate step 9 reads it.
2. **Older iOS and Safari's own open cases.** On iOS 16.4 to 26.3 the root's `hidden` does
   not stop a swipe once the toolbar has collapsed (b/240859); b/317941 and b/299084 are
   still open. Unchanged.
3. **A swipe that becomes a pick or an open on iOS**, now on any touch screen at any
   width. Gate steps 1 and 5.
4. **A tablet.** On an iPad, or any touch screen whose primary pointer is coarse, the page
   beside an open `modal={false}` drawer no longer scrolls by touch while it is open; a tap
   there still reaches the page. The layer under a Select, a menu or a popover takes the
   first tap at every width on touch, so on a tablet a tap on another trigger closes the
   open surface and opens nothing, which sets aside the HIG's "When possible, let people
   close one popover and open another with a single click or tap" there; UIKit's popover
   takes the same default (`passthroughViews`, quoted under the critic's notes).
5. **A touch laptop.** The input is read once, at the open (unit-tested only).
6. **A modal menu or popover** holds the page through reka's body lock, with the sticky
   fault that lock has under a root whose overflow is not `visible`; opened inside a held
   `modal={false}` sheet it meets that lock under the root glass has set to `hidden`, a
   nesting that took no root lock on 11.1.1. No consumer read here nests one.
7. **One document listener**, laid by the first overlay set up, for the page's life.
8. **The lock's width and fixed boxes.** Where the page styles its root's bar and the
   system draws overlay bars, the lock now keeps the page's flow in place, but a fixed box
   set against the inline end still moves by the bar's width while the lock holds
   (1257 to 1272 here, in both engines). With classic bars nothing moves, on 11.1.1 as on
   the cure (read in Chromium).
9. **A body that pads itself** in a detented sheet sits 4 px further out than on 11.1.1
   unless it sets `margin-inline: 0` beside its padding (item 1; keyframes.js's first row).
10. **A body wider than its region** keeps a hidden range a script or a focus move can
    scroll (item 1).
11. **Dropped frames on a wide side sheet, and one step of its dim.** In headless
    Chromium's software lane the side detented sheets at 1440 drop 13 to 16 frames per
    exit on the cure (10 to 17 in the third round, on both trees). Once, in the third
    round's five opens on the cure, the detented scrim stepped from under 0.02 to 0.35 on
    one frame, 10 ms after the last; in the fifteen Chromium opens read since (the
    critic's five and this round's ten) the largest step is 0.171 of its 0.588 rest. The
    cause of that one step is not known. Gate step 8 watches the dim on the device; not
    read on the GPU lane.
    (Restated by the fifth round: the falls were also the box written from script on each
    frame, and the GPU lane is read there.)
12. **The trigger's own click on touch.** The closing tap on an open Select's, menu's or
    popover's own trigger lands on the layer: the surface closes, and the trigger's click
    handler does not run for that tap.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari were used. Every engine reading here is
  Playwright's headless WebKit 26.5 (build 2311) or Chromium 149, not a shipping browser.
- **A finger swipe in WebKit.** Playwright WebKit has no touch move, so WebKit's swipe
  readings are wheel turns, and the strip's and the G-4 cells' swipes there are not driven.
  iOS's own pan under a held surface, the keyboard-up limit, the toolbar-collapse limit and
  a swipe begun before the open settles are read only on the gate.
- **An iPad, a touch laptop (its path is the unit test's), Firefox, Android Chrome.**
- **Classic bars in WebKit.** Playwright's WebKit did not take `-AppleShowScrollBars Always`
  (its own bar and `thin` take no room under that launch), so the gutter with classic bars
  is read in Chromium only; WebKit's styled bar is read, and the cure holds it.
- **The Select by a fine pointer in WebKit.** WebKit's fine lane is the critic's bounded one
  (the popover, a menu and the drawer); a mouse never reaches the Select's trigger in that
  engine's lane.
- **The GPU lane.** The dropped frames on the side detented sheets are the software lane's.
- **The release battery** (the release script's gates and pixel floors) on the cured tree.
- **atlas (d)**, and no consumer page was run on the cure: atlas's entity sheet, its drawer
  and keyframes.js's controls sheet are read here through the harness's cells shaped like
  them, not on the sites.

### Running it again

Three plain directories under `trees/`, each a `git archive` of `release/11.1.1` at
`82d8691c8` less `docs/`, `tests/docs/` and `tests-visual/`, with `node_modules` linked
from the main checkout: `r6-plain` as it is, `r6-cure` with `cure.patch`, and `r6-comb`
with `cure.patch` and then the atlas lane's `cure.patch` (unit tests and the typecheck
only). `build-tree.sh` builds the page into the first two; its wrapper now also takes
`?rootbar=styled|thin`, which styles the root's bar before the page grows tall (WebKit does
not redraw a bar styled after it is drawn). `chain-r6.sh` runs, one after another under the
guard, the cured tree's build, `batch-r6-chromium.sh`, `batch-r6-webkit.sh` (under
`--exclusive webkit`) and `vitest-r6.sh` on the three trees, then the combined tree's
typecheck; the batches start both `vite preview` servers on 5481 and 5482
(`serve-pair-r6.sh`) and stop them by PID on exit. `make-patch-r6.sh <plain> <cure> <out>`
cuts the patch, and `summarize-r6.py` prints the tables, the fifth pass's lanes through
`summarize-r5.py` with the plain tree's files from `data/r5/`. New this pass:
`witness-r6.mjs` (its `sheet`, `gutter` and `gutter-legacy` lanes), `bin/legacy-bars.sh`
(the classic-bar launch), `dbg-bar.mjs` (what bar each engine draws, by style), three cells
in `exits.mjs`, and in the page `scroll=1` on `g4`, `bar=1` on `pdrawer` and the `chord`
cell. The first Chromium try (`try-r6.sh`) is in `data/r6/try/` and `logs/r6/try/`: its
plain `g4` cells failed on a helper the page could not see (fixed, and read again in the
battery), and its cured gutter lanes ran the lock's first measure (above).
`recheck-r6.sh` reads the detented sheet's cell at 844x390 three times on each tree (above),
and `vitest-comb-2.log` is the combined tree's second unit run.

**The stops and the refusals.** The first try was stopped by this seat after its cured
sheet lane, since the lock's measure changed after it; a queued WebKit read of the classic
launch (`dbg-bar.mjs`) was stopped by this seat while it waited for the WebKit lock and
folded into the battery's `gutter-legacy` lane (both in `logs/r6/`). The WebKit battery
waited 40 minutes for the machine's WebKit lock, held by another session's run. The guard
refused no run and stopped none. The three trees and the three trees of the patch's last
application check (`trees/p4-a`, `trees/p4-ab`, `trees/p4-ba`; 15, 15 and 12 MB, and 9.2 MB
each) are not deleted: this
session's permission settings refused their removal, so they stand for the owner or the
next seat to remove and log in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The combined tree's
four `.orig` backups were removed (above).

## The cure's third round (2026-11-28)

The second round's last verifiers left six items blocking (VERIFY.md, last section). This
round, the cure's third (the record's fifth pass of readings, after rounds 1 to 4 below),
answers all six and folds in five rows that the 11.1.2 scope places with it: the detented
scrim law (`scrim.patch`), G-2 (what a Sheet shows on the frame before it unmounts), G-4
(the detented body scrolls sideways), GL-11's Sheet half and GL-13 (built in the atlas
lane, not here). Read on `release/11.1.1` at `f4a6ccaca`, whose `src` and `tests` are
unchanged since `ca61ce5b6`, where the fourth round read; the branch has since moved to
`82d8691c8` by documentation only (`git diff f4a6ccaca 82d8691c8 -- src tests demo` is
empty). 11.1.1 shipped without `scrim.patch`.

`cure.patch` is now one patch: 19 files (15 in `src`, 4 tests), and it carries the scrim
law, so `scrim.patch` is not applied beside it. It applies with `patch -p1` to a `git
archive` of `release/11.1.1` with no offset and no fuzz, and the tree it makes is the cured
tree the witnesses read, file for file. With the atlas lane's patch
(`design/atlas-rows-1112/cure.patch`, as it stood at 16:32 on 2026-11-28, sha256
`b66d6735…57f`, and before that at 14:12, `9d1cd427…3a4`) it applies in either order, with
no offset and no fuzz, and both orders give the same tree; `vue-tsc --noEmit -p
tsconfig.src.json` is clean on the cured tree and on that combined tree, and the unit suites
pass on the combined tree. `cure-round2.patch` and the fourth round's `cure.patch` are
superseded by it (the latter is in git history at this path); `scrim.patch` stays in this
folder unchanged; `detents.patch` stays out of 11.1.2 (item 4) and still applies over the
cure. Nothing is committed.

### The iPhone gate (third round; replaced by the cure's fourth round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL. Note the iOS version first (Settings > General > About). Hold the phone upright for
steps 1 to 13; step 14 repeats four of them with the phone held sideways. Steps 1 and 5
gate the ship: if either acts, the build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on
   the options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page
   does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each
   closes, and nothing under the finger is pressed. Then do the same with a menu and a
   popover that make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe
   on its list, on its header, and on the strip of page above it. The page does not
   move, and the drawer stays open.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it
   again with the list at its top. Note whether the list follows the finger each time,
   or whether the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and
   as it closes, closing it once by its own button or a row, once by a tap beside it or on
   the dim area, and once by the button that opened it where that button is still in
   reach. Each one grows, slides or fades in and out; none appears or vanishes at once,
   none jumps or narrows as it closes, and no strip of it is left on screen in the moment
   before it goes. The dim behind the sheet that rests at several heights fades in and
   out with it.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page
   behind moves. It may: iOS lets the page scroll while the keyboard is up, and that is a
   known limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap
    and the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading
    site's filter drawer is a panel from the right edge, the height of the screen: open
    the drawer shaped like it and swipe on its list, its foot and the page beside it, and
    the page does not move. Close it by each way it closes; no strip of it is left at
    the edge before it goes.

### The six items

**1. The input, not the width.** Cause: the second round keyed the hold and the outside
layer to `useSheetWidth` (under 30rem), the width at which a Select takes its sheet form.
A phone held sideways is 667 to 932 px wide, so it got neither, and atlas mounts its right
filter drawer from 768 px, the shape it shows on a phone held sideways. Cure:
`useOverlayOutside(open, modal)` reads the input once, as the surface opens: the primary
pointer is coarse (`matchMedia("(pointer: coarse)")`, the test `Popover.vue` already uses
to choose its arm), or the last press on the document was a touch (one passive
`pointerdown` listener in the capture phase, laid by the first overlay set up). It returns
`layer` (open on touch) and `held` (`layer` and not modal), and takes the root lock while
`held`. A surface a mouse opened on a fine pointer holds nothing and lays nothing, at any
width, as on 11.1.1. The sheet form still follows the width; only the hold and the layer
moved.

**2. One listening layer, modal or not.** Cause: the second round laid the layer only for a
non-modal surface (`held`). A modal Popover, DropdownMenu or ContextMenu takes reka's
`disableOutsidePointerEvents`, which sets `body` to `pointer-events: none`, so a tap beside
it lands on `html`, and Playwright WebKit sends `html` no click (the B2 table). Cure: the
Select, the menus and the click Popover lay the layer whenever `layer` is true, modal or
not. A modal menu or popover still holds the page through reka's own body lock, so the
root lock is taken only when the surface is not modal.

**3. The keyboard-up limit.** WebKit's iOS source turns the page's pan back on while a
docked input view shows: in `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` sets
`scrollingEnabled` to `hasScrollableOrZoomedMainFrame() || hasDockedInputView || isZoomed
|| scrollingNeededToRevealUI`, and gives the page's pan its touch types whenever that is
true (WebKit `main` at `717884ab0`, as cited under "What the engines do"). So with the
keyboard up, or the page zoomed, a swipe can move the page under a held surface, whatever
the root's `overflow`. This round states it as a limit (below, in `outside.ts`'s comment and
in the note to atlas). The record's claim that the CSS hold holds on Safari 26.4 and later
is corrected where it stands ("The owner's question" and round 1's "What it rests on in
Safari"): it holds there except while the keyboard is up or the page is zoomed. Step 9 of
the iPhone gate reads it on the device. Not cured: a `touchmove` cancel while a docked
input view shows would hold it, at the cost the owner's question names.

**4. atlas (d) stays open.** The fourth round answered it on a cause atlas's own trace
refutes: in `bodyAfterWheelUp` the list sits at 150 px and a 273 px finger-up leaves it
there, while on the tip `onPointerdown` returns for a list that is not at its leading edge,
so the detents engine never took that press. `onPointerdown` and `scrollIsAtLeadingEdge` are
unchanged from 10.1.2. So (d)'s cause on atlas is not known, `detents.patch` stays out of
11.1.2, and the note asks atlas for the trace that would root it. Gate step 6 reads it on
the iPhone, on atlas's drawer shape.

**5. Apple's text.** The fourth round wrote "Avoid displaying a popover that emerges from
another." Apple's HIG, Popovers, reads (fetched again 2026-11-28 from
`developer.apple.com/tutorials/data/design/human-interface-guidelines/popovers.json`):
"Never show a cascade or hierarchy of popovers, in which one emerges from another. If you
need to show a new popover, close the open one first." What glass does in the pop-pop cell
(a Popover opened from inside an open Popover): it shows the cascade. The inner popover
opens over the outer one, which stays open; on touch one tap beside them lands on the
inner's layer and closes the inner only, and a second tap closes the outer
(`nested-*.json`, below). Glass does not close the open popover first and does not refuse
the nesting; Apple says never, glass allows it and leaves the composition to the site. No
consumer read here nests a popover in a popover (atlas's pairs are a menu or a Select in a
popover). Closing the outer on the inner's open would unmount the inner's trigger, so it
is not a change for a patch release.

**6. The iPhone gate.** Rewritten (above): steps for the open and close motion on the
device (step 8) and a swipe with the keyboard up (step 9); the drawer steps (4 to 6) read
atlas's drawer shape, a non-modal bottom sheet at 0.9 and 1 with a `90dvh` cap and its own
scrolling list; step 14 is the phone held sideways; no step names a patch, an item or a bug
number.

### The rows folded in

**The detented scrim law** (`scrim.patch`, unchanged, now inside `cure.patch`): the
detented Sheet's scrim is 0 at dismissal and rises with the rung scalar to the old law
(0.28 + 0.44 t) at the ladder's lowest rung above 0. On the tip it appears at 0.28 within
one frame and vanishes from 0.28 in one frame, in both engines. On the cure it rises from 0
and falls to 0 on every open and close read, in both engines, with one step across a
dropped frame (the witnesses, below).

**G-2, the frame before the unmount.** Two causes. First, a Dialog and a Sheet without
detents leave on the exit clock (`spring/exitClock.ts`, `runExitClock`), which called `done`
in the same animation frame as its last `frame(1)`. `done` drops the spring mount's
`present`, and Vue renders the unmount before that frame paints, so the last frame on screen
was the one before the end, about a fifteenth of the exit short of it: on the tip a sheet at
390 left up to 9 px on screen on that frame (2.37 % of the plate at rest, a top sheet closed
by Escape) and a side sheet at 1440 up to 13 px (3.38 %, the drawer closed by its trigger)
in Chromium, and in WebKit up to 14 px at 390 (3.53 %, a top sheet closed by its button) and
18 px at 1440 (4.73 %, a non-modal side sheet closed by its button). Cure: `runExitClock`
calls `done` on the animation frame after the one that reached the end, so the end is
painted (the plate wholly past its edge, or wholly faded under reduced motion) before it is
removed. A stop on that frame cancels `done`, as before. The exit clock also runs the
detented Sheet's fade under reduced motion, which gets the same frame. A unit test reads the
order (`exit-clock.test.ts`). Second, a side Sheet with detents narrows with its rung
(`width` is the rung's share of the viewport), but its padding and its inner edge are a
width the box cannot go below, so at 0 it still stood 42 px wide at full opacity at its edge
when it unmounted: 4.17 % of a 1008 px plate at 1440, on every route, on the tip. Cure:
below that width the plate slides past its edge by the difference (`--_sheet-past-edge`,
`max(0px, 100% - t * 100dvw)` as its `translate`, where `100%` is the box's own width), so
what shows is the rung's share, as the bottom and top arms already do below their floor, and
at 0 nothing shows. The bottom detented Sheet already left at 0 % on the tip (its floor
slides it past the edge), the tall-body case included.

**G-4, the detented body.** Cause: `overflow-y: auto` on the body leaves `overflow-x`
computing to `auto`. Cure: the same rule takes `overflow-x: hidden`, and the ring's reach
(twice `--focus-ring-width`, its width and its 2 px offset) as inline padding given back
as a negative inline margin, so the content keeps its place and a focus ring at the body's
inline edge stays inside the clip. The rule is `:where()`, so a consumer's own padding on
that element wins and keeps the margin: its content then sits 4 px further out than now.
atlas's DD-3 override (`overflow: visible`) becomes redundant. (Withdrawn by the fourth
round: atlas's drawer body reaches 12 px into the sheet's padding, past glass's 4 px, so
atlas keeps the override; and the body's margin crossed the region's edge under `scroll`.)

**GL-11, the Sheet half.** Cause: the Sheet's `scroll` region is `overflow-y: auto` with no
`overscroll-behavior`, so under a `modal={false}` sheet opened by a mouse (no lock), wheel
turns that reach its end scroll the page: 1000 to 1900 over eight turns of 300 px on the
tip, in Chromium. Cure: `overscroll-behavior: contain` on that region (the detented body has
it already); the page stays at 1000. The page's position stays at 1000 while open and after
a close by Escape, by the close button and (modal) by the scrim, on both trees. The gutter:
the root keeps `scrollbar-gutter: stable`, but in Chromium with the root's bar drawn by
`::-webkit-scrollbar` (15 px), the lock's `overflow: hidden` gives the gutter up: the root's
`clientWidth` goes from 1265 to 1280 and a block centred in the page moves 7.5 px right, on
both trees. A block anchored at the left does not move (x 16), which is all that the atlas
lane's reading (x 36) could see. In WebKit the styled bar did not take (the root's
`clientWidth` is 1280 before and while open, and the centred block stays at x 640), so the
gutter is not read there. This patch does not touch the lock. Whether a native classic bar
(Windows, Linux, a Mac set to always show them) keeps the gutter is not read here: headless
Chromium on this Mac draws overlay bars unless the page styles them. (The fourth round reads
both kinds of bar in both engines and cures the lock.)

**GL-13** is built by the atlas lane (`design/atlas-rows-1112/cure.patch`,
`sheet/styles.css`: `max-block-size: calc(100dvh - env(safe-area-inset-top, 0px))` on the
bottom detented Sheet), with GL-11's Dialog half. This patch builds neither.

### The rule (third round; replaced by the cure's fourth round, above)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not,
  closes it and presses nothing under it, with one exception: beside a menu or a popover
  opened in a modal Dialog or Sheet, the tap that closes it lands on the modal plate and
  presses what is under it there (the fourth round's item 3, unchanged);
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet.

With a mouse on a fine pointer nothing changes from 11.1.1 at any width: no hold, no
layer, and one click on another trigger closes the open surface and opens the other, the
single-click switch the HIG asks for "when possible". On touch the layer takes the first
tap, as UIKit's popover takes the touch beside it by default (`passthroughViews`), and a
second tap opens the next surface. The scrim's press change, the scrim law, the exit
clock's last frame, the detented body's block-only scroll and the Sheet region's `contain`
apply to every input and width.

### The changes

`cure.patch` (19 files):

- `_shared/overlay/outside.ts`: `useOverlayOutside(open, modal)` reads the input as the
  surface opens and returns `sheet` (the width, for the sheet form), `layer` and `held`;
  it takes the root lock while `held`. One passive capture `pointerdown` listener on the
  document notes the last pointer type. `outsideAttrs` and `answerTap` as in the second
  round. Exported from `_shared/overlay/index.ts` (internal; not a package export).
- `SelectContent.vue`, `DropdownMenuContent.vue` (and so ContextMenu),
  `PopoverContent.vue` (press arm only): the layer on `layer`, modal or not.
  `DialogContent.vue`, `SheetContent.vue`: the call, no layer.
- `ModalScrim.vue`: as the fourth round (its `mousedown` prevented, its click answered).
- `composables/motion/spring/exitClock.ts`: `done` on the frame after the end (G-2).
- `sheet/motion.ts`, the one call in `SheetContent.vue`: the scrim law (`scrim.patch`).
- `sheet/styles.css`: `contain` on the `scroll` region (GL-11); the detented body's
  `overflow-x: hidden` and the ring's reach (G-4); the side detented arm's slide past its
  edge below its padding (G-2); the live-behind comment.
- Prop docs (`modal` on `DropdownMenu.vue`, `ContextMenu.vue`, `Popover.vue`) and the
  comments in `root-scroll-lock.ts`, `SelectContent.vue`, `DropdownMenuContent.vue`,
  `DropdownMenu.vue`, `DialogContent.vue` and `SheetContent.vue` say "on touch" where they
  said "below 30rem".
- Tests: `tests/components/_shared/overlay-outside.test.ts` (new: the input decides, a
  modal surface lays the layer and leaves its hold to reka, the input is read once at the
  open), `tests/composables/motion/exit-clock.test.ts` (new: `done` follows the end's own
  frame; a stop on that frame cancels it), `tests/components/sheet/sheet-motion.test.ts`
  (the scrim law's three tests), `tests/components/sheet/sheet-reach.test.ts` (the
  detented arms' `translate`s are now four: the bottom and top arms by the floor, the side
  arms by the padding).

### The witnesses

Playwright's headless Chromium shell (149.0.7827.55) and its WebKit (26.5, build 2311, not
Safari), from `harness/`, one browser per run and a new context per cell. `r3-plain` is
`release/11.1.1` as it is; `r3-cure` is it with `cure.patch`. The data are in
`harness/data/r5/`, the logs in `harness/logs/r5/`, and `summarize-r5.py` prints every
table below from them. The lanes:

- **Chromium, touch** (`probe.mjs chromium`): an iPhone-sized context with touch and the
  mobile flag. The surface opens by a tap; each swipe is a CDP touch drag, which Chromium's
  compositor pans as it would a finger.
- **WebKit, wheel** (`probe.mjs webkit-wheel`): a context with touch and without the mobile
  flag, since Playwright's mobile WebKit takes no wheel. The surface opens by a tap; each
  swipe is a wheel turn over the same point. A wheel is not a finger: this reads where
  WebKit's own scrolling tree lands a scroll under the surface, not iOS's pan.
- **WebKit, tap** (`probe.mjs webkit-touch`): the mobile WebKit context, opened and closed
  by taps; it reads state only (the root's overflow, the layer, the primary pointer),
  since Playwright WebKit cannot drive a touch scroll.
- **Fine pointer** (`probe.mjs fine-chromium`, `fine-webkit`): a desktop context at 390x844
  with a mouse and no touch, opened and closed by a click, swiped by the wheel.

Per surface the probe reads the page's scroll before the open, after the open, after each
swipe (on the plate where the surface has a part outside its list, on its list, and on the
page beside it, the finger down and then up), and after the close; and the list's own
scroll. In the tables a cell lists, in bold, the swipes that moved the page, by where and
which way the finger went (`plate^` is a finger up on the plate, `listv` a finger down on
the list, `beside` the page beside the surface, from its top-left corner), or "held" when
none did; then "list scrolls" when a finger up on the surface's list scrolled it; and in
brackets the root's overflow while open and whether the outside layer was laid (1) or not
(0).

**The page under each surface, by touch: Chromium.** CDP touch, the page parked with the
stage 300 px from the top (130 px with the phone held sideways), so it can move both ways.
No open and no close moved the page in any cell of any lane, on either tree.

| Cell (surface:rows) | tip, 390x844 | tip, 844x390 | cure, 390x844 | cure, 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -300, page^ +343** (visible, 0) | **pagev -90, page^ +311** (visible, 0) | **pagev -297, page^ +331** (visible, 0) | **pagev -92, page^ +320** (visible, 0) |
| ob-control:0 | held (visible, 0) | held (visible, 0) | held (visible, 0) | held (visible, 0) |
| select:4 | **besidev -331, beside^ +72** (visible, 0) | **besidev -269, beside^ +72**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -305, beside^ +70**, list scrolls (visible, 0) | **besidev -329, beside^ +69**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **besidev -318, beside^ +67** (visible, 0) | **besidev -305, beside^ +64**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **besidev -323, beside^ +69** (visible, 0) | **besidev -332, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -314, beside^ +67**, list scrolls (visible, 0) | **besidev -322, beside^ +64**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -33, plate^ +205, listv -327, list^ +305, besidev -318, beside^ +76** (visible, 0) | **platev -48, plate^ +299, listv -318, list^ +343, besidev -328, beside^ +72** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -28, plate^ +315, listv -310, besidev -308, beside^ +71**, list scrolls (visible, 0) | **platev -48, plate^ +318, listv -330, besidev -321, beside^ +70**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **besidev -341, beside^ +74** (visible, 0) | **besidev -316** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -294, beside^ +69**, list scrolls (visible, 0) | **besidev -313**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **besidev -268, beside^ +71** (visible, 0) | **besidev -280, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -294**, list scrolls (visible, 0) | **besidev -289, beside^ +73**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **besidev -280, beside^ +70** (visible, 0) | **besidev -296, beside^ +71**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -321**, list scrolls (visible, 0) | **besidev -294, beside^ +67**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

`page` is the control (no surface: the page scrolls); `ob-control` is a box with its own
`overscroll-behavior: contain` and no glass. On the tip every non-modal surface lets a
swipe beside it move the page (−268 to −341 px at 390, −269 to −332 at 844), and the
non-modal side drawer (atlas's wide-screen shape, from the right) lets a swipe on its plate
and its list move it too; the modal surfaces hold (the root lock, as on 11.1.1). On the
cure every cell holds at both sizes: the root is `hidden` while each non-modal surface is
open, the Select, the menu and the popover lay the layer, and every long list still
scrolls itself. The cure's `dropdown:40` at 844x390 was cut short by the first batch's
stop and read again alone (held, layer 1, closed).

**The same in WebKit, by the wheel.** The surface opens by a tap; each swipe is five wheel
turns over the same point.

| Cell (surface:rows) | tip, 390x844 | tip, 844x390 | cure, 390x844 | cure, 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) |
| ob-control:0 | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) |
| select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -195, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -40, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **platev -50, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -40, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | **platev -50, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -180, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -140, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

Here the tip shows Safari's rule as well (webkit.org/b/243452): on a list short enough to
fit, `contain` does nothing, so a wheel on the list of a 4-row Select, menu or popover
scrolls the page (−130 to −220). On the cure every cell holds at both sizes. In both
WebKit contexts (the wheel lane, which has touch and no mobile flag, and the mobile tap
lane) and in Chromium's, `(pointer: coarse)` matched, so the hold and the layer were keyed
there by the primary pointer as well as by the tap.

**WebKit, by taps (state only).** At 390x844 and 844x390, on the cure, each non-modal
surface opened by a tap sets the root to `hidden` and the Select, menu and popover lay the
layer (1), and each closes by its probe's tap; on the tip the root stays `visible`, no
layer is laid, and the popover (2 and 30 rows) is left open by the tap beside it, which
WebKit sends no click for.

**A modal Popover, DropdownMenu and ContextMenu, closed by a tap beside them.** `modal.mjs`:
each opens by a tap (the ContextMenu by a long press), then one tap at (30, 30); it is
opened again and one tap lands on the press target at the top right, whose clicks are
counted. Each cell: what the tap beside landed on, then whether the surface closed; then
whether the tap on the press target closed it, and the press count.

| Surface | Size | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure |
|---|---|---|---|---|---|
| Popover, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| DropdownMenu, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| ContextMenu, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| Popover, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| DropdownMenu, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| ContextMenu, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |

In Chromium the tip already closes all three, because Chromium sends `html` a click when
`body` is inert. In WebKit the tip leaves all three open whatever is tapped (item 2). On
the cure the tap lands on the layer, closes the surface and presses nothing, in both
engines and at both sizes, and `body` keeps reka's `hidden` while the surface is open.

**A fine pointer at 390.** Chromium, a desktop context at 390x844 with a mouse and no
touch: opened by a click, swiped by the wheel. The cure reads the same as the tip, cell
for cell: no hold, no layer, the primary pointer fine, and the page scrolls by the wheel
beside each surface as it does on 11.1.1.

| Cell | tip, 390x844 | cure, 390x844 |
|---|---|---|
| select:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| dock-select:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| drawer:3 | platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68 (visible, 0) | platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68 (visible, 0) |
| pdrawer:3 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| popover:2 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| dropdown:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |

The same lane in WebKit stopped in its first cell on both trees: the probe got no answer
from the page for 18 minutes (tip) and 3 minutes (cure) at 0 % CPU, and was stopped by its
PID; nothing was read. A step-by-step read of the same context (`dbg-fine-webkit.mjs`:
the load, a mouse click, a state read, a wheel) returned each step within 150 ms on both
trees, but its click fell below the viewport (it did not park the page), so it never
opened the Select; where the probe stops is not known.

**G-2 and the scrim: what each Sheet shows on the frame before it unmounts.** `exits.mjs`:
at 390x844 by touch and at 1440x900 with a mouse, each Sheet opened, left to rest, and
closed by each route its shape has. Every animation frame is read for the plate's opacity
times its area on screen as a share of its area at rest ("seen") and the scrim's opacity.
A cell gives the seen share on the last painted frame, the plate's size on screen on that
frame, and the number of painted exit frames; the scrim columns give its first value on
the open and its last value before it goes, and any frame where it appears from under 0.02
to 0.1 or more, or vanishes from 0.1 or more to under 0.02 (C is Chromium, W is WebKit).
`det-tall` is a detented sheet (0.4, 0.7, 1) with a 760 px block in its body; `pdrawer` is
atlas's phone drawer shape (the free arm); `right-det` and `left-det` are side sheets with
detents (0.4, 0.7, 1); the cure's figures are read after the side arm's slide went in.

| Sheet, device: route | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure | scrim, tip (C / W) | scrim, cure (C / W) |
|---|---|---|---|---|---|---|
| bottom-modal, 390: escape | **1.47 % (390x6), 33** | 0.00 % (390x0), 35 | **3.22 % (390x12), 19** | 0.00 % (390x0), 20 | 0 / 0.01 · 0 / 0.03 | 0 / 0 · 0 / 0 |
| bottom-modal, 390: close | **1.47 % (390x6), 36** | 0.00 % (390x0), 37 | 0.50 % (390x2), 19 | 0.00 % (390x0), 21 | 0 / 0.01 · 0 / 0.005 | 0 / 0 · 0 / 0 |
| bottom-modal, 390: scrim | **1.04 % (390x4), 35** | 0.00 % (390x0), 37 | **did not close** | 0.00 % (390x0), 19 | 0 / 0.01 · 0 / – | 0 / 0 · 0 / 0 |
| top-modal, 390: escape | **2.37 % (390x9), 32** | 0.00 % (390x0), 35 | 0.87 % (390x3), 19 | 0.00 % (390x0), 20 | 0 / 0.02 · 0 / 0.009 | 0 / 0 · 0 / 0 |
| top-modal, 390: close | 0.87 % (390x3), 34 | 0.00 % (390x0), 35 | **3.53 % (390x14), 18** | 0.00 % (390x0), 19 | 0 / 0.009 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| top-modal, 390: scrim | 0.16 % (390x1), 36 | 0.00 % (390x0), 34 | **did not close** | 0.00 % (390x0), 20 | 0 / 0.002 · 0 / – | 0 / 0 · 0 / 0 |
| bottom-free, 390: escape | 0.73 % (390x3), 34 | 0.00 % (390x0), 36 | **3.02 % (390x12), 18** | 0.00 % (390x0), 20 | – · – | – · – |
| bottom-free, 390: close | **1.21 % (390x5), 36** | 0.00 % (390x0), 35 | **1.82 % (390x7), 19** | 0.00 % (390x0), 19 | – · – | – · – |
| bottom-free, 390: press | **1.90 % (390x7), 35** | 0.00 % (390x0), 33 | 0.05 % (390x0), 19 | 0.00 % (390x0), 20 | – · – | – · – |
| bottom-free, 390: trigger | **1.21 % (390x5), 36** | 0.00 % (390x0), 35 | 0.78 % (390x3), 19 | 0.00 % (390x0), 20 | – · – | – · – |
| det-tall, 390: escape | 0.00 % (390x0), 93 | 0.00 % (390x0), 95 | 0.00 % (390x0), 49 | 0.00 % (390x0), 49 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: close | 0.00 % (390x0), 90 | 0.00 % (390x0), 94 | 0.00 % (390x0), 49 | 0.00 % (390x0), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: scrim | 0.00 % (390x0), 93 | 0.00 % (390x0), 96 | **did not close** | 0.00 % (390x0), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / – / **appears 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: drag | 0.00 % (390x0), 92 | 0.00 % (390x0), 93 | not read (no finger move) | not read (no finger move) | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · – | 0 / 0 · – |
| pdrawer, 390: escape | 0.00 % (390x0), 100 | 0.00 % (390x0), 97 | 0.00 % (390x0), 52 | 0.00 % (390x0), 52 | – · – | – · – |
| pdrawer, 390: close | 0.00 % (390x0), 102 | 0.00 % (390x0), 100 | 0.00 % (390x0), 52 | 0.00 % (390x0), 53 | – · – | – · – |
| pdrawer, 390: press | 0.00 % (390x0), 99 | 0.00 % (390x0), 103 | 0.00 % (390x0), 51 | 0.00 % (390x0), 52 | – · – | – · – |
| pdrawer, 390: drag | 0.00 % (390x0), 99 | 0.00 % (390x0), 102 | not read (no finger move) | not read (no finger move) | – · – | – · – |
| right-modal, 1440: escape | 0.81 % (3x900), 25 | 0.00 % (0x900), 24 | **3.57 % (14x900), 18** | 0.00 % (0x900), 20 | 0 / 0.008 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| right-modal, 1440: close | **2.05 % (8x900), 22** | 0.00 % (0x900), 27 | **1.48 % (6x900), 19** | 0.00 % (0x900), 20 | 0 / 0.02 · 0 / 0.01 | 0 / 0 · 0 / 0 |
| right-modal, 1440: scrim | 0.94 % (4x900), 25 | 0.00 % (0x900), 24 | **3.99 % (15x900), 18** | 0.00 % (0x900), 19 | 0 / 0.009 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| left-modal, 1440: escape | 0.89 % (3x900), 23 | 0.00 % (0x900), 23 | 0.82 % (3x900), 19 | 0.00 % (0x900), 21 | 0 / 0.009 · 0 / 0.008 | 0 / 0 · 0 / 0 |
| left-modal, 1440: close | **2.12 % (8x900), 20** | 0.00 % (0x900), 27 | **3.67 % (14x900), 19** | 0.00 % (0x900), 20 | 0 / 0.02 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| left-modal, 1440: scrim | 0.16 % (1x900), 26 | 0.00 % (0x900), 26 | **1.67 % (6x900), 18** | 0.00 % (0x900), 20 | 0 / 0.002 · 0 / 0.02 | 0 / 0 · 0 / 0 |
| right-free, 1440: escape | **1.07 % (4x900), 23** | 0.00 % (0x900), 29 | **3.78 % (15x900), 18** | 0.00 % (0x900), 20 | – · – | – · – |
| right-free, 1440: close | 0.21 % (1x900), 26 | 0.00 % (0x900), 29 | **4.73 % (18x900), 19** | 0.00 % (0x900), 20 | – · – | – · – |
| right-free, 1440: press | 0.53 % (2x900), 29 | 0.00 % (0x900), 28 | **3.88 % (15x900), 18** | 0.00 % (0x900), 21 | – · – | – · – |
| right-free, 1440: trigger | 0.06 % (0x900), 26 | 0.00 % (0x900), 29 | 0.09 % (0x900), 19 | 0.00 % (0x900), 20 | – · – | – · – |
| drawer, 1440: escape | **1.42 % (5x900), 23** | 0.00 % (0x900), 30 | 0.63 % (2x900), 19 | 0.00 % (0x900), 20 | – · – | – · – |
| drawer, 1440: close | 0.66 % (3x900), 24 | 0.00 % (0x900), 28 | 1.00 % (4x900), 19 | 0.00 % (0x900), 19 | – · – | – · – |
| drawer, 1440: trigger | **3.38 % (13x900), 23** | 0.00 % (0x900), 25 | **2.55 % (10x900), 19** | 0.00 % (0x900), 20 | – · – | – · – |
| right-det, 1440: escape | **4.17 % (42x900), 68** | 0.00 % (0x900), 67 | **4.17 % (42x900), 51** | 0.00 % (0x900), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 / **appears 0.353** · 0 / 0 |
| right-det, 1440: close | **4.17 % (42x900), 77** | 0.00 % (0x900), 51 | **4.17 % (42x900), 51** | 0.00 % (0x900), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| right-det, 1440: scrim | **4.17 % (42x900), 61** | 0.00 % (0x900), 76 | **4.17 % (42x900), 51** | 0.00 % (0x900), 51 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| left-det, 1440: escape | **4.17 % (42x900), 64** | 0.00 % (0x900), 74 | **4.17 % (42x900), 50** | 0.00 % (0x900), 51 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| left-det, 1440: close | **4.17 % (42x900), 72** | 0.00 % (0x900), 73 | **4.17 % (42x900), 48** | 0.00 % (0x900), 52 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |

On the cure nothing of any Sheet shows on the frame before it unmounts, in either engine, on
every side and route read, the trigger included. On the tip more than 1 % does on 17 of 36
routes in Chromium and 18 of 34 in WebKit, up to 4.17 % and 4.73 %. The tip's WebKit phone
scrim route does not close the sheet at all (ModalScrim's press, unchanged from the fourth
round, cures it). Every exit keeps more than two painted frames (the fewest: 20 on the tip
and 23 on the cure in Chromium, 18 and 19 in WebKit). The largest fall in what is seen
between two frames stays within a fifth everywhere in WebKit; in Chromium it does too except
on the side detented sheets, which drop 10 to 17 frames per exit in this software lane on
both trees and fall 0.2 to 0.55 across a dropped frame. Across one such frame the cure's
detented scrim steps from under 0.02 to 0.35 on one open of five (`right-det`, Escape),
where the tip's appears at 0.28 in one frame on every open. The GPU lane was not run.

**G-4 and GL-11.** `witness-r5.mjs`. G-4: a detented bottom Sheet at 390x844 whose body
holds a block 10 px wider than the body and a button at its inline-start edge. GL-11: a
bottom Sheet with `scroll` at 1280x800 with a mouse, the page parked at 1000.

| Reading | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure |
|---|---|---|---|---|
| G-4: the body's `overflow-x` | auto | hidden | auto | hidden |
| its `scrollWidth` / `clientWidth` | 374 / 364 | 382 / 372 | 374 / 364 | 382 / 372 |
| `scrollLeft` after a 200 px sideways touch swipe | **10** | 0 | not driven | not driven |
| `scrollLeft` after a 200 px sideways wheel | **10** | 0 | **10** | 0 |
| the focus ring's inline-start edge against the clip (Tab) | **−1 against 13**, cut (read after the swipe) | 9 against 9, whole | **9 against 13**, cut | 9 against 9, whole |
| GL-11, `modal={false}`: the page after eight wheel turns of 300 over the body | **1000 → 1900** | 1000 | **1000 → 1900** | 1000 |
| the region's `overscroll-behavior` | auto | contain | auto | contain |
| modal: the page after the same turns | 1000 | 1000 | 1000 | 1000 |
| the page after a close by Escape, by the close button, by the scrim (modal) | 1000 each | 1000 each | 1000 each | 1000 each |
| the root's `clientWidth`, before and while a modal sheet is open | 1265, 1280 | 1265, 1280 | 1280, 1280 | 1280, 1280 |

A block centred in the page (`dbg-gutter.mjs`) moves from x 632.5 to 640 while the modal
sheet is open in Chromium, on both trees; a block anchored at the left stays at x 16. In
WebKit the styled bar did not take (the root's `clientWidth` is 1280 before and while open,
and the centred block stays at x 640), so the gutter is not read there.

**The cells VERIFY confirmed fixed, and the pop-pop cell.** `nested.mjs`, both trees, at
390x844 by touch unless named. A tap "beside" lands on the page's press target at the top
right; its clicks are counted.

| Cell | tip, both engines | cure, both engines |
|---|---|---|
| A DropdownMenu in a modal Dialog | a tap on the Dialog's plate beside the menu closes the menu only; a tap beside both closes both in Chromium and nothing in WebKit, and presses nothing | the plate tap as on the tip; a tap beside both closes the menu on its layer, the Dialog stays; the next tap closes the Dialog on its scrim; nothing pressed |
| A Popover in a modal Dialog | as the menu | as the menu |
| A DropdownMenu in a `modal={false}` Sheet | the plate tap closes the menu only; a tap beside both closes both and **presses** the target | the plate tap as on the tip; a tap beside closes the menu only, nothing pressed; the next closes the Sheet and presses the target (a tap beside a non-modal Sheet reaches the page) |
| A DropdownMenu in a Popover | one tap beside closes both and **presses** the target | one tap beside closes the Popover on its layer, nothing pressed (the menu was closed by its trigger: at this geometry its plate covers the Popover's lines, so the plate tap is not read on either tree) |
| pop-pop: a Popover in a Popover | the plate tap closes the inner only; one tap beside closes both and **presses** the target | the plate tap closes the inner only; a tap beside closes the inner only, nothing pressed; a second closes the outer, nothing pressed |
| A 6-row Select in a modal Dialog and in a `modal={false}` Dialog | a tap on the last option picks it, the Dialog stays | the same; the Select lays its layer while open |
| A chip row in a detented body (Chromium) | a 240 px swipe left scrolls the row 310 to 367 px with 0 or ±8 px of drift, at 0.7 and at the top rung and in the phone drawer; the rung holds | the same, 319 to 380 px |
| A mouse press lifted outside the sheet (Chromium, 390 and 1280) | the drag raises it to the top rung, it is left unarmed (a hover with no button moves nothing, nor does 1.2 s), and a press dragged down 150 px settles back to 0.7 | the same |
| ModalScrim's focus: a Dialog with a focused field | locked: a tap on the scrim keeps the focus in the field and plays the rebuff in Chromium, does nothing in WebKit; free: it closes the Dialog in Chromium, does nothing in WebKit; a mouse click does both in both | locked: the focus stays in the field and the rebuff plays, by tap and by mouse, both engines; free: the Dialog closes and the focus returns to its trigger, both engines |

**Painted frames.** `cuts.mjs` on the cure, 390x844 by touch, every surface and route (48
cells per engine): no cut and no jump, in either engine, on the open or the close. The
fewest frames a closing plate showed: 17 in Chromium, 13 in WebKit. Not closed, by the
harness's design: a tap on a plain block beside the two atlas-shaped drawers, which take
atlas's `@interact-outside.prevent` (and the phone one's tap on the press target, which
reaches the page: one press); and in WebKit only, the same tap beside the free phone
drawer, which WebKit sends no click for, as on the tip in the second and third rounds'
data.

**Unit tests.** `vitest-r5.sh` (the overlay, Sheet, Dialog, menu, Command and Select
suites, the motion composables, the dock's overlay tests and the two new files; two
workers). The tip (`r3-plain`): 325 passed, 1 skipped, 1 failed. The cure (`r3-cure`):
335 passed, 1 skipped, 1 failed. The combined tree: 336 passed, 1 skipped, none failed.
The one failure on the tip and on the cure is the harness, not glass:
`dialog-dismiss.test.ts` scans `demo/` for dismiss guards and finds the harness page
(`demo/__phone/Page.vue`, which mounts atlas's `@interact-outside.prevent`); the combined
tree has no harness page and passes it. The cure's first run also failed
`sheet-reach.test.ts`, which counted the detented arms' `translate`s as two; the patch
updates it for the side arms (four), and the second run passes it.
`vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured and the combined trees.

### The limits

1. **The keyboard up, or the page zoomed, on iOS.** WebKit turns the page's pan back on
   (item 3), so a swipe can move the page under a held surface. Not cured.
2. **Older iOS and Safari's own open cases.** On iOS 16.4 to 26.3 the root's `hidden` does
   not stop a swipe once the toolbar has collapsed (b/240859); b/317941 (a swipe begun
   within about 100 to 200 ms of the open, the finger never lifted) and b/299084 (iOS 26's
   root `hidden` regressions) are still open. Unchanged from the second round.
3. **A swipe that becomes a pick or an open on iOS** (the fourth round's item 2): with the
   page's pan off, a swipe begun on an option or a Select's trigger in a box that fits ends
   in `pointerup` on it. Now that the hold follows touch at any width, this reaches a phone
   held sideways and a tablet too. Gate steps 1 and 5.
4. **A tablet.** On an iPad, or any touch screen whose primary pointer is coarse, the page
   beside an open `modal={false}` drawer no longer scrolls by touch while it is open; a tap
   there still reaches the page. On 11.1.1 it scrolled. This is the second round's
   phone rule, now at every width on touch.
5. **A touch laptop.** The input is read once, at the open. A menu opened by a mouse and
   then touched beside holds nothing; one opened by a touch and then scrolled by the
   trackpad holds the page until it closes.
6. **A modal menu or popover** holds the page through reka's body lock, with the sticky
   fault that lock has under a root whose overflow is not `visible`; unchanged and opt-in.
7. **One document listener.** The first overlay set up lays a passive `pointerdown`
   listener on the document that stays for the page's life.
8. **The gutter.** In Chromium with the root's bar styled, the lock gives the gutter up and
   centred content moves 7.5 px while a modal surface is open, on 11.1.1 and on the cure
   alike (GL-11, above). Not cured here; the lock is unchanged. (Cured in the fourth
   round.)
9. **Dropped frames on a wide side sheet.** In headless Chromium's software lane the side
   detented sheets at 1440 drop 10 to 17 frames per exit on both trees, and a dropped
   frame can step the detented scrim by more than 0.1 (once in five opens on the cure).
   Not read on the GPU lane.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari were used. Every engine reading here is
  Playwright's headless WebKit 26.5 (build 2311) or Chromium 149, not a shipping browser.
- **A finger swipe in WebKit.** Playwright WebKit has no touch move, so WebKit's swipe
  readings are wheel turns. iOS's own pan under a held surface, the keyboard-up limit,
  the toolbar-collapse limit and a swipe begun before the open settles are read only on
  the gate.
- **An iPad, a touch laptop, Firefox, Android Chrome.**
- **The fine-pointer lane in WebKit** (stopped in its first cell on both trees, above).
- **The GPU lane.** The dropped frames on the side detented sheets are the software lane's.
- **The gutter with a native classic scrollbar**, in either engine; in WebKit the styled
  bar did not take.
- **Chromium's old overscroll rule** (`chromium-oldrule`) was not run again; WebKit's wheel
  lane shows that rule's case on the tip.
- **The release battery** (the release script's gates and pixel floors) on the cured tree.
- **atlas (d)**, and no consumer page was run on the cure.

### Running it again

Three plain directories under `trees/` (a `git archive` of `release/11.1.1` at `f4a6ccaca`
less `docs/`, `tests/docs/` and `tests-visual/`, `node_modules` linked from the main
checkout): `r3-plain` as it is, `r3-cure` with `cure.patch`, and `r3-combined` (the
archive's `src` and `tests` with the atlas lane's `cure.patch`, then this one; unit tests
and the typecheck only). `build-tree.sh` builds the page into the first two; its wrapper now
states the library's layer order before anything loads (below). `batch-r5-chromium.sh` and
`batch-r5-webkit.sh` (under `guarded --exclusive webkit`) start both `vite preview` servers
inside the batch on 5471 and 5472 (`serve-pair-r5.sh`, which stops if either port is taken)
and stop them by PID on exit; `chain-r5.sh` runs the two batches and `vitest-r5.sh` one
after another (`chain-r5b.sh` is the second chain this round ran, with
`batch-r5-chromium-b.sh`, and `tail-r5.sh` the leftover reads); `make-patch-r5.sh <plain>
<cure> <out>` cuts the patch; `summarize-r5.py` prints the tables. New this round:
`exits.mjs` (G-2 and the scrim), `modal.mjs` (the modal menus and popover), `witness-r5.mjs`
(G-4 and GL-11); `probe.mjs` takes a viewport and two fine-pointer lanes, and reads the
primary pointer and the layer. The debug reads: `dbg-g4.mjs` and `dbg-layers.mjs` (the layer
fault), `dbg-dialog.mjs` (the utilities fault), `dbg-gutter.mjs` (the gutter, either engine)
and `dbg-fine-webkit.mjs` (where the fine WebKit lane stops).

**The stops.** The first Chromium batch was stopped by the guard ("caller died") when its
caller, `chain-r5.sh`, was stopped so that WebKit would read the side arm's change; its
nested and cuts cells on the cure were read in the second pass, and its one cut-short touch
cell alone. The fine-pointer WebKit probe was stopped by its PID on both trees (above). No
run was refused.

**Two harness faults, one old and one new.** First, a component's own stylesheet chunk
(`CommandList-*.css`, one `@layer components` block) loads ahead of `demo.css` on the
phone page, so `components` was named before `base`, and Tailwind's reset (`* { padding: 0;
margin: 0 }`, in `base`) beat every glass component rule that sets padding or margin: in
this round's first build the cure's detented body read 0 px of inline padding where its
rule gives it 4.
The page loads the same way as in the earlier rounds, so they most likely had it too; their
trees are deleted, so that is not confirmed. The scroll readings do not turn on padding.
`build-tree.sh` now writes `@layer properties, theme, base, components, utilities,
reduced-motion;` into the page's head first, `demo.css`'s own order. Second, new this
round: `trees/.gitignore` (`*`, to keep the trees out of the repository's status) made
Tailwind's scanner skip every file in the trees, so no utility class written in a
component or on the page was generated: the Dialog plate's `left-1/2 top-1/2` (it sat at
x −175), the outside layer's `inset-0`. The earlier rounds' trees sat under `.claude/`,
which the repository ignores as a directory, and their data place the Command palette at
x 20, as glass draws it, so they had the utilities. `build-tree.sh` now makes each tree its
own git root (`git init`, no commit), which ends the parent's ignore file at the tree, and
the Chromium batch read on the faulty build was discarded before any of its readings were
recorded. The three trees were deleted once read (logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`).

## Second round

The cure's third round (above) replaces this round's patch, its rule and its iPhone gate.

The second round replaced round 1's patch (`cure-round1.patch`) and answered VERIFY.md's B1
to B4 and the parts of atlas's O-423 placed here. A third round answered the second round's
two verifiers ("What the third round changed", below), and a fourth answered the third
round's two ("What the fourth round changed", below). `cure-round2.patch` is the second
round's patch, superseded by `cure.patch`; no build takes it. The change is now three
patches. Each applies alone with `patch -p1` to `release/11.1.1` at `ca61ce5b6`, whose `src`
is unchanged since `108fd6051`, and they apply together in any order (read in the fourth
round: every order of the three, each alone, and each pair; all three give the cured tree
file for file):

- `scrim.patch` (3 files): the detented Sheet's scrim law, which 11.1.1 can take alone;
- `cure.patch` (13 files): the hold, the outside layer and the modal scrim's press, the
  owner's report;
- `detents.patch` (2 files: `sheet/detents/use.ts` and the one `onTouchmove` line in
  `SheetContent.vue`): the detents hand-off, atlas (d), cut out in the fourth round.

The 11.1.2 build takes `cure.patch`, and `scrim.patch` unless 11.1.1 has taken it. It takes
`detents.patch` only with atlas's condition placed (atlas (d), below): on atlas's drawer as
mounted, the hand-off spends the first finger-up of every open on a rise that moves nothing
on screen, until atlas drops the 0.9 rung or the `90dvh` cap. Without `detents.patch` a
detented sheet behaves as on 11.1.1 (one swipe up both raises the sheet and scrolls the
list) under the hold. None is committed anywhere. Round 1's text below is kept, corrected
where VERIFY.md found it wrong, and the second round's is corrected where the third and
fourth rounds changed it.

### What the fourth round changed

The third round's two verifiers found three blocking items. The fourth round read them on
two fresh trees of `release/11.1.1` at `ca61ce5b6` (`git archive`, plain directories under
`.claude/worktrees/`): `ps4-plain` as it is and `ps4-cure` with the three patches. Readings
are in `harness/data/r4/`: Playwright Chromium 149.0.7827.55 (headless shell) and Playwright
WebKit 26.5, 390x844, device scale 3, `isMobile`, `hasTouch`, by `touchscreen.tap`, one
browser per run and a new context per cell; the mouse cells use a desktop context 390 and
1280 wide. `nested.mjs` gained a paint read and two parts (`scrim`, `nopan`),
`tapclick.mjs` four cases, and the page one cell (`dlg-field`, a modal Dialog with a text
field and `dismiss` from the URL). Against the third round, `cure.patch` changes in three
files (`ModalScrim.vue`; the comment in `outside.ts`; the `modal` doc in `Popover.vue`) and
loses the detents hand-off to `detents.patch`; `scrim.patch` is unchanged.

**1. A tap on a modal scrim moved focus out of the dialog.** The third round's scrim let a
touch's `pointerdown` through so that WebKit would send the tap's click, and with it the
tap's compatibility `mousedown`, which moved focus to `body`. The scrim now prevents its own
`mousedown` (`@mousedown.left.self.prevent`) and no `pointerdown`. A prevented `mousedown`
stops the focus move and leaves the click, which reka waits for after a touch; a mouse's or
a pen's `pointerdown` still reaches reka unprevented, as before. Static page
(`tapclick.mjs`), a text field focused by script, one tap on a box that listens for click:

| The box | Chromium 149: click, focus after | Playwright WebKit 26.5: click, focus after |
|---|---|---|
| nothing prevented (the third round's scrim, for a touch) | click, `body` | click, `body` |
| its `pointerdown` prevented (11.1.1's scrim) | click, field | **no click**, field |
| its `mousedown` prevented (this round's scrim) | click, field | click, field |

The scrim in the harness (`dlg-field`): the field focused by a tap, one tap on the scrim at
(30, 120), read 1 s later; then the same with a mouse click at 390 and 1280 wide:

| Tree, `dismiss`, input | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| plain, locked, tap | open, rebuff `a`, focus in the field | open, no rebuff (the tap makes no click), focus in the field |
| the third round's cure, locked, tap (the verifiers' reading) | open, rebuff `a`, focus on `body` | not read |
| cure, locked, tap | open, rebuff `a`, focus in the field | open, rebuff `a`, focus in the field |
| plain and cure, locked, mouse at 390 and 1280 | open, rebuff `a`, focus in the field | the same |
| plain and cure, free, tap | closed, focus on the trigger | plain: open, the tap closes nothing; cure: closed, focus on the trigger |
| plain and cure, free, mouse at 390 and 1280 | closed, focus on the trigger, except the plain tree at 1280: still leaving at 1 s, focus on `body` (load about 140) | closed, focus on the trigger |

The cuts of the four surfaces with a scrim (Command palette, Sheet, detented Sheet,
Dialog), every route, cured tree (`data/r4/cuts-*-cure.json`): Chromium 149, 13 cells, a tap
on each scrim closes it, no scrim cut, no plate cut; the three detented closes read
"jumps" of 129 to 183 px, each across a frame gap of 42 to 59 ms at a load of about 140
(the patch does not change that motion; the third round's cured run at a lower load read
none). Playwright WebKit 26.5, 12 cells (the drag needs a finger): a tap on each scrim
closes it, and no close cuts. Two detented opens read "scrim appears" (0.014 to 0.116 and
to 0.205) and one of them a "jump" of 168 px, each in the frame after a gap of 36 and 56 ms,
in which the plate rose 99 and 168 px and the scrim rose with it on the same rung scalar;
the third round read the same shape in three opens. The scrim law is `scrim.patch`'s,
unchanged this round.

**2. On iOS a swipe begun on a Select may pick or open it.** Accepted from WebKit's source;
not read on a device. In `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` gives the
page's pan no touch types while the main frame cannot scroll, and a root at `overflow:
hidden` makes it unable to (the chain is under "What the engines do", below). A list that
fits gets no scroll view either. So on an iPhone at 390, with the hold, a swipe begun on a
control in a box that fits pans nothing and ends in `pointerup` on the control it began on
(a touch's pointer is captured to its first target). reka 2.10.1 picks an option on any
`pointerup` (`Select/SelectItem.js:53-60`, which returns only on `defaultPrevented`) and
opens a Select on a touch `pointerup` at its trigger (`Select/SelectTrigger.js:100-101`,
with no such test). Chromium reads reka's half (`nopan`, cured tree, CDP touch, a 150 px
swipe; "no pan" is a document `touchmove` listener that cancels every move):

| Swipe | Chromium pans it | no pan |
|---|---|---|
| up from option 2 of an open 4-option Select | stays open, nothing picked | option 2 picked, the Select closes |
| down from the Select's trigger in the phone drawer's 3-row body | stays closed | the Select opens |

The same holds already on 11.1.1 for a Select opened in a modal Dialog or Sheet, whose
scrim takes the root lock: predicted from the same source, not read. With the keyboard up
(a docked input view) or the page zoomed, WebKit keeps the pan on. Changes: the comment in
`outside.ts` names Chromium for the `pointercancel` and states the iOS path; shape two's
first reason is restated (it holds in Chromium only); the two swipes are steps 1 and 5 of
the iPhone gate (below), and they gate the ship. If either acts on the owner's iPhone, the
11.1.2 build cures it in the same change: a touch that travelled past a slop does not pick
or open. For an option, a `pointerup` prevented before reka's handler reads it is enough;
reka's trigger does not read `defaultPrevented`, so there the travelled `pointerup` has to be
kept from reka's listener. That cure is not written here: the Chromium half shows reka's
step, and only the iPhone shows whether iOS takes this path.

**3. A tap beside a menu or a popover opened in a modal Dialog presses the Dialog.** Taken
as the verifiers' fix (a); their fix (b), the layer at its own plate's z, is not taken. The
paint read (`nested.mjs`, the element at the centre of the open child plate): in `dlg-menu`
and `dlg-pop` it is the Dialog's own line (`p#far2`, `p#far1`; the child's z 130, the
Dialog's 140), on both trees in Chromium 149 and Playwright WebKit 26.5. So by the z tokens
the child paints under its modal parent where they overlap, as the verifiers read from the
tokens, and its layer stands under the parent with it. In `fsheet-menu`, `pop-menu` and
`pop-pop` the child is on top. A layer at its plate's z would stand where this one stands
in every default stack, and would differ only for a child a consumer raises above its
parent; no consumer does (atlas, fourier-analysis, keyframes.js and slides: no `z-modal` or
arbitrary z class on a menu, popover or Select content). The other way round is also
unused: a consumer class that lowers a plate below 130 would put the plate's own layer over
it, since `overlayContentAttrs` merges consumer classes last. The cause is the ladder: a
surface opened in a modal surface stands at `--z-popover` (130), under `--z-modal` (140).
Listed for 11.1.2 as its own row: a menu, a popover or a Select opened in a modal Dialog or
Sheet paints over it, and its outside layer stands with its plate; fix (b) belongs to that
row. This round states the exception in the rule (below), in `outside.ts` and in the third
round's nested table (the hit column). A Select in a modal Dialog is not hit below 30rem
(its outside-pointer lock turns the Dialog's pointer events off, and its sheet form sits at
the foot); its anchored form above 30rem stands under the Dialog by the same tokens, not
read.

**Notes taken.** The engines are named where a reading stood as general behaviour (the
third round's nested paragraph; the ModalScrim comment now says Playwright WebKit 26.5; the
B2 table notes that a listener on an ancestor below `body` was not read). The third round's
re-run paragraph is corrected for the phone drawer's 3-row list. `cure-round2.patch` is
named as superseded. Apple's text: the two HIG Popovers sentences and why the layer takes
UIKit's default (The rule), HIG Sheets for atlas (d), and `Popover.vue`'s doc now says that
an iPhone shows a popover at compact width as a sheet. WebKit's source is cited for the
Safari 26.4 switch (`automaticallyForceEnableScrollingIfNeededToRevealUI`) and for "a box
that does not overflow gets no scroll view". The atlas table gains the entity detail and
dictionary sheets. The detents hand-off is its own patch. The iPhone gate is written out
(below).

**Placement, for the orchestrator.** As of `ca61ce5b6`, `scrim.patch` is named in neither
`driver/glass-11.1.1-exits-scope.md` nor `docs/release-11.1.1/`; 11.1.1 takes it, or the
owner waives it to 11.1.2. The modal scrim's press change has the same standing: in
Playwright WebKit on the tip a tap on any scrim closes nothing, whatever the hold; if the
iPhone shows the same, it can go to 11.1.1 with `answerTap` (`ModalScrim.vue` and the
`answerTap` export). If the build takes `detents.patch`, atlas's condition needs an
outbound row.

**Not taken.** The tie rule of the hand-off (a first move with `|along| <= |across|` goes
to the page) stays, unread on the iPhone (gate step 6). The verifiers' other notes are
recorded as they gave them and need no change: focus after a tap on a layer (a menu and a
popover leave it on `body`, a Select returns it to its trigger; not a regression for a tap
on a non-focusable spot); `SheetContent` spreading `onTouchmove` after `$attrs` (no
consumer binds one; it moves to `detents.patch`); a swipe on a layer leaving reka's
one-shot click listener armed (reka's, unchanged); `PopoverContent` with `portal=false`
(no consumer); a consumer `body { overflow-x: hidden }` and Home Assistant's shadow roots
(no checked consumer; unread); keyframes.js's always-open peek sheet (its `html` and `body`
already hold); 30rem and up on an iPad (unchanged, nothing holds there).

### The iPhone gate (fourth round; replaced by the cure's third round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone. The candidate's URL is the build's
to name: the harness page here is served only locally. Note the iOS version first
(Settings > General > About). Steps 1 and 5 gate the ship (item 2 above).

1. Scroll the page a little, open a 4-option Select, and swipe up and down on the options:
   the page stays still, the Select stays open, nothing is picked.
2. Open a long Select and swipe on its list: the list scrolls and the page does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each: each closes
   and nothing under the finger is pressed.
4. Open the filter drawer and swipe on its list, its header, and the strip of page above
   it: the page does not move and the drawer stays open.
5. In the drawer, start a swipe on a Select's field: the Select does not open.
6. With the drawer's list at its top, pull down: the drawer follows the finger. At the top
   rung, swipe up: the list scrolls. Swipe sideways on a row of chips: the chips scroll.
   (With `detents.patch` only.)
7. Tap the dim area of a Dialog, a Sheet and the Command palette: each closes. In a Dialog
   with a text field, type in the field, then tap the dim area of a Dialog that refuses to
   close: the caret stays in the field and the keyboard stays up.
8. Open and close a sheet with detents: the dim fades in and out with it and never appears
   or vanishes at once.
9. In a Dialog with a menu, open the menu and tap a button on the Dialog beside it: note
   whether the button acts (item 3: on Chromium and Playwright WebKit it does, and the menu
   paints under the Dialog where they overlap).
10. At every open and close, watch the address bar and the page: neither jumps.
11. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
12. Open a surface and start a swipe at once, without lifting (b/317941).

### What the third round changed

The second round's two verifiers found seven blocking items. The third round read them on
two fresh trees of `release/11.1.1` at `ca61ce5b6` (`git archive`, plain directories under
`.claude/worktrees/`): `ps3-plain` as it is and `ps3-cure` with both patches. Readings are
in `harness/data/r3/`: Playwright Chromium 149.0.7827.55 (headless shell) and Playwright
WebKit 26.5, 390x844, device scale 3, by tap, one browser per run and a new context per
cell. `harness/nested.mjs` reads the new cells; the page (`harness/app/Page.vue`) takes the
verifiers' cells and adds `pop-pop`, a Popover opened inside a Popover. "Round 2" below is
the verifiers' reading of the second round's cured tree.

**1 and 6. A tap on a parent beside a child closed both.** The child's outside layer sat in
no `[data-dismissable-layer]`, so reka's `isLayerExist` (`DismissableLayer/utils.js:8-15`)
counted a press on it as outside every open surface, the parent included. The layer now
carries reka's marker, `data-dismissable-layer` (`outsideAttrs`). reka counts a press as
inside a surface when the pressed element's layer is that surface's or comes after it in
the document. The child is authored after its own layer, so a press on the layer is outside
the child, which closes. The parent comes before the layer, so the same press is inside
the parent, which stays open. A Select child disables outside pointer events and was not
affected. The cells, by tap:

| Cell | (a) tap on the parent's plate beside the child: plain / round 2 / round 3 | (a) what the tap landed on: plain / round 3 | (b) tap on the press target with the child open: plain → round 3 |
|---|---|---|---|
| `dlg-menu`: DropdownMenu in a modal Dialog | child closes, parent stays / the same / the same | the Dialog's line / **the Dialog's line** | both close, 0 → child closes, parent stays, 0 |
| `dlg-pop`: Popover in a modal Dialog | child closes, parent stays / the same / the same | the Dialog's line / **the Dialog's line** | both close, 0 → child closes, parent stays, 0 |
| `fsheet-menu`: DropdownMenu in a `modal={false}` bottom Sheet | child closes, parent stays / **both close** / child closes, parent stays | the Sheet's row / the child's layer | both close, **1** → child closes, parent stays, 0 |
| `pop-menu`: DropdownMenu in a Popover | child closes, parent stays / **both close** / child closes, parent stays | the Popover's line / the child's layer | both close, **1** → child closes, parent stays, 0 |
| `pop-pop`: Popover in a Popover | not read / not read / child closes, parent stays | the Popover's line / the child's layer | both close, **1** → child closes, parent stays, 0 |

The count is the press target's clicks. Chromium 149 reads every cell as the table says.
Playwright WebKit 26.5 reads the same, except that on the plain tree (b) leaves both
Dialog cells open: the tap lands on the modal scrim, which sends no click there (B2,
below). In round 3 a second tap on the press target closes the parent: with nothing
pressed under a Dialog's scrim or a Popover's layer, and with the target pressed under the
non-modal Sheet, which lays no layer (item 5). So in Chromium 149 and Playwright WebKit 26.5,
by tap at 390, one tap beside a stack of surfaces closes the top one, and a tap on the page
beside a menu opened from a Popover no longer closes both at once. The iPhone was not read.

The fourth round added the "landed on" column from the same files (`data/r3/nested-*.json`,
`hitBefore`; the same in both engines). In `dlg-menu` and `dlg-pop` the tap lands on the
Dialog's own line (`p#far4`, `p#far2`) on both trees, so a control there is pressed as the
child closes: the exception in the rule (fourth round, item 3).

Consumers whose own outside-press code names their surfaces by selector see the layer as
outside them. atlas's arbiter is one (the last row of the atlas table, below). fourier's
FullscreenViewer keeps presses inside `[role="menu"]`, which the layer does not carry
(read by the verifiers in source). Either can take `[data-dismissable-layer]`.

**2. A non-modal Dialog's layer covered the Select opened in it.** Answered by item 5: a
`modal={false}` Dialog lays no layer. `ndlg-sel`, a tap on the last of six options: plain
picks `w6`; round 2 hit `div[overlay-outside]` and picked nothing; round 3 picks `w6`, the
option itself under the finger, in Chromium 149 and Playwright WebKit 26.5. The modal
control `dlg-sel` picks `w6` on every tree. A Select, menu or Popover child's own layer
stands at `--z-popover` (130), under a Dialog plate at `--z-modal` (140).

**3. The detents hand-off took a horizontal pan.** `sheetTakes(along, across)` now gives the
press to the sheet only when the move along the axis is larger than the move across it, and
the first move with a direction decides for the rest of the press, so a touchmove the sheet
does not take is never cancelled. Chromium 149, CDP touch, `det-chips` and
`pdrawer-chips`, a chip row (`overflow-x: auto`, 24 chips) at the top of the body, a 240 px
swipe to the left; the row's `scrollLeft`, plain / round 2 / round 3:

| Sheet, rung, vertical drift | plain | round 2 | round 3 |
|---|---|---|---|
| modal, rungs 0.4, 0.7, 1, at 0.7: none | 365 | 345 | 336 |
| the same, 8 px down | 318 | **0** | 337 |
| the same, 8 px up | 328 | **0** | 334 |
| the same at the top rung, 8 px down | 359 | **0** | 338 |
| the same at the top rung, 8 px up | 348 | 225 | 345 |
| atlas's drawer shape (non-modal, 0.9 and 1) at 0.9, 8 px down | 350 | **0** | 369 |
| the same, 8 px up | 299 | **0** | 376 |

The plain and round-3 columns are this round's runs; round 2's are the verifiers' (their
plain run read 297 to 392). The sheet's rung did not move in any round-3 cell. The swipes
that decide for the sheet are unchanged (atlas (d), below: the same steps on both trees as
in the second round).

**4. A mouse press lifted outside the sheet stayed armed.** The pending press is now
followed on the document (`pointermove`, `pointerup`, `pointercancel`, capture phase), so a
lift anywhere ends it. Chromium 149, mouse, `det-chips` at 390 and at 1280 wide: a press on
a body row, one move to 60 px above the sheet, a lift there, then a hover down across the
body with no button. Round 2: the hover dragged the sheet from 0.7 to 0.21 with
`data-dragging` set. Round 3: the press decides for the sheet on its one move and starts
the drag where the pointer is, the lift ends it at 0.7, and the hover moves nothing
(`dragging` false). A body press dragged down 150 px then follows (0.54 before the lift)
and settles at 0.4. The plain tree starts the drag at the press, so there the one move
raises the sheet to its top rung. The verifiers' other fix shapes were not needed: pointer
capture at the press would retarget the click of a row, and `buttons` is not read.

**5. B1: the rule was wrong for non-modal Sheets and Dialogs.** Taken as the verifiers
proposed: a `modal={false}` Sheet or Dialog keeps the root lock and lays no layer. The rule
(below) is rewritten with Apple's text, and so is shape two's third reason. A tap beside
such a sheet does what it does on 11.1.1: it presses what is under the finger, and reka's
non-modal arm closes the sheet unless the consumer prevents it. The phone drawer by tap,
plain → round 3: with atlas's prevent, a tap on the press target leaves the drawer open and
presses the target (1 → 1; round 2 pressed nothing), in Chromium 149 and Playwright WebKit
26.5. Without the prevent, a tap on the press target closes it and presses (1 → 1), and a
tap on a plain block of the page closes it in Chromium; in WebKit it closes only when the
tapped element answers a click (B2's table), as on 11.1.1. A non-modal Sheet keeps its ✕,
its Escape and, with detents, its drag. A swipe beside it is still held, because WebKit has
no CSS hold scoped to the plate: the beside swipe moved the page 0 in round 3 (-302 and
-319 on the plain tree, Chromium by touch).

**7. B3: the detented scrim cuts on 11.1.1.** Listed for 11.1.1 (B3, below) and cut out as
`scrim.patch`. The law also changed: it ramps to the ladder's lowest rung above 0, where
the second round's kept the 0.28 floor for a ladder whose first rung is 0.

**Notes.** The citations are corrected (B2 below; Apple's text under The rule). "From 30rem
up nothing changes" now names what changes at every width. The owner's question says that
the hold is CSS alone, not the patch. The dock row of the atlas table says what "leaves the
dock" meant. atlas's "Every tier" pop-up is a glass Popover and has the View dial's answer.
The pen note is answered with a reading of reka (B2 below), with no change. atlas (d) on
atlas as mounted is now a condition for atlas's upgrade (atlas (d), below). The detented
cells were re-read in WebKit, but not at a lower load (Witnesses, below). `audit/INBOUND.md`
now holds one O-423 row (line 413); this round did not edit it.

### The rule (second round; replaced by the cure's third round, above)

Below 30rem (`useSheetWidth`):

- a swipe begun on an open glass surface or beside it never moves the page;
- a tap beside an open menu, popover or Select closes it and presses nothing under it, as
  on an iPhone, with one exception: beside a menu or a popover opened in a modal Dialog or
  Sheet, the tap that closes it lands on the modal plate and presses what is under it
  there (the fourth round's item 3);
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet.

A modal surface did this already through its scrim, and its scrim now answers a tap in
WebKit. Every non-modal surface now holds the page through the root lock while it is open
at this width: the Select, the DropdownMenu, the ContextMenu (it renders through
`DropdownMenuContent`), a Popover opened by a press, and a `modal={false}` Sheet or Dialog.
The first four also lay a clear layer under their plate that takes every touch beside it.
One tap on that layer closes its own surface only, so a surface opened from another closes
first and the parent stays open. The Sheet and the Dialog lay no layer. The root lock
still holds a swipe begun beside them, because WebKit has no CSS hold scoped to a plate
(a plate-scoped hold would be a script cancel, shape two below). A Popover's hover arm
holds nothing: a fine pointer opened it, and on a coarse pointer the Popover uses its
press arm.

What Apple documents, read on developer.apple.com on 2026-11-23:

- UIKit, `UIPopoverPresentationController.passthroughViews`: "When a popover is active,
  interactions with other views are normally disabled until the popover is dismissed."
- HIG, Popovers: "a popover generally closes when people click or tap outside its bounds
  or select an item in the popover."
- HIG, Context menus: the system animates the preview, "dimming the screen behind the
  preview and the menu."
- UIKit, `UISheetPresentationController.largestUndimmedDetentIdentifier`: "Without a
  dimming view, the undimmed area around the sheet responds to user interaction, allowing
  for a nonmodal experience."
- HIG, Sheets: "When a nonmodal sheet is onscreen, people use its functionality to affect
  the parent view without dismissing the sheet."
- HIG, Popovers: "Avoid displaying popovers in compact views." and "Reserve popovers for
  wide views; for compact views, use all available screen space by presenting information
  in a full-screen modal view like a sheet instead." (read 2026-11-24, as the next two.)
- HIG, Popovers: "When possible, let people close one popover and open another with a
  single click or tap." The second sentence quoted here, "Avoid displaying a popover that
  emerges from another.", is not Apple's; the page reads "Never show a cascade or
  hierarchy of popovers, in which one emerges from another. If you need to show a new
  popover, close the open one first." (corrected in the third round of the cure, item 5)

Beside Apple's nonmodal sheet the page also scrolls. Glass holds that scroll below 30rem,
because in WebKit the root's hold is the only CSS hold for a swipe begun on the sheet.

At compact width an iPhone shows a popover as a sheet, and UIKit's popover takes the tap
beside it by default (`passthroughViews`), so below 30rem the layer takes the tap and a
second tap opens the next surface. The single-tap switch the HIG asks for "when possible"
is kept where it is asked for, in wide views: from 30rem up glass lays no layer, and one
tap on another trigger closes the open surface and opens the other, as on 11.1.1 (from
reka's source; not read here).

From 30rem up the hold and the layer do not apply. The scrim's press change, the scrim law
and the detents hand-off apply at every width.

### Shape one against shape two (VERIFY B1)

VERIFY offered two fixes: narrow the hold to the surfaces that cover the page (shape two),
or keep it for every non-modal surface and restate the rule (shape one). The patch takes
shape one, with the outside layer added. Shape two lost on three counts; the first holds in
Chromium only (fourth round, item 2):

- **In Chromium, a plate-scoped hold turns a swipe into a press and the root lock does
  not.** Holding only a plate that fits needs a script `touchmove` cancel, because WebKit
  gives CSS no hold on a box with no overflow (b/243452). A touch whose moves are cancelled
  is not taken by the browser's pan, so it ends in `pointerup` where a pan would have sent
  `pointercancel`. reka opens a Select on a touch `pointerup` and picks a Select option on
  any `pointerup`, so a swipe that starts on a control acts on it. Read in Chromium
  (`follow.mjs`, the "try" cells): a 150 px swipe begun on a Select's trigger inside the
  phone drawer leaves the Select closed without the cancel and opens it with the cancel.
  Under the root lock Chromium still pans, so the same swipe ends in `pointercancel`. On
  iOS the root lock turns the page's pan off (WebKit's `_updateScrollViewForTransaction:`,
  fourth round, item 2), so a swipe begun on a control in a box that fits ends in
  `pointerup` under either shape, and this count does not separate them there.
- **It would be two mechanisms for one rule.** The surfaces that cover the page need the
  root lock anyway, for the swipe beside the plate.
- **It leaves live what iOS holds, for menus and popovers.** UIKit disables other views
  while a popover is active (`passthroughViews`), and the system dims the screen behind a
  context menu (both quoted under The rule). This reason does not hold for a nonmodal
  sheet, which Apple leaves live beside it; the third round lays no layer for one.

VERIFY's three false prop docs are rewritten: `modal` on `DropdownMenu.vue`,
`ContextMenu.vue` and `Popover.vue` now says that below 30rem an open non-modal surface
holds the page and that a tap beside it closes it without pressing the page. The comments
in `SelectContent.vue`, `DropdownMenuContent.vue` and `root-scroll-lock.ts` say the same.
The LIVE-BEHIND contract in `sheet/styles.css` says that the page behind a non-modal sheet
keeps focus and pointer events, and that below 30rem its scroll holds still.

atlas's live-behind uses under the rule (atlas production read in its source at `62405c0`,
not run; the fourth round added the entity detail and dictionary rows):

| atlas surface | below 30rem with the patch |
|---|---|
| chart options Popover (`charts/legend/VizOptions.vue`, "page stays live behind") | holds the page; a tap beside it closes it and presses nothing |
| "Every tier" (`charts/legend/LegendTierSeat.vue`, a glass Popover) | the same: it opens on pointer intent only for a mouse or a pen, and a touch opens it by a press, on the press arm |
| `EasterEgg` (`editorial/EasterEgg.vue`, hover arm) | with a fine pointer holds nothing; with a coarse pointer it is the press arm and holds |
| dock settings menu (a DropdownMenu) | holds; a tap beside the menu closes it and presses nothing. The layer carries the dock's portal stamp, so the dock counts the tap as its own and does not collapse |
| filter drawer (`filter/ui/FilterPanel.vue`, non-modal, detents 0.9 and 1) | holds the page's scroll; a tap beside it reaches the page, as on 11.1.1. atlas's `@interact-outside` prevent keeps it open, and atlas's own `useDismissArbiter` closes it on an outside pointer |
| entity detail (`interaction/EntityDetail.vue`, non-modal; below 768 px a bottom sheet with detents at its first rung, 0.5 or lower, and 1; kept open while marks are tapped) | below 30rem the page above the sheet's lower rung no longer scrolls while the sheet is open; a tap on a mark beside it still reaches the page (no layer), and atlas's `@pointer-down-outside` decides whether it closes. A finger-up on its body at the top of the list below the top rung raises the sheet first (atlas (d), below) |
| data viewer's dictionary sheet (`platform/provenance/DataViewerRoute.vue`, non-modal, bottom below 768 px) | below 30rem the page holds while it is open; a tap beside it reaches the page, and with no prevent bound, reka's non-modal arm closes it, as on 11.1.1 |
| a dock menu opened while the drawer is open | a tap on the drawer beside the menu lands on the menu's layer. Glass closes the menu and leaves the drawer open. atlas's arbiter closes the drawer as well, because its `within` (the panel, the dock's Filters trigger, the lists the drawer owns) does not take the layer; on 11.1.1 the tap lands on the drawer and atlas keeps it. Read in atlas source at `62405c0`, not run. atlas's `guards` can take `[data-dismissable-layer]`, as they take its own open lists |

atlas shows its bottom drawer up to 767 px. From 480 px to 767 px glass does not hold it.

### The changes

`cure.patch`:

- `_shared/overlay/outside.ts` (new): `useOverlayOutside(open, modal)` takes the root lock
  while the surface is open below 30rem and not modal. `outsideAttrs(zIndex, portal)` is
  the clear layer: `fixed inset-0`, `aria-hidden`, reka's layer marker
  `data-dismissable-layer`, authored before the plate in the same portal, with an empty
  click listener (`answerTap`).
- `SelectContent.vue`, `DropdownMenuContent.vue`, `PopoverContent.vue` (press arm only):
  the call and the layer at `--z-popover`, carrying the dock's portal stamp when a dock
  opened the surface. `DialogContent.vue` and `SheetContent.vue`: the call and no layer.
- `ModalScrim.vue`: it prevents its own `mousedown`, not its `pointerdown` (reka's
  overlay, which it copies, prevents every `pointerdown`), and listens for click
  (`answerTap`), so a tap on a modal scrim closes in WebKit and focus stays in the dialog
  (fourth round, item 1).
- Prop docs and comments, as listed above.

`detents.patch`:

- `sheet/detents/use.ts`: a press in the body at its leading edge is pending, and its first
  move with a direction decides. A move mostly across the axis is let go, and the browser
  pans what is under the finger (a row of chips). Along the axis, toward dismissal or
  toward expansion below the top rung, the press is the sheet's, and the sheet follows once
  it has travelled 6 px (`DRAG_SLOP`); toward expansion at the top rung it is let go, and
  the list scrolls. The pending press is followed on the document, so a mouse press lifted
  outside the sheet ends. A new non-passive `onTouchmove` on the sheet cancels every
  touchmove of a press the sheet has taken. The grip and header drag at once, as before.
- `SheetContent.vue`: the one line that binds `onTouchmove` on a detented sheet.

`scrim.patch`:

- `sheet/motion.ts`: `scrimDetentOpacity(t, ladder)` is 0 at dismissal and rises with t to
  the old law (0.28 + 0.44 t) at the ladder's lowest rung above 0; at and above that rung
  the law is unchanged. `SheetContent.vue` passes its ladder. The function is exported from
  `sheet`, so its new second argument is a clean break for a consumer that calls it; a
  call with one argument throws at `ladder.filter`, so it fails loud. atlas and
  fourier-analysis do not call it (the third round's verifiers).
- `tests/components/sheet/sheet-motion.test.ts`: three tests for the new scrim law.

### B2 and atlas (e): dismissal by touch

reka's outside press, for a touch, does not act on the `pointerdown`: it waits for a
`click` on the document (`DismissableLayer/utils.js:40-56`). Which taps make a click was
read with `harness/tapclick.mjs`: one static page per case, a box tapped once at 390 with
`isMobile` and `hasTouch`, and only the document listening (in the capture phase, as reka
listens):

| Case | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| a div, nothing but the document listens | click | **no click** |
| a div with its own click listener | click | click |
| the same, its `pointerdown` prevented (reka's overlay, glass's `ModalScrim`) | click | **no click** |
| the same, its `pointerdown` prevented only for a mouse | click | click |
| `body` at `pointer-events: none` (an open Select), the tap on the page | click (on `html`) | **no click** |
| the same with a clear layer over the page that listens for click | click (layer) | click (layer) |
| the same layer with no listener | click (layer) | **no click** |

So in WebKit a tap closes a surface only when the tapped element itself listens for click
and its `pointerdown` was not prevented. (A listener on an ancestor below `body` was not
read; the second round's first page put one on `body` itself.) Preventing the element's
`mousedown` instead leaves the click (the fourth round's `own-md` and `field-own-md` rows).
Apple's Safari Web Content Guide (Handling Events, One-Finger Events) states the rule: "If
the user taps a nonclickable element, no events are generated. If the user taps a clickable
element, events arrive in this order: mouseover, mousemove, mousedown, mouseup, and click."
The guide does not say what makes an element clickable; on this page an element's own click
listener did, and a prevented `pointerdown` undid it. Playwright WebKit reproduces it; the
iPhone was not read. (The second round cited b/267688 here. That bug is "[popover] Light
dismiss doesn't work on iOS/iPadOS", about the HTML `popover` attribute, resolved in Safari
18.3, and does not state this rule.)

On the plain tree every tap beside a surface lands on something that fails it: the page
(no listener), `html` (under a Select's `pointer-events: none`), or a modal scrim
(`pointerdown` prevented). The patch gives the outside layer an empty click listener
(`answerTap`), and the modal scrim the same listener with its `mousedown` prevented in
place of its `pointerdown` (the third round prevented a `pointerdown` that was not a
touch; the fourth changed it, item 1). reka acts on a mouse's or a pen's own `pointerdown`
and waits for a click only after a touch (`utils.js:51-54`), so a pen tap on the scrim
closes the dialog without a click. reka's `dist` is not edited. A first form of this
page (`data/r2/tapclick-v1-*.json`) let `body` listen for click under every box, so it
showed only the prevented `pointerdown`.

The layer also ends the press-through (atlas (e)): it lies over the page, so the closing tap
lands on it and not on the page under the finger. The cut cells, plain → cured, `closed`
and the press target's count (`.ps-press`, a button at the top right):

| Route | Chromium 149, plain → cured | WebKit 26.5, plain → cured |
|---|---|---|
| Select: tap beside it | closed → closed | **open** → closed |
| Select: tap on the press target | closed, 0 → closed, 0 | **open** → closed, 0 |
| Select: second tap on its trigger | closed → closed | **open** → closed |
| Select with a 134 px trigger: tap beside it | closed → closed | **open** → closed |
| Select in a dock: tap beside it | closed → closed | **open** → closed |
| Select inside the phone drawer: tap beside it | closed → closed | **open** → closed |
| DropdownMenu: tap beside it | closed → closed | **open** → closed |
| DropdownMenu: tap on the press target | closed, **1** → closed, 0 | closed, **1** → closed, 0 |
| Popover: tap beside it | closed → closed | **open** → closed |
| Popover: tap on the press target | closed, **1** → closed, 0 | closed, **1** → closed, 0 |
| phone drawer, atlas's prevent: tap beside it | open → open | open → open |
| phone drawer, atlas's prevent: tap on the press target | open, 1 → open, 1 | open, 1 → open, 1 |
| phone drawer without the prevent: tap beside it | closed → closed | open → open |
| phone drawer without the prevent: tap on the press target | closed, 1 → closed, 1 | closed, 1 → closed, 1 |
| Command palette, Sheet, detented Sheet, Dialog: tap on the scrim | closed → closed | **open** → closed (with the scrim listening for click but still preventing the touch's `pointerdown`: **open**) |

The four phone drawer rows are the third round's (`data/r3/cuts-*.json`; the plain column
for atlas's prevent is the second round's, on the same `src`): the drawer lays no layer now,
and a tap beside it does what it does on 11.1.1. The second round's layer read `open, 0` and
`closed, 0` on the two press rows, and closed the free drawer on a tap beside it in WebKit.

### B3: the detented Sheet's scrim

**For 11.1.1.** The cut is on the 11.1.1 tip, and it breaks 11.1.1's own gate (no exit
completes in under two frames). Re-read on `ca61ce5b6` (`data/r3/cuts-*-plain.json`), by
tap at 390: in Chromium 149 the scrim appears at 0.28 in one frame 10 to 15 ms after the
tap on every route, and vanishes from 0.28 in one frame at 744 to 757 ms (1,060 ms after a
drag); in Playwright WebKit 26.5 the first frame that has a scrim shows 0.28 at 44 to 49
ms with the plate still below the screen, and the scrim vanishes from 0.28 in one frame at
770 ms (Escape) and 795 ms (the ✕). A tap on the scrim does not close it there. The cure
does not depend on the hold, so the third round cut it out as `scrim.patch`
(`sheet/motion.ts`, the one call in `SheetContent.vue`, three tests), which applies alone
to the tip. 11.1.1 takes it, or the owner waives it to 11.1.2, where the build takes it
with `cure.patch`.

`cuts.mjs` now judges the scrim as it judges the plate: a scrim cut is a frame under 0.02
followed by one at 0.1 or more (it appears), or the reverse (it vanishes). It also records
each frame's scale and filter.

On the plain tree every detented route cuts twice in Chromium: the scrim appears at 0.28 10
to 16 ms after the tap and vanishes from 0.28 at 744 to 756 ms (1,044 and 1,444 ms after a
drag, in two runs).
In Playwright WebKit 26.5 by tap the first frame that has a scrim shows 0.28 while the
plate is still below the screen, and the scrim vanishes from 0.28 at 757 to 767 ms. On the
cured tree the scrim rises with the sheet from 0 (Chromium 0, 0.014, 0.046, 0.104, 0.138
over 11 to 61 ms; WebKit 0, 0.014, 0.054, 0.082, 0.124 over 21 to 63 ms) and falls with it
to under 0.001 by 382 to 399 ms after the close, in both engines.

Two Chromium runs of the detented cells alone, at a load of 36 to 60, dropped frames on
both trees. On the cured tree one open read "scrim appears" (0.014 → 0.105) across a 34 ms
gap in which the plate also moved 90 px, and three closes read "jumps" of 128 to 160 px,
each across a dropped frame. The close follows the same curve on both trees (it crosses
y 600 at 127 to 182 ms and the foot, 840, at 352 to 376 ms), and the spring is not changed.
The last Chromium run on the cured tree dropped no frame and reads no cut and no jump in
any of its 48 cells (`data/r2/cuts-chromium-cure.json`). In WebKit the cured run before the
scrim's press change (`cuts-webkit-cure-pd.json`, 46 cells, no dropped frame) reads no cut
and no jump. The run after it (`cuts-webkit-cure.json`) dropped frames in four cells, the
detented Sheet's three and one drawer close, and those four read "scrim appears" or
"jumps" at or just after a frame gap of 22 to 69 ms. The press change touches neither the
sheet's motion nor its scrim's opacity, and the other 42 cells read nothing.

### Atlas (d): which way a press on the detented list goes

`follow.mjs`, Chromium 149 by CDP touch, a swipe of 220 px on the list, read 900 ms after
the lift (the sheet's rung scalar `t` and the list's `scrollTop`):

| Step | phone drawer (rungs 0.9, 1), plain → cured | detented Sheet (0.4, 0.7, 1), plain → cured |
|---|---|---|
| open | t 0.9 | t 0.7 |
| finger up, list at its top, below the top rung | t 1 and list 272 → t 1, list 0 | t 1 and list 311 → t 1, list 0 |
| finger up, list at its top, at the top rung | list 304 → list 303 | list 316 → list 301 |
| finger down on the scrolled list | list 0 → list 0 | list 3 → list 15 |
| finger down, list at its top | t 0.9 → t 0.9 | t 0.7 → t 0.7 |

atlas's (d), "the list does not follow a finger", does not reproduce on 11.1.1 in Chromium
(atlas read glass 10.1.2). What 11.1.1 does is mix the two: one swipe up both raises the
sheet and scrolls the list. With the patch the first move decides, and the rest of the
swipe belongs to the sheet or to the list. Apple's HIG, Sheets (read 2026-11-24): "A
resizable sheet expands when people scroll its contents or drag the grabber", so the first
finger-up on a list at its top raises the sheet below its top rung, and the list scrolls
once the sheet is at its top rung.

The hand-over. The body keeps `touch-action: auto`, so the browser may pan it.

- The first move with a direction decides, and the decision holds for the rest of the
  press. A move mostly across the axis is not the sheet's (third round, item 3).
- Once the press is the sheet's, `onTouchmove` cancels every touchmove, so the browser
  starts no pan, and the sheet follows once the finger has travelled 6 px along the axis.
- A press that is not the sheet's is let go: no touchmove of it is cancelled, the browser
  pans the list or the row, and its `pointercancel` ends the press.
- Chromium waits for its own touch slop before it pans, and every `touchmove` before that
  is cancellable; the readings above are this path.
- WebKit was not read: Playwright WebKit cannot move a finger. The engine decides on the
  first `touchmove` so that the cancel comes before WebKit can start a pan. A first move of
  a pixel or two decides as well; whether that matches an iPhone finger is unread. An
  iPhone reading is owed.

In the probe's sequence the cured phone drawer's 40-row list did not scroll on the first
finger-up: the sheet rose from 0.9 to 1 instead (third round: list 273 on the plain tree,
0 on the cured one, `data/r3/follow-*.json`). atlas caps the plate at `90dvh`, so on atlas
that rise moves nothing on screen and the first swipe is lost; atlas seats the drawer at
0.9 on every open, so every open loses one. On 11.1.1 the same swipe raises the sheet and
scrolls the list at once. So atlas should not take the hand-off until it drops the 0.9 rung
or the cap; with either gone the swipe scrolls the list at the top rung. The fourth round
cut the hand-off out as `detents.patch`, so the hold can ship to atlas without it; the
condition needs an outbound row to atlas if the build takes `detents.patch`.

### Atlas (f): a swipe on the page beside the drawer

Held, and the drawer stays open. The beside swipe (finger down from (40, 20), finger up
from (40, 76), the strip above the phone drawer) moved the page −284 to −312 px on the plain
tree and 0 on the cured one, in Chromium by touch. Glass does not close a surface on a
swipe: reka closes on the click that ends a tap, and a swipe sends none. After the beside
swipes every surface in the probe was still open, on both trees. atlas's arbiter closes its
drawer on any outside `pointerdown`, a swipe included; that is atlas's to keep or drop. The
third round lays no outside layer for the drawer and keeps its hold: the beside swipe still
moves the page 0 (`data/r3/cure-chromium.json`, -302 and -319 on the plain tree).

### Atlas (b) and (c), re-read on the base tree

Read on the base tree (`108fd6051`'s `src`, the same as `4f1fa667e`'s) by `cuts.mjs`, by
tap, every frame; the drawer is atlas's as atlas mounts it (`s=pdrawer`):

- **(b), the drawer.** Chromium: it opens at its full 760 px and rises by translate (no
  203 px first frame); it closes by shrinking to a 171 px floor by about 180 ms while it
  slides, and is below the screen by about 370 ms. No held stub, no cut. Playwright WebKit
  26.5: the same, at 171 px by about 200 ms and below the screen by about 390 ms.
- **(c), the selects.** The Select alone, with a 134 px trigger (atlas's year select), in a
  dock and inside the phone drawer closes by a slide and a fade at a constant 390 px width
  in both engines, with no step over 9 px between frames in Chromium and none over 19 px in
  WebKit (about 16 ms a frame there); the box never narrows.
- **(c), the Popover.** It closes by a fade of about 250 ms at scale 1 and `blur(0px)`
  throughout, with its box still, in both engines; no snap back to its opening shape. It
  also opens at scale 1 and `blur(0px)`, so 11.1.1 has no blurred opening shape to return
  to.

Neither (b) nor (c) reproduces on 11.1.1 in either engine, so nothing from them goes to
the 11.1.1 list. atlas measured glass 10.1.2 in production.

### Witnesses

`harness/data/r2/` (`plain-*.json` and `cure-*.json` per lane, `cuts-*.json`), one browser
per run, a new context per cell. Page scroll after each swipe, plain → cured; "beside" is
the swipe on the page next to the surface. The probe lanes ran on the cured tree before the
scrim's press change, which touches no hold; the cuts were read again after it.

| Surface | Chromium 149, touch | WebKit 26.5, wheel |
|---|---|---|
| Select, 4 rows | beside **-303/+70** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select, 40 rows | beside **-291** → 0; list scrolls +301 → +301 | beside **-220/+65** → 0; list scrolls +220 → +220 |
| Select, 134 px trigger, 4 rows | beside **-299/+70** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select in a dock, 4 | beside **-303/+71** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select in a dock, 40 | beside **-296** → 0; list scrolls +300 → +307 | beside **-220/+65** → 0; list scrolls |
| CommandDialog, 4 and 40 | 0 → 0 | 0 → 0 |
| bottom modal Sheet, 3 and 40 | 0 → 0 | 0 → 0 |
| right drawer (atlas's earlier mount), 3 | plate **-19/+257**, list **-297/+271**, beside **-271/+70** → 0 | plate **-30/+220**, list **-220/+220**, beside **-220/+65** → 0 |
| right drawer, 40 | plate **-18/+306**, list **-296**, beside **-277/+68** → 0; list scrolls +309 → +302 | plate **-30/+220**, list **-220**, beside **-220/+65** → 0 |
| phone drawer (atlas production: bottom, detents 0.9 and 1), 3 | list **-267**, beside **-312** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| phone drawer, 40 | beside **-284** → 0; list scrolls +295 → the sheet rises to 1 | beside **-220/+65** → 0; list scrolls +220 → +220 |
| detented Sheet, 40 | 0 → 0; list scrolls +303 → the sheet rises to 1 | 0 → 0 |
| Dialog, 2 and 40 | 0 → 0 | 0 → 0 |
| Popover, 2 lines | beside **-299/+71** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| Popover, 30 | beside **-299** → 0 | beside **-88** → 0 |
| DropdownMenu, 4 | beside **-315/+65** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| DropdownMenu, 40 | beside **-280** → 0 | beside **-88** → 0 |

Bold is the page moving (finger down / finger up, px, 800 ms after the lift); a cell with
no swipe named moved the page 0. Every list that overflows still scrolls on the cured tree,
except where the first finger-up on a detented list now raises the sheet to its top rung
(atlas (d) above); the next finger-up scrolls the list. No open or close moved the page in
any lane. The WebKit tap lane (a state read: the root's `overflow-y` while open) reads
`visible` on the plain tree and `hidden` on the cured one for every non-modal surface, and
`visible` again after every close. The controls are unchanged: the bare page scrolls about
300 px a swipe in Chromium and 220 by wheel in WebKit, and the fitting `contain` box passes
the wheel to the page in WebKit (-155 / +220) on both trees.

**The third round's re-run** (`data/r3/`, `summarize.py --dir data/r3`). Every probe lane
ran again on both new trees. In Chromium 149 by touch every cell reads as the table above,
with one exception: each RED cell of the plain tree is RED again (beside -295 to -321; the
right drawer's plate -19 and +297 to +305, its list -287 to -299 and +301) and 0 on the
cured tree, except the phone drawer's 3-row list, which read -111/-267 in round 2 and 0/0
in round 3 on the plain tree (the fourth round found this). In round 3 the plain detents
engine took the press at y 226; in round 2 the swipe began at y 413 while the sheet was
still rising. So the table's `list -267` for atlas's production shape rests on one round-2
cell; in Chromium, atlas (a) on the tip rests on the beside swipe and the right drawer, and
in Playwright WebKit by wheel on the list as well. Every list that overflows still scrolls
(+291 to +324), except the first finger-up on the two detented lists, which raises the
sheet. Playwright WebKit 26.5 by wheel, the cells the
change touches (the Select alone and in a dock, the right and phone drawers, the detented
Sheet, the Popover, the DropdownMenu) and the two controls: every cell as the table above,
on both trees. The tap lane (a state read): the root's `overflow-y` reads `visible` on the
plain tree and `hidden` on the cured one while each non-modal surface is open, and
`visible` after every close.

The cuts on the cured tree. Chromium 149: 48 cells, no cut, no jump, one dropped frame (the
right drawer's open by Escape). Playwright WebKit 26.5: 46 cells (the two drags need a
finger), no plate cut. The run sampled about 60 frames a second at a load of 50 and dropped
28 frames across 20 cells. Five cells read a move of 123 to 185 px within one frame of 11
to 29 ms: the phone drawer's close by its ✕, two detented opens and one close, the plain
bottom Sheet's open and the free drawer's open, none of whose motion the patch changes; the
plain tree's detented cells in the same batch read 123 to 223 px. Three detented opens read
"scrim appears" (0.014 → 0.112 to 0.154): in that frame the plate rose 96 to 130 px, and
the scrim, on the same rung scalar, crossed the 0.1 line with it. The lower-load WebKit
re-read the verifiers asked for was not had: the WebKit lock queue held this batch for 50
minutes, and the one-minute load was 49 to 54 while it ran.

`vue-tsc --noEmit -p tsconfig.src.json` on the third round's cured tree: clean
(`harness/logs/r3/vue-tsc-cure.log`). The scrim tests (`sheet-motion.test.ts`, 15 tests):
all pass on the cured tree, and on the 11.1.1 tip the two that read 0 at dismissal fail
("expected 0.28 to be +0", `logs/r3/vitest-motion-*.log`). vitest with 2 workers on the
cured tree (`harness/vitest-r3.sh`, the second round's set): 34 of 35 files and 265 of 267
tests pass, 1 skipped. The one failure is the harness, as in the second round:
`dialog-dismiss.test.ts` names `demo/__phone/Page.vue` (`harness/logs/r3/vitest-cure.log`).

The second round's vitest with 2 workers on the cured tree
(`harness/vitest-r2.sh`: `tests/components/{dialog,menu,command,select,sheet}`,
`tests/components/_shared/menu`, the Select, Popover, Command and ExpandableContainer
contracts, five dock tests that cover portals, posture and collapse, and
`useKeyboardShortcuts`): 34 of 35 files and 264 of 265 tests pass, 1 skipped. The one
failure is the harness again: `dialog-dismiss.test.ts` forbids a dismiss intent under
`demo/`, and the phone-scroll page binds atlas's `@interact-outside` prevent
(`harness/logs/r2/vitest-cure.log`).

### Not run in the second, third and fourth rounds

- No iPhone and no Safari. Every reading is Playwright Chromium 149 or Playwright WebKit 26.5
  on macOS.
- No finger move in WebKit, so atlas (d)'s hand-over in WebKit is not read, and every WebKit
  swipe, the beside swipe included, is a wheel scroll. The 11.1.2 scope's witness, "by
  touch ... in Playwright WebKit", cannot be met for a swipe: Playwright WebKit has no finger
  move, and the record uses the wheel instead. The scope text or the owner should say
  whether that is accepted.
- The swipe that becomes a pick or an open on iOS (fourth round, item 2): WebKit's source
  and reka's half in Chromium, not a device.
- The press-through inside a modal parent (fourth round, item 3) on an iPhone, and the
  paint of a child surface in a modal parent anywhere but the two nested cells.
- The lower-load WebKit cuts re-read the third round's verifiers asked for. The fourth
  round re-read only the four scrim surfaces, at a one-minute load of about 31 to 46.
- Toast and Tooltip plates: the rule's "any glass plate" is read here as the overlay
  surfaces, and neither is in the patch's set.
- iOS 16.4 to 26.3 with the toolbar collapsed (the owner's question below still stands).
- 30rem and wider, an iPad included, where nothing changes.
- A mouse below 30rem, beyond the pending press (third round, item 4): a desktop window
  narrower than 30rem gets the layer and the hold too, so the wheel and the hover over the
  page stop while a menu, popover or Select is open. Not read.
- A first touchmove with no direction is neither cancelled nor judged. Whether iOS commits
  to a pan on it is unread.
- atlas between 480 and 767 px, where atlas shows its bottom drawer and glass does not hold.

## The answer

Every surface that leaks is a non-modal one, and nothing holds the page under a non-modal
surface. The modal ones (Dialog, a modal Sheet, the Command palette, a detented Sheet) hold
it through glass's one root lock, `overflow: hidden` on `<html>`, taken by the modal scrim.
The non-modal ones were left without any hold when reka's body lock was switched off (U/B7
D-2: a lock on `body` under a root whose overflow is not `visible` makes `body` the scroller
and drops every sticky element): `SelectContent` passes `bodyLock: false`, `DropdownMenu`
and `Popover` default to `modal: false`, and a `modal={false}` Sheet renders no scrim. In its
place the plates rely on `overscroll-behavior: contain` on their scroller, and that property
does nothing in WebKit on a box whose content fits (webkit.org/b/243452, open since 2022;
Chromium acted the same way until 144). What the readings show: the filter drawer moves the
page by touch in Chromium (CDP touch) and by wheel in Playwright WebKit; the short Select
sheet, menu and popover move it only by wheel in Playwright WebKit (`isMobile: false`, a
mouse input), and Chromium 149 holds them by touch. No reading here is a touch swipe in
WebKit. That those three move the page on an iPhone is the owner's report and the WebKit
rule, not a reading. A plate that has no contained scroller at all (the non-modal drawer's
foot and body) leaks in both engines read (Chromium by touch, WebKit by wheel).

The root lock that cured D-2's sticky fault already exists (`_shared/overlay/root-scroll-lock.ts`)
but was given only to the modal scrim and ExpandableContainer. Round 1's cure
(`cure-round1.patch`, superseded by the second round's `cure.patch`) gave it to every
surface that covers the page: below 30rem (glass's sheet width, `useSheetWidth`) an open
overlay holds the page through the root lock, unless it is modal and so already holds it.
One module changes (`sheet-width.ts`, five lines of code); Popover, Sheet and Dialog call it,
as Select and DropdownMenu already do. It is CSS doing the holding (`overflow: hidden` on the
root, which the CSS Overflow spec says the UA must not let the user scroll), the page keeps
its position, the root's `scrollbar-gutter: stable` keeps the layout still, and the hold ends
at the close so the page is live while the surface leaves.

## How it was read

(Round 1 and the second round. The third round's trees and readings are under "What the
third round changed", above.)

Two plain directories under `.claude/worktrees/` (`git archive`, not worktrees), node_modules
linked from the main checkout: `phone-scroll` (the tip as it is) and `phone-scroll-cure` (the
same with `cure.patch`). Each built its demo with the phone-scroll page added under
`demo/__phone/` (`harness/build-tree.sh`), served by `vite preview` under the guard on 5361
and 5362. The page (`harness/app/Page.vue`) is one surface per load over a page 5,000 px tall,
parked at scrollY 996 so the page can move either way. Every cell: 390x844, device scale 3,
`hasTouch`, an iPhone user agent (Playwright's iPhone 13 string), one browser per run and a
new context per cell.

Per cell (`harness/probe.mjs`): the page's scrollY and scrolling element before the open, the
open by `touchscreen.tap` on the trigger, the reading after it, then swipes of 220 px (finger
down from the upper quarter of the box, then finger up from its lower quarter) on the plate
where nothing scrolls (where the surface has such a part) and on its list, each read at 60%
of the finger's travel ("during") and 800 ms after the lift ("after"), with the list's own
scrollTop, then the close by touch (a row, the ✕, or a tap outside) and the reading after it.
Rows: Select 4 and 40, the same Select in a `GlassDock` at the foot, `CommandDialog` 4 and 40,
a bottom modal `SheetContent` with `scroll` (3 and 40 filters), atlas's filter drawer exactly
as atlas mounts it (`FilterPanel.vue`: right side, `:modal="false"`, its own `overflow-y: auto`
body), a detented bottom Sheet (40 rows), a `DialogContent scroll` (2 and 40 paragraphs), a
Popover (2 and 30 lines) and a DropdownMenu (4 and 40). Two controls: the bare page (the touch
drives a real scroll) and a fixed box that is a scroll container with no overflow and
`overscroll-behavior: contain` (the engine's rule).

The lanes, and what each can and cannot show:

- **Chromium** (Playwright Chromium 149.0.7827.55, headless shell, `isMobile`): swipes are CDP
  `Input.dispatchTouchEvent` sequences, real touch input the compositor scrolls with. The bare
  page moves about 300 px per swipe. Chromium 149 honours `overscroll-behavior` on a box that
  fits (since 144), so this lane shows only the leaks that are not about that rule.
- **WebKit, wheel** (Playwright WebKit 26.5, `isMobile: false`, because mobile WebKit refuses
  `mouse.wheel`): the swipe is five wheel steps over the same point. Not touch: WebKit's own
  scrolling tree deciding where a scroll lands, which is where the fitting-box rule lives.
  The engine control proves the lane: the fixed `contain` box that fits passes the scroll to
  the page (-155 / +220).
- **WebKit, tap** (Playwright WebKit 26.5, `isMobile`): Playwright WebKit has no touch-move
  input (its protocol has `Input.dispatchTapEvent` only, and a script-made `Touch` is an
  illegal constructor), so this lane drives no swipe. It reads the page and the root through
  open and close by tap: whether the page jumps, and the root's computed `overflow-y` while
  open. That is a state read, not a held swipe.

Not one reading here is iOS Safari. Playwright WebKit is not Safari; what iOS does is cited
from WebKit's source and bug tracker below, and the owner's iPhone reads the cure.

## Readings on the plain tree

Page scroll change, "during / after", for each swipe; `v` finger down, `^` finger up;
`[list +n]` is the list's own scroll. For every surface, every open and every close left the
page where it was (0 px) in every lane.

| Surface | Chromium 149, touch | WebKit 26.5, wheel | WebKit 26.5, tap: root `overflow-y` while open (a state read) |
|---|---|---|---|
| bare page (control) | v -126/-292, ^ +127/+311 | v -220, ^ +220 | n/a |
| fixed `contain` box that fits (control) | 0 / 0 | **v -155, ^ +220** | n/a |
| Select, 4 (fits) | list 0 / 0 | **list v -120, ^ +220** | visible |
| Select, 40 | list 0 / 0, list scrolls +289 | list 0, list scrolls +220 | visible |
| Select in a GlassDock, 4 | list 0 / 0 | **list v -120, ^ +220** | visible |
| Select in a GlassDock, 40 | list 0 / 0, list scrolls +305 | list 0, list scrolls +220 | visible |
| CommandDialog, 4 and 40 | plate 0, list 0; list scrolls +304 | plate 0, list 0 | hidden (root lock) |
| bottom modal Sheet, 3 and 40 | plate 0, list 0; list scrolls +270 | plate 0, list 0 | hidden (root lock) |
| non-modal right drawer (atlas), 3 | **plate v -2/-15, ^ +109/+321; list v -111/-277, ^ +111/+311** | **plate v -30, ^ +220; list v -220, ^ +220** | visible |
| non-modal right drawer (atlas), 40 | **plate v -2/-18, ^ +126/+298; list v -110/-279**, ^ 0 (list +292) | **plate v -30, ^ +220; list v -220**, ^ 0 (list +220) | visible |
| detented Sheet, 40 | plate 0, list 0; list scrolls +205 | plate 0, list 0 | hidden (root lock) |
| Dialog, 2 and 40 | 0; list scrolls +205 | 0 | hidden (root lock) |
| Popover, 2 (fits) | 0 / 0 | **v -220, ^ +220** | visible |
| Popover, 30 | 0; list scrolls +268 | 0; list scrolls +220 | visible |
| DropdownMenu, 4 (fits) | 0 / 0 | **v -220, ^ +220** | visible |
| DropdownMenu, 40 | 0; list scrolls +323 | 0; list scrolls +220 | visible |

The drawer's "plate" swipe is on its foot, the only plate point swiped (its title was not).
The finger-down swipe there starts at y 806 and is clamped at 836, so it travels 30 px, not
220, and `plate v -2/-15` (Chromium) and `-30` (WebKit) understate it.

The scrolling element is `<html>` in every cell. The full tables are `harness/data/*.json`;
`python3 harness/summarize.py` prints them.

What the plain tree says: in Chromium 149 by touch only the non-modal drawer moves the page,
by every route (its plate and its list, both directions, about 300 px a swipe). In WebKit by
wheel every non-modal surface whose content fits moves the page as well: the Select sheet
alone and in a dock, the Popover and the DropdownMenu, by the full wheel travel. A long list scrolls itself and
holds the page at its ends in both engines, because there the box overflows and `contain`
acts. The modal surfaces hold the page in both engines through the root lock.

## The cause, per surface (file and line on `108fd6051`)

### What the engines do

- **`overscroll-behavior` on a box with no scrollable overflow.** The spec and MDN say a
  scroll container that has no scrollable overflow is always at its boundary, so `contain`
  on it stops scroll chaining ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior)).
  Browser-compat-data records the engines: Chrome 63 to 143 and Firefox 59 to 149 "partial:
  the property has no effect on scroll containers that have no scrollable overflow"; Chrome
  144 and Firefox 150 fixed it; **Safari 16 onward, including iOS, is still partial**
  ([webkit.org/b/243452](https://bugs.webkit.org/show_bug.cgi?id=243452), NEW, last touched
  2026-11-04; Simon Fraser, 2024, proposes putting non-scrollable boxes with `contain` in the
  scrolling tree). The WebKit wheel lane's control reproduces it.
  On iOS a box that does not overflow gets no scroll view, so the swipe goes to the page's:
  WebKit composites an overflow box for scrolling only when it has scrollable overflow
  (`RenderLayerScrollableArea::computeHasCompositedScrollableOverflow`,
  `canUseCompositedScrolling() && (hasScrollableHorizontalOverflow() ||
  hasScrollableVerticalOverflow())`, read by
  `RenderLayerCompositor::requiresCompositingForOverflowScrolling`; WebKit `main` at
  `717884ab0`, 2026-11-24). Source, not a device reading.
- **`touch-action` on a plate cannot reach its list.** WebKit computes the used touch action
  as the intersection from the touched element up to the nearest box with a default touch
  behaviour, and resets it at any element whose overflow is `auto` or `scroll`, whether or
  not it overflows (`Source/WebCore/style/StyleAdjuster.cpp`, `computeUsedTouchAction`:
  `hasDefaultTouchBehavior = isUserScrollableOverflow(overflowX) || isUserScrollableOverflow(overflowY)`).
  Chromium's `StyleAdjuster::AdjustEffectiveTouchAction` gives panning back to a scroll
  container the same way (from its source comment; not re-read for this record). So `touch-action: none` on a plate stops a swipe begun on its chrome, but a
  swipe on a list that fits still pans, and with nothing to scroll it goes to the page.
- **`overflow: hidden` on the root and touch on iOS.** The CSS Overflow spec says the UA must
  not allow the user to scroll a `hidden` box "by direct intervention of the user, such as
  dragging on a touch screen". iOS Safari long ignored it on the root
  ([b/153852](https://bugs.webkit.org/show_bug.cgi?id=153852)), and until Safari 26.4 it still
  let the page scroll once Safari's toolbar had collapsed
  ([b/240859](https://bugs.webkit.org/show_bug.cgi?id=240859), resolved by a switch in Safari,
  not WebKit). The Safari 26.4 release notes, Browser, Resolved Issues: "Fixed Safari gesture
  support to prevent pages that should not be able to scroll, such as with explicit
  `overflow: hidden`, from unexpectedly scrolling. (163660111)". The switch is a WebKit
  preference: in `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` keeps the page's
  pan on for a collapsed toolbar (`scrollingNeededToRevealUI`) only when
  `automaticallyForceEnableScrollingIfNeededToRevealUI` is set (WebKit `main` at
  `717884ab0`). The same function turns the pan off whenever the main frame cannot scroll:
  `allowedTouchTypes = scrollingEnabled ? … : @[ ]`, with `scrollingEnabled` =
  `hasScrollableOrZoomedMainFrame() || hasDockedInputView || isZoomed ||
  scrollingNeededToRevealUI`, and a root at `overflow: hidden` gives the main frame no
  scrollbars (`LocalFrameView`'s scrollbar modes are `AlwaysOff` unless the page is scaled
  or has a header or footer), so `canHaveScrollbars()` is false. With the keyboard up (a
  docked input view) or the page zoomed, the pan stays on. Two cases are still open:
  [b/317941](https://bugs.webkit.org/show_bug.cgi?id=317941) (2026-06-26), a swipe begun
  within about 100 to 200 ms of the overlay opening, the finger never lifted, can still move
  the page; and [b/299084](https://bugs.webkit.org/show_bug.cgi?id=299084) ("REGRESSION
  (Safari 26): Overflow hidden on body/html no longer works", iOS 26, NEW, last changed
  2025-11-24), which Simon Fraser kept open after 26.1 ("there are still plenty of bugs
  here"). Chromium honours the root's `hidden` for touch.
- **reka's own lock on iOS.** `useBodyScrollLock` writes `overflow: hidden` on `body` and, on
  a user agent that names an iPhone or iPad, also cancels every `touchmove` on the document
  that is not inside an element that overflows
  (`node_modules/reka-ui/dist/shared/useBodyScrollLock.js:51`). Glass took neither half for
  its modals: `ModalScrim` is reka's overlay "less one line" and holds the page through the
  root lock instead (`src/components/dialog/ModalScrim.vue:6-20`).

### The Select's phone sheet, alone and in a dock

`src/components/select/SelectContent.vue:74-82`: `bodyLock: false`, with the comment that the
viewport "holds its own scroll and contains overscroll, so the page behind it does not move".
The page has no hold. The plate (`[data-slot="select-content"]`) is `overflow: hidden` with
`overscroll-behavior: auto` (`src/styles/glass/overlay-plate.css:356`); the viewport inside is
reka's `overflow: hidden auto` (`reka-ui/dist/Select/SelectViewport.js:73`) with
`overscroll-behavior: contain` (`overlay-plate.css:371`). A list that fits has no scrollable
overflow, so in WebKit (and on iOS, and in Chromium before 144) `contain` does nothing and the
swipe scrolls the page: WebKit wheel -120 / +220 at 4 rows, alone and in the dock. At 40 rows
the viewport overflows, scrolls, and holds the page at its ends. This is O-348 (2), and why
atlas saw it in its Chromium on 2026-11-15 and our Chromium 149 does not by touch.

### The Command palette

`CommandDialog` is a modal `Dialog` (`src/components/command/CommandDialog.vue:67`), so
`ModalOverlay` renders (`src/components/dialog/ModalOverlay.vue:70`, `v-if="root.modal.value"`)
and `ModalScrim` takes the root lock (`ModalScrim.vue:20`). The page holds in both engines. Its
list (`.command__list`, `src/components/command/styles.css:79-90`) has no `overscroll-behavior`
of its own, which does not matter while the root is held. On iOS the hold rests on Safari
honouring the root's `hidden`: 26.4 on, not before once the toolbar has collapsed, and not
while the keyboard is up or the page is zoomed (the third round of the cure, item 3).

### A bottom Sheet with a list (modal)

`SheetContent` renders the same `ModalOverlay` (`src/components/sheet/SheetContent.vue:363`),
so the root lock holds. The `scroll` region is `overflow-y: auto` with no `overscroll-behavior`
(`src/components/sheet/styles.css:129-133`); held by the root. Same iOS note as the palette.

### The filter drawer (a non-modal Sheet)

atlas mounts its filter drawer as `<Dialog :modal="false"><SheetContent side="right">` with its
own `overflow-y: auto` body (`~/Programming/atlas/src/filter/ui/FilterPanel.vue:219`, `:314-319`). At 390 the drawer is
292 px wide, from x 98 to the right edge.
`ModalOverlay` renders only for a modal root (`ModalOverlay.vue:70`), so a non-modal sheet
takes no lock at all. The plate is `overflow: visible` (not a scroll container), and the
consumer's body has `overscroll-behavior: auto`. Every swipe read moved the page, in Chromium
by touch and in WebKit by wheel: on the foot (the one plate point swiped) because nothing on
the way is a scroll container, on the body at its ends because nothing contains it, and on a
short body because it cannot scroll. This is the owner's "the filter drawer scrolls the
entire screen".

### A Sheet with detents

Modal by default, so the root lock holds. The detented body is `overflow-y: auto;
overscroll-behavior: contain` (`sheet/styles.css:196-198`), and the grip and header are
`touch-action: none` (`sheet/styles.css:107-112`) because they carry the drag. Held in both
engines.

### A Dialog with a long body

Modal, root lock (`ModalScrim.vue:20`); `scroll` makes the plate itself the scroller
(`src/components/dialog/DialogContent.vue:218`). Held in both engines.

### The Popover

`Popover` is non-modal by default (`src/components/popover/Popover.vue:62`), so reka's lock
(`PopoverContentModal`) never runs. The panel is `.glass-overlay-plate[data-reveal="overlay"]`:
`overflow-y: auto; overscroll-behavior: contain` (`overlay-plate.css:93-99`). Held in Chromium
149 by touch; in WebKit by wheel a panel that fits moves the page by the whole wheel travel
(-220 / +220).

### The DropdownMenu

Non-modal by default for the D-2 reason (`src/components/menu/DropdownMenu.vue:30-36`), so
reka's menu lock (`MenuContentImpl` takes `useBodyScrollLock` only when modal) never runs. Same
plate as the popover; same reading: held in Chromium 149 by touch, -220 / +220 in WebKit by
wheel when it fits.
A dock's menu at sheet width wears the firm plate (`DropdownMenuContent.vue:86-89`) on the same
plate rules, so it should leak the same way; it was not read separately.

## The cure (round 1, superseded)

The second round's rule and patch (top of this record) replace this section's. What follows
is round 1's, kept as read; VERIFY.md judged it.

**Rule:** below 30rem an open glass overlay holds the page through the one root lock, unless
it is modal and already holds it.

`cure-round1.patch` (applies with `patch -p1` to `release/11.1.1` at `108fd6051`, and so at
`4f1fa667e`, the tip when this record closed, whose two later commits touch no `src`; not
committed anywhere):

- `src/components/_shared/overlay/sheet-width.ts`: `useSheetWidth(open, modal = () => false)`
  takes `useRootScrollLock(() => open() && sheet.value && !modal())`. The module already
  reads the sheet width for every overlay that has a sheet form; its comment now says why a
  surface that covers the page holds the page and why `contain` cannot.
- `PopoverContent.vue`, `SheetContent.vue`, `DialogContent.vue`: one call each, passing the
  surface's open state and its `modal`. `DropdownMenuContent.vue` passes its root's `modal`
  to the call it already makes. `SelectContent.vue` already calls it (no modal); its comment
  and `DropdownMenu.vue`'s are corrected, since both said the page stays put without a hold.

Why this and not the others:

- **`overscroll-behavior: contain` on every plate** would hold in Chromium 144+ and Firefox
  150+ and nowhere in Safari for a box that fits (b/243452). It fails the owner's phone.
- **`touch-action: none` on the plate** stops a swipe on the chrome only; WebKit and Chromium
  give panning back inside any `overflow: auto` box, so a list that fits still leaks, and it
  would take the pan from sliders and scrollers inside the plate with it.
- **A `touchmove` trap** (reka's iOS half, or atlas's suggestion of a guard on the plate)
  holds on every iOS version, but it is script where CSS holds, and a non-passive document
  listener makes every touch scroll on the page wait on the main thread while it is attached.
- **`position: fixed` on `body`** loses the scroll position and jumps the page; not used.
- **A `:root:has(open plate)` rule** would be one CSS rule with no call sites, but as a layered
  rule it loses to a consumer's unlayered `html { overflow-y: … }`, it would need a layered
  `!important` that the reduced-motion ruling (O-350) has just retired, and it would be a
  second authority beside the counted root lock that the modals already take.
- **The root lock** is the lock glass already wrote for exactly this (D-2's sticky fault does
  not apply to it: the root's value propagates to the viewport, which stays the one scroller),
  counted so surfaces that close out of order restore the right value, with the root's
  `scrollbar-gutter: stable` (`src/styles/utilities/base-misc.css:206-208`) keeping the layout
  still.

What changes for a consumer: at sheet width the page behind an open non-modal surface does
not scroll, by a swipe on the surface or on the page, until the surface closes. That includes
atlas's live-behind filter drawer on a phone (at 30rem and up it stays live, as atlas built
it). The hold ends at the logical close, so a press or swipe on the page during a surface's
exit reaches the page, as 11.1.1 made it for presses.

What it rests on in Safari: iOS 26.4 or later (the Safari switch above), except while the
keyboard is up or the page is zoomed, when iOS turns the page's pan back on whatever the
root's `overflow` (corrected in the third round of the cure, item 3). On iOS 16.4 to 26.3,
glass's floor (`vite.targets.ts`), the root's `hidden` does not stop a swipe once the toolbar
has collapsed (b/240859), so this cure, like today's modal lock, does not hold there; reka's
`touchmove` half is the only thing that would. That is a support-floor question for the
owner, not part of this cure. And b/317941's window (a swipe begun within about 200 ms of the
open without lifting) and b/299084 (iOS 26's root `hidden` regressions, still open) are
Safari's.

## The witnesses of round 1: plain (RED) against round 1's cure (GREEN)

| Surface | Chromium 149, touch: plain → cured | WebKit 26.5, wheel: plain → cured | WebKit 26.5, tap: root `overflow-y` while open is `hidden`, plain → cured (a state read) |
|---|---|---|---|
| Select, 4 | 0 → 0 (Chromium 149's `contain` acts on a box that fits) | **RED -120/+220** → 0 | no → **yes** |
| Select, 40 | 0 → 0; list scrolls +289 → +304 | 0 → 0; list +220 → +220 | no → **yes** |
| Select in a dock, 4 | 0 → 0 | **RED -120/+220** → 0 | no → **yes** |
| Select in a dock, 40 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |
| CommandDialog, 4 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| bottom modal Sheet, 3 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| non-modal drawer, 3 | **RED ~±300 on plate and list** → 0 | **RED -30/+220, -220/+220** → 0 | no → **yes** |
| non-modal drawer, 40 | **RED** → 0; list scrolls +292 → +302 | **RED** → 0; list +220 → +220 | no → **yes** |
| detented Sheet, 40 | 0 → 0 | 0 → 0 | yes → yes |
| Dialog, 2 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| Popover, 2 | 0 → 0 | **RED -220/+220** → 0 | no → **yes** |
| Popover, 30 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |
| DropdownMenu, 4 | 0 → 0 | **RED -220/+220** → 0 | no → **yes** |
| DropdownMenu, 40 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |

In the cured tree every list that overflows still scrolls by the swipe, the page never moves
during or after a swipe, no open or close moves the page in any lane, and the root is back to
`visible` after every close that closed. The four cured cells whose root stays `hidden` after
the close are the Popover's in WebKit (2 and 30 lines, in the wheel lane and the tap lane),
where the closing tap (on the page beside it) did not close it (For INBOUND, cured in the
second round): the hold lasted exactly as long as the surface stayed open.

The engine controls are unchanged by the cure, as they must be: the bare page scrolls about
300 px a swipe in Chromium and 220 in WebKit wheel, and the fitting `contain` box passes the
scroll in WebKit and holds it in Chromium 149.

`vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured tree. The overlay unit tests on
the cured tree (`tests/components/{dialog,menu,command,select,sheet,expandable-container}` and
the Select, Popover and Command contracts; vitest, 2 workers): 27 of 28 files and 181 of 182
tests pass. The one failure is the harness, not the patch: `dialog-dismiss.test.ts` forbids a
dismiss intent anywhere under `demo/`, and the phone-scroll page mounts atlas's drawer with
atlas's own `@interact-outside.prevent` (`harness/logs/vitest-cure.log`).

## Cuts at 390 by touch (11.1.1's own scope)

Read on the plain tree (`harness/cuts.mjs`): for each surface and each way of closing it, a
new context, the open by tap and the close by the route, with every animation frame from the
tap to 1.3 s after the close recording the plate's presence, its effective opacity (its own
and every ancestor's computed opacity multiplied), its box, its share on screen, its
`clip-path` and the scrim's opacity. The entrance cuts if the first frame that shows the plate
already equals the settled frame (opacity at least 0.6, the same box within 4 px, the same
share on screen, the same clip); the exit cuts if a frame that shows the plate at 0.3 or more
and 20% or more on screen is followed within 40 ms by one that does not show it; a move of
more than 120 px in one frame while showing is a jump. Routes: a row (Select, dock Select,
Command, DropdownMenu), a tap outside (Select, dock Select, Popover, DropdownMenu), a tap on
the scrim (Command, Sheet, detented Sheet, Dialog), the ✕ (Sheet, drawer, detented Sheet,
Dialog), a second tap on the trigger (Select, Popover), Escape (every surface), and a drag
down on the grip (detented Sheet, Chromium only).

**Chromium 149: no plate cut by any route.** 28 cells, 0 plate cuts, 0 jumps, at most 1
dropped frame in a close. The rule above judged the plate only; the detented Sheet's scrim
cuts (below, and VERIFY B3). Every entrance tweens (the Select and menus grow by their clip from a strip, the
Popover and Dialog fade in from 0, the Sheet slides), and every exit ends with the plate
under 0.06 opacity or within 2.5% of the screen before it goes: the Select sheet (alone and in
the dock) slides down and fades over 210 to 225 ms, the DropdownMenu fades over 210 to 225 ms,
the Command palette and the Dialog over 210 to 240 ms, the Popover over 250 to 260 ms, the
bottom Sheet slides past the foot in 255 to 265 ms, the drawer past the side in 270 to 300 ms,
the detented Sheet in about 360 ms (930 ms when dragged down, carrying on from the finger).

An earlier pass on `a5452a1a3`, under a load of 35 to 48, read three "jumps" on the detented
Sheet's close (126 to 200 px in one frame); each spanned a dropped frame (25 to 50 ms between
frames), so they are the spring losing frames on a busy machine (O-349 (1), O-350 (2)), not a
frame with no tween, and the rerun on `108fd6051` at a lower load has none.

**Playwright WebKit 26.5 (`isMobile`, taps): no plate cut by any route that closed the
surface.**
27 cells (the drag needs a touch move WebKit cannot drive), 0 cuts, 0 jumps, 0 dropped
frames, about 60 frames a second. Entrances tween as in Chromium (the menus' clip opens from
a strip, the Popover and Dialog start at 0.08 to 0.17 opacity, the sheets slide in), and every
exit that ran ends under 0.08 opacity or within 7% of the screen: the Select sheet 207 to 217
ms, the DropdownMenu about 225 ms, the Command palette and the Dialog 190 to 200 ms, the
Popover about 245 ms, the bottom Sheet 258 to 270 ms, the drawer 255 to 271 ms, the detented
Sheet 357 to 368 ms.

**But in WebKit a tap on the page or on the scrim closes nothing.** Every route that is a tap
on an element that is not itself a control left the surface open for the whole 1.3 s:
the tap outside a Select, a dock Select, a DropdownMenu and a Popover, the tap on the scrim
of the Command palette, a Sheet, a detented Sheet and a Dialog, and a second tap on an open
Select's trigger. Taps on a row, the ✕ and a Popover's trigger, and Escape, all close. In
Chromium every one of these routes closes. This is not a cut, but it is the other half of
"buggy on mobile", and it meets the cure (below, For INBOUND).

Round 1 said the list of cuts for 11.1.1 was empty on `108fd6051`. It was not: its own frames
show the detented Sheet's scrim going from absent to 0.28 in one frame on the open (Chromium
`(8, none) → (16, 0.28)`; WebKit's first scrim frame 0.28) and holding 0.28 until it leaves
in one frame on the close (to 696 ms in Chromium, 686 ms in WebKit), from
`scrimDetentOpacity`'s 0.28 floor (VERIFY B3). The second round cures it and re-reads every
cut with the scrim judged.

## For INBOUND (outside this record's question)

- **In WebKit a tap outside a surface, or on its scrim, does not close it.** (Cured in the
  second round, above: the outside layer and the scrim listen for click, and the scrim no
  longer prevents a touch's `pointerdown`.) Playwright WebKit
  26.5, by tap at 390, both trees: the Select (alone and in a dock), the DropdownMenu and the
  Popover stay open after a tap on the page beside them, and the Command palette, the Sheet,
  the detented Sheet and the Dialog stay open after a tap on their scrim; a second tap on an
  open Select's trigger does not close it either. Chromium closes on every one. reka's
  outside-press handler, for a touch pointer, does not act on the `pointerdown`: it waits for
  a `click` on the document (`reka-ui/dist/DismissableLayer/utils.js:40-56`), and WebKit's tap
  sends no `click` to a target that is not clickable or whose `pointerdown` was prevented
  (the second round's table above), which is the rule Apple's Safari Web Content Guide
  states for a nonclickable element. If the iPhone agrees, a phone reader
  cannot close any glass overlay by tapping away from it, and with this cure a Popover (which
  has no ✕ and no row) holds the page until its trigger is tapped again. The 11.1.2 build reads
  it on the iPhone first, with the cure, and cures it in the same release if it holds there.
- **A modal DropdownMenu or Popover still runs reka's body lock**, the D-2 fault (`body`
  becomes the scroller under a root whose overflow is not `visible`). Modal is opt-in for
  both, so the cure leaves it; the same root lock would serve them.

## What was not run

- **No iPhone and no Safari.** Every reading is Playwright Chromium 149 or Playwright WebKit
  26.5 on macOS. What iOS Safari does is cited (b/243452, b/153852, b/240859, b/317941, the
  Safari 26.4 release note, `StyleAdjuster.cpp`), not measured. The owner's iPhone reads the
  cure, per O-419: open each surface, swipe on it and beside it, close it.
- **No touch swipe in WebKit.** Playwright WebKit can tap but cannot move a finger, and a
  script-made `Touch` is refused, so the WebKit swipes are wheel scrolls (WebKit's own
  scrolling tree, `isMobile: false`) and the WebKit touch lane reads only the hold and the
  page through open and close. iOS's touch path (UIScrollView chaining, rubber-banding,
  momentum after a fling, the toolbar collapsing) is not reproduced by either.
- **No Chromium with the pre-144 rule.** A lane launched with
  `--disable-features=OverscrollBehaviorRespectedOnAllScrollContainers` (and the same name
  under `--disable-blink-features`) still contained the fitting box, so the switch did not
  take and the lane was dropped (`harness/data/try-oldrule.json`). The WebKit wheel lane reads
  the same rule in WebKit itself.
- **iOS 16.4 to 26.3 with the toolbar collapsed**, where the root's `hidden` does not stop a
  swipe (b/240859): neither this cure nor today's modal lock holds there. Only a `touchmove`
  cancel would, and it is not in the patch (see the owner's question below).
- **Wider than 30rem.** An anchored, non-modal plate that fits (a Popover, a DropdownMenu, a
  Select's anchored form) still hands a wheel or a swipe to the page in WebKit at 30rem and
  up, on an iPad included; it moves with its anchor there. Out of this record's phone scope.
- **The on-screen keyboard** (the visual viewport smaller than the layout viewport, b/240860)
  and a consumer whose page scrolls inside its own element rather than the root: not read.
  A portalled `position: fixed` plate chains only to the root scroller, so an inner page
  scroller is not reached by a swipe on a plate; not measured.
- **The release battery** was not run on the patched tree, only `vue-tsc` over
  `tsconfig.src.json` and the overlay unit tests (above); the patch adds no test of its own
  (the 11.1.2 build writes its witness from these cells).
- **Light theme only, no reduced motion, no dark**, one viewport (390x844); 360 not read.

## The owner's question

On iOS 16.4 to 26.3 (glass's stated floor), Safari lets a swipe scroll a page whose root is
`overflow: hidden` once its toolbar has collapsed (b/240859; on iOS 26, b/299084 is still
open). Today's modal lock and this cure both rest
on the root's `hidden`, so neither holds there; reka's lock held it with a `touchmove` cancel
on the document, which glass removed when it moved the lock to the root. Default: the hold
stays CSS alone and holds on Safari 26.4 and later (and every Chromium), except while the
keyboard is up or the page is zoomed, when WebKit turns the page's pan back on (the third
round of the cure, item 3, corrects this sentence, which said it held without that
exception); the older Safaris keep today's behaviour. The alternative is a `touchmove` cancel, attached only while the root
lock is held and only on a user agent that needs it. (The patches are not CSS alone: the
detented Sheet's hand-off in `detents.patch` adds a non-passive `touchmove` listener on the
sheet, and in `cure.patch` the outside layer and the scrim listen for click and the scrim
prevents its `mousedown`. The hold is CSS alone.)

## Running it again

The fourth round: two trees as the third round's, `ps4-plain` and `ps4-cure` (the latter
with all three patches), built by `build-tree.sh`. `batch-r4-chromium.sh` and
`batch-r4-webkit.sh` (under `guarded --exclusive webkit`) start both `vite preview` servers
inside the batch on 5361 and 5362 (`serve-pair.sh`), stop them by PID on exit, and write
`data/r4/`; `vitest-r4.sh` runs the unit suites; `make-patches.sh <plain> <cure> <dir>` now
cuts three patches. `nested.mjs` takes two more parts, `scrim` and `nopan`, and reads paint
in the nested cells. Both servers ran inside each batch and were stopped by PID when it
exited. The permission system refused the removal of both trees when the fourth round
closed, so `.claude/worktrees/ps4-plain` and `ps4-cure` are still there: plain directories
that git ignores, each with a link to the main checkout's `node_modules`, which `rm -rf`
removes without following. The third round's verifiers' trees (`vr3code-plain`,
`vr3code-cure`, `vr3code-app`) were left as they were.

The third round: `build-tree.sh` builds `.claude/worktrees/ps3-plain` (a `git archive` of
`release/11.1.1` at `ca61ce5b6`, less `docs/`, `tests/docs/` and `tests-visual/`) and
`ps3-cure` (the same with `scrim.patch` and `cure.patch`); `serve.sh` serves them on 5361
and 5362; `batch-r3-chromium.sh` and `batch-r3-webkit.sh` (under `guarded --exclusive
webkit`) write `data/r3/`; `vitest-r3.sh` runs the unit suites; `make-patches.sh <plain>
<cure> <dir>` cuts the two patches from the trees. `nested.mjs <engine> <port> <out>
[parts]` reads the nested, Select-in-Dialog, chip-row and mouse cells. The two trees were
deleted when the third round closed, and both servers were stopped by PID. The verifiers'
trees (`psv-plain`, `psv-cure`, `psv-logs`) were left as they were.

The rounds before: `harness/` holds everything. `build-tree.sh <tree>` adds the page under
`demo/__phone/` and builds the demo; `serve.sh <tree> <port>` serves it (under the guard,
`--light`, an explicit `--timeout`, stopped by the guard's PID); `run-lane.sh <lane>`
probes 5361 (plain) then 5362 (cured) into `data/r2/`; `cuts.mjs <chromium|webkit> <port>
<out> [surfaces]` reads the cuts; `follow.mjs <port> <out>` reads the detented list
(Chromium only); `tapclick.mjs <engine> <out>` reads which tapped elements get a click;
`summarize.py --dir data/r2` prints the tables and `framesof.py` the frames of one cut
cell. `batch-chromium.sh`, `chromium-r2b.sh`, `batch-webkit.sh` and `vitest-r2.sh` are the
second round's runs, one at a time (they share the lock directory `logs/r2/.seat`); lanes
that start WebKit run under `guarded --exclusive webkit`. Round 1's data stays in
`data/*.json`.

The two trees are rebuilt with `git archive` into `.claude/worktrees/phone-scroll` (of
`108fd6051`, `harness/BASE-SHA.txt`) and `.claude/worktrees/phone-scroll-cure` (of
`release/11.1.1` at `4f1fa667e`, then `patch -p1 < cure.patch`); the two commits' `src` are
the same. Each takes a link to the main checkout's `node_modules`. The permission system
refused `rm -rf` of both trees when the second round closed, as it did in round 1, so both
are still there (plain directories, not git worktrees; the link is removed with them, not
followed) for whoever holds the permission. Every server is stopped.
