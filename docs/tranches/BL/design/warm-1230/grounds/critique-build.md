## Round 1

31 December 2026, 01:24 by `date`. Critic: claude-opus-5-6. Read: `prototype.patch` of 23:56 on the 30th and the rows of 22:50, on release/11.5.0 at 4da7093f5.

**Verdict: holds after fixes.** At arm's length the constellation now reads as a constellation and the paper as ruled, warm paper, in light and in dark, at 1440 and 390. Four faults stand in the way, and each has a small cure.

How it was read: Chromium's headless shell in the GPU lane with Playwright's own mouse, by `tools/critic-look.mjs` (lanes look, lens, size, fault, mark, shift, more; a copy of my script, whose pictures now go to `shots/critic/`), 00:33 to 01:23. No WebKit: `git tag -l v11.4.2` printed nothing at 01:23. I did not run the bench, gate 20's mesh or the unit tests again; those figures are the build seat's.

### Must change

**1. A line to the pointer is drawn through the headline.** With the hand at 300, 500 on the demo's first screen, a line runs from the dot at the left edge through the foot of "gets" and stops in mid-air (`shots/critic/mark-light.png` and `mark-dark.png`, top frame). `laidField.ts:228` clips with the even-odd rule. The heading and the line under it each have 24 px of room, so their boxes overlap, and where two overlap the rule lets ink back in. `PROTOTYPE.md`, gate 21, says none is drawn in a marked word's room; no gate or unit test has two marks near each other. `GridPaper.vue:83` and `:188` use the same rule with no room, so by reading the code a mark inside a mark brings the heavier line back under words.
Cure: cut each box out by itself (one clip a box), or join the boxes first, in all three places. Test two marks 16 px apart and one mark inside another.

**2. The answer lands away from the hand after the page moves without a scroll.** 100 px put in above the ground, the page at its top, the mouse still in the window: the hand stood at 600, 400, the bow was centred at 598, 499, and the field's three lines met 100 px below the hand (`shiftG.png`, `shiftF.png`; the hand is the middle of each). It lasts until a scroll, a resize or the mouse leaving the window. A section opening above does this, or an image arriving late. `hand.ts`, `place`, drops its box on those three events alone. The head reads the box each frame and does not have this fault. Row 7 caches the box the same way (`trees/snap/8`, `useConstellation.ts:522-524`), which I read and did not run. The README's "The colours are read ... when a hand arrives" is untrue for the same reason: a hand let go and answered again reads neither box nor colours.
Cure: read the box and the colours each time `watchHand` reports an arrival, and while a hand stays, when the ground or the document's body changes size. Gate it with a block put in above at scroll 0.

**3. A dot stands alone beside the headline.** At 1440 it is above "North" at 36 px, there and right of the last line at 64, and right of the last line at 96; at 390 it is above the heading at the right (`kinds.png`; `shots/final/proposed-field-1440-light.png`, `-390-light.png`). These dots had links and the marks removed them: `laidField.ts`, `mark`, hides a link that crosses a box and leaves its dot. Gate 1 counts links before the marks, so it cannot see this.
Cure: a dot whose every link is hidden by a mark fades with them. Count the dots left alone after the marks, on the demo page.

**4. Atlas's White theme has no answer.** `INBOUND-ATLAS.md` asked that a site can leave the paper out for one theme and that the demo show it. Neither `PROTOTYPE.md`, the README nor the demo speaks of it. I tried `[data-theme="white"] .grid-paper { display: none }`. It goes, and when the theme comes back with a hand on the page, a square of finished paper stands under the hand while the lines are still being ruled in beside it (`white.png`, 60 ms). The wait in `GridPaper.vue` (`turnedAt`) covers the mount and a turn only.
Cure: hold the lens while the entrance runs, however it was started; give the one-theme form in the README and on the demo; show that nothing runs while it is out.

### Should change

