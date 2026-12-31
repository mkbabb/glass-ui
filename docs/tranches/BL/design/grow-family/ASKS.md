# Asked of the shared piece, for the row, the card, Select, Dialog and Sheet

2026-12-31 08:12 EST (`date`). From the design seat; the build seat adds below and marks what it has taken into this lane's copy. `P:` is `piece/grow-1150.patch`, the dock lane's patch as it stood at 08:04 (`cp -c`); `fr:` is `design/frames.log`; the functions named are in `design/sums.mjs`. Each line says what `DESIGN.md` needs and where the piece stands. None is a second engine: each is a change in `grow.ts`.

1. **A lender from an `origin`.** `lenderOf` takes a trigger (`P:188`) and `measure` reads `lender.el` (`P:336-338`). Needed: an element, a rect, or a function that returns either, read through `readOrigin` at the open and again at the close. A rect has nothing to hide.
2. **Nothing copied for an `origin`.** `picture` copies a trigger's children (`P:258`) and `lend` takes the lender away in one frame (`P:303`, `[data-lent]` at `P:779`). Needed: no copy; the origin's own `opacity` played from the number on `leaves` (`P:237`), with `data-lent` set once it is at 0 and taken off once it is back at 1. A Dialog's trigger goes the same way: `measure` lays the copy against the plate at rest (`P:353`), so under a carry it would stand off by the carry.
3. **The seam.** Over an origin with a ground of its own, of strength `ao`, the glass plays `matched(q, ao, ap)` where it plays `arrives` today (`P:238`): stacked, 0.80 and 0.85 stay between 0.80 and 0.85, not up to 0.91. The dim behind a Dialog or a Sheet starts at 0.30 of the way (`dim`), where the scrim reads the mount's lead from the first frame (`src/components/dialog/DialogContent.vue:292` at 88d748fe6): 2.3 of 255 back on itself, not 5.8 (`fr:` 2b).
4. **The first box.** `measure` carries the plate when the lender stands past it (`P:343-347`), so a row of 1100 starts its record of 640 at the row's end, 230 px to one side (`fr:` 1). Needed before the legs: `firstBox(origin, rest, corner)`: cut to what is seen (the origin's scrollers and the window), cut to the plate's span where the origin is longer, grown to twice the corner about its middle.
5. **The plate's own corner.** The corner is the lender's, held to 16 to 32 (`P:200`). Needed: the caller may give it (a Dialog's 28, a Sheet's, the card's for an enlarged card), and it does not travel.
6. **A corner past the window.** Needed: on a side that is the window's edge, the cut lands a corner past the plate's own box (an inset under 0), so a round corner leaves the window and is never squared in view (`fr:` 3).
7. **A trip between two boxes of one plate.** From the box drawn to a new resting box when the plate's size changes, from what is drawn if in flight; the glass keeps the larger of the two until the cut has closed.
8. **A carry the caller gives.** `shift` comes from the lender alone (`P:347`). Needed: a gap added to it: 100 px for a centred plate that gains 200 (`fr:` 4), and the distance of the option pressed for a Select's close (72 px in `fr:` 6).
9. **Words in a copy that hold.** Under a Select the copy's words stand until the chosen option under them is whole, and that option's own words are not drawn until then, so the value is never under 0.9 (`DESIGN.md`, gate 3).
10. **A host with no popper.** `grow-host.ts` places a plate through the popper (`P:79`). A Dialog's content, a Sheet's and the container's panel are placed by their own styles: their host is this lane's to write around the same `GrowPlate.vue`.
11. **What comes late.** What is laid out after the first frame (the card's content, a record that loads) comes up in 90 ms from the frame it is first drawn (`late`), not on the number.
12. **The landing said.** `land` (`P:460`) tells its caller, for `@settle`.

## The build seat, 09:05 (`date`)

The shared piece is taken as it stood at 08:04 and is changed in three ways only, all in `grow.ts`: its curves, `outline`, `alphaOf`, `solid`, `Point` and `FADE` are exported; the body of `lend` is an exported `lendGlass(el, on)`; one sentence of its head comment names the file beside it. A later cut of the piece therefore needs those exports and nothing else. `GrowPlate.vue`, `grow-host.ts` and `playSpring.ts` are untouched. `grow.css` gains three blocks.

A plate that rests away from what was pressed is `src/components/_shared/overlay/grow-away.ts`. It plays the piece's curves, its outline and its spring row with `playSpring`, and holds what the twelve lines ask for that a plate over its trigger has no use for. All twelve are met there, not in the piece:

| Line | Where |
|---|---|
| 1, 2 an origin, never copied | `fromOrigin`, `fade`; `OriginSource` takes a function (`origin.ts`) |
| 3 the seam | `matched`, `dims` |
| 4 the first box | `shown`, `firstBox` |
| 5 the plate's own corner | `cornerOf`; `corner` for the card |
| 6 a corner past the window | `home` |
| 7 a new size | `reseat` |
| 8 a carry the caller gives | `gap` |
| 9 words that hold | `riders`, and the copy in `select/grow.ts` |
| 10 no popper | `laid()`, called by each part once its plate is in the page |
| 11 what comes late | `show` in `ExpandableContainer.vue` |
| 12 the landing said | `landed`, `present` |

Asked of the dock lane: keep the exports. If it wants one file, `lenderOf`, `picture` and the wash are what only its plates need, and the travel of `grow-away.ts` can carry both.

The design has the Select on the piece (`GrowPlate.vue`). It is built on `grow-away.ts`: the list's own element is the plate, so its glass, its bound and its rows keep every rule of `overlay-plate.css` that names `[data-slot="select-content"]`, and only the value's words are copied.

## Round 2, 2026-12-31 11:21 EST

The patch of 10:47 is under this lane now. Exports used: `Point`, `smooth`, `holds`, `FADE`, `alphaOf`, `solid`, `lendGlass`. `outline`, `leaves` and `arrives` are this lane's own: a plate that is carried has to be whole sooner, and its corners differ from each other near the window's edge.
