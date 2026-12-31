# A row, a card, a list, a dialog and a sheet that grow from what was pressed: the build, round 2

2026-12-31 11:21 EST (`date`). Build seat, claude-opus-5-6 by its own system identity. `DESIGN.md` is the design; `OWNER-0740.md` wins over it. The critic's round 1 is `critique.md`.

**Built and filmed in Chromium's GPU lane** (`film/`, `gates/film-chromium.log`, `gates/film-2.out`). The lane's one WebKit run (Playwright's build, 11:25, `gates/look-webkit.log`, `shots/webkit-*`) held four moments out and two back for each of the five parts: every plate is on its origin at the first frame, `opacity` plays on a `tr` (0.41 at 33 ms, 0.13 at 50), the cuts are round, the card's content is there at rest, nothing is left behind and no neighbour moves. It is held frames, not a film, on paper at 1440 alone; no real Safari and no iPhone has shown it.

## The critic's five, each at its root

| Found | Cause | Cure | Read |
|---|---|---|---|
| An expanded card is empty | Vue places the container's teleport in `body` before the plate's, and both stood on one rung | The scrim and the plate stand on this layer's scrim rung, `scrimZ(index)`, one under the content's, so their order in `body` says nothing (`ExpandableContainer.vue`, `under`; `styles.css`) | `shots/rest-card.png`: title, figure and close button at 1440; `film/390-paper-card`, `film/1440-dark-card`; a test |
| A Sheet's right corners are cut square | The cut landed 28 px past the plate, where nothing is painted | The cut never passes the plate. It is round and lined on all four corners in flight, and each corner takes its own value in the last few pixels before the window's edge (`grow-away.ts`, `shape`). The card has the same: its corners were cut straight at the window's sides on the way back | `film/1440-paper-sheet`, `film/1440-paper-card`; a test reads every keyframe |
| The Select shows its value twice | The words were read with the field pressed in | They are read at rest (`select/grow.ts`, `atRest`), and only the copy is drawn while it is out. Two more steps of 1 px were found and taken out: the copy's line height, and the lift of the highlighted row | `tools/value.mjs`: value, option and copy all at 137.0, 724.69 in the first seven frames; at rest the option is 0.17 px off |
| A plate leaves its trigger while both are showing | The cut, the carry and the two fades ran on one number from its start | The glass is whole at 14% of the way, the pressed thing is gone at 30%, the cut opens from 4% and the carry starts at 30% (`grow-away.ts`, `leaves`, `arrives`, `legs`). The way back is the same reversed | `film/1440-paper-dialog`, `film/1440-paper-sheet`, `film/390-paper-row`; a test |
| A second row pressed while the first goes back: the wrong row is hidden | `begin()` turned the old trip round without reading the origin | It reads the origin. Another one gives the first its own back and sets out from the second; the glass over the first fades there in 150 ms (`anew`). The same one drawn anew still turns round | `gates/film-chromium.log`, "second row out": row 3 is away and row 5 is not; "back": all six are there; a test for Dialog and Sheet |

## Changed besides, from the films

- **A side Sheet is carried by its head** (`heads`). Its words stand at its top, and the plate was a blank slab for most of the way; now "Filters" is read from the second frame and the plate opens under it. Its foot passes the window's foot on the way. This leaves `DESIGN.md`, whose Sheet opened in place.
- **The first box of a long row** is as much of the row as the record can cover, not only the part the record will stand over: 512 px of the page's 578, where it was 239. What is left of the row fades by itself.
- The dock lane's patch is taken as of 10:47 over release/11.5.0 at f56e7e1bf. Its `grow.ts` keeps the exports for this lane (`ASKS.md`).

## Unread, and what is still to be seen

1. The gates of `DESIGN.md` that count layouts were not read again. Round 1 read 5 out and 4 back for the row, the mount included (`critique.md`).
2. An origin half out of its scroller, right to left, and Dialog, Sheet and Select at 390 in dark.
3. The Dialog and the row show their foot first, since their cut opens upward from what was pressed. The head comes in the last third.
4. In the last frames of a Select's return its outline and the field's are both faintly seen, a few pixels apart.

## What is here

| File | What it is |
|---|---|
| `ready/index.html` | the page: a table whose row opens into its record, four cards that expand, a Select, a Dialog and a Sheet, each beside today's way; three grounds, and a fifth of the speed. One file, opened from disk |
| `family.patch` | the change to `src`, `tests` and the READMEs, over release/11.5.0 with the dock lane's `grow-1150.patch` under it. `tools/mkpatch.sh` makes it and tries it on both the base and a copy of the release tree (5e6dfe3a9, 11:20) |
| `changelog-rows.md` | rows for the release after 11.5.0; they are not in the patch |
| `ASKS.md` | what the shared piece must keep |
| `trees/base`, `trees/work` | the head with that patch, and with this lane's. Round 1's are in `old/` |
| `tools/film.mjs`, `tools/value.mjs` | the films and the readings above |

## How it is built

`src/components/_shared/overlay/grow-away.ts` is the travel of a plate that rests away from what was pressed, on the piece's curves, outline, spring row and player. The five parts are hosts of it.

- **Dialog, Sheet:** the content element is the plate; nothing is added round a site's markup, so its grid and its padding hold. The children fade, not a wrapper. The line round the cut is one `span` that exists in flight only.
- **ExpandableContainer:** a plate on the card's own ground and a scrim, both teleported; the content moves once `covers` says the card is covered (three tenths of the way), and goes home at the same place on the way back. `expandable-container__place` keeps its room.
- **Select:** `select/grow.ts` seats the list over its field and carries it home by the option pressed.

## Where it leaves the design

1. The Select is on `grow-away.ts`, not on `GrowPlate.vue` (`ASKS.md`, last lines): its list keeps every rule of `styles/glass/overlay-plate.css` that names it.
2. A Dialog that grows has no focus veil and a Sheet that grows has no sampler beside it: the plate's own blur is the one blur, cut with the plate. The Sheet's sampler also laid a thin shade (`src/components/sheet/styles.css`, `--_halo-ink`), so a grown Sheet's ground differs from today's by that shade.
3. With its origin gone at the close, a Sheet slides to its edge; with `origin` null it comes from its edge. A Sheet with `detents` keeps its own engine and does not grow, so atlas's phone sheets (Filters, the place sheet) do not grow yet.
4. A row that closes one record and opens another does not hand the box on; the first keeps its place and the second opens from its own origin, also when the first is still on its way back.
5. A site that sets `background-color` on `.expandable-container` no longer reaches the scrim when there is an `origin`.

## Read without a browser

| Read | By | Result |
|---|---|---|
| The trips, the five cures and the first box | `tests/components/grow-away.trips.test.ts`, `grow-away.contract.test.ts` | pass |
| The suites of command, dialog, expandable-container, select, sheet and grow | vitest, 11:07 (`gates/unit.log`) | 393 pass |
| Select and grow again, after the last two cures of 1 px | vitest, 11:20 | 98 pass |
| Types of `src` | `vue-tsc -p tsconfig.src.json`, 11:20 | clean |

Taken out of the tests in round 1: the cases that held the old scaled frame and its waiting scrim (`dialog-spring.test.ts`, `origin.test.ts`).