- **Rows 1, 4, 6, 7 and 8 must not go out without the later patch.** By themselves they still draw what the orchestrator called dust: links can hardly be seen, and dots stand on the letters of the heading (`rows-light.png`). Row 5 is safe alone.
- **At 110 % browser zoom most of the fine ruling goes soft.** It reads 1.016 to 1.071 off the paper where it is 1.083 at 100 %, in 32 inks against 6 to 8 at other scales (`z110.png`), and there is no bow. The owner's page says only "lines of two widths". Say that the fine lines fade. A square of whole device pixels nudged by a hair did not cure it: I tried it and it read 150 inks. 125 % is sharp.
- **"36 px" on the demo's own field is about 56 px**: `cornerFill` widens it to keep 256 nodes, so it looks nearly the same as 64. Take the choice away for that field or show the spacing drawn.
- A pointer line can lie almost on a link and look like one doubled line (`shots/final/proposed-both-1440-light.png`, under the hand). Leaving out a pointer line within about 8 degrees of a link at the same dot would end it.
- A place's dot size changes on each load when no `seed` is given; the light and dark pictures of one place differ. Take it from the place's key alone.
- Gate 10 is over in one case, both grounds under a hand on a still page: 0.69 ms against 0.5. The build seat says so. No late frame.

### The fourteen findings

| # | Now |
|---|---|
| 1 pale square | cured: a site's own green paper, a theme change under the hand, then a third paper; the lens agreed in all six frames at scale 1 |
| 2 faint paper | cured: 1.08 and 1.31 in light, 1.15 and 1.44 to 1.46 in dark, from my pixels |
| 3 dead to the cursor | cured at the five places I tried, the empty corners included; 1.5 s after the hand stopped each was as before. Fault 2 above is new |
| 4 links fall away | cured but for the dots the marks leave alone (fault 3) |
| 5 atlas's motion | goes by its default |
| 6 ink in the lens | cured at 1, 1.25 and 2: 1.081 in the bow, 1.081 to 1.083 outside. At scale 1 a bowed line is made of steps of one pixel; in eight held frames the bow travelled with the hand and nothing smeared. At 1.1 there is no bow |
| 7 the rows | wait for question 1, as they should |
| 8 cold paper | cured |
| 9 still at rest | goes by its default |
| 10 words crossed in a scroll | said in the README |
| 11 tremor | the build seat's gate 4; not read again |
| 12 cost | the most nodes is down to 256; one case over |
| 13 atlas's language | "More ink" is out of the demo; fault 4 is open |
| 14 the demo's controls | cured |

### Tried, and it held

- Every patch applies to a clean archive of 4da7093f5 with `git apply` and no fuzz, in order: six rows, `idle-1150`, `writes-1150`, `prototype.patch`; `src` then equals `trees/proto`. `alone/5-data-theme.patch` applies to the bare head.
- Reduce Motion: 0 pixels changed on the field's page after a hand went over it.
- A resize from 1440 to 1024 in steps: dots joined and left by a fade and the field stood whole 0.8 s later. In the step to 1024 old and new links crossed for a moment.

### Owed

WebKit, the simulator, an iPhone, and the dock over a ground (gate 15). `tools/wk-grounds.sh` has never run.

## Round 2

31 December 2026, 04:00 by `date`. Critic: claude-opus-5-6. Read: `prototype.patch` of 02:59 and the rows of 01:29, on release/11.5.0 at 4da7093f5, by `ready/`, which `diff -rq` finds the same as `trees/proto/demo-dist`.

**Verdict: holds after fixes.** The four faults of round 1 are cured. The constellation reads as one and the paper as ruled, warm paper at first glance, in light and in dark, at 1440 and 390, in Chromium and in WebKit. Three things stand in the way: words that move are not followed, a link runs through a label in WebKit's dark, and the owner is told things that are not so.

