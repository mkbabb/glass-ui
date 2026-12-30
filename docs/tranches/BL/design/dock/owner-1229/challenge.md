# Challenge: the prototype against the owner's words

2026-12-30 03:22. Seat: adversarial critic, claude-opus-5-6. No part of the study, design or prototype is mine, and no other file was changed.

**Verdict: do not land it as it is.** The direction holds: the default dock is a capsule, the disc in a disc is gone, and the page thread does far less work. Eleven findings need an amendment. The first six each break a bound of the ruling or lose something v11.4.1 has.

Read on `trees/proto`, served on 5631, beside v11.4.1 (5613) and the redesign (5612). Headless Chromium 2x, through `guarded`. "Held" means the animations are paused and set to each 60th of a second, with the prototype's own `proto/step.mjs`. Source paths are short for `trees/proto/src/`; `dock/` is `components/dock/`. My pictures are not kept, so each finding gives the line that reproduces it.

## Must change

### 1. A one-row dock still loses its capsule, where v11.4.1 keeps it

The end radius comes from tokens (`--dock-end`, half of `--dock-layer-height` plus padding, `dock/styles/dock.css:15-16`). The row is laid out by its tallest seat. When the two differ the dock is a rounded box. Nav page, 1440, one row:

| Set on the dock | v11.4.1: height, corner | Prototype: height, corner |
|---|---|---|
| nothing | 56, 28 | 56, 28 |
| `--dock-control-size: 2.75rem` | 60, 30 | 60, **28** |
| `--dock-control-size: 64px` | 80, 40 | 80, **28** |
| `data-tier="primary"` on the tabs | 56, 28 | **80, 28** |
| tabs at 34 px type | 74, 37 | 74, **28** |
| a 72 px item in the row | unread | 88, **28** |
| `--dock-layer-height: 20px` | unread | 56, **18** |
| rail, `inline-size: 7rem` | 112 wide, 56 | 112 wide, **32** |
| rail, `inline-size: 4.5rem; --dock-control-size: 2.75rem` | 72 wide, 36 | 72 wide, **34** |

These are not invented settings. The last row is atlas's rail as its checkout has it (`atlas/src/platform/chrome/dock/Dock.css:18`, `:29`). The slides deck sets `--dock-control-size` (`slides/src/deck/DeckView.vue:212`). speedtest and muster pass `data-tier="primary"` (`speedtest/src/components/Dock.vue:307`, `muster/frontend/src/components/dock/CommandDock.vue:204`), and that tier now makes the dock 24 px taller because `dock/styles/controls/seat.css` gives it `min-height: 4rem` inside a dock. Gate 1 passed because it set only the names the design had removed.

Two names also draw a real square. `.glass-dock { --dock-end: 4px }` gives a 56 px dock 4 px corners. `:root { --radius-stadium: 4px }` gives every seat and the mark 4 px corners in a round dock. The design says "nothing a site passes changes that".

*Amend.* The end radius is half of the row as laid. `useDockGlass.ts` `read()` already measures the dock once per change, so it can write the one length there, from the tallest seat and the padding, with the token as the value before the script runs. A dock with more than one row keeps the one-row length. A vertical dock takes half its laid width. The 4 rem tier height does not apply in a dock. Seats read a literal full radius and not `--radius-stadium`. `--dock-end` takes a private name. Gate 1 gains every row of this table.

### 2. In forced colours the selected button's word disappears

Action row and canvas tools, `forcedColors: "active"`: "Format", the grid and the pencil are not drawn at all. Every pixel in the word's box has one value, 255 in light and 0 in dark. v11.4.1 and the redesign both show the word. `seat.css` names `Highlight`, but the rule for the current seat is more specific and wins, so the nav's mark computes to `rgb(28, 25, 23)`. The dials show their word with only a line for the mark. PROTOTYPE.md lists forced colours as unread.

*Amend.* The forced-colours rules match the current seat's own selector and set the fill and the word together, for the seat, the mark and the segment. Add a gate: the word reads 4.5:1 in both forced palettes on the four docks with a selected seat.

### 3. The seat's colour goes wrong in the use the owner asked for

"A different, warm, and theme specific colour" per item. Four readings:

- **It keeps the old theme's hue.** With a site token that is red in light and green in dark, turning dark on leaves the mark at `oklch(0.76 0.196 26.8)`, red. The seat's own rule computes `oklch(0.76 0.188 142.9)`, green. `useDockRunMark.ts:70-71` copies the value into an inline style, and `sync()` returns early while the seat and box are the same.
- **It is not taken up.** Set `--seat-tone` on the seat that is already current: the mark stays `rgb(28, 25, 23)` 800 ms later.
- **It steps.** On a pressed seat (action row) the change from red to blue is whole in the next frame. `seat.css` transitions the fill over `0s`. Only the run's mark eases.
- **A segment cannot have one.** `--seat-tone` on the active segment leaves the indicator at `rgb(28, 25, 23)`, because the indicator is its sibling. DESIGN section 5 promises "an option's colour through `--seat-tone`".

