# Sheet rows: landing (round 9)

`release/11.2.0` read `b172fbfedf44fcc394e6ac935fb716e2c2da26fb` at 12:48 on 2026-12-04 (the
release checkout's ref, its `origin` ref and `ls-remote`; `r9/readings/setup.log`), the head
round 6 and the round-7 critic read: 11.2.0-rc.4's commit (`0c8e590a6`) and the bundle ratchet's
rebind (`b172fbfed`). rc.4 is not tagged yet: it waits on the slider press row
(`design/slider-press`), which lands before the tag and touches slider files only. At 14:08
the head still read `b172fbfed` (the same three reads), and every patch this LANDING names read
the hash given here (`r9/readings/head-reread.log`, `r9/readings/stack.log`). Read the head's
log again before landing: if the slider press row or anything else has landed, check
`cure.patch` over it with `git apply --check` first (it shares no file with the slider press
row).

The cut carries the phone lane's slide (its `slide.patch`, re-cut over this head in the earlier
rounds; `r5/ROOT.md`, `r4/ROOT.md`) and does not redo that lane's detents or exits.

G-HS-3 (`121063eec`), G-HF-SCROLL-1 (`b3939cbb8`), phone-register's three rows and the surfaces
lane's nine are on the head. MB-08 is the one row left, and **it lands in 11.2.0-rc.5, on the
head as it then stands, as `cure.patch`**. The patch applies with `git apply` from the repo root;
source and tests only. Every apply check is in `r9/readings/cut.log` and `r9/readings/stack.log`,
each read in a private index inside the round's own tree, so no tree's files were touched.

## The cut

| patch | sha256 | bytes | applies on | state |
| --- | --- | --- | --- | --- |
| `cure.patch` | `5d200f87f8275a43cc07507cbb20779316c3e133e5b7b8f61979c03f8a2d4107` | 126,222 | `release/11.2.0` at `b172fbfed` | **the cut that lands.** Gives the tree `7ad07dc8…` (branch `mb9`). Its sheet, dialog, slider and `_shared` units pass (366), and `public-surface.spec.ts` passes 100 of 100 with a built `dist/` |
| `rows/mb-08.patch` | `5d200f87f8275a43cc07507cbb20779316c3e133e5b7b8f61979c03f8a2d4107` | 126,222 | the same | the same patch under its row's name |

It is round 6's cut (`631a185f…`, the one the round-7 critic read and held) with one change
(`r9/round9.diff`, 2 files, 40 lines in and 7 out): a context menu or a native drag ends the
hold's presses only when the page has not cancelled it, read once the event's dispatch is over.
A page that cancels either keeps the press's release, which ends the press as any release does.
Two unit cells come with it.

**Not to land:**
- `r6/rows/b172fbfed/mb-08.patch` (`631a185f…`): round 6's cut, without this round's change. It
  applies on the head and gives `d72a7f3a…` (`r9/readings/cut.log`).
- `r6/rows/908a3d985/`, `r5/rows/`, `r4/rows/`: earlier cuts over earlier heads.

The surfaces lane's LANDING ("MB-08") defers MB-08's hashes to this file and names
`rows/mb-08.over-r203.patch` and `rows/mb-08.over-surfaces.patch`. Its nine rows have landed, so
neither name is current: the one cut is `cure.patch` (= `rows/mb-08.patch`), `5d200f87…`. I did
not edit that lane's files.

## What it stacks with

Read on the head (`rel`, tree `4b2c7209`) and on the cut (`mb9`, `7ad07dc8`), forward and in
reverse; and for each patch that applies on the head, `cure.patch` over it
(`r9/stack.sh`, `r9/readings/stack.log`):

- **The slider press row** (`slider-press/cure.patch`,
  `b83fefdff70e25a71677f0bd8babfa308aa0db0a0a56c0f4e3a3f8e92aafcba7`, as read at 13:02): applies
  on the head and on the cut, and the cut applies over it. It shares no file with the cut
  (`CHANGELOG.md`, the slider's styles, a reduce spec and two tests). It lands before rc.4's
  tag; if it lands before MB-08, the cut applies unchanged.
- **The surfaces lane's nine**: on the head. MB-08 meets row 68 at one line of
  `SheetContent.vue`, and row 167 in `use.ts` at the drag's start; the cut is made over all of
  them. Rows 68, 85, 167 and 203 reverse on the head and not on the cut, since the cut rewrites
  their lines; the other five reverse on both.
- **The surfaces lane's `r64c.patch`** (`c69c8c52b8fdf061…`, waiting on LF-9 there): changes
  `sheet/styles.css`, and applies on the head and on the cut, alone and with `cure.patch` in
  either order. Its `lf2.patch` (`a8b4de66…`, the chip, waiting on the owner) does the same and
  shares no file.
- **phone-register's `cure.patch`**
  (`ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`): its three rows are in
  the head's log (`c454c056f`, `a40a378e9`, `11c92fbc3`). The patch neither applies nor reverses
  on the head or the cut: row 68 rewrites one of its hunks at `sheet/styles.css:712`
  (`r6/readings/pr-on-surfaces.log`).
- **The 11.1.4 merge** (`8a6228b55`): in the head, with the leave fix as landed on 11.1.2
  (`c55b2add5`), so repin-leave's `landing.patch`
  (`4e1fb13f2041653a298fa7aa4fe21a07a6cdcae69e0284b9f680bfd7d33e5151`) is not applied: it
  neither applies nor reverses on the head or the cut. MB-08 is cut over the landed leave fix.
- **The dock-rail rows:** GM-4b, GM-5 and GM-8 are on the head and reverse on the head and the
  cut. `rows/GM-12.patch` and dock-rail's `cure.patch` (both
  `5d289cf5a0189d31…`, as read at 13:02) apply on the head and on the cut, and the cut applies
  over them. None touches a sheet, dialog or overlay file.
