# The dock: a capsule always, one mark, a seat's colour, and motion the browser plays

Designed 2026-12-29 (finished 23:51); folded 2026-12-30, 03:23 to 03:52 by this Mac's clock (`date`). Seats: the design and the fold, claude-fable-5-2, each from its own system identity; the prototype and the challenge, claude-opus-5-6. This is the design as it stands after the fold, as one text: each finding of `challenge.md` that its evidence shows is written in where it belongs, and the table below says where. The fold launched no browser and changed nothing in `src/`.

Where a figure comes from:

- arithmetic: `design/tone.mjs` (`design/tone.log`), `design/clock.mjs` (`design/clock.log`), and the fold's `design/fold.mjs` (`design/fold.log`);
- the study's readings: `STUDY.md` and `study/`;
- the prototype's readings: `PROTOTYPE.md`, `proto/*.log` and `proto/shots/`, taken on `trees/proto`, an archive of `ff630cb33` with `prototype.patch` applied;
- the challenge's readings: `challenge.md`. Its pictures were not kept, so the fold checked each finding against the prototype's source or pictures and names the line beside it;
- line counts: the budget's rule (`trees/codelines.mjs`), run by the fold on `v11.1.0`, `v11.4.1`, `ff630cb33`, `91f0697f5` and the prototype tree.

Short paths: `wi8:` is `src/components/dock/` at `ff630cb33`, `1141:` the same folder at `v11.4.1`, `proto:` the same folder in `trees/proto`, and a path that starts `../` climbs out of that folder. `seat.css` alone is `proto:styles/controls/seat.css`. `12:` is `src/` on `release/12.0.0` at `5d01bf65a`.

## The design in one paragraph

Every dock is glass with capsule ends. A dock of one line takes them from a radius no token can lower, and a taller dock from the one-row length its reader takes once per change. The current seat is one filled capsule that the seat paints itself: the dock's ink, or the seat's own colour at a lightness glass sets, with its icon and word in the card's colour on it. Nothing else marks it: no line round it, no blur of its own, no shrink. A hover is the same capsule, faint; on the current seat a hover and a press deepen the fill. The keyboard's ring sits on the seat's own edge, in the seat's own colour where the seat is current. The glass changes width as one capsule seen through another, moved by two `translate`s that the browser plays with no script between the first frame and the last, and a faint capsule carries a choice from one seat to the next the same way. The redesign's script that writes the dock's shape on every frame, its three shapes, its seat corners and its line round the current seat are deleted. The shape and the end of the second ring ship in 11.5.x. The mark's contrast, the colour and the fold need 12.0.0's glass, and section 3's arithmetic says why.

## What the prototype showed

The design of 29 December was built (`PROTOTYPE.md`) and read against the owner's words by a critic who had no part in it (`challenge.md`). Its verdict: the direction holds and the build does not land as it is.

**What held**, by the prototype's logs and the challenge's own reading:

- the default dock: 28 px on 56, and 56 on 112 with the root font doubled (`proto/g5.log`);
- `shape`, `--radius-dock` and `--dock-card-radius` no longer change a corner (`proto/g5.log`, `proto/wk2.log`);
- every frame of a fold, an open and a parting lies within 0.29 px of the shape in Chromium and 0.31 in Playwright WebKit, against 0.75 (`PROTOTYPE.md`, gate 2);
- at rest with no colour set, each selected seat has one edge and no blur of its own; the mark reads 3.97 or more against the glass and its word 6.01 or more (gates 4 to 6);
- a fold and an open lay nothing out and run no script after the first frames, where v11.4.1 runs script in every frame and the redesign lays out in 16 of 21 (`proto/trace.log`);
- right to left, an open and a fold mirror correctly;
- the dock folder falls from 6,719 code lines to 4,877.

**What it broke.** Eleven findings. The fold checked each and took all eleven.

| # | The finding | Checked by the fold against | Where it is now |
|---|---|---|---|
| 1 | A one-row dock loses its capsule when a site sets the seat's size, a tier, larger type or a taller item; two public names draw a square | `proto:styles/dock.css:14-15` reads the layer height, `proto:styles/controls/seat.css:135-136` the control size, and they are two tokens (`proto:styles/density.css:67-78`); `seat.css:167-170`; the four sites' lines in section 7 | section 1, gates 1 and 3 |
| 2 | Under forced colours the selected seat's word is not drawn | `trees/proto/src/styles/glass/a11y-fallback.css:172-186` hides a dock seat's `::before`, which is now the mark, while `seat.css:127-130` turns the word to `HighlightText`; for the nav, `proto:styles/run.css:588-593` out-ranks `seat.css:122-126` | section 2, gate 15 |
| 3 | The seat's colour keeps the old theme's hue, is not taken up on a seat already current, steps on a pressed seat, and cannot reach a segment | `proto:composables/useDockRunMark.ts:69-71`; `seat.css:42-45`, `:77`; `trees/proto/src/components/tabs/styles/segmented.css:301-302` | sections 3 to 5, gate 18 |
| 4 | The keyboard's ring on a coloured seat is a second ring | `seat.css:66-68`: the ring is the ink whatever the mark is | section 2, gates 4 and 7 |
| 5 | The moving mark is a blank black shape for up to 150 ms | `proto/shots/strip-mark-capsule-390.png`, pictures 3 to 5 | section 4, gate 16 |
| 6 | It is a solid card, and its structure shuts a blur out | `proto:styles/dock.css:18`, `:34`, `:48-49`; `proto/shots/strip-open-capsule-1440.png` | section 9, question 1 |
| 7 | The parting draws one hairline inside another | `proto/shots/strip-open-capsule-1440.png`, pictures 3 and 4 | section 4, gate 17 |
| 8 | A selected seat does not answer a hover or a press | `seat.css:73-78`: the fill is held at full strength and nothing else changes | section 2, gate 19 |
| 9 | The icons shrink by a third, and the owner was not asked | `seat.css:139-141`; `wi8/OWNER-READ.md:101`, `:630` | section 2, gate 3, `OWNER-READ.md` |
| 10 | A fixed seat's neighbour is cut by a straight line | `proto:styles/run.css:324-339`; `proto:composables/useDockGlass.ts:261-263`; `proto/shots/strip-fold-transport-1440.png`, picture 4 | section 4, gate 2 |
| 11 | No reading in iOS Safari; the shadow's cost unread; the added-lines gate failed; 50 tests fail | `proto/sim.log` ends waiting for its lock; `PROTOTYPE.md`, gates 9 and 13; `trees/vitest.log` | sections 6, 9 and 10, `PASS-17.md` |

