# The grounds, challenged

30 December 2026, finished 21:28 by `date`. Critic: claude-opus-5-6. Read against `DESIGN.md`, `PROTOTYPE.md`, `rows/ROWS.md`, `prototype.patch` and atlas's `LANGUAGE.md` as it stood at 18:47.

**Verdict: neither the 11.5.0 rows nor the later minor is ready to land as it stands.** The even field, the bounded lean and the spacing rule hold up. Findings 1 to 6 stop it: the two things the owner asked for by name (a ground that answers his cursor, and paper that is "more well defined") are only half there, and one fault draws a pale square on a site's paper.

## How it was read

The built page in `trees/proto/demo-dist`, in Chromium's headless shell in the GPU lane, by three scripts of mine run through `guarded`, 20:15 to 21:26. The machine's load was 38 to 75, so times are only good beside each other. "Sum" means the prototype's own modules run in node, with no browser. My scripts and pictures are in this session's scratch folder and are not kept; each finding says how to get its reading again. No WebKit and no simulator was opened: `INBOUND-WEBKIT.md` holds that line until 11.4.2 is tagged, and it was not tagged when I looked.

## Must change before it lands

### 1. A pale square follows the pointer when the paper changes after mount

`GridPaper` reads its paper on mount and then only when the root's `class`, `data-theme` or `style` changes, or the system's scheme (`law.ts:114-118`, `GridPaper.vue`, `readInks`). The box itself is painted by CSS and follows at once. So a site that sets `--ground-paper` on the part, on a wrapper, or in a style sheet that arrives late gets a 248 px square of the old paper under the hand.

