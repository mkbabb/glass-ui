# Sheet rows: landing (round 4)

The round started on `release/11.2.0` as read at 06:48 on 2026-12-04, local and on `origin`:
`49cc730eaeea2a111e50fcf9718c11bf53bab700`. At 08:01 the branch took three slider commits and
now reads `237e9fa69c623a82a0dc0c17b86b02715cbc8818` (read again at 08:13). They change two lines
of a comment in `sheet/detents/use.ts` that MB-08's hunk at line 76 carries as context, so the
cuts over `49cc730ea` no longer apply there. **The patches in `rows/` and `cure.patch` are cut
over `237e9fa69`**; the cuts over `49cc730ea` are kept in `rows/49cc730ea/`. Each new cut is its
old one with that context line and its index line changed (and, for the stack's cut, one hunk
header); the code is the same (ROOT.md, "The base"). By 08:29 the branch had moved again, to
`908a3d985` (five Blob, viz and fourier commits). They touch no sheet, dialog or overlay file;
`rows/mb-08.patch` and `cure.patch` apply there, and the files the other cuts touch read as at
`237e9fa69` (`r4/readings/head-908a3d985.log`).

G-HS-3 (`121063eec`), G-HF-SCROLL-1 (`b3939cbb8`) and phone-register's three rows are on the
head. MB-08 is the one row left, and **it lands after the surfaces lane's row 203**. Each patch
applies with `git apply` from the repo root; source and tests only. The readings behind each
state are in ROOT.md; every apply check is in `r4/readings/cut5.log` (the cuts over `237e9fa69`
and the old ones over `49cc730ea`), `shared5.log` and `others5.log`, each read in a private index
so no tree's files were touched. The plain cut was also checked, `--check` only, against the
release checkout's own `237e9fa69`.

| patch | sha256 | bytes | applies on | state |
| --- | --- | --- | --- | --- |
| `rows/mb-08.over-r203.patch` | `41795921203a52f5e7877d4cbe952e7600cea0d994f30e97ebf3d7eafeba6f6d` | 113,836 | the head with the surfaces lane's `r203.patch` (`200cf0db…`) | **the cut that lands**, once row 203 is on the branch. Gives the tree `02113f58…` (branch `mb5o`). Holds: a second press during the open joins the hold, and the sheet reaches its rung in every cell that froze on round 3, in Chromium and WebKit. A single press still holds the box 0 px and its click lands. A refused release springs back, and under Reduce Motion it fades out and in. The exits gate's sheet cells pass in three chromium-phone turns and two webkit-phone turns, as on the head, one turn in each engine at `237e9fa69`. In the leave cells every red cell is atlas's 400 ms cap. The browser readings other than the gate's last turns ran on its cut over `49cc730ea` (`mb4o`, `c75f93c1…`), the same code |
| `rows/mb-08.over-surfaces.patch` | `f0aeaef64ed2bef34956d6276c09755625d06f0e0f29d3e0378794cec68c305f` | 114,369 | the head with the surfaces lane's nine patches as they stood at 08:08, in their order: 85 (`362045cd…`), 67, 65, 71, 68 (`786bedd6…`), 203, 167 (`7a7a8359…`), 218, 86 | for the order where that lane's stack lands first. Gives the tree `feec3d27…` (branch `mb5s`): its sheet, dialog and slider units pass 224 of 224. Over `49cc730ea` the same patch was merged by hand over their forms of 06:55 (`mb4s`), where the critic's cells reach their rungs in both engines and one chromium-phone turn of the exits gate passes. If their rows change again, re-cut it over the forms that land: two places by hand (ROOT.md) |
| `rows/mb-08.patch` | `bad1cb25b48111bff6a1f778724eef2d7425e4a895c2a81fed1da35c0caac21c` | 115,320 | the head, plain | MB-08 alone over the head, the cut the checks read (branch `mb5`, tree `8bbe2ba4…`; over `49cc730ea`, `mb4`, `94aedd36…`). **Does not land before row 203**: on its own a refused release under Reduce Motion jumps 497 px in a frame |
| `cure.patch` | `bad1cb25b48111bff6a1f778724eef2d7425e4a895c2a81fed1da35c0caac21c` | 115,320 | the head, plain | the combined cure. G-HS-3 and G-HF-SCROLL-1 have landed, so it is MB-08 alone, the same bytes as `rows/mb-08.patch` |
| `rows/49cc730ea/mb-08.over-r203.patch` | `71c5bb4b57c3cd109c09e7af7967e95d6eee2823f4532cd80784aeb0515315bd` | 113,838 | `49cc730ea` with row 203 | the cut the browser readings ran on; does not apply over `237e9fa69` |
| `rows/49cc730ea/mb-08.over-surfaces.patch` | `9e4894cce8193028dd888c1738b16fcec0eebf5976346cc3fc19a0f36b8a5cfd` | 114,371 | `49cc730ea` with the surfaces stack (06:55 or 08:08 forms) | the same, over the stack |
| `rows/49cc730ea/mb-08.patch` | `48d8f424491a09ec8b244b047edb5502505274b56b18ea3e39cf3e49aea3ba8a` | 115,322 | `49cc730ea`, plain | the same, alone; `use.ts:76` fails over `237e9fa69` |