How it was read: `tools/critic-look2.mjs`, Chromium's headless shell in the GPU lane, 03:10 to 03:29. `git tag -l v11.4.2` printed the tag at 03:29, so the lanes look, bend, strip, push, zoom and theme were run once in Playwright's WebKit too, in one hold that ended before 04:00 (`gates/critic2-webkit.log`, pictures `wk-*`). Pictures are in `shots/critic2/`. I did not run the build seat's gates or unit tests again.

### Must change

**1. The room round marked words stays behind when the words move.** `clear.ts`, `onWords`, hears a mark, a word's own size and a scroll. A word that moves for another reason keeps its old room.

- 150 px opened above the heading of the last sheet, in the same section, whose size stays 792 px: three seconds later a dot stands on the second "e" of "sheet", links cross the line under it, a fifth line crosses both, and a hole in the paper marks where the heading was. A hand does not cure it; a scroll of 2 px does (`push-light.png`, `push-dark.png`; the same in WebKit, `wk-push-*`).
- A page whose words rise in by 24 px as it opens keeps the first frame's boxes. Three seconds later the fifth line is under part of the quiet line, which reads 3.80 to 1 over it in light, under the 4.5 the README and `OWNER-READ.md` give (`enter-light-24.png`; the same number at 16 px; 5.09 in dark). The larger the rise, the more of it: at 40 px, 189 pixels of the demo's quiet line.
- The demo's own heading made smaller, as a web font arriving can do: 98 pixels of the fifth line in the quiet line below it, where there were 7 fainter ones.

An entrance, an opening section or a late image does this on a page the owner reads. Cure to try: watch the size of each marked word's parent as well as the word, and read the boxes again when an animation or a transition that carries a marked word ends, when a hand arrives, and when the body changes size. Gate it with the three cases above, with no scroll and no hand.

**2. In WebKit's dark a link and a dot are drawn through "Its own field".** The first screen at 390: the tabs' track is see-through there, and the link runs across the label (`wk-phone-dark.png`, left). Chromium blurs it away (`phone-dark.png`). Whether Safari on a phone blurs it I cannot say; Playwright's build does not. Mark the row of tabs with `v-ground-clear`, and say in the README that a control with a see-through track is marked like a bare word.

**3. The owner is told things that are not so.**

- The demo's middle tab says "11.5.0" (`demo/Demo.vue:14`). It shows five rows that wait for his answer and that `rows/ROWS.md` says must not go out alone. 11.5.0 will look like "Today" here. Name it for what it is, or take it out.
- `OWNER-READ.md` was corrected for the zoom and still describes the fold everywhere else. Its pictures are the first prototype's, and it says that what differs from them "has not been drawn in a browser". It gives 1.10 and 1.40 in dark (built: 1.15 and 1.45), a bow of 4 px (6), two links a dot (3), a middle dot of 3.5 px (4), about 400 dots at the most (256), and 0.1 ms a frame for both while scrolling (0.29). The built numbers are in `PROTOTYPE.md`. Put in `shots/final/` and the built numbers, and take out each "not as pictured" that is now pictured.

### Should change

- A pointer line can still lie close beside a link for a few frames as the hand passes: 8 degrees lets through a sliver at about 12 (`strip-places.png`, moves 2, 3 and 8, and "stopped 150"). 15 degrees would take these.
- In a resize from 1024 to 768 in one step, old and new links cross for about a fifth of a second (`size.png`). It settles by 0.9 s with nothing alone.

### Round 1's four, read again

| Fault | Now |
|---|---|
| a line through the headline | none at five places of the hand (`old-light.png`) |
| the answer away from the hand | 100 px put in above: the lines meet at the hand; 100 more under a resting hand: there again on the next move (`shift.png`) |
| a dot alone beside the headline | none that I saw at 1440, 1300, 1152, 1024, 768 and 390 |
| White, no grid | not read again; the build seat's gate 25 |

### The fourteen findings