The prototype's ten-colour strip missed all four because `proto/tones.mjs` writes the colour straight onto the mark.

*Amend.* At rest the current seat paints its own mark, as it already does under Reduce Motion. The travelling mark exists only while it travels. That cures the first two at the root and lets the mark's rest-time measuring go. The seat's fill eases over 200 ms. The segment gets a way for its colour to reach the indicator, or the promise is struck. The tone gates set the colour on the seat only.

### 4. The keyboard's ring on a coloured seat is a second ring

Nav, `--seat-tone: oklch(0.6 0.2 25)`, focused by keyboard: a 3 px line in the ink (`rgb(28, 25, 23)` in light, `rgb(233, 230, 226)` in dark) round a red capsule. It is the picture the owner rejected: a filled shape with a ring round it. "The mark reads 2 px larger and no gap is drawn" is true only when the mark is the ink. Gate 4 was read with no colour set.

*Amend.* On a current seat the ring takes the mark's own colour, so the shape stays one. Read gates 4 and 7 with a colour set, in both schemes. Without a colour, focus changes nothing but 2 px of size, which PROTOTYPE.md itself calls easy to miss. Show the owner that crop beside one with 3 px.

### 5. The mark is a blank black blob for up to 150 ms

Held, by frame, counting a glyph as covered when over half of it lies under the mark:

| Move | Frames | Frames where the mark holds no glyph at 3:1 |
|---|---|---|
| capsule, three seats on, 1440 and 390 | 26 | 9 (150 ms) |
| nav, light | 24 | 4 (67 ms) |
| nav, dark | 24 | 5 (84 ms) |

Icons it crosses read 1.0 against it. They are black on black. In `strip-mark-capsule-390.png` pictures 3 to 5 are an empty disc, and picture 3 is cut to a D by the row's edge. PROTOTYPE.md says 50 to 100 ms. v11.4.1's mark is faint, so its icons are readable throughout.

*Amend.* The travel carries the seat's faint plate, and the full fill comes in at the landing. That is one more `opacity` keyframe on the same element, the crossed icons stay readable and nothing is added to the page thread. Gate: every glyph under the moving mark reads 3:1, except the leaving and arriving seats during their own 120 ms trade.

### 6. It is a solid card, and its structure shuts the blur out

`.dock-glass` samples nothing and is the card colour at 0.892 in light and 0.872 in dark (`dock.css:18`, `:34`). In every strip it is the least glass-like of the three builds. With 22 px text behind it, the page's letters show through at about a tenth of their strength with sharp edges; v11.4.1 blurs its backdrop by 16 px. Apple's change in iOS 27 is more scattering of busy content (STUDY, part B).

The design rests on O-260 of 11 November. The owner's words of 29 December are later: "more fluid and glass-like", "glass-items should all be IOS 27 inspiried". The brief ranks them above earlier rulings. DESIGN puts this as question 5 with "no blur" as the default.

It also cannot be added later as a detail. An element with `opacity` below 1 or a `filter` is a backdrop root: a `backdrop-filter` inside it cannot see the page. `.dock-glass` has both.

*Amend.* Build the second arm before landing: one blur on the dock's glass, none on any seat, with the strength in the piece's own fill and the shadow outside the blurred piece. Read a fold with it in the simulator, then show the owner both over text and over a picture. If the blur loses its place in the moving window, that reading is the reason to give him.

## Should change

### 7. The parting draws one ring inside another

While the two pieces overlap, the front one's hairline is an arc inside the joined shape: pictures 3 and 4 of `strip-open-capsule-1440.png` and 3 to 6 of `strip-fold-capsule-1440.png`, so about 100 ms opening and 200 ms folding. At the end of the fold the arc is nearly concentric with the dock's end. The design says the pieces "read as one piece of glass dividing". They read as two cards sliding over each other. No picture shows a neck or a merge.

*Amend.* The capsule's hairline is absent until its glass is clear, by an `opacity` on the clock `when(clear)` already gives. Better: draw the edge once round the joined shape. Then `::after`, which exists only to close the hairline, can go too.

### 8. A selected seat does not answer a hover or a press