Round 3's patches are kept under `r3/rows/`: `mb-08.patch` (`38384053…`), `mb-08.over-r203.patch`
(`080c6c48…`) and `r203.over-mb-08.patch` (`ee5b5852…`). The last, row 203 re-cut over MB-08,
still applies on this round's `rows/mb-08.patch` and gives `mb5o`'s tree (over `49cc730ea`,
`mb4o`'s), so the two orders
still meet in one tree; the order with row 203 first is the one to take. Round 2's are under
`r2/`.

## Order

1. The surfaces lane's row 203 (`r203.patch`, `200cf0db…`) on the branch.
2. `rows/mb-08.over-r203.patch`.

If that lane's whole stack lands first, take `rows/mb-08.over-surfaces.patch` instead, re-cut if
their rows 85, 68 or 167 then differ from the forms named above. MB-08 meets row 68 at one line
of `SheetContent.vue` and row 167 at the drag's start in `detents/use.ts`. Row 85 goes in
three-way clean (ROOT.md, "The order with row 203 and the surfaces lane").

## What it stacks with

- **phone-register's `cure.patch`** (`ae79b66d…`): landed on the head, where it reverses clean.
  The two lanes share `sheet/styles.css`, and MB-08's hunks there are cut over the landed form.
- **The 11.1.4 merge** (`8a6228b55`): in the head. It carries the leave fix as landed on 11.1.2
  (`c55b2add5`), so repin-leave's `landing.patch` (`4e1fb13f…`) is not applied. It neither
  applies to the head nor reverses, because the merge holds its landed form. MB-08 depends on the
  leave fix's shape: it reads the scrim through the content's root and drops its `EXIT_EDGE`.
- **The slider rows of 08:01** (`48226de2a`, `0ade24dd8`, `237e9fa69`): in the head. They
  share one hunk with MB-08, as context only: the comment over `INTERACTIVE` in
  `detents/use.ts`, which the cuts in `rows/` carry in its new form. The sheet, dialog and slider
  units pass on each cut over them (ROOT.md, "Units").
- **The dock-rail rows** (`others5.log`, over `237e9fa69`):
  - GM-4b, GM-5 and GM-8 are on the head; each reverses clean on MB-08 and over row 203.
  - `rows/GM-12.patch` and dock-rail's `cure.patch` (both `e13f30fb…`, rewritten by that lane at
    08:03; `68aabc97…` when read at 07:59) apply plain on the head, on MB-08 and over row 203.
  - None of the open ones touches a sheet, dialog or overlay file.
- **The ports-1112 rows:** all are on the head. The sheet's rows 49, 55 and 56 came through
  11.1.2 and the merge; their old cuts in `ports-1112/patches/` no longer apply to the head,
  since the landed forms differ, and nothing is owed on them.
