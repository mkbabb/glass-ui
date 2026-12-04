# Sheet rows: landing (round 3)

The base is `release/11.2.0` as read at 03:55 on 2026-12-04 and again at 05:36, local and on `origin`:
`b3939cbb842013b9b2959dbf6300d6ab4638a897`. G-HS-3 (`121063eec`), G-HF-SCROLL-1 (`b3939cbb8`)
and phone-register's three rows are on it. MB-08 is the one row left. Each patch applies with
`git apply` from the repo root; source and tests only. The readings behind each state are in
ROOT.md; every apply check is in `r3/readings/cut.log`, `over203.log` and `stack-sheet.log`,
each read in a private index so no tree's files were touched.

| patch | sha256 | bytes | applies on | state |
| --- | --- | --- | --- | --- |
| `rows/mb-08.patch` | `38384053c1b94cfb1f8b9b6529d8e4d8a641b2aebeeaee946c7d1fa64bd20953` | 107,099 | the head, plain | round 3. Holds: a rung written under a press made during the open holds the box 0 px under the press and the click lands, in Chromium and WebKit; a refused release toward the edge springs back to its rung; the useSheetDetents types are the head's. The exits gate's sheet cells pass on it in three turns in chromium-phone and two in webkit-phone, as on the head beside it in each turn. The units, the typecheck and the leave cells hold; atlas's 400 ms cap is the one figure to change (SITES.md). |
| `cure.patch` | `38384053c1b94cfb1f8b9b6529d8e4d8a641b2aebeeaee946c7d1fa64bd20953` | 107,099 | the head, plain | MB-08 alone over the head: the same bytes as `rows/mb-08.patch`. On the head it gives the tree `35bbcbce…` (branch `mb3`) |
| `rows/mb-08.over-r203.patch` | `080c6c48f1801c399342a0a29ddd8f1eb3673291dea5cca749edddeb2be6af6d` | 105,615 | the head with the surfaces lane's `r203.patch` (`200cf0db…`) | MB-08 for the order row 203 first. Gives the tree `6cfe6ddd…` (branch `mb3o`) |
| `rows/r203.over-mb-08.patch` | `ee5b5852898bc5be6837dcf72d5721098f150faf4f632562ba52f12a213f101a` | 5,243 | the head with `rows/mb-08.patch` | the surfaces lane's row 203 re-cut over MB-08, for the order MB-08 first; theirs to take or re-cut. Gives the same tree, `6cfe6ddd…` |