- **The ports-1112 rows:** `57-pager-end-dot-whole.patch` (`5dd6b36e294416ee…`) applies on the
  head and on the cut, alone and with `cure.patch` in either order; it touches the pager dots
  only. Of the other 26 patches in `ports-1112/patches/`, 13 reverse on the head and on the cut
  (their rows have landed) and 13 neither apply nor reverse: cuts over earlier stacks whose
  landed forms differ. Among those 13, `49-sheet-slider-keeps-drag` and
  `56-sheet-option-tap-picks` (each with its over-repin-leave form) and
  `55-sheet-close-whole-face` touch `use.ts` or `sheet/styles.css`; none of them applies on the
  head either, so nothing is owed on them here.
- **Capsule-slot's `rows/M-26.patch`** (`28efbdb6…`) shares no file with the cut. It neither
  applies nor reverses on the head or the cut as read at 13:02, for its own dock files.

## The bundle ratchet

The package verifier's unpacked figure (`r9/heavy.sh`, `r9/readings/heavy.log`; the library
built at `mb9`, then `scripts/verify-export-types.mjs`):

- the head (`b172fbfed`): its committed `.bundle-ratchet` is 3,177,153, rebound at 10:31 from
  rc.4's packed build; round 6 read the head pass it;
- MB-08 over it (`cure.patch`): **3,190,840**, 13,687 over the ratchet. Round 6's cut read
  3,190,754, so this round's change adds 86. The verifier fails the cut at 3,177,153 and passes
  it at 3,190,840.

So the cut cannot land alone: the commit that lands it also sets `.bundle-ratchet` to the landed
tree's packed figure, measured the way rc.4's rebind was. Over this head that is 3,190,840. The
slider press row changes the slider's styles, so if it lands first the figure moves; the
landing commit measures the tree it lands. `cure.patch` leaves `.bundle-ratchet` alone so it
does not collide with another lane's rebind.

## Semver

MB-08 is a fix only.
- No export, prop, slot, event or token is added, renamed or removed.
- `travel.ts` is a new module under `sheet/detents/`, re-exported by nothing.
- `data-slot="modal-scrim"` is new on the scrim, and `data-past-edge` goes from the sheet.
  Neither is in the README, and no consumer reads either.
- `useSheetDetents`' types are the head's. This round changes no type: `endPresses` and its
  listeners are module-private.

## For 11.2.1

- **The wheel listener on modal sheets.** G-HF-SCROLL-1's `keepWheel` (`SheetContent.vue`, bound
  as `@wheel`) is a non-passive listener on every sheet, modal ones included. Under a modal
  sheet's root lock it changes nothing a person sees, but it still costs every wheel in the sheet
  a main-thread listener that can cancel. Bind it only when the sheet is not modal.
- **An armed press whose release a context menu keeps** (`r6/ROOT.md`, "Residuals"): row 167's
  arm ends only on that pointer's `pointerup` or `pointercancel`. Ending it on an uncancelled
  `contextmenu` or `dragstart` too is the same small change the hold now makes.

## For the changelog

This goes in the 11.2.0 entry. `CHANGELOG.md` is left alone so MB-08 does not collide with the
slider press row's entry or rc.5's.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock; the close used to shrink the box first.
  - While it slides in, a press on a control holds it where it stands until the press ends. A
    second finger, or a second press before the sheet moves on, joins the hold, and the sheet
    comes the rest of the way once the last press lifts. A press ends on its release, on its
    click, or on a context menu or a native drag that opens from it; a menu or a drag the page
    cancels leaves the press to its release. A mouse's press on a native select is not held.
  - A detent set during that press waits for the press to end.
  - A detent set at any other time, or a finger that catches the sheet, moves the box and the
    scrim on from where they stand.
  - A drag let go toward the edge asks the host to close. If the host keeps the sheet open, it
    springs back to its detent.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: there was no device. Every engine reading is
  Playwright's headless Chromium or WebKit.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