The prototype also differs from the first design in seven places (`PROTOTYPE.md`, "Where it differs"). Five are kept and written in below: the capsule's seats and their clock, the reduced clock's two shares, the ring that starts 1 px under the mark, the arc that cuts a scrolling row, and the posture taken at once where a document plays no animations (a unit test's; `proto:composables/useDockGlass.ts:169-174`). The icon's share is finding 9. The seventh is the demo's own.

## 1. The shape law

**One length.** A dock's end radius is half of one row's cross size as the row is laid out (a vertical dock's laid width). It is the same number folded, open and in every frame between, and nothing animates it. The first design took it from the density tokens and said nothing measures it. That is finding 1: the tokens name the layer's height and the seat's size apart, so a site that sets one of them, or a taller seat, got a 60, 74, 80 or 88 px row on a 28 px corner, where v11.4.1 keeps the capsule because it reads the laid height (`1141:composables/dockMorphMeasure.ts:657-669`, `1141:styles/run.css:786-794`).

- **A dock of one line needs no number for its outline.** Its glass takes a radius far larger than any dock, written as a literal, and CSS draws a radius that large as half the box's shorter side (CSS Backgrounds 3, section 5.5, on corners that overlap). That is a capsule at whatever height the row is laid at, on the first paint and before any script, and a token cannot lower it because none is read. This is the fold's reading of the rule and has not been drawn in a browser; gate 1 reads it.
- **The glass's parts need one number between them.** The window, the glass in it, the piece that closes the hairline and the run's inner arc must share an end (`proto:styles/dock.css:56`, `:74-76`; `proto:styles/run.css:321`). The glass's reader already reads the dock once per change (`proto:composables/useDockGlass.ts:105-111`). It writes the number there, in px, under a private name, when it differs by more than 0.01 px, as it already does for the capsule's length (`:95-102`). The closing piece is drawn only while the glass travels, so before the first read no part can disagree with the outline.
- **A dock of more than one line keeps the one-row number**: half of its tallest seat plus the padding either side, from the same read. "More than one line" is the redesign's sentence, kept: two leaf boxes lie wholly one above the other (`wi8:composables/useDockBody.ts:739-769`). The number is held from the first frame of a travel that starts or ends at more than one line until it lands.
- **One dock, one cross size.** A dock's folded face is laid at its row's cross size, so the two one-line rests share a height. Two translates hold a capsule only between rests of one height: across a change of height two capsules of the taller radius meet in a point at each end (the arithmetic is two circles of one radius set apart along the cross axis), and at the smaller radius the taller rest is not a capsule.
- **No rule of glass's own makes a seat taller than its row.** The primary tier's 4 rem height (`seat.css:167-170`) does not apply in a dock. Set on the demo's tabs it made a 56 px dock 80 px tall, and speedtest and muster pass that tier (section 7).

| The dock | Its outline |
|---|---|
| one row, open or folded | a capsule |
| folded to one seat | a circle |
| folded to a face with words | a capsule as wide as its words |
| taller than one row | a rounded rectangle whose corner is the one-row end radius |
| vertical | the same, turned: a capsule of its laid width |
| scrolled, at any position | unchanged. The glass does not change as its seats scroll |

**Seats.** A seat's corner is half its own height: a circle for an icon, a capsule for a tab, a trigger, a segment, the theme toggle, a layer tab, a Select's trigger or a glass Button set in a dock. Each takes it from the same literal and not from `--radius-stadium`, which is a theme token a site may set (`seat.css:19`, `proto:styles/dock.css:112-114`, `proto:styles/run.css:585`). A seat centred in the dock's padding is then concentric with the dock's end by arithmetic (28 less 8 is the 40 px seat's 20), which is Apple's rule for nested shapes (`STUDY.md`, part B). The mark takes its seat's shape.

**No way in to a square.** There were four (`STUDY.md` A1, A2), and the challenge found three more.

| Way in | Where | Under the law |
|---|---|---|
| `shape="rounded"` and `shape="card"` | `1141:composables/useDockShellProps.ts:77`; the redesign makes `rounded` the default, `wi8:composables/useDockShellProps.ts:171` | every value draws the law in 11.5.x; the prop is removed in 12.0.0 |
| `--radius-dock` set low by a site | `1141:styles/run.css:801` bounds the corner by it | the dock stops reading it. It stays a theme token for a site's own parts |
| `--dock-card-radius`, `--dock-cap-cut` | `1141:styles/run.css:802`, `:814-821` | unread in 11.5.x, deleted in 12.0.0 |
| `--dock-control-radius`, `--dock-layer-tab-radius`, `--_dock-seat-corner` | `1141:styles/controls/icon-button.css:57`, `1141:styles/layer-group.css:240`, `wi8:styles/dock.css:290-295` | the same |
| a seat size, a layer height, type or an item that the tokens' row does not match | `proto:styles/dock.css:14-15` | the length is the row's as laid |
| `--dock-end`, a public name in the prototype | `proto:styles/dock.css:15`, `:25` | the number takes a private name, and the outline reads no name |
| `--radius-stadium` on `:root` | `seat.css:19` | seats read the literal |

No prop and no token glass publishes draws a square after this. A site that writes `border-radius` on `.glass-dock` itself writes over the library's own rule, which CSS cannot prevent; gate 14's grep reads each site for it.

Atlas's two instructions of 29 December hold: a dock with no `shape` is a capsule, and `--radius-dock: 28px` on a two-row dock is harmless, because the dock no longer reads it and the taller dock takes the one-row end by itself.

**The end of a row that scrolls.** A seat that scrolls out is cut by an arc concentric with the glass's own end (`proto:styles/run.css:319-323`), never by a straight line: a straight cut through a filled disc read as a square (`PROTOTYPE.md`, difference 5). Finding 10 is the same cut left standing beside a seat that stays: the run's corners are 0 there (`proto:styles/run.css:324-339`), and so are the travel's frames (`proto:composables/useDockGlass.ts:261-263`). The run and the frames keep their round end at a fixed neighbour too, which deletes those four rules. With the cut corner gone nothing tells a reader that more seats follow; question 16's default stands (`wi8/OWNER-READ.md:128`) and nothing is added for it.

## 2. The one mark

A seat has two fills and never an outline. Both are the seat's own `::before`, told apart by `opacity` (`seat.css:33-78`).

- **The plate** answers the pointer. It is the seat's capsule in the dock's ink, drawn at two strengths by `opacity`, so no colour is animated: 6.5 % in light and 5 % in dark for a hover, 10 % for a press. These are the strengths the owner ratified (BM-2). On 12.0.0's glass a hover stands 1.14 off it and a press 1.22 to 1.32 (`design/tone.log`).
- **The mark** says where you are. It is the same capsule at full strength: the ink, or the seat's colour (section 3). The seat's icon and word turn to the card's colour on it. Its edge is the fill's own boundary, and nothing is drawn on that boundary.

The seat paints its mark at rest and in every state. Nothing else in the dock paints one at rest (section 4, a choice).

| State | What a person sees | How it changes, or why |
|---|---|---|
| rest | the icon or word on the glass | |
| hover | the plate fades in as it grows from four fifths (a round seat) or as a fill alone (a wide one) | `opacity` and `scale`, 120 ms on `--ease-standard`, the same way out |
| press | the plate at 10 %. Nothing shrinks or stretches | `opacity`, about 100 ms each way |
| current, on, selected | the mark, with the icon and word in the card's colour | section 4, a choice |
| hover on the current seat | the mark's fill moves away from its word's colour: darker in light, lighter in dark | a mix of the fill toward black or white (`color-mix()`), a colour over 120 ms, the same way out. About half the way gives 1.11 in light and 1.12 in dark from the mark at rest, and the word's contrast rises from 16.48 to 18.34 and from 11.21 to 12.53 (`design/fold.log`) |
| press on the current seat | the same, further | about 100 ms each way. The whole way is 1.20 in light and 1.24 in dark (`design/fold.log`) |
| keyboard focus | a 2 px line in the ink on the seat's own edge, with the plate at its hover strength inside | `outline-color`, 100 ms |
| focus on the current seat | the same line in the mark's own colour, starting 1 px under the mark's edge, so the mark reads 2 px larger all round and no second colour is drawn round it | the same. At offset 0 a seam showed between the two at 390 (`PROTOTYPE.md`, difference 3) |

**A selected seat answers.** The first design gave a hover and a press on the current seat nothing, because a veil of the card would take a coloured word to 4.44 and 4.18 and a veil of the ink cannot be seen on the ink (`design/tone.log`). The prototype's pictures of a selected seat at rest, hovered and pressed were the same picture, byte for byte (finding 8). These seats are toggles, so the press that turns one off got no answer until it landed. The fill now moves the other way, away from the word, so the word's contrast rises as the seat answers.

**A passing hover is not held to 3:1, and in dark it cannot be.** The states that last (current, on, selected) are held to 3:1 and reach it. A hover fill that stood 3:1 off the dark glass would leave its word at 3.16 in the ink or 3.54 in the card's colour, because the ink stands only 9.49 off that glass and the two floors together need 13.5 (`design/fold.log`). WCAG 1.4.11 asks 3:1 of what a person needs to identify a control and its state, and it does not name a hover; the challenge reads it the same way (finding 8). The brief's second bound names a hovered and a pressed seat beside a selected one, so the orchestrator is asked to rule on it in writing (`PASS-17.md`).

**Why a full fill.** No faint fill tells a state at 3:1. The three builds read 1.12 to 1.54, and Apple's own pill 1.08 and 1.22 (`STUDY.md`, finding 4). Apple tells the state with a tinted, filled icon, and glass cannot ask every site's icons for a filled twin. A dimmer ink for the other seats does not fit in dark: the ink reads 9.49 on the glass, so a second ink that keeps 4.5 for words stands only 2.1 from the first, and question 10's cure already draws nothing in a dock dimmer to rank it (`wi8/OWNER-READ.md:104`). That leaves a line or a fill, and the owner ruled out the line.

**What it reads**, on 12.0.0's glass over the witnesses' grounds, for every palette colour and every hue up to the chroma cap (`design/tone.log`), with the prototype's lowest pixel reading beside it (`PROTOTYPE.md`, gates 5 to 7):

| | Light | Dark | In pixels, lowest | Floor |
|---|---|---|---|---|
| the mark against the glass, uncoloured | 16.11 | 9.49 | | 3 |
| the mark against the glass, coloured, lowest | 4.86 | 4.44 | 4.02 in Chromium, 3.97 in WebKit | 3 |
| the word on the mark, uncoloured | 16.48 | 11.21 | | 4.5 |
| the word on the mark, coloured, lowest | 4.97 | 5.25 | 6.01 | 4.5 |
| the focus ring against the glass, no colour set | 16.11 | 9.49 | 7.49 in Chromium, 5.31 in WebKit | 3 |

The mark is opaque, so the word's reading is the same on every backdrop: it is a property of two colours and not of the page. On the flat extremes no witness uses (white under a dark dock, black under a light one) the coloured mark still reads 3.51 and 3.89 against the glass.

**The focus ring.** One line. On a seat that is not current it is the one ring, in the ink at offset 0. On the current seat it takes the mark's colour and touches the fill, so there is one shape, 2 px larger. The prototype drew it in the ink on every seat (`seat.css:66-68`), which on a red mark is a dark ring round a red capsule: the picture the owner rejected (finding 4). The pixels of the 2 px band change from the glass to the mark's colour, 3.97 at the least in the prototype's own reading of a coloured mark, and that change over a 2 px band is how WCAG 2.2 sizes a focus indicator (2.4.13). Today's ring reads 2.27 to 2.38 against the dark nav dock and stands 2 px off (`STUDY.md` A3; `1141:styles/index.css:260`). The theme toggle's ring (`wi8:../dark-mode-toggle/dark-mode-toggle.css:50-51`) and the pager dot's (`STUDY.md` A3) take the same rule. With no colour set the change on a current seat is 2 px of size and no more, which the prototype's own record calls easy to miss, so the owner is shown that crop beside one at 3 px.

**Under forced colours** the mark is `Highlight` with `HighlightText` on it, set together on the current seat's own selector for the seat, the travelling capsule and a segment's indicator. Glass's forced-colours sheet stops hiding a dock seat's `::before` (`a11y-fallback.css:172-186`): that pseudo-element was a decorative light when the rule was written and is the state's fill now. In the prototype the word turned to `HighlightText` on a fill that was not drawn, and read 1.0 (finding 2). Under more contrast nothing is added: the mark already passes.

**Icons.** An icon is at most seven tenths of a round seat, 28 px in a 40 px disc: the largest square whose corners stay inside the round mark (one over the square root of two is 0.707). The redesign draws nine tenths, the owner's default since 15 November (`wi8/OWNER-READ.md:101`, `:630`), at which a square icon's corners reach a round fill's edge (`wi8/OWNER-READ.md:419`) and its box crosses it. The prototype cut it to three fifths, 24 px, without asking (finding 9). v11.4.1 draws 20 px. The owner is shown the three side by side.

**What the mark replaces.** The seat's own blur and its inset fill, which drew the owner's second ring (`1141:../../styles/glass/glass-capsule.css:61`, `:146-151`); the redesign's 1 px line (`wi8:styles/dock.css:273`, drawn at `:283-285`, `:341` and `wi8:styles/run.css:642`); the selected segment's frame (`1141:../tabs/styles/segmented.css:290-293`); the press that squashes a disc to 40.1 by 38.1 px (`1141:DockControl.vue:137-138`); the hover that weakens a selected seat (`study/edges.log`, 1.38 to 1.29). Questions 18, 21 and 23 of `wi8/OWNER-READ.md` close: a hover no longer sits 1.06 to 1.13 from the current seat, and in dark the two no longer share a fill.

## 3. A seat's colour

**Its name is `--seat-tone`.** A site sets it on a seat, or on the dock for every seat, to any colour. BM-2 called it `--plate-tone` and drew the hover in it too. No build ever shipped that name (`git grep` on the three builds), and here the hover stays the ink, so the new name says where the colour goes. It is one name added, and section 6 removes ten.

**One per page.** Only a current seat's fill draws it, so one seat in a dock is coloured at a time. Apple gives the same advice: "When every element is tinted, nothing stands out" (`STUDY.md`, part B).

**The seat paints it, by its own rule.** The colour reaches the fill through the cascade and nothing copies it. The prototype copied it once into an inline style on a separate mark (`proto:composables/useDockRunMark.ts:70-71`) and returned early while the seat and its box were unchanged (`:69`). So with a token that is red in light and green in dark the mark stayed red after the theme turned, and a colour set on a seat already current was never taken up (finding 3). With the seat painting its own fill, both arrive by themselves, and the mark's rest-time observing goes (section 6).

**Glass sets the lightness and caps the chroma; the hue is the site's.** The fill is `--seat-tone` at lightness 0.47 in light and 0.76 in dark, with chroma let through up to 0.2. The theme toggle already draws its sun and its night this way (`wi8:../dark-mode-toggle/dark-mode-toggle.css:75`, `:80`). At those figures the word reads 4.97 or more in light and 5.25 or more in dark for every hue, and the palette's ten section colours, at their light or their dark values, read 5.3 to 7.1 (`design/tone.log`; drawn in `proto/shots/strip-tones.png`). Without the cap a saturated green in light would fall to 3.92, so the cap is part of the rule.

**It eases.** The fill's colour eases over 200 ms on `--ease-standard` whenever it changes: a colour set or changed on a current seat, pressed or not, and a seat becoming current. The prototype changed it over 0 s (`seat.css:42-45`, `:77`). When the current seat changes, the old seat's fill fades out and the new one's fades in (section 4), so no colour is carried between them.

**A segmented strip takes one colour, set on the strip.** The first design promised a colour for each option. The strip's indicator is the option's sibling and cannot inherit from it (`trees/proto/src/components/tabs/styles/segmented.css:301-302`), so that promise is struck. It can come back when a selected option paints its own fill, which is the indicator's row in the motion study's parts minor (`docs/precepts/affordance-map.md:198-203`).

**Which Safari.** The rule is one relative colour with a `min()` in it, first run by Safari 18.0 (`STUDY.md`, part C). It sits in `@supports` for that exact form. An older Safari draws the uncoloured mark, which meets the same floors.

**Why this waits for 12.0.0's glass.** The same marks against the glass of the builds read on 29 December, over the warm figure page (`design/tone.log`, last block):

| Glass | The ink against it | A coloured mark against it, lowest |
|---|---|---|
| v11.4.1, light | 11.60 | 4.20 |
| v11.4.1, dark | 2.81 | 1.32 |
| the redesign, dark | 4.61 | 2.17 |
| 12.0.0's, dark | 9.49 | 4.44 |

The published dark dock is too light for its own white icons, which is what question 10 found. No fill can tell a state at 3:1 on it. The mark's contrast comes with the firm glass 12.0.0 already rules: the card at 0.892 in light, as `v12.json` reads it, and 0.872 in dark. Section 9 keeps that strength whichever glass the owner picks.

## 4. Motion

### The one device

The motion study's capsule window (`docs/tranches/BM/study/DESIGN.md` section 3), kept whole:

```
the window: the part's own element, which clips         ╭──────────────────────╮
the glass: its ::before, the same capsule, slid    ╭──────────────────────╮
what shows: a capsule, shorter by the slide             ╭─────────────────╮
```

Each end is set by one `translate`: the near end by the window's, the far end by the glass's. A capsule seen through a capsule of the same height is a capsule at every width down to the circle. No node is added, and nothing is scaled or resized. It carries the dock's glass, the travelling capsule of a choice, and a seat wider than a disc.

**One axis at a time.** Two translates can hold four round corners only while one axis rests. A dock taller than one row that must change both (two rows folding to a disc) sheds its rows first and folds second, and opens the other way round. Each leg is the same motion on the same clock, and the one-row number is held across both (section 1).

**The hairline.** The glass's hairline is its own border. At the window's end the same border is drawn by the window's `::after`, a half capsule, in the place the grain leaves when 12.0.0 removes it (`PLAN.md` 3.20, the plate grain). It is drawn only while the glass travels. The shadow is section 9's.

### The four motions

**The clock.** Every travel rides the dock's spring (response 0.30 s, damping 0.88; `12:composables/motion/spring/springPresets.ts:85-87`). The travel's player samples that spring once and hands the keyframes to `element.animate()` (`proto:composables/playTravel.ts`). A turn-round starts from where the part is drawn and at the speed it has. Every travel reaches 90 % at 159 ms and draws at most 0.137 of its distance in one 60 Hz frame. Its stop depends on its distance (`design/clock.log`), and no frame passes the rest. Fades ride `cubic-bezier(0.4, 0, 0.6, 1)`, and reduced fades `--exit-curve`. The prototype's largest step in any motion was 0.37 of a change and its shortest leg six frames (`PROTOTYPE.md`, gate 11).

| Motion | Start | Travel | Stop | Reduce Motion |
|---|---|---|---|---|
| **Fold** | 2.4 s after a hover leaves, 6 s after a press (`wi8:constants.ts:61`, `:65`) | the glass's far end comes in on the window's two translates. The seats stand still and the glass's edge cuts each as it passes, by an arc. When the fold is half done the first seat and the folded face trade places: one fades out over 90 ms, the other fades in from 45 ms over 120 ms. A capsule's seats leave at once | within half a pixel at 339 ms for a 184 px fold, 407 ms for 429 px. The row then takes `inert` | the two faces cross in place inside 150 ms. The glass's ends ease in a share of that clock: a dock that grows does it in the first 60 %, one that shrinks in the last 60 %, so no seat stands off the glass while it fades (`proto:composables/playTravel.ts:33-37`, `proto:composables/useDockGlass.ts:179`). Nothing else travels |
| **Open** | at once on a press or focus, 60 ms after a pointer settles (`wi8:constants.ts:46`) | the fold run backward. The trade starts at once. A capsule's seats wait until their glass is clear of the dock's (`proto:composables/useDockGlass.ts:301-303`): on the first design's clock two icons lay over each other at full strength | the same clocks | the same |
| **Capsule parting** | with the open, on its clock | the seat's glass starts inside the dock's end and slides out by its width and the gap. It keeps its own size, so one translate moves it. The two pieces are the solid card inside one layer whose `opacity` is the glass's strength, so where they overlap nothing is drawn twice. No hairline lies inside the joined shape at any frame | with the dock's end | the seat fades in where it rests, 150 ms, after the glass's ends have eased |
| **A choice** | on the press that chooses | the leaving seat's fill fades out over 120 ms and its icon turns back to the ink. A capsule at the plate's press strength, 10 % of the ink, slides from it to the chosen seat through the seats between. Where two seats differ in width it is a window too. When its edge reaches the chosen seat's centre, and not before the leaving fill has gone, that seat's own fill fades in over 120 ms with its icon turning to the card's colour. Then the capsule is removed | 231 ms for one 48 px step, 383 ms for 300 px | no capsule is drawn. The two seats trade fills over 150 ms, neither above half strength while the other is, and the two icons trade on the same clock. A keyed choice does the same |

**Why the choice travels faint.** The prototype slid the mark at full strength. Held frame by frame, the glyph under it read 1.0 on 9 of 26 frames on the capsule dock and 4 or 5 of 24 on the nav: black on black, an empty disc for up to 150 ms (finding 5; `proto/shots/strip-mark-capsule-390.png`). v11.4.1's mark is faint, so the icons it crosses stay readable. A capsule at the plate's strength keeps them readable, and the full fill arrives where the choice lands. Because each seat paints its own fill, the travelling capsule carries no colour and exists only while it travels.

**The parting's edge.** While the two pieces overlap the prototype drew the front one's hairline as an arc inside the joined shape, for about 100 ms opening and 200 ms folding, nearly concentric with the dock's end at the end of a fold (finding 7). The piece whose edge would lie inside draws none until its glass is clear, by an `opacity` on the clock that already times the capsule's seats (`proto:composables/useDockGlass.ts:302`). If that cannot be done without a node, the build comes back to design before it adds one (`PASS-17.md`).

A press on a seat while the capsule glides sends it to the new seat from where it is. A seat that arrives in or leaves an open dock uses the same parts: the glass makes room on the window, the seats that shift ride one `translate` each, and the arriving or leaving seat fades where it stands in 120 ms.

The one layer is the node `restraint.md:246-248` already allows a dock with a seat beside it. The goo, the filter that fillets the two pieces as they part, stays as the study planned it (BM-12; the owner's order of 12 November, `docs/tranches/BM/study/DESIGN.md:260-264`): on only if its own gates hold, a neck on five frames and no frame gap the filter adds. The parting above needs no filter and is what ships if they do not.

**What pass 16 cured stays cured.** Since the prototype's base the branch has learnt to follow a dock the page has moved, to hold what stands beside two faces that trade, and to carry a seat by its end (`wi8/pass-16/LANDING.md`; 80 cells in `tests/components/custom/dock/dock-place.browser.test.ts` at `91f0697f5`). Those cures live in `useDockBody.ts`, which this design deletes. The prototype's reader keeps the boxes of its last read and starts a seat change from them (`proto:composables/useDockGlass.ts:180-183`, `:391-394`), so by its source a dock the page has moved since then would start from its old place, the fault verify-15 found. That is unread in a browser. Gate 20 holds the new carrier to pass 16's own cells.

### What runs per frame

Chromium's trace from the third frame to the landing, as the prototype read it on the three builds (`proto/trace.log`; `PROTOTYPE.md`, "Frame costs"). Frames with layout, with paint, with script, of the frames read.

| Motion | v11.4.1 | The redesign | The prototype | This design's bound |
|---|---|---|---|---|
| open, capsule dock, 1440 | 0 / 15 / 15 of 15 | 16 / 16 / 21 of 21 | 0 / 1 / 0 of 24 | 0 / 0 / 0 |
| fold, the same | 0 / 14 / 14 of 14 | 15 / 15 / 20 of 20 | 0 / 0 / 0 of 24 | 0 / 0 / 0 |
| open, capsule dock, 390 | 0 / 15 / 15 of 15 | 16 / 17 / 21 of 21 | 0 / 0 / 0 of 22 | 0 / 0 / 0 |
| a choice, capsule dock, 1440 | 16 / 16 / 16 of 16 | 17 / 17 / 16 of 16 | 1 / 16 / 1 of 16 | 0 / the two icons' 120 ms / 0 |
| elements restyled over an open | 2,520 | 2,610 | 418 | |
| at rest | 0 | 0 | 0 | 0, and no `will-change` left on |

The prototype's one layout and one script frame in a choice are the demo page swapping its list, and its paint is the two icons changing colour. The transport page lays out in every frame in all three builds because the page animates an SVG circle of its own there. Chromium still restyles about 17 elements a frame while the animations run. These are Chromium's counts on this Mac and no phone's.

Each change costs one layout and one batch of writes on its first frame (the root takes its new box; six `animate()` calls at most), and one write when it lands. The only page-thread work during a travel is colour: two icons for 120 ms, and a fill's colour for 200 ms where a seat's colour changes. `motion-canon.md` P5 allows a colour of 200 ms or less. The prototype made one more write at 390 as a row scrolled to its seat (`--_dock-run-window`; `PROTOTYPE.md`, gate 10); it moves to the first frame or goes.

### Facilities, each with its first Safari on iOS

Glass's floor is Safari 16.4 (`vite.targets.ts:8`). Versions are `STUDY.md` part C's unless marked.

| Facility | First Safari | Used for |
|---|---|---|
| `translate`, `scale` | 14.5 | every travel; the plate's growth on a hover |
| `opacity` | before 16.4 | every fade, the plate's strengths, the glass's strength |
| `element.animate()` with sampled keyframes | 13.4 | the travel's player. `STUDY.md` part C: keyframes with ordinary easing between them run on WebKit's compositor on every supported version |
| `cubic-bezier()` transitions | before 16.4 | hover, press, the trade |
| `overflow: clip` | 16.0 (the design seat's figure, not the study's) | the window |
| an outline that follows `border-radius` | 16.4 (the design seat's figure) | the focus ring on a capsule |
| `oklch()` | 15.4 | the mark's colour |
| `color-mix()` | 16.2 | the current seat's answer to a hover and a press |
| a relative colour with `min()` | 18.0 | `--seat-tone`, behind `@supports` |
| `filter: drop-shadow()` | before 16.4. Whether WebKit keeps it off the page's thread here is unread | the shadow, section 9 |

Left out, with the reason: `linear()` curves (no shipped Safari runs one on its compositor, `STUDY.md` finding 6); view transitions (page-wide, and Safari has no `Element.startViewTransition`); scroll-driven animation (the fold is a state, not a scrub); anchor positioning (it would lay the page out for each frame of a choice); `corner-shape` (no capsule needs it); `backdrop-filter` on any seat, and on the dock itself unless the owner rules for it (section 9). Forced colours is not a setting of Safari on iOS; gate 15 reads it in Chromium.

## 5. Glass items outside the dock

The same three clauses: the shape is the part's own, one mark with one edge, and a ring that hugs. Corners on a page stay as the order of 15 December left them; `RULING.md` keeps that order for items on a page.

| Item | What ships | Under the law |
|---|---|---|
| a segmented strip | the selected option is a fill with a 1 px frame round it (`1141:../tabs/styles/segmented.css:316-328`), so one option reads two edges (`STUDY.md` A3) | the frame goes. The option is the mark: a full fill, the word in the card's colour, moved by `translate`. It takes one colour, set on the strip (section 3). Its corner is the control's on a page and a capsule in a dock |
| a glass Button | its own blur, two rims and a shadow (`1141:../../styles/glass/glass-capsule.css:61`, `:70-73`). Set on a Popover or a dock it keeps all four: glass on glass, the root of the owner's second ring | seated on another part's glass (`[data-seats]`, `.glass-dock`) it draws no blur, rim or lift of its own. One rule beside the track's, `12:styles/glass/glass-capsule.css:112` |
| a Popover | its content already seats its controls (`12:components/popover/PopoverContent.vue:202`) | its corner stays the surface's: a capsule is for a one-row part. Opened from a seat it stands clear of the dock's glass (BM section 6.3). Nothing new |
| the focus ring, seated | 2 px off the control (`12:styles/tokens/scale-paper.css:45`) | offset 0 wherever a control sits on another part's glass. On a bare page it keeps its 2 px |
| the status dot | `online` is a disc with a ring inside it (`1141:../status-dot/StatusDot.vue:207-224`), and it is in the owner's picture | question 2 |

## 6. What is deleted

Code lines by the budget's rule. The prototype did this to the folder (the fold's count, `trees/codelines.mjs` on `ff630cb33` and on `trees/proto`):

| | At `ff630cb33` | In the prototype |
|---|---|---|
| the script that writes `inset`, `border-radius` and `clip-path` on every frame, `composables/useDockBody.ts` | 1,289 | gone |
| its spring, `composables/useDockSpring.ts` | 93 | gone |
| the three seat sheets (`styles/controls/icon-button.css`, `tab-button.css`, `triggers.css`) | 310 | one sheet, `seat.css`, 172 |
| the mark's writer, `composables/useDockRunMark.ts` | 211 | 110 |
| `styles/run.css`: the row's corner animation and its four keyframe sets | 399 | 224 |
| `styles/capsule.css`: the bud and neck, written per frame | 148 | 56 |
| `styles/dock.css`: the seat corner, the line round the current seat, the plate's rims | 175 | 117 |
| the luminance clamp, the call-to-action seat, the three shapes (`styles/adaptive-legibility.css`, `cta-seat.css`, `shape.css`) | 97 | gone |
| new: the glass's reader, the travel's player, the fit and the scroll (`useDockGlass.ts`, `playTravel.ts`, `useDockFit.ts`, `useDockScroll.ts`) | | 371, 83, 51, 49 |
| **the folder** | **6,719 in 44 files** | **4,877 in 41** |

**The size gate.** The first design set a ceiling of 400 added lines and said that past it the build stops and comes back. The prototype added 1,046 by the diff's count and did not come back (finding 11). The fold is where it comes back. A diff counts a rewritten sheet as added: the one seat sheet's 172 lines replace 310. So the count of added lines measured the rewrite and not the size. What the 400 stood for was the landing, which the first design worked out as near 5,150. The prototype landed 273 under that. The gate is now the total, set at what the prototype proved:

- **4,877 code lines, plus pass 16's net outside `useDockBody.ts`**: 8 at `91f0697f5`, by the fold's count. That is 12 more in `useDockRun.ts`, which the prototype does not touch, 1 fewer in `DockCrossfade.vue` and 3 fewer in `layers.css`, both of which it rewrites. Each source commit prints its count. A commit that would take the folder past the ceiling stops and comes back.
- The amendments are expected to net to nothing or less. Findings 3 and 5 remove the mark's rest-time observing and its copied colour (`proto:composables/useDockRunMark.ts:70-71`, `:104-113`; `proto:styles/run.css:588-599`; `seat.css:85-90`). Finding 10 removes four rules. Findings 1, 2, 4, 7 and 8 add a few lines each, and what gate 20 needs of the new carrier comes out of the same ceiling. None of this is a count of code that exists.
- **The owner's limit is 4,741**, 11.1.0's dock (`wi8/OWNER-READ.md:777`), 136 under the prototype. The layer switcher is already planned to leave in 12.0.0 (`PLAN.md` 3.20; 135 lines by the first design's count, which the fold did not check). With it out the folder stands within about ten lines of his limit, so question 26 can close by its own default, A, in the release that carries this. That is a target and not a gate.

Names: one added (`--seat-tone`). Ten removed in 12.0.0: `shape`, `--dock-card-radius`, `--dock-control-radius`, `--dock-layer-tab-radius`, `--dock-active-shadow`, and the dock's five fill tokens (`--dock-control-hover-bg`, `--dock-control-active-bg`, `--dock-control-press-bg`, `--dock-layer-switcher-active`, `--dock-active-bg`). `PLAN.md` 3.20 left those five open, and this design answers it: the plate reads the library's two strengths and the mark reads the ink or `--seat-tone`, so no site sets a fill. The count that reads 79 today is `names14.mjs` (on `bl/dock/wi8`, `docs/tranches/BL/design/dock/wi8/measure/harness/m14/`; `wi8/RULINGS-14.md`, RU-452). The prototype used another counter, which read 190 falling to 104, so the gate's own count is still to be taken.

## 7. What each site changes

Sources: `STUDY.md` A5 for what each passes today, `wi8/RULINGS-14.md`'s drafts for the lines. The drafts told every site its round ends would become a 10 px corner. That is reversed, and each draft loses that paragraph.

| Site | In 11.5.x | By 12.0.0 |
|---|---|---|
| atlas | nothing breaks. Its `card` and `rounded` docks draw capsule ends, and its 6 px seat corners stop applying (`recipes/containers.css:49-50`, `DockPlate.vue:170`) | delete `shape` from its docks and the two corner tokens; the 28 px pin can go. Its rail sets `--dock-control-size: 2.75rem` and `inline-size: 4.5rem` (`src/platform/chrome/dock/Dock.css:18`, `:29`, on its checkout's `glass-10.1`): 72 px wide with a 36 px end, as on v11.4.1, with no change of atlas's |
| fourier | its `card` stage controls take 28 px corners for 24 (`AnimationControls.vue:392`) | delete both `shape` attributes |
| speedtest | its result strip stops being square: the dock no longer reads `--radius-dock` (`SurveyResultDock.vue:259`) | delete that line and `shape`. Its `data-tier="primary"` tab (`src/components/Dock.vue:307`) no longer makes the dock taller |
| muster | nothing | the same tier on its Run tab (`frontend/src/components/dock/CommandDock.vue:204`): its dock stays 56 px |
| slides | nothing | it sets `--dock-control-size: 2.25rem` (`src/deck/DeckView.vue:212`); its dock is a capsule of its row as laid |
| Home Assistant, gaggle, gregg, parkway, the invitation | no change of look: each asks for the capsule already | delete `shape="pill"` |
| daraksha, keyframes.js, value.js, words, bbnf-lang, dns-analysis | nothing. Each passes no `shape`, and each would have turned square on the redesign's default | nothing for shape |
| daraksha | | its ring round the selected page (`SiteDock.vue:520-530`) goes with `--dock-active-shadow` |
| gregg, gaggle, atlas | | their own current and hover fills go with the fill tokens (`wi8/RULINGS-14.md`, the gregg, gaggle and atlas drafts) |
| the invitation | | its seats draw their own edge (`.home-seat::before`, `styles.css:3096-3104`): a second outline of the site's making, to delete |
| Home Assistant | the house can colour the current tab today through `--dock-control-active-bg` (`1141:styles/controls/icon-button.css:218-219`, `1141:styles/controls/tab-button.css:124`) | one `--seat-tone` a tab, the room's colour |

**The house's other lines.** "The background of each item should be a true aurora object" is question 3. "Scrolling sometimes expands the dock and jitters the page": the house folds its dock itself, and its own rule brings a folded dock back when the page's scroll turns up (`hassio-config/frontend/src/tiles/dock_fold.ts:109-118`, on its `master`). So the opening on a scroll is the house's rule. Whether the page jitters when it does is unread, here and in the study, and the house session is asked for one reading (`PASS-17.md`).

## 8. The rows, by release

**11.5.x, on v11.4.1's dock. No name is removed.** These rows are the 11.5.0 lane's, not pass 17's.

1. The glass keeps its capsule at every scroll position: the cut corner, its keyframes and the buttons' matching clip go (`1141:styles/run.css:802`, `:920-1003`, `:1092-1217`; 160 lines).
2. Every `shape` value draws the law, and a taller dock takes the one-row end (`1141:styles/run.css:791`, `:801`, `:814-821`; `styles/shell.css:462-519`; `styles/morph.css:189-208`; 34 lines).
3. Seats are capsules, by a literal radius: the theme toggle, a segment in a dock, a layer tab, a Select's trigger and a glass Button in a dock (`STUDY.md` A2's rows).
4. The selected icon seat is one shape: no blur of its own, the fill to its edge (`1141:../../styles/glass/glass-capsule.css:61`, `:146-151`), no weaker hover, and a press that keeps a disc round.
5. The focus ring hugs its seat (`1141:styles/index.css:260`).
6. The mark moves by `translate` on the keyframe player, which v11.4.1 already carries (`1141:composables/useDockRunMark.ts:182-186` and `1141:styles/run.css:670-677` go).

The segment's 1 px frame stays in 11.5.x: it is that seat's only 3:1 until the full mark arrives.

**12.0.0.** The redesign ships in 12.0.0 (`wi8/RULINGS-14.md`, RU-459), so its branch is where this design is built: pass 17, on `bl/dock/wi8` after pass 16 closes (`PASS-17.md`). The lanes `PLAN.md` already has take what the branch does not:

| Lane | Rows |
|---|---|
| dock-names | `shape`, the corner tokens, the fill tokens and `--dock-active-shadow` removed wherever the branch's merge leaves them. The redesign's `rounded` default, its seat corner and its line do not survive |
| dock-plate | the mark at full strength with the card's colour on it; `--seat-tone`; the ring at offset 0; the strip's frame out, in a dock and on a page |
| dock-fold | the window, the hairline's two pieces, the four motions, the per-frame script out, the ceiling |
| goo | the two pieces as one layer at one strength; the filter only on BM-12's gates |

Two precept lines change with it. The plate's "full strength, held" for on and current becomes the mark (`affordance-map.md:71`, `:80-84`). And `motion-canon.md:197-198` names Safari 27.3 for `linear()`, where the study found no shipped Safari.

## 9. Where the evidence cannot decide

### The glass: firm, or frosted

The prototype's dock samples nothing. It is the card's colour at 0.892 in light and 0.872 in dark (`proto:styles/dock.css:18`, `:34`), as the owner asked through atlas on 11 November (O-260; `design/v1200/PLAN.md:287`) and as the motion study he ratified on 23 November has 12.0.0's chrome (`docs/tranches/BM/study/DESIGN.md:86`, `:169`). The 12.0.0 plan already holds it as an owner question, to be shown side by side (`PLAN.md:565`).

The challenge read it over 22 px text: the page's letters show through at about a tenth of their strength with sharp edges, where v11.4.1 blurs them by 16 px, and in every strip it is the least glass-like of the three builds (finding 6; the fold sees the same in `proto/shots/strip-open-capsule-1440.png`). His words of 29 December are later than O-260 and ask for glass like iOS 27's, and Apple's change in iOS 27 is more scattering of what lies behind (`STUDY.md`, part B). `RULING.md` itself names the root of the second ring as "a seat inside a plate that already blurs".

Three facts bound the choice.

- **A blur cannot be added to this structure later.** `.dock-glass` has an `opacity` under 1 and a `filter` (`proto:styles/dock.css:48-49`). An element with either is a backdrop root, and a `backdrop-filter` inside it samples only what is inside it (Filter Effects Module Level 2).
- **So a frosted dock gives up three things, all on that one layer.** The parting as one piece: each piece would carry its own fill, and where two overlap the fill is doubled, 1.16 from the rest of the glass on the warm page in dark and 1.02 in light (`design/fold.log`), for the 100 to 200 ms the challenge counted. The goo he ordered on 12 November, whose licence is "where the dock samples nothing" (`docs/precepts/motion-canon.md:238-245`). And form A of the shadow below, which is the layer's `filter`.
- **No Safari has read a blur inside a moving window.** The motion study left it unread (its section 3). Playwright WebKit draws the dock's glass without its blur (`STUDY.md` A3). The simulator is iOS 26.5, and the study records that under Safari 27.3's new animation system a blur did not animate right, cured in a Technology Preview and not named in 27.3's notes (`STUDY.md`, part C). Only a phone on 27.3 can show that.

**What is done.** Before any source lands, pass 17 builds the second arm on the prototype's tree: one blur on each piece's glass and none on a seat, the strength in the piece's own fill, no cast shadow, and no `opacity` or `filter` on anything that holds a piece. It reads a fold, an open and a parting with it in Chromium's GPU lane and in the simulator's Safari, and makes the two arms' pictures side by side over text and over a picture, in light and in dark. If the blur loses its place in the moving window, that frame is the reason the owner is given.

**The default is firm glass.** The fold did not turn it. Three of his own orders stand on a dock that samples nothing, the frosted arm has no reading in any Safari, and the pictures he is owed do not exist yet. It is question 1, and it is his. The strength, 0.892 and 0.872, stays in either arm: sections 2 and 3 stand on it. If he rules for frost, the glass's rules and the pieces' parts are rebuilt in that form (`proto:styles/dock.css:44-91`, `proto:composables/useDockGlass.ts:211-220`), the goo is not built, and gates 2, 5, 6, 9 and 17 are read again on it.

### The shadow

A window clips its glass's shadow, and a shadow on the window's own box is the wrong shape. Two forms:

- **A, chosen for firm glass.** One `filter: drop-shadow()` on the glass layer (`proto:styles/dock.css:49`). It follows whatever shows, the parted capsule included, and it is one paint where the redesign's glass has a shadow and two rims (`wi8:styles/dock.css:96-98`). Its children move, so the browser must make the shadow again whenever they do, and a Chromium paint count does not show that cost (finding 11). `motion-canon.md` P5 says motion leaves `filter` alone.
- **B, the retreat, and the only form under frost.** No cast shadow on a dock. In light the hairline and the fill carry it. In dark the published shadow is 12 % of near-black on a dark page already (`v12.json`).

Nothing lands before the simulator's Safari has read form A with Web Inspector's layers open on it. If the shadow's layer repaints as the glass moves, form B ships.

## 10. Gates

Each is read in headless Chromium and in Playwright WebKit unless it says otherwise, light and dark, at 390 and 1440, on the eleven dock pages of the demo. "Held" means the page's animations are paused and set to each 60th of a second (`proto/step.mjs`). Gates 1 to 4, the mark's rows of 9 and 10, and 14 hold for 11.5.x; all twenty for 12.0.0. No gate of the first design is loosened: 1 to 12 and 14 keep every clause and gain what is marked *added*; 13's instrument changes, as section 6 says; 15 to 20 are new.

**Nothing lands on the branch before the iOS 26.5 simulator's Safari has read gates 1 to 4 and 11 and the shadow of gate 9**, as `RULING.md` sets out. It shows Safari's behaviour, and no frame time is taken from it. The prototype's simulator run never started (`proto/sim.log`).

| # | Reads | Passes when | Must fail on |
|---|---|---|---|
| 1 | the glass's computed and painted corner, folded and open, with each of these set: `shape="rounded"`, `shape="card"`, `--radius-dock: 4px`, `--dock-card-radius: 2px` (`study/shapes.mjs`). *Added:* `--dock-control-size: 2.75rem` and `64px`; `data-tier="primary"` on the tabs; tabs at 34 px type; a 72 px item in the row; `--dock-layer-height: 20px`; a rail at `inline-size: 7rem`; atlas's rail (`inline-size: 4.5rem; --dock-control-size: 2.75rem`); `--dock-end: 4px` on the dock; `--radius-stadium: 4px` on `:root`; a dock mounted with two rows, on its first painted frame | every reading is half the laid cross size of one row, within 0.5 px; a dock of more than one row reads the one-row number | v11.4.1: 10, 16 and 24. The prototype: 28 on rows of 60, 74, 80 and 88 px, 18 on a 56 px row, 32 and 34 on the two rails, 4 with `--dock-end` set |
| 2 | the glass's painted outline on every held frame of a fold, an open, a parting, and a 390 px row scrolled end to end. *Added:* the rail at 390 and the capsule dock in WebKit at 1440, which the prototype's probe did not reach; a dock whose row holds a 72 px item, folded, open and between; the cut edge of every seat the glass or a fixed neighbour crosses | each frame lies within 0.75 px of a rounded rectangle at the end radius; *added:* no seat is cut by a straight line | the redesign at `ff630cb33`; v11.4.1 at 390; the prototype's rail held to 330 px and scrolled half a seat |
| 3 | every seat's and every mark's computed corner in a dock. *Added:* with `--radius-stadium: 4px` on `:root`; each icon's box against its seat | half the seat's height or more; *added:* an icon is at most seven tenths of a round seat and lies inside its mark | v11.4.1's toggle, segment and layer tab: 6, 6 and 4. The prototype with the token set: 4 |
| 4 | outlines per seat at rest, hover, press and focus (`study/edges.mjs`), and computed `backdrop-filter` on every seat in a dock. *Added:* each again with `--seat-tone` set on the seat, in both schemes | one edge per seat; under focus one more, at 0 to 2 px, with none between; `none` on every seat; *added:* on a current seat the walk finds one colour from the mark's centre to the ring's outer edge | v11.4.1: edges at -4 and 0. The redesign: -1 and 0. The prototype with a colour set: the ink round a red capsule |
| 5 | the current seat's fill against the glass, in pixels, on every witness ground, with no tone and with each of the ten section colours, set on the seat | 3 or more | every build of 29 December: 1.12 to 1.54 |
| 6 | the word and the icon on the mark, in pixels, at rest and, *added,* through a hover and a press on it; and `node design/tone.mjs`, which gains `design/fold.mjs`'s lines | 4.5 or more for a word, 3 for an icon, in every frame; the script's last line prints 3 and 4.5 or more | the cap taken out: 3.92 |
| 7 | the focus ring's 2 px band, focused against unfocused, on a current seat and on another. *Added:* with a colour set; the canvas dock's current seat and the dials at 390, which the prototype's probe lost | 3 or more over the whole band | v11.4.1 in dark: 2.27 |
| 8 | seats painting a tone at any held frame, across a choice | one at most; *added, for the case the first gate did not reach:* under Reduce Motion, where no capsule travels, the two seats of the change trade with neither above half strength while the other is, and no third seat paints one | a build that tints the hover |
| 9 | Chromium's trace over a fold, an open, a parting and a choice (`study/trace.mjs`) | after the first frame: 0 frames with layout, 0 with script, and no paint but the two icons' and a fill's colour. With form A's shadow on, the same | the redesign: 16 of 21 with layout |
| 10 | in both engines, during the same four motions: the properties `document.getAnimations()` lists, the `requestAnimationFrame` callbacks the dock registers, and style writes on the dock's nodes | only `translate`, `opacity` and the two colours on what travels; a `scale` only on a seat's own hover plate (section 2) and nowhere else; 0 callbacks; 0 writes between the first frame and the landing, at 390 too. *Added:* WebKit's count is taken with the probe's own polling off, so its 32 callbacks are the dock's or nobody's | the redesign: a callback a frame. The prototype at 390: one write |
| 11 | frames of each motion and of hover, press, focus and a tone change, both ways, and again under Reduce Motion. *Added:* a tone changed on a pressed seat and on a seat already current | no leg draws more than two fifths of its change in one 60 Hz frame, none is shorter than five frames, the first and last frames are the rests; reduced, nothing translates but the glass's ends and no fade passes 150 ms | a build with the trade's fades removed. The prototype: a tone on a pressed seat is whole in the next frame |
| 12 | the dock's sheets and script, by `git grep` | no `linear(`, `animation-timeline`, `corner-shape`, `anchor(` or `backdrop-filter` under `.glass-dock`; one `@supports`, the tone's; no `shape` prop. *Added:* no `--radius-stadium` read for a seat in a dock; no public name for the end radius | the redesign: `wi8:styles/run.css:847`. The prototype: `seat.css:19` |
| 13 | `codelines.mjs` and `names14.mjs` on the dock folder | the folder at or under 4,877 code lines plus pass 16's net outside `useDockBody.ts` (8 at `91f0697f5`); fewer names than today's 79 | the first design's own estimate, 5,150 |
| 14 | each site's build against the packed tarball, and a grep of each for `shape=` on a dock, the removed tokens and a `border-radius` on `.glass-dock`. *Added:* atlas's rail, slides's deck dock, and speedtest's and muster's primary tabs, each built from its checkout and read by gate 1 | every build passes; 0 hits at 12.0.0; each of the four is a capsule | |
| 15 | under forced colours, in Chromium, both palettes: the word and the icon on a selected seat, on the nav, the dials, the action row and the canvas tools | 4.5 or more; the fill computes to `Highlight` | the prototype: 1.0, every pixel of the word's box one value |
| 16 | every glyph under the travelling capsule, on every held frame of a choice, at 1440 and 390, light and dark | 3 or more against what lies under it, but for the leaving and the arriving seat during their own 120 ms | the prototype: 9 of 26 frames on the capsule dock |
| 17 | every held frame of an open and a fold on a dock with a capsule: lines across the two pieces where they overlap | no hairline inside the joined shape: each line finds one edge in and one out | the prototype: pictures 3 and 4 of `strip-open-capsule-1440.png` |
| 18 | `--seat-tone` set on the seat only: on a seat already current; with a token that differs by scheme, across a theme change; changed on a pressed seat | the fill's computed colour is the seat's own rule's in every case, within 200 ms; each change draws five frames or more | the prototype: `rgb(28, 25, 23)` 800 ms later; red after the theme turns; whole in the next frame |
| 19 | a selected seat's picture at rest, hovered and pressed, both schemes | the three differ: the fill stands 1.1 or more from its rest when hovered and further when pressed, eased, inside 200 ms, and gate 6 holds through it | the prototype: the same picture, byte for byte |
| 20 | pass 16's cells, `tests/components/custom/dock/dock-place.browser.test.ts` as pass 16 closes it (80 at `91f0697f5`), over the new carrier | every cell passes in both engines, with motion and under Reduce Motion | `ff630cb33`: 68 of 80 fail |

Gate 9's shadow is read once more in the simulator's Safari, with Web Inspector's layers open on it: whether the shadow's layer repaints as the glass moves. That reading can move form A to B.

## Questions for the owner

Three, each with a default, and the work goes on with it. `OWNER-READ.md` sets them beside today's dock.

1. **Firm glass, or frosted.** Section 9. Default: firm, with no blur, as he asked on 11 November. Both arms are built and shown to him side by side before the source lands, and the pictures say what frost costs: the capsule's parting as one piece, the goo, and the dock's cast shadow.
2. **The status dot.** The green dot in his picture is a disc with a ring inside it, under his words "two concentric rings like this". The first design left it alone; the challenge turned that round, and the fold takes the turn in a form that keeps WCAG 1.4.1. Default: `online` loses its inner ring and is one filled dot, everywhere. The other six states keep silhouettes of their own (`1141:../status-dot/StatusDot.vue:126-262`: a square with a cross, a disc with an orbit, a disc with a tick, a lozenge, a tile, a dashed ring), so no state is told by colour alone. A plain dot for every state, with the state only in the seat's name, would tell a sighted reader by colour alone.
3. **"The background of each item should be a true aurora object."** The same message says "each item should be coloured when on it", which is a dock seat, so "item" may be the seat here too. The first design read it as the page behind each tab. Default: the page, which is the aurora lane's, and the seat keeps one flat colour, `--seat-tone`. A moving gradient under a word cannot promise the word 4.5:1 on every frame and paints on every frame. The house session is asked which he meant before the colour lands.

**Ruled here, and shown to him** (`OWNER-READ.md` lists each as something he will see): the icon's share, seven tenths; the focus ring at 2 px beside 3; one mark on a segmented strip on a page as well, which loses the thin frame 11.3.1 gave it, by his "one shape"; a site's own square shape drawing a capsule in 11.5.x while the names stay, by his "never ever"; the parting without the goo's filter unless BM-12's gates hold.

## Not read

- Anything in a browser, by the design seat or the fold. The readings here are the study's, the prototype's and the challenge's.
- Safari, in the simulator or on a phone: the compositor claims, form A's shadow, a blur inside a moving window. The prototype's simulator run never started.
- WebKit in any form by the challenge; six runs were ahead of it in the line.
- The literal radius inside the window, and the first painted frame of a dock mounted with two rows. A server-rendered dock of more than one row rounds to half its height until its first read.
- Whether any site's dock has a row taller than its folded face. The challenge's 72 px item was a probe's.
- The prototype's carrier against pass 16's cells (section 4).
- A second-row dock that changes on both axes; a layer group in a dock; a vertical dock with a capsule; motion in dark beyond three strips; Reduce Motion in dark.
- The four behaviours behind the failing tests the challenge names (`PASS-17.md`, R4).
- The house's dock, for the jitter.
- Each site at its ref of the day: section 7 stands on the study's reading, the drafts of 24 December and the four lines the fold read on the sites' checkouts.
- The counter that reads 79 names, on the prototype.