Round 2's patches are kept under `r2/`: `r2/cure.patch` (`b857b010…`), `r2/rows/mb-08.patch`
(`f7703dd1…`), `r2/rows/g-hs-3.patch` (`6a84707a…`, landed as `121063eec`) and
`r2/rows/g-hf-scroll-1.patch` (`146a0be2…`, landed as `b3939cbb8`). Round 2's MB-08 no longer
applies plain on the head (G-HS-3's guard line sits inside one of its hunks); it goes in with
`git apply -3`.

## The order with surfaces row 203

Either order lands, to one tree (`6cfe6ddd…`, checked in `r3/readings/cut.log`):

- **MB-08 first:** `rows/mb-08.patch`, then `rows/r203.over-mb-08.patch`.
- **Row 203 first:** the surfaces lane's `r203.patch` as it stands (`200cf0db…`), then
  `rows/mb-08.over-r203.patch`.

The surfaces lane's `r203.patch` does not apply on MB-08, and its `r203.over-sheet-rows.patch`
(`c72eb2e1…`, cut over round 2) does not apply on round 3's MB-08 either.

The tests that survive in either order:
- MB-08's `sheet-travel.test.ts` (18 cells), with round 2's two late-answer cells gone ("stays
  where the finger let it go while the host keeps the sheet open", "leaves from where it was let
  go, toward the edge, when the host closes later"). In their place are "springs back to the rung
  it left, at once, when the host keeps the sheet open" and "leaves from its rung when the host
  closes later". "Leaves from where the finger let go when the host closes in its answer" stays.
- Row 203's `sheet-refused.test.ts`, unchanged.

The sheet and dialog folders on the stacked tree: 145 passed in 22 files. Row 203's test fails
on MB-08 alone, which does not fade a refused release under reduced motion; it lands with
row 203.

## What it stacks with

- **phone-register's `cure.patch`** (`ae79b66d…`): landed on the head, where it reverses clean.
  The two lanes share `sheet/styles.css`. MB-08's hunks there were cut over the landed form.
- **The 11.1.4 merge** (`8a6228b55`): in the head. It carries the leave fix as landed on 11.1.2
  (`c55b2add5`), so repin-leave's `landing.patch` (`4e1fb13f…`) is not applied. It no longer
  applies to the head, because the merge holds it. MB-08 depends on the leave fix's shape: it
  reads the scrim through the content's root and drops its `EXIT_EDGE`.
- **The dock-rail rows:**
  - GM-4b and GM-8 are on the head; each reverses clean on MB-08.
  - `rows/GM-5.patch` (`6372b3b2…`), `rows/GM-12.patch` (`f5b8b78c…`) and dock-rail's
    `cure.patch` (`997e1da4…`) apply plain on MB-08, and after it with row 203.
  - None shares a file with MB-08.
- **The ports-1112 rows:** all are on the head.
  - The sheet's rows 49, 55 and 56 came through 11.1.2 and the merge.
  - 44, 45, 47, 48, 51, 52a, 52b, 53, 54, 60, 61, 62, 64a and 146 landed on 11.2.0.
  - None is open. Their old cuts of rows 49, 55 and 56 no longer apply to the head, since the
    landed forms differ; nothing is owed on them.
- **The surfaces lane** (ROOT.md, "Shared hunks with the surfaces lane", has every shared hunk):
  - `r64c`, `r65` and `r71` apply plain on MB-08.
  - `r85` applies three-way clean.
  - `r68`, `r167` and `r203` conflict as cut over the head. The over-sheet-rows cuts of
    `r68`, `r85` and `r167` apply plain on round 3's MB-08, in that order after the three
    plain ones, and so does dock-rail's pair after them.
  - Row 203's orders are above.

## The bundle ratchet

The package verifier's unpacked figure (`r3/bytes.sh`, `r3/readings/bytes.log`; the library
built at each tree, then `scripts/verify-export-types.mjs`):

- the head: 3,155,435;
- MB-08: 3,167,285, which is 11,850 more. Round 2 read 11,705 for its three rows together, on
  its own base.

The head's committed `.bundle-ratchet` reads 3,131,947, and the verifier fails it on the head
already ("increase forbidden: 3155435 > 3131947"). With the ratchet set to each tree's own
figure, both pass. Whoever lands the last row of 11.2.0 sets the ratchet to that tree's figure.
MB-08 brings no figure of its own to it.

## Semver

MB-08 is a fix only.
- No export, prop, slot, event or token is added, renamed or removed.
- `travel.ts` is a new module under `sheet/detents/`, re-exported by nothing.
- `data-slot="modal-scrim"` is new on the scrim, and `data-past-edge` goes from the sheet.
  Neither is in the README, and no consumer reads either.

**`useSheetDetents`' types are the head's.** It is reachable through the `./sheet` subpath.
- The slide's parts and scrim, and the scrim's floor, now go through `useSheetSlide`, a function
  of `detents/use.ts` that `sheet/index.ts` does not re-export. `SheetContent.vue` imports it
  from the module.
- Built at the head and at the cut, these declarations read byte for byte the same:
  `components/sheet/index.d.ts`, `motion.d.ts`, `detents/projection.d.ts` and
  `SheetContent.vue.d.ts` (`r3/readings/dts.log`).
- `detents/use.d.ts` adds the internal names, and `UseSheetDetentsOptions` and
  `UseSheetDetentsReturn` keep their members.

**One behaviour changes.** `useSheetDetents` called alone has no slide, so its open and close
land at once where the head ran its spring.
- `SheetContent.vue` is its only caller.
- The README, the CHANGELOG and MIGRATION.md never name it.
- No consumer calls it: atlas, Home Assistant and daraksha have no line naming it, keyframes.js
  names it only in comments, and value.js only in an audit note. This was read with `git grep`
  at each one's `origin/master`, Home Assistant's local `master` and atlas's `df36993`.
- If the owner wants the standalone composable to keep its spring, that is a small follow-up:
  the open and close would settle on the scalar when no parts are given.

## For 11.2.1: the wheel listener on modal sheets

G-HF-SCROLL-1's `keepWheel` (`SheetContent.vue` 453 on the head, bound at 531 as `@wheel`) is a
non-passive listener on every sheet, modal ones included.
- Under a modal sheet's root lock it changes nothing a person sees.
- It still costs every wheel in the sheet a main-thread listener that can cancel.
- For 11.2.1: bind it only when the sheet is not modal.
- It is left as landed here.

## For the changelog

This goes in the 11.2.0 entry. `CHANGELOG.md` is left alone so MB-08 does not collide with the
other lanes' entries at its head.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock; the close used to shrink the box first.
  - While it slides in, a press on a control holds it where it stands until the press ends.
  - A detent set during that press waits for the press to end.
  - A detent set at any other time, or a finger that catches the sheet, moves the box and the
    scrim on from where they stand.
  - A drag let go toward the edge asks the host to close. If the host keeps the sheet open, it
    springs back to its detent.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: there was no device. Every engine reading is
  Playwright's headless Chromium or WebKit.
- A tree with every surfaces patch and MB-08 built and run together. The stacked order was read
  by `git apply` only, and the units were run only on MB-08 with row 203.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