- **The surfaces lane** (`shared5.log`, each of its patches on MB-08 over `237e9fa69`, the same
  as over `49cc730ea` in `shared.log`; ROOT.md has each shared place):
  - 67, 65, 71, 218, 86 and 64c apply plain on MB-08;
  - 85 applies three-way clean;
  - 68, 203 and 167 conflict with MB-08 alone, and are taken in the stack's cut above. Row
    167's change to `sheet-detents.test.ts` is agreed (ROOT.md).

## The bundle ratchet

The package verifier's unpacked figure (`r4/bytes.sh`, `r4/readings/bytes.log`; the library
built at each branch, then `scripts/verify-export-types.mjs`):

- the head at `49cc730ea`: 3,158,277;
- MB-08 over it (`rows/49cc730ea/mb-08.patch`): 3,171,428, which is 13,151 more.

The figures were read before the head moved. The slider rows change the head's figure, not
MB-08's code; the two trees at `237e9fa69` were not built.

The head's committed `.bundle-ratchet` reads 3,131,947, and the verifier fails it on the head
already. With the ratchet set to each tree's own figure, both pass. Whoever lands the last row
of 11.2.0 sets the ratchet to that tree's figure; MB-08 brings no figure of its own to it.

## Semver

MB-08 is a fix only.
- No export, prop, slot, event or token is added, renamed or removed.
- `travel.ts` is a new module under `sheet/detents/`, re-exported by nothing. It now also holds
  `playPath`.
- `data-slot="modal-scrim"` is new on the scrim, and `data-past-edge` goes from the sheet.
  Neither is in the README, and no consumer reads either.

**`useSheetDetents`' types are the head's**, and it keeps its motion.
- The slide's parts and scrim, and the scrim's floor, go through `useSheetSlide`, a function of
  `detents/use.ts` that `sheet/index.ts` does not re-export. `SheetContent.vue` imports it from
  the module.
- `components/sheet/index.d.ts`, `motion.d.ts`, `detents/projection.d.ts` and
  `SheetContent.vue.d.ts` read byte for byte as the head's (`r4/readings/dts.log`).
- Called alone, `useSheetDetents` now plays its open and close on the page's frames through the
  scalar, with the box held at its size, where round 3 landed them at once. So round 3's
  question for the owner is gone.
- No consumer calls it: atlas, Home Assistant and daraksha have no line naming it, keyframes.js
  names it only in comments, and value.js only in an audit note (round 3's reading).

## For 11.2.1: the wheel listener on modal sheets

G-HF-SCROLL-1's `keepWheel` (`SheetContent.vue`, bound as `@wheel`) is a non-passive listener on
every sheet, modal ones included.
- Under a modal sheet's root lock it changes nothing a person sees.
- It still costs every wheel in the sheet a main-thread listener that can cancel.
- For 11.2.1: bind it only when the sheet is not modal.
- It is left as landed here.

## For the changelog

This goes in the 11.2.0 entry. `CHANGELOG.md` is left alone so MB-08 does not collide with the
other lanes' entries at its head.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock; the close used to shrink the box first.
  - While it slides in, a press on a control holds it where it stands until the press ends. A
    second finger, or a second press before the sheet moves on, joins the hold, and the sheet
    comes the rest of the way once the last press lifts.
  - A detent set during that press waits for the press to end.
  - A detent set at any other time, or a finger that catches the sheet, moves the box and the
    scrim on from where they stand.
  - A drag let go toward the edge asks the host to close. If the host keeps the sheet open, it
    springs back to its detent.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: there was no device. Every engine reading is
  Playwright's headless Chromium or WebKit.
- The surfaces lane's rows 85 and 68 in the forms of 08:00 were read by the units only; the
  browser cells and the gate ran on the stack of 06:55.
- After the head moved to `237e9fa69`, only the units and the exits gate's sheet cells were read
  again. The critic's cells, the press and freeze cells, and the leave cells ran on the trees
  over `49cc730ea`, with the same MB-08 code. The library was not built at `237e9fa69`.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
