# What is pressed grows into what it opens: row, card, Select, Dialog, Sheet

2026-12-31 08:12 EST (`date`). Design seat, claude-fable-5-2 by its own system identity. No browser; nothing built. A number is arithmetic (`node design/frames.mjs` prints `design/frames.log`, cited `fr:` and a section) or a line of source. `L:` the law, `../dock/grow-1231/DESIGN.md`, which stands. `O:` `OWNER-0740.md`, the owner's rules of 07:41, which win. `P:` `piece/grow-1150.patch`, the shared piece at 08:04; what it must gain is `ASKS.md`. `R:` `src/` at release/11.5.0's head, 88d748fe6. `G:` gaggle's `dashboard/src/report/`. `AT:` atlas's `owner-1230/grow-1231/PRESSES.md`.

## Four rules for a plate that rests away from what was pressed

The piece was built for a plate laid over its trigger. A Dialog, a Sheet and an enlarged card rest elsewhere, and what is pressed is a site's own row or card.

1. **Nothing of a site's is copied.** A row is a `tr` and a card holds a canvas or a map; the piece's copy is made for a button (`P:258`). The pressed thing goes out where it stands on the piece's curve (`P:237`, gone by 83 ms) while the plate's glass comes up from clear over the first box in 50 ms (`P:238`), and it comes back the same way. The first frame is the page as it was, so no hand-over can blink (`O:` 2). The dim and the plate's words wait for the glass: when the words pass a fifth the pressed thing is under a tenth behind it (`fr:` 2), and the picture over the box goes back on itself by 2.3 of 255, not 5.8; glass on glass stays between the two strengths (`fr:` 2b).
2. **The first box** is `origin`, cut to what is seen of it (its scrollers, the window) and, where it is longer than the plate, to the part the plate will stand on: a row of 1100 gives its record a bar of 640, where the piece would start at the row's end and slide 230 px. Under twice the plate's corner it is grown about its middle, to 56 px for a 44 px row or a 12 px mark (`fr:` 1); the glass is clear on that frame.
3. **Round in every frame** (`O:` 1, 3). The plate wears one corner throughout: its own (a Dialog's 28, `R:components/dialog/styles.css:20`), or the pressed thing's, held to 16 to 28, where it has none (an enlarged card). A plate that rests on the window's edge lands a corner past it, so its corners leave the window round and are never squared in view (`fr:` 3).
4. **A new size is one more trip.** When a record lands late the plate is laid out once at its new size, the cut is set in that frame to the box that was drawn, and it travels to the new one on the same spring, from what is drawn if in flight. A centred plate that gains 200 px is carried 100, so its head rides and no word steps; the largest step is 27 px a frame (`fr:` 4). Shorter, the glass keeps the old size until the cut has closed. A window's resize is no trip.

## A line for each part

| Part, by | First box | Carried | The page behind | Back; the origin gone |
|---|---|---|---|---|
| **Dialog**: `origin` (`R:components/dialog/Dialog.vue:19`), a row, a card, a tile, a mark; under `grow`, its trigger | rule 2 | Nothing. Its words, laid out before the first frame (`R:components/dialog/DialogContent.vue:197`), come up on `P:236`. A plate that rests away from the box is carried there: 320 and 226 px in `fr:` 5 | The pressed thing is hidden from first frame to last and its place kept: no row or card moves. Dim from 50 ms. The veil's frost (`R:components/dialog/ModalOverlay.vue:25`) is cut with the plate | Into it, read again: an element where it now stands, a function called again for a row drawn anew. This reverses 11.4.0 (`DialogContent.vue:204`). Gone or out of view: a fade where it stands, 150 ms (`L:` 4), and no scroll to it |
| **ExpandableContainer**: `origin` (`R:components/expandable-container/ExpandableContainer.vue:123`) | the card | its content, one subtree, moved once (below) | The component keeps the card's place at its size; today the site must (atlas's `charts/frame/ChartFrame.vue:304`) | The same order reversed; `@settle` as today |
| **Select**: `grow` | its field | The piece's copy of the field. The chosen option stands where the value stood, and those words never dip | Not dimmed; the field hidden, its place kept | The list rides so that the option pressed comes home, 72 px in `fr:` 6. Not the phone's sheet form (`R:components/select/SelectContent.vue:66`) |
| **Sheet**: `origin` or `grow` on its `Dialog` | a box on its own edge: a seat in its bar (`fr:` 7) | nothing | As the Dialog. A page that makes room changes width once, at `@settle` | Into it, else to its edge as today. A drag follows the hand; a throw goes to the edge |