1 and 6: a site's green paper and a theme change under the hand, the bow and the sheet agree in every frame, in both engines; the bowed lines are 245,235,226 and 229,214,200 where the straight ones are 244,235,226 and 227,214,200, at scale 1 and 2, and WebKit's are within one level of these. 2, 8: cured. 3: six more places, the empty corners included, each answered. 4: cured. 5, 7, 9: wait for the owner. 10: open again, as fault 1. 11, 13, 14: as in round 1, but for the tab's name. 12: below.

### Cost, by my own reading at 1440

Script and style, ms a frame, four seconds each, about 480 frames, none over 25 ms.

| | at rest | under a moving hand, the page still |
|---|---|---|
| no ground | 0.02 | 0.01 |
| field, school units at 36 px | 0.07 | 0.33 |
| paper | 0.02 | 0.30 |
| both | 0.07 | 0.54 |

Both together are over the 0.5 asked, as the build seat says (0.73 by its bench, which counts more). I would let that through: no frame was late.

### Tried, and it held

- On a clean archive of 4da7093f5, without `docs/`: the six rows, `idle-1150`, `writes-1150` and `prototype.patch` apply in order with `git apply`, and `src` equals `trees/proto/src`. `alone/5-data-theme.patch` applies to the bare head.
- A moving hand: the bow and the lines travel with it and are gone 0.9 s after it stops, in both engines (`strip-*`, `wk-strip-*`).
- Reduce Motion: 0 pixels changed under a hand on the first screen.
- Browser zoom, set as the device scale: 125 % is sharp and bows; 110 % has paler fine lines and no bow, as the README says.
- The most dots, 256, is not reached by the 293 school units at 28 or 36 px on any window up to 3840 by 2160 (223 at the most, by `keptPlaces`), so no part of the state is cut off.

### Owed

The build seat's own gates in WebKit, frame cost there, the simulator, an iPhone, and the dock over a ground. WebKit's line is open to this lane now.

### Left on disk

`shots/critic2/`, `tools/critic-look2.mjs` and `gates/critic2-webkit.log`. The two trees I applied the patches to, 13 MB each, are deleted.

## Round 3

31 December 2026, 08:58 by `date`. Critic: claude-opus-5-6. Read: the cures of round 2, by the order of 07:19 in `HOUSE-FIRST.md`; `ready/` of 05:32, its pictures of the same hour, and the patches in `rows/on-6fa4f4390/`.

**Verdict: holds after fixes.** Round 2's three faults are answered. One thing stands in the way: the CHANGELOG and a README that ship with the patches say things the build does not do.

**I opened no browser this round.** My run was queued through `guarded --exclusive glass` from 08:04 and had not started when `driver/HOLD` stopped browser runs for the house's install; I took it out of the line. What follows is from the pictures in `shots/final/` and `shots/proto/sim-*`, the build seat's gate logs, the source, and sums on the part's own functions. My run is written and has never run: `tools/critic3.sh` builds the page on the branch's head and `tools/critic-look3.mjs` reads it.

### Must change

**The text a site reads describes an earlier drawing.** In the CHANGELOG that the seven patches give (`trees/recut/whole/CHANGELOG.md:72-76`), the entry "A Constellation is warm and quiet enough to read over" came with row 8, and `prototype.patch` changes what it speaks of. The figures below are from `law.ts`'s own `solveInks` on glass's page.

| It says | The build |
|---|---|
| the page's ink over a node reads 8:1 in light and 5.9:1 in dark | over a near node 5.78 and 4.97; under the hand 4.83 and 4.60 |
| quiet text over a link keeps 4.5:1 | 3.71 in light at rest, 2.74 lit; 4.54 and 3.35 in dark. The Grounds section of the same release says an unmarked quiet word is left under 4.5:1 (`:18-21`) |
| a node colour of your own shows as it did | the law solves its opacity: a site's `#cc0000` is drawn at 0.25, 0.40 and 0.54 by depth in light |

A site that trusts the second line leaves quiet words unmarked. The third is a change on a site's page that it is told will not happen.

