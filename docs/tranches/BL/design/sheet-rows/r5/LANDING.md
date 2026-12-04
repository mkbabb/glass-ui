# Sheet rows: landing (round 5)

The round started on `release/11.2.0` as read at 09:05 on 2026-12-04, local and on `origin`:
`908a3d985a48df8dc05194622d1f4e450105dd47`, the head round 4's critic read. Read again at 09:47: unchanged, local and on `origin`.

G-HS-3 (`121063eec`), G-HF-SCROLL-1 (`b3939cbb8`) and phone-register's three rows are on the
head. MB-08 is the one row left, and **it lands after the surfaces lane's row 203**. Each patch
applies with `git apply` from the repo root; source and tests only. Every apply check is in
`r5/readings/cut.log` and `others.log`, each read in a private index over the round's tree, so
no tree's files were touched.

## The cuts

| patch | sha256 | bytes | applies on | state |
| --- | --- | --- | --- | --- |
| `cure.patch` | `45924a80b04c3085d04ac5e838e7fe3f05d701b25d7925eb11e618b7b9bbdf7b` | 121,153 | the head with the surfaces lane's `r203.patch` (`200cf0db…`) | **the cut that lands**, once row 203 is on the branch. The same bytes as `rows/mb-08.over-r203.patch`. It does not apply on the head alone (`use.ts:237`, row 203's context), so it cannot land before row 203 by mistake. Gives the tree `e0e60f25…` (branch `mb6o`) |
| `rows/mb-08.over-r203.patch` | `45924a80b04c3085d04ac5e838e7fe3f05d701b25d7925eb11e618b7b9bbdf7b` | 121,153 | the same | the same patch under its row's name |
| `rows/mb-08.over-surfaces.patch` | `5546273b3d85e8bd0cabce6f1aa5fc831e22add1a7ef073aa6397bca49163e19` | 121,777 | the head with the surfaces lane's nine patches as they stand (read at 09:05 and unchanged at 09:48), in their order: 85 (`362045cd…`), 67, 65, 71, 68 (`786bedd6…`), 203, 167 (`7a7a8359…`), 218, 86 | **the cut that lands if that lane's whole stack lands first.** Gives the tree `42663c13…` (branch `mb6s`); its sheet, dialog and slider units pass 198 of 198. If their rows 68 or 167 change again, re-cut it: the places by hand are named in ROOT.md and `r4/ROOT.md` |
| `rows/mb-08.patch` | `31d4292f674105630b378f5d7fef481499ea7f75baa82df960e9b428ad251361` | 122,637 | the head, plain | **for the checks only; it does not land.** MB-08 alone over the head (branch `mb6`, tree `e8b4c1a8…`). On its own a refused release under Reduce Motion jumps about 497 px in a frame (round 3's critic, S3), which row 203's fade covers |

The three cuts carry one change over round 4's (`r5/round5.diff`): the landed close is lifted and
the scrim's floor seated (B1), and the hold skips a mouse's press on a select and ends on its
press's click (S2), with their unit cells. Round 4's cuts are kept under `r4/rows/`
(`mb-08.over-r203.patch` `41795921…`, `mb-08.over-surfaces.patch` `f0aeaef6…`, `mb-08.patch`
`bad1cb25…`), and its cuts over `49cc730ea` under `r4/rows/49cc730ea/` (`71c5bb4b…`,
`9e4894cc…`, `48d8f424…`). None of them is to land: each lacks this round's cures, and those
over `49cc730ea` do not apply over the head.

## For the surfaces lane's LANDING

That lane's LANDING (written at 08:46) names, under "MB-08", the cuts `71c5bb4b…` (113,838
bytes, 06:57) and `9e4894cc…` (114,371 bytes). Those are round 4's cuts over `49cc730ea`, now in
`r4/rows/49cc730ea/`, and they do not apply over the head. The cuts that land are this LANDING's:
- over row 203: `cure.patch` = `rows/mb-08.over-r203.patch`, `45924a80…`;
- over that lane's nine: `rows/mb-08.over-surfaces.patch`, `5546273b…`.

The orchestrator should take the hashes from here. That lane's own lines on where the two meet
(`SheetContent.vue`'s attribute pair; `use.ts`'s armed press beside the take-over) stand, and
this round adds two more in `use.ts`, `onPointerdown` and the lines beside `DRAG_SLOP_PX`
(ROOT.md, "S1 and the cuts"). I did
not edit that lane's files.

## Order

1. The surfaces lane's row 203 (`r203.patch`, `200cf0db…`) on the branch.
2. `cure.patch` (= `rows/mb-08.over-r203.patch`).

