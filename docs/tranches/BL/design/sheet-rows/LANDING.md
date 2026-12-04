# Sheet rows: landing (round 6)

`release/11.2.0` moved during the round. It read `908a3d985` at 10:19 on 2026-12-04 (local, the
checkout's `origin` ref and `ls-remote`), and `b172fbfedf44fcc394e6ac935fb716e2c2da26fb` from
10:41: the surfaces lane's nine rows landed at 10:22, 11.2.0-rc.4 was cut at 10:29 (`0c8e590a6`),
and the bundle ratchet was rebound at 10:31. At 11:53 it still read `b172fbfed` (the release
checkout's ref, the main checkout's `origin` ref and `ls-remote`), and every patch this LANDING
names read the hash given here (`r6/readings/head-reread.log`).

G-HS-3 (`121063eec`), G-HF-SCROLL-1 (`b3939cbb8`), phone-register's three rows and the
surfaces lane's nine are on the head. MB-08 is the one row left, and **it lands on the head as it
stands, as `cure.patch`**. The patch applies with `git apply` from the repo root; source and
tests only. Every apply check is in `r6/readings/cut8.log` and `others-rel4.log`, each read in a
private index over the round's tree, so no tree's files were touched.

## The cut

| patch | sha256 | bytes | applies on | state |
| --- | --- | --- | --- | --- |
| `cure.patch` | `631a185f2b71356060f5a913d9d9e85a1281925f68346aa4fa37ef6dbca98cbd` | 124,385 | `release/11.2.0` at `b172fbfed` (11.2.0-rc.4 and the ratchet rebind) | **the cut that lands.** Gives the tree `d72a7f3a…` (branch `mb8`). Its sheet, dialog, slider and `_shared` units pass (364), and `public-surface.spec.ts` passes 100 of 100 with a built `dist/` |
| `rows/mb-08.patch` | `631a185f2b71356060f5a913d9d9e85a1281925f68346aa4fa37ef6dbca98cbd` | 124,385 | the same | the same patch under its row's name |

It is byte for byte the cut this round wrote over `908a3d985` with the surfaces lane's nine
patches applied (`r6/rows/908a3d985/mb-08.over-surfaces.patch`): in every file MB-08 touches,
the head is those nine as their patches read (`r6/readings/rebase.log`).

It carries one change over round 5's (`r6/round6.diff`): a hold also ends on a `contextmenu` or a
`dragstart`, whatever pointer it names, with two unit cells.

**Not to land:**
- `r6/rows/908a3d985/`: this round's three cuts over `908a3d985` (over row 203 `4806607b…`, over
  the nine `631a185f…`, plain `945a7919…`). The first and third do not apply on the head
  (`SheetContent.vue:14`).
- `r5/rows/`: round 5's cuts, without this round's cure. Round 5's `cure.patch` (`45924a80…`,
  over row 203) does not apply on the head.
- `r4/rows/`: round 4's.

## For the surfaces lane's LANDING

That lane's LANDING (08:46) still names `71c5bb4b…` and `9e4894cc…` under "MB-08", round 4's
cuts over `49cc730ea`, which apply to nothing now. Its nine rows have landed. The cut to take is
this LANDING's `cure.patch`, `631a185f…`. I did not edit that lane's files.

## What it stacks with

- **The surfaces lane's nine**: on the head. MB-08 meets row 68 at one line of
  `SheetContent.vue`, and row 167 in `use.ts` at the drag's start, at `onPointerdown` (row 167's
  armed press is held as any press is) and beside `DRAG_SLOP_PX`; the cut is made over all of
  them (`r5/ROOT.md`, "S1 and the cuts", and `r4/ROOT.md`).
- **phone-register's `cure.patch`** (`ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`):
  its three rows are in the head's log (`c454c056f`, `a40a378e9`, `11c92fbc3`). Over
  `908a3d985` the patch reversed on the head, the plain cut and the cut over row 203, and not
  over the surfaces lane's nine; on the new head it neither applies nor reverses. Both are row
  68's doing: row 68 alone, over `908a3d985`, stops the reverse at `sheet/styles.css:712`, a
  hunk of phone-register's that row 68 rewrites (`r6/readings/pr-on-surfaces.log`). MB-08's
  hunks in `styles.css` are cut over the landed form.