- Read: `.grid-paper { --ground-paper: #fdf3ea }` (atlas's Paper) added after mount. Lens 251,250,248; paper round it 253,243,234. The edge of the square is plain to see. The same with the token on `:root`.
- A paper between half and fully opaque must do it always: `readColour` drops the alpha at 128 and over (`law.ts:96-98`), so the lens is filled solid. That half is read in the code. My picture of it did not take.

**Amend:** read the four colours again when a hand arrives (one read, where the box is read already), treat any alpha under 255 as clear, and add a gate that changes the paper on a wrapper with the hand down.

### 2. The new paper is fainter than the one he called undefined

He asked for grid paper "more well defined". Contrast of each line against the paper, from pixels at scale 1:

| | fine line | fifth line |
|---|---|---|
| light, today | 1.17 | 1.51 |
| light, new | 1.07 | 1.15 |
| dark, today | 1.15 | 1.61 to 1.66 |
| dark, new | 1.10 | 1.22 |

The larger square and the single crossing are gains. But the step between the weights fell from 0.34 to 0.08 in light, and in `whole-1440-light-paper.png` the fifths are hard to pick out. The design states the contrasts and never sets them beside today's. The cause is a rule of its own: every line must pass under quiet text anywhere.

**Amend:** let a page's marked words, which nodes already avoid, protect the quiet ink from the fifth lines too, or give quiet words a plate. Then raise the fifth to about 1.3 in light and 1.4 in dark, and keep the fine line under the present rule. Show him today, this and that side by side in both themes. On atlas's colours the law gives 1.08 and 1.18, which is what `LANGUAGE.md` asks, so atlas must be asked as well.

### 3. A quarter of the field is still dead to the cursor

He said "not interactive with your cursor". The lean is 2, 4 or 6 px, is nothing at the hand, and ends at 120 px. On real school units, over every pointer place on a 20 px mesh of the built page at 1440 by 900 (a sum on the page's own nodes):

| spacing | no dot moves 1 px | no dot moves 3 px | dots moving over 2 px, mean |
|---|---|---|---|
| 48 px | 23 % | 41 % | 1.3 |
| 64 px, the demo's | 24 % | 52 % | 1.0 |
| 96 px | 29 % | 61 % | 0.6 |

So on half the page nothing moves 3 px, and where something does it is one dot. Links gain no ink in light (`DESIGN.md` 1.4). A dot under the pointer moves least of all. Gate 4 passes because it puts the hand 54 px from the nearest near node, the best place there is.

**Amend:** make the reach follow the spacing (at least 2.5 spacings, never under 120 px), lean every depth by at least 4 px, and let the links of the two or three nearest nodes strengthen in light as well, away from marked words. Gate it over a mesh of pointer places: a visible answer (3 px, or a link's ink) at 90 % of them. This is still bounded, so no heap can form.

### 4. On real places the links fall away, and it reads as specks

`LANGUAGE.md:151` now asks for 36 px between places. At 36 px and two links a node, 57 of 117 dots in view at 1440 have no link, and 16 of 33 on a phone (sum, `keptPlaces` and `linkHomes`). At 64 px it is 13 of 78 and 4 of 23. The reach is one and a half spacings, which suits a field glass fills evenly and not a map with open country. The evidence for "under 5 % without a link" (gate 1) is glass's own field alone.

The open country also leaves large holes: 43 of 100 equal boxes are empty at 64 px on a desk. On a phone I counted about a dozen dots in the hero, and the lower quarter of it was bare. Marked words clear more.

**Amend:** given `nodes`, set the reach from the places themselves (for each place, to its second nearest neighbour, with a cap near 3 spacings), and hold gate 1's 5 % to atlas's 293 places at 36 and 64 px, desk and phone.

### 5. Atlas's home would lose the motion he asked for

`DESIGN.md` section 7 swaps the home page's three layers for one still-standing field and says "the loops go". Those loops answer two of his orders, "too small and frozen" (17 November) and "confined to the viz area" (4 December); `STUDY.md:96` quotes both and the design weighs neither. Today the field sweeps the whole state across the screen, 971 px a leg in 140 s, with layers drifting 16 px (`Atmosphere.vue`, the pan and drift rules). The new one wanders 8 px at the most at 64 px spacing and 4.5 at 36, and with `fit="slice"` the counties past the crop never come into view.

**Amend:** say what replaces the sweep. Either `Constellation` takes a slow pan of a field wider than its box (homes shift together, the hand still read in the field's own px), or atlas keeps its pan round the canvas and glass proves the pointer still lands true while the parent moves. The box is cached as a hand arrives (`hand.ts`, `place`), so a moving parent is wrong today. Put the choice to him with both running.

### 6. "It changes no ink" is not true on an ordinary screen

At scale 1 the lens's lines are drawn between pixels and smear. Median contrast of a vertical line inside the lens against outside it: 1.043 against 1.070 in light, 1.069 against 1.097 in dark. The picture shows a bleached patch under the pointer more than a bow. At scale 2 this does not show.

At browser zoom and on Windows scales the lens does not meet the sheet either. Past the hand's reach, where every line should be straight and the same, the picture changed by up to:

| scale | 1 | 1.1 | 1.25 | 1.5 | 1.75 | 2 | 2.2 | 2.5 | 3 |
|---|---|---|---|---|---|---|---|---|---|
| of 255, dark | 2 | 11 | 12 | 16 | 10 | 2 | 7 | 16 | 2 |

At 1.1 and 2.2 the sheet's own lines come out at two widths and 8 or 9 inks. Gates 7 and 14 read scales 1, 2 and 3 only, and gate 14 allows 2.

**Amend:** snap the lens's place, line width and straight runs to device pixels, not CSS ones (`GridPaper.vue`, `snap`, and `g.lineWidth = 1`); make the square a whole number of device pixels at every scale, or say where it cannot be. Raise the ink in the lens at scale 1 to match the sheet. Add 1.1, 1.25, 1.5 and 2.5 to both gates. If that cannot be made to hold, ship the paper with no answer to the hand first: row 16 stands without row 17.

## Should change

### 7. The 11.5.0 rows reach nothing he can see, and they take things away

- No site mounts the live `Constellation` (`DESIGN.md` section 5). His picture is `StillConstellation`, which stays deaf to the pointer in 11.5.0. The changelog's warm claims would read as his fault being cured, and it would not be.
- Row 1 drops the web to the pointer, its dot, the rings and the flick: documented behaviour (`README.md`, "Steer"). No name goes and he called the thing awful, so I would let it through, but the brief says a minor removes nothing. It needs a ruling by name, not a changelog line.
- Row 8 multiplies every node by `--constellation-alpha`, so a site that set its own node colour is dimmed to 0.8 in light and 0.88 in dark with no change of its own. `StillConstellation`'s default dots change hue as well. That is a surprise in a minor.
- Row 1 also changes what `seedField` returns for a seed. The parked slides deck counts on the old draw order for its captures (`til-briefing/constellation.ts:378-381`), and it moves the nodes by its own drift, so the even start will wear off there. The site table says only that it "returns an even field".
- The rows still draw 120 times a second at rest, as today.

**Amend:** keep rows 4 to 7 with row 1 in 11.5.0 if the removal is ruled. Move row 8's alpha to the later minor, where the law replaces it, or apply it only to glass's own two colours. Put the effort into the minor that carries `nodes`, since the owner wants work out faster than 7 January (ORDER, G8).

### 8. The paper is not warm

The brief asks for "a warm paper". `GridPaper`'s is the page's own `--background`: 251,250,248 in light, within 3 levels of grey, and 11,10,9 in dark, near black. Only the lines carry warmth, at 4 to 9 %. Beside the peach plate in the demo, the ground reads white and cold.

**Amend:** give `--ground-paper` a warm value of glass's own in both themes, near atlas's `#fdf3ea` and `#1f150d` in hue and weaker if need be, and solve the inks on it. A site still overrides it.

### 9. At rest the paper is still, and on most pages it will stay so

He said it "needs to be animated". It is ruled in for 0.9 s, then moves only if the site has story points or a mouse is moving. On a phone page with no story points it is dead after the first second. Cutting a drift under words is well argued. But the choice is made for him and is not among the three questions.

**Amend:** add it to the questions, with a slow form running beside the still one (a faint swell across the fifth lines, only while nothing is being read or scrolled).

### 10. Words are crossed while the page scrolls

Marked boxes are read again 150 ms after a scroll stops. With a fixed field, 4 nodes stood in the heading's cleared room as the page came back to the top, and the picture shows dots on "homes" and on the quiet line. They then fade over 200 ms, so each stop ends with dots blinking out round the title. Unmarked body text had 18 to 25 dots on it at each of five stops, at contrast that passes.

**Amend:** say in the README that a fixed field behind scrolling words needs a plate, or move the cleared boxes with the scroll (their offsets are known; no read is needed). Drop the claim that nothing comes "within 24 px" to "at rest".

### 11. A hand resting on a mouse makes the sheet pulse

The answer is let go 0.6 s after the last move. One pixel of movement each 0.8 s, which a reader's hand gives, sent a far node out 2 px and back to 0.5 eight times running. The bow uses the same clock (`hand.ts`), so it would do this under a line of text.

**Amend:** ask for 3 px or more of travel to bring the answer back once it has let go.

### 12. Cost

- The grid under a hand is the lane's own failure: 1.1 ms a frame against 0.5. The cure is a subtraction that counts on 11.4.2 (`PROTOTYPE.md`, item 2). Row 17 should wait for the reading.
- At the cap of 1,024 nodes (48 px at 2560 by 1440) the field alone took 0.95 ms of script a frame under a hand, and 0.27 for 112 nodes at 1440. No gate reads the large field.
- The theme watcher hears every inline style on the root (`law.ts:116`, `"style"`). Writing one root property a frame drove about 5 `getComputedStyle` calls a frame from the field and 4 from the grid, and doubled the field's draws. Today it hears `class` alone. Atlas and glass's own route change both write there (`useSurfaceSeat.ts:85`, `useRouteTransition.ts:216`), though not each frame.

**Amend:** hear `style` only when `color-scheme` changed, and compare the four colours before solving again.

### 13. Section 8 answers an older LANGUAGE.md

Atlas has since dropped the 180 px disc of ink as "a painted light", moved 28 px to 36 on a desk, asks for the most crowded to be taken away first, and wants 2 px dots. So differences 1 and 3 are gone, and there are two new ones: the thinning rule (the design keeps the site's order and gives its reasons) and dot size (2.5, 3.5 and 5). Form B, still in the demo as "More ink", is the light atlas struck and `restraint.md:50` bars; it cannot be the retreat.

**Amend:** rewrite section 8, take "More ink" out of what he is shown, and make "no answer from the paper" the retreat in section 9.

### 14. What he will see round it

The demo's controls are the base's: square chosen tabs with a dark ring, square buttons on a wide blurred shadow. Those are the warm track's to cure, but he will judge this page by them, the day he ordered both gone. On a 390 px touch screen the theme button drops to a second line.

**Amend:** lay the warm track's values over the demo before it is shown.

## Owed

- **Everything in WebKit and the simulator**, as `PROTOTYPE.md` says. An iPhone is the brief's own test, so the later minor cannot be called done.
- **Gate 15, the dock over a ground.** The dock's frosted glass over a bowing sheet has not been seen by anyone.
- Gate 5 on atlas's colours in pixels. By sum the quiet ink over a fifth line reads 4.68 in Paper, 5.88 in Dark and 5.11 in White, so I expect it to pass.
- A tap at 390 px on the later minor.

## Tried, and it held

- Turning the page under a live lens: in eight turns its lines kept within a pixel of the sheet's.
- The demo's theme toggle followed by a hand: lens and paper agree.
- Evenness of glass's own field, no node on another, no heap under a held pointer: my reading of the code agrees with the gates.
- No name is gone from the package (`gates/names.log`).
- At rest the grid made no style reads and no draws in the second I watched.

A small one: `README.md:147` says `link` is px "as it is given", and the code multiplies it by the field's width over 1280 (`useConstellation.ts:100`), as the type's own comment says.