Action row, both schemes: the picture of the selected seat at hover and at press is byte for byte the picture at rest. These seats are toggles, so the press that turns one off gets nothing until it lands. Apple's glass answers "instantly" (STUDY, part B), and the owner's standing rule is that every part shows engagement. DESIGN gives the reason (a veil would take a coloured word to 4.18), but it tried only veils toward the card and of the ink.

*Amend.* Ease the mark's lightness away from the word's colour: down in light, up in dark. The word's contrast then rises. It is a colour under 200 ms, which `motion-canon.md` P5 allows.

The brief's bound 2 also asks 3:1 of a hover and a press. The design gives 1.14 and 1.22 to 1.32 (`design/tone.log`) and holds only lasting states to 3:1. WCAG does not ask it of a hover. The orchestrator should rule on it in writing.

### 9. The icons shrink by a third without the owner being asked

Canvas tools, open: 20 px on v11.4.1, 36 on the redesign, 24 here. `wi8/OWNER-READ.md:101` records "You asked for icons twice as big with less padding", and question 24 keeps nine tenths as its default (`:630`). PROTOTYPE.md lists the cut to three fifths as a difference and does not put it to him. The geometry does not need it: a square fits in a 40 px disc up to 28 px, seven tenths.

*Amend.* Seven tenths, and show him the strip.

### 10. Straight cuts through round seats remain on a dock with a fixed seat

Rail held to 330 px and scrolled half a seat: the current disc is a half circle with a flat top under the crest. The run's corners are 0 beside a fixed seat (`run.css`, the `.dock-persistent-start + .dock-controls` rules). PROTOTYPE.md difference 5 says "A straight cut through a black disc read as a square" and cured it only where the row meets the dock's end. The same flat cut shows in `strip-open-rail-1440.png` (the book) and `strip-fold-transport-1440.png` (the 1x). Snapping hides it at rest, so it is seen while scrolling, folding and opening.

*Amend.* A seat fades over its last few pixels as it reaches a fixed neighbour, or the run keeps its round end there. Gate 2 reads the seats' cut edge as well as the glass.

### 11. The evidence for iOS and for speed is not there yet, and the size gate failed

- **iOS.** The ruling asks for gates on motion and shape in the iOS 26.5 simulator. None was run (`proto/sim.log` ends waiting for the lock). Playwright WebKit at 1440 did not read the corners or the capsule dock. The compositor claim is Chromium's trace alone.
- **The shadow.** `.dock-glass` has a `drop-shadow` with a 6 px blur over children that move, so the browser must make the shadow again whenever they do. A Chromium paint count does not show that cost. DESIGN section 9 made this the one open choice for gate 9, and it is still open. `motion-canon.md` P5 says motion leaves `filter` alone.
- **Size.** 1,046 lines were added against a ceiling of 400. DESIGN section 6: "Past it the build stops and comes back to design." It did not come back. The total does fall, 6,719 to 4,877, which is what the owner's question is about. The design seat should set a new figure with a reason, or cut: finding 3 and finding 7 each remove code.
- **Tests.** 50 fail and two files do not load. PROTOTYPE.md says each needs a decision. Among them are behaviours and not only wording: "settles an active morph immediately when reduced motion becomes preferred", "reverses from the live plate position", "preserves the partially entered face across a distinct third switch", "a current item inside a seat that is not the run's destination draws no mark". I did not reproduce these four as faults in a browser. Each needs a live reading before its test is rewritten.

*Amend.* No landing before the simulator has read gates 1 to 4 and 11 and the shadow. If its layer repaints during a travel, form B (no cast shadow) ships.

## Put to the owner, with the default turned round

- **The green dot.** DESIGN question 4 leaves it. It is a ring in a disc, in the owner's own picture, under the words "two concentric rings like this". Default: in a dock, a solid dot, with its state in the seat's name.
- **"The background of each item should be a true aurora object."** DESIGN section 7 reads "item" as the page and hands it to another lane. The same message says "each item should be coloured when on it", which is a dock seat. Ask the house session which he meant before the colour lands.

## What held

- The default dock: 28 on 56, and 56 on 112 with the root font doubled.
- Right to left: open and fold were read held and drawn. The pieces, the hairline and the seats mirror correctly.
- At rest with no colour set, each selected seat has one edge and no blur of its own.
- `shape`, `--radius-dock` and `--dock-card-radius` no longer change the corner (`proto/g5.log`).
- Style, layout and script per frame are far below both other builds in Chromium (`proto/trace.log`), but for the transport page, which lays out in every frame in all three.

## Not read

WebKit in any form: six runs were ahead in the line and the prototype's own readings are cited instead. The simulator. A second-row dock that changes on both axes. A layer group in a dock. The sites' own builds. The house's scroll jitter, which DESIGN also leaves unread.