If that lane's whole stack lands first, take `rows/mb-08.over-surfaces.patch` instead.

## What it stacks with

- **phone-register's `cure.patch`** (`ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`):
  landed on the head; it reverses clean on the head and on every cut. The two lanes share
  `sheet/styles.css`, and MB-08's hunks there are cut over the landed form.
- **The 11.1.4 merge** (`8a6228b55`): in the head. It carries the leave fix as landed on 11.1.2
  (`c55b2add5`), so repin-leave's `landing.patch`
  (`4e1fb13f2041653a298fa7aa4fe21a07a6cdcae69e0284b9f680bfd7d33e5151`) is not applied: it neither
  applies to the head nor reverses, here or on any cut. MB-08 depends on the leave fix's shape:
  it reads the scrim through the content's root and drops its `EXIT_EDGE`.
- **The slider rows of 08:01** (`48226de2a`, `0ade24dd8`, `237e9fa69`): in the head. The cuts
  carry the comment over `INTERACTIVE` in its new form.
- **The dock-rail rows** (`others.log`):
  - GM-4b, GM-5 and GM-8 are on the head; each reverses clean on the head, the plain cut and the
    cut over row 203.
  - `rows/GM-12.patch` and dock-rail's `cure.patch` (both `4fea6c25…` as read at 09:21 and again at 09:48;
    round 4 read `e13f30fb…`) apply on the head, on the plain cut and over row 203. Neither touches a
    sheet, dialog or overlay file.
- **The ports-1112 rows:** all on the head. The sheet's rows 49, 55 and 56 came through 11.1.2
  and the merge; their old cuts in `ports-1112/patches/` apply to neither the head nor a cut,
  since the landed forms differ, and nothing is owed on them.
- **The surfaces lane:** row 203 is the base of the cut that lands. Over its nine, MB-08 meets
  row 68 at one line of `SheetContent.vue`, and row 167 in `use.ts` at the drag's start (round
  4's two places) and, this round, at `onPointerdown` and beside `DRAG_SLOP_PX`; the stack's cut
  takes all of them (ROOT.md here and `r4/ROOT.md`, "The order with row 203 and the surfaces
  lane"). Rows 85, 67, 65, 71, 218 and 86 do not meet MB-08 past what round 4 read.

## The bundle ratchet

The package verifier's unpacked figure (`r5/bytes.sh`, `r5/readings/bytes.log`; the library
built at each branch, then `scripts/verify-export-types.mjs`):

- the head with row 203: 3,170,348;
- MB-08 over it (`cure.patch`): 3,183,737, which is 13,389 more.

The head's committed `.bundle-ratchet` reads 3,131,947, and the verifier fails it on the head
already. With the ratchet set to each tree's own figure, both pass. Whoever lands the last row
of 11.2.0 sets the ratchet to that tree's figure; MB-08 brings no figure of its own to it.

## Semver

MB-08 is a fix only.
- No export, prop, slot, event or token is added, renamed or removed.
- `travel.ts` is a new module under `sheet/detents/`, re-exported by nothing.
- `data-slot="modal-scrim"` is new on the scrim, and `data-past-edge` goes from the sheet.
  Neither is in the README, and no consumer reads either.
- `useSheetDetents`' types are the head's, and called alone it plays its open and close on the
  page's frames (round 4). This round changes no type: `onSelect` and the click listener are
  module-private.

## For 11.2.1: the wheel listener on modal sheets

G-HF-SCROLL-1's `keepWheel` (`SheetContent.vue`, bound as `@wheel`) is a non-passive listener on
every sheet, modal ones included. Under a modal sheet's root lock it changes nothing a person
sees, but it still costs every wheel in the sheet a main-thread listener that can cancel. For
11.2.1: bind it only when the sheet is not modal. It is left as landed here.

## For the changelog

This goes in the 11.2.0 entry. `CHANGELOG.md` is left alone so MB-08 does not collide with the
other lanes' entries at its head.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock; the close used to shrink the box first.
  - While it slides in, a press on a control holds it where it stands until the press ends. A
    second finger, or a second press before the sheet moves on, joins the hold, and the sheet
    comes the rest of the way once the last press lifts. A mouse's press on a native select is
    not held.
  - A detent set during that press waits for the press to end.
  - A detent set at any other time, or a finger that catches the sheet, moves the box and the
    scrim on from where they stand.
  - A drag let go toward the edge asks the host to close. If the host keeps the sheet open, it
    springs back to its detent.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: there was no device. Every engine reading is
  Playwright's headless Chromium or WebKit.
- The stack's cut (`mb6s`) in a browser: its units only.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