## The row and the card

![Four moments of the row and of the card](figure.png)

**The row,** at 1440: a bar of 640 by 56 on its line; 640 by 206 with the glass whole at 50 ms; the record's words whole at 100; landed at 267. The row's two ends go with it. On a phone the whole row is the first box; a list's row narrower than its record carries the plate from it, 376 px (`fr:` 1).

**The card.** Its content is one subtree and cannot stand in two places (`R:components/expandable-container/styles.css:28-34`). The plate comes up over the card on the card's own ground and corner. At 50 ms the card is covered: the content moves into the plate, is laid out once at the window's size, and `moved` is called. It comes up in 90 ms from the frame it is first drawn, whole at 157 ms at best; the box lands at 267 (`fr:` 3). A slow `moved` lets the plate land empty and fill after. Back, the same in reverse.

Matched from gaggle's popup: one face at a time, the dim after the box, a fade and no scroll where the card is off the screen, focus back without a scroll (`G:motion/grow.ts:84, 172, 267`; `G:page/popup.ts:273`). Not its scaled frame or its copies (`G:motion/grow.ts:144, 164`).

## Names

None new. `grow` goes on `Select` and `Dialog`, so on a Sheet; in 11.x a site writes it (`../dock/grow-1231/RULINGS.md:7`). `origin` stays on `Dialog` and `ExpandableContainer`, `SheetContent` reads its Dialog's, and `OriginSource` (`R:components/_shared/overlay/origin.ts:18`) also takes a function that returns an element or a rect; `null` says nothing on the page opened it, a fade in place of 150 ms. `@settle`, the ExpandableContainer's (`:144`), also comes from `DialogContent` and `SheetContent`. Without `grow` or `origin` no part changes.

## Gates

Each once, at 1440 by 900 in Chromium's GPU lane (Select and Sheet at 390 by 844); "held" is each 60th.

1. **Shape and seam** (`O:`; first, from painted frames; once more in WebKit, the lane's one run there). Row and card, open and close: four round corners in fill, blur and edge in every frame; over the first box the ground never thins on the way in, and the picture never goes back by over 4 of 255.
2. **The box,** held, through an open, a close and a turn at 100 ms: within 0.75 px of `seen` (`design/sums.mjs`) for the row, the card, a trigger's Dialog, a Select and a Sheet's seat.
3. **Nothing copied, scaled or twice:** no copy of an `origin` in the document; `getAnimations()` names `translate`, `opacity` and `clip-path` alone; text boxes at resting size within 0.5 px in every held frame; the pressed thing and the plate's words never both over a fifth; a Select's value never under 0.9, its chosen option within 0.5 px of it.
4. **The page behind:** the rows beside the pressed one, the card's neighbours and the page's scroll move 0 px from the press to after the return. Layouts between first and last frame, three runs: 0 for Dialog, Select and Sheet; 1 each way for the card.
5. **A late size:** 200 px gained at 100 ms, and again at rest: one layout each; no edge steps over 0.14 of its leg in a frame; the head's words move by the carry alone.
6. **Back, gone, keys:** an `origin` scrolled 300 px, drawn anew under a function, half out of its scroller, removed, off the window: the plate lands on it, on it, on what is seen of it, fades, fades. Focus returns without a scroll; roles, names and tab order are as without `grow`; Reduce Motion fades in place, 150 ms, and hides nothing.

## Not read, and asked

- No browser drew any of this. Whether WebKit plays `opacity` on a `tr` is not read (gate 1's run). Sizes in `fr:` 5 to 7 are taken.
- The cut is now one `clip-path` on the page's thread in every engine (`P:149-151`), so the card's one layout at 50 ms holds its cut for as long as that takes. Not measured.
- Asked: (a) the pressed thing stays hidden while its record is out (`L:` 1); gaggle brings its card back under the dim (`G:motion/grow.ts:194`). (b) A Sheet from a box away from its edge, atlas's place sheet from a map's card (`AT:85`): the piece's carry does it, 360 px in `fr:` 7, and this page keeps a sheet on its edge. (c) An enlarged card's corners leave the window; resting inset and round is a site's panel style.
- Left out: a record that opens under its row (`AT:90`), a fold and Collapsible's; a card that becomes its page across a route (`AT:102`).