`src/components/constellation/README.md:415-428` has the same fault: it says the node and line tokens are plain literals and never a `var()`, and that the dark arm lifts them. They are `var(--ground-ink)` in both arms (`color-radius.css:271-273`, `dark-arm.css:238-240`).

Cure: strike the three sentences or write the built figures; say that a node or line colour of a site's own is now a hue, drawn at the strength the page's words allow; bring the README's token table up to date. Then read the rest of the rows' CHANGELOG lines once against the whole build, since they were written for rows that do not go out alone.

### Should change

- **A line to the hand can run along a nearer dot.** In `shots/final/proposed-both-390-light.png`, under the hand, the line to the far dot at the left passes about 2 px from a nearer dot and beside that dot's own link: it reads as one doubled line. The rule of 15 degrees refuses the nearer dot and passes to the next, whose line can lie beside the first. Over a 20 px mesh, 2.1 to 2.3 % of the hand's places have a line within 6 px of a dot it does not end at (`tools/graze.mjs`; no marks and no lean in the sum). Cure: `joinBy` in `laidField.ts` also refuses a dot when the line to it passes within 8 px of another shown dot. Resting links do not do this: over 50 seeds, 0 of 9,222 on glass's own field pass within 12 px of a third dot, and one of 171 on the school units at 36 px.
- **The bow needs a ruling, and the patch ships it.** `PROTOTYPE.md` says the paper goes without it until gate 14 holds in WebKit; `pointerReactive` is on by default in the patch, and its CHANGELOG describes the bow. I would let it go out as built. The fault is at most 168 pixels at the rim, 11 of 255 at the most, and I cannot see it in the WebKit picture of round 2, at three times its size (`shots/critic2/wk-bend-2-light.png`). If the orchestrator holds to the gate, the default and the CHANGELOG change with it.
- `OWNER-READ.md`, "Cost": 30 draws a second at rest is Chromium's reading and Playwright's WebKit's. The simulator read 46 (`gates/proto-sim.json`). Say so in the row.

### Round 2's three, by what there is to read

| Fault | Now |
|---|---|
| the room stays behind when words move | the build seat's gate 26 reads 0 pixels in 14 cases in both engines, and 0 boxes read at rest (`gates/proto-gates-7.log`, `webkit-1.log`). By reading `clear.ts`, the watch is told by any step out of the word's box, and a word that never stops moving is read at most once each 150 ms. Not tried by me: words that sway without end, slide in a clip or grow by a scale; my script has all three |
| a link through "Its own field" in WebKit's dark | the row is marked, gate 27 reads 0, and the simulator's Safari shows nothing through it (`shots/proto/sim-demo-dark.png`) |
| the owner told things not so | the tab is gone, the pictures are of the build, and the figures I checked against the logs agree, but for the 30 above |

### How it looks

By the pictures, at 1440 and 390, light and dark: a joined constellation with no dot alone and no heap, and warm paper with two weights of line that is ruled at first glance, on a phone in Safari too. The bow is there to see at the hand and no line crosses a marked word. In dark the field is quiet and still reads.

### The fourteen findings

As in round 2, but for 10, which is cured for words that move and stands as the README says for a ground that stays put. 5, 7 and 9 go by their defaults. 12: both grounds under a hand on a still page add 0.74 ms (`gates/bench-proto-3.log`), over the 0.5 asked; one late frame in 17,281. I would let it through.

### Tried, and it held

The six rows and `prototype.patch` apply in order with `git apply` to a clean archive of 88d748fe6, the branch's head at 08:32, and `src` equals `trees/recut/whole/src`. `alone-5-data-theme.patch` applies to the same head by itself.

### Owed

- **One look at the page on the branch's head, before it lands.** Nobody has opened it there, the build seat or I. That head turns the theme in a crossfade of the whole page (bb7d29154), which no picture of these grounds has; `critic-look3.mjs toggle` reads it with a site's own paper under the pointer.
- WebKit's gates 1, 3, 4, 8, 11, 12, 18 and 21, an iPhone, the dock over a ground, and a site built against the tarball.