- **The 11.1.4 merge** (`8a6228b55`): in the head, with the leave fix as landed on 11.1.2
  (`c55b2add5`), so repin-leave's `landing.patch`
  (`4e1fb13f2041653a298fa7aa4fe21a07a6cdcae69e0284b9f680bfd7d33e5151`) is not applied: it neither
  applies to the head nor reverses, and not on the cut. MB-08 depends on the leave fix's shape:
  it reads the scrim through the content's root and drops its `EXIT_EDGE`.
- **The dock-rail rows** (`r6/readings/others-rel4.log`):
  - GM-4b, GM-5 and GM-8 are on the head; each reverses clean on the head and on the cut.
  - `rows/GM-12.patch` and dock-rail's `cure.patch` (both `5d289cf5…`, as read at 11:24; this
    round read `4fea6c25…` at 10:21 and `2ea8af30…` at 10:41) apply on the head and on the cut.
    Neither touches a sheet, dialog or overlay file.
- **The ports-1112 rows:** all on the head. Their old cuts in `ports-1112/patches/` apply to
  neither the head nor the cut, since the landed forms differ, and nothing is owed on them.
- **Capsule-slot's `rows/M-26.patch`** (`28efbdb6…`) touches no sheet, dialog or overlay file.

## The bundle ratchet

The package verifier's unpacked figure (`r6/bytes.sh`, `r6/readings/bytes-mb8.log` and
`surface.log`; the library built at each branch, then `scripts/verify-export-types.mjs`):

- the head (`b172fbfed`): passes its committed `.bundle-ratchet`, 3,177,153, rebound at 10:31
  from rc.4's packed build;
- MB-08 over it (`cure.patch`): 3,190,754, which is 13,601 over the ratchet. The verifier fails
  it at 3,177,153 and passes it at its own figure.

So the cut cannot land alone: the commit that lands it also sets `.bundle-ratchet` to the
landed tree's packed figure, measured the way rc.4's rebind was (3,190,754 in this round's
tree). `cure.patch` leaves `.bundle-ratchet` alone so it does not collide with another lane's
rebind.

## Semver

MB-08 is a fix only.
- No export, prop, slot, event or token is added, renamed or removed.
- `travel.ts` is a new module under `sheet/detents/`, re-exported by nothing.
- `data-slot="modal-scrim"` is new on the scrim, and `data-past-edge` goes from the sheet.
  Neither is in the README, and no consumer reads either.
- `useSheetDetents`' types are the head's, and called alone it plays its open and close on the
  page's frames. This round changes no type: `endPresses` and the two listeners are
  module-private.

## For 11.2.1

- **The wheel listener on modal sheets.** G-HF-SCROLL-1's `keepWheel` (`SheetContent.vue`, bound
  as `@wheel`) is a non-passive listener on every sheet, modal ones included. Under a modal
  sheet's root lock it changes nothing a person sees, but it still costs every wheel in the sheet
  a main-thread listener that can cancel. Bind it only when the sheet is not modal.
- **An armed press whose release a context menu keeps** (ROOT.md, "Residuals"): row 167's arm
  ends only on that pointer's `pointerup` or `pointercancel`; ending it on `contextmenu` and
  `dragstart` too is the same small change this round makes to the hold.

## For the changelog

This goes in the 11.2.0 entry. `CHANGELOG.md` is left alone so MB-08 does not collide with the
entry rc.4 wrote.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock; the close used to shrink the box first.
  - While it slides in, a press on a control holds it where it stands until the press ends. A
    second finger, or a second press before the sheet moves on, joins the hold, and the sheet
    comes the rest of the way once the last press lifts. A press ends on its release, on its
    click, or on a context menu or a native drag that opens from it. A mouse's press on a
    native select is not held.
  - A detent set during that press waits for the press to end.
  - A detent set at any other time, or a finger that catches the sheet, moves the box and the
    scrim on from where they stand.
  - A drag let go toward the edge asks the host to close. If the host keeps the sheet open, it
    springs back to its detent.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: there was no device. Every engine reading is
  Playwright's headless Chromium or WebKit.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