### Left on disk

`tools/critic-look3.mjs`, `tools/critic3.sh` and `tools/graze.mjs`, under 25 KB.

## The closing round

31 December 2026, 15:18 by `date`. Critic: claude-opus-5-6. Read: the four items of `CLOSE.md`, `rows/on-v11.5.0/`, and the page of `ready/` (15:01) in Chromium's GPU lane.

**Verdict: clean.** Nothing blocks. The patches can go to 11.6.0.

### The four items

| Asked | Read |
|---|---|
| 1. The texts say what the build does | The three wrong sentences of round 3 are gone. By `tools/ink-figures.mjs` on this source, light: the page's ink over a near node 5.78, under a hand 4.83; `#cc0000` drawn at 0.25, 0.40 and 0.54. All as written. The dark figures and the quiet word's were not summed again. The README's token table says `var(--ground-ink)`, as `color-radius.css` and `dark-arm.css` do. `OWNER-READ.md` gives 46 for the simulator and 30 for the two browsers |
| 2. No line to the hand within 8 px of another shown dot | `PASS` in `laidField.ts`, with a test that fails without it (`gates/close-tests.log`). Twelve hands at 1440, light and dark, and the one in `shots/final/proposed-both-390-light.png`, where round 3 saw the fault: no line runs along a dot |
| 3. The page on the new head | below |
| 4. WebKit, the dock, one site | by the build seat's logs, not run again: the gates asked hold after the paper's lines were changed, gate 14 at 14 of 14 cells. Gate 18's one NO is a reading over 0 ms, written as `null`; the four after it are 0 |

The change nobody ordered, the paper's lines through a mask in place of a conic gradient, is right: it removes a fault WebKit showed on a still page, and Chromium's picture moves by 2 of 255 at the most.

### The patches

- All nine apply in order with `git apply` to a clean archive of v11.5.0 (now 5fd06aea8). `src`, `tests`, `package.json` and the CHANGELOG equal `trees/v1150/whole`; `payload.json` differs by the tag's own later bound.
- On `release/11.6.0` at 551e81916 eight of the nine apply. `changelog.patch` does not, as `ROWS.md` says it will not: its text goes in by hand, under the heading that is there.
- `vue-tsc` finds nothing. The whole unit suite on that archive: 3,916 pass and 42 fail (`gates/crit4-unit.log`), with three files that could not load. The failures I read want `docs/`, `dist/` or `dist-demo/`, or are the comment census, which counts no line in this folder. Five of the files that read `dist/`, the public surface among them, pass on the build seat's built tree, 121 tests.

### How it looks

`shots/critic4/`, at 1440 and 390, light and dark (`gates/crit4-look.log`, no page error).

- The field is one joined drawing, sparse and warm. A hand joins it by three lines, or two where a third would run along something, and nothing heaps. In dark the links are thin at 1440 and can still be followed.
- The paper reads as ruled at first sight, with its two weights, and the bow has no edge at the hand.
- The theme pressed both ways, with a site's own green paper and without: the grounds turn with the page, no old ink and no seam.
- 150 px opened above marked words: the room follows them. The quiet line reads 4.61 in light and 6.42 in dark over a fine line; 8 pixels at crossings read 4.22 in light.

### Notes, none of them a block

- `OWNER-READ.md`, "Not read yet", says the build was read in Safari on the simulator. That was before the 8 px rule and the paper's new lines. Its heading still says 07:50, and its pictures are of 15:06.
- On the assembled 11.6.0: `npm run payload` again, and the demo's boot ceiling, which was not read here with these patches in.
- Frame cost was not read again with the 8 px rule. By the code it adds one pass over the nodes for each node in the hand's reach, in frames under a hand alone.

### Left on disk

`shots/critic4/`, `tools/critic-look4.mjs`, `gates/crit4-*.log`. The two trees I applied the patches to are deleted.
