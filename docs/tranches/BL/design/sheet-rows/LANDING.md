# Sheet rows: landing

Every patch applies with `git apply` from the repo root on this lane's base: `release/11.2.0`
as it stood at 13:53 on 2026-12-03 and still stood at 23:04, `88bb811f3` (the 11.1.4 merge
landed at 13:08 as `8a6228b55`), with phone-register's `cure.patch` (sha256
`ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`, round 4, the same at 00:23
on 2026-12-04). They also apply on `88bb811f3` alone, and on round 2's first base (rc.3, `d515ec44b`, with repin-leave's
`landing.patch` and phone-register's `cure.patch`), whose sheet is the same to the line. Source
and tests only. The readings behind each state are in ROOT.md; every apply check is in
`r2/readings/cut8.log` (this base, `88bb811f3` alone, and the first base), through a throwaway
index.

| row | patch | sha256 | state |
| --- | --- | --- | --- |
| G-HS-3 | `rows/g-hs-3.patch` (6,303 B) | `6a84707a1ea45929ac74cc16b48a669c04301afee9fda86a016158db904c6b9e` | round 2. A press on a control in a detented sheet's header is the control's, looked for along the composed path, so a button in a component's open shadow root is too. Holds: on copies of atlas's head at 320, 390 and 430 a button, the shadow root's button and the close take their press by mouse in Chromium and WebKit and by touch in Chromium, and the title and grip still drag. |
| G-HF-SCROLL-1 | `rows/g-hf-scroll-1.patch` (8,391 B) | `146a0be2647423aa5e0258ea3ac3ddfd366eca033d1cd55f184b575710d774fb` | unchanged since round 1, where it held and the critic read it holding. The sheet cancels a wheel that nothing in it can take: the page 0 px at 1440 on every part of eight sheet shapes in Chromium and WebKit, and under a swipe at 390; a list, one inside an open shadow root too, scrolls to its ends. |
| MB-08 | `rows/mb-08.patch` (99,118 B) | `f7703dd153899750c2b62f8c4ed04143ea632655d43f9a46dfe8ffb733c325d0` | round 2. phone-scroll's `slide.patch` re-cut over the landing form, with the scrim's floor carried by the slide and the script, a rung written past the box handed to the rung leg, and the open held under a press that is not a drag; resumed, the open's clock matched to the base's rise. Holds: the exits gate's sheet cells pass 3 of 3 turns in chromium-phone and webkit-phone with the base passing beside them; the dim glides through a rung written during the open and holds under a press, in both engines; the leave cells match the base's but for atlas's 400 ms cap (SITES.md). |
| all | `cure.patch` (112,754 B) | `b857b0106d4e9fd7d448eb3cb0855d98cd4a510713061e1c0570e8bbb0043157` | the three rows together, 12 files; on this base the tree `43beb3fd…` (branch `cure8`), on `88bb811f3` alone `c54c886e…`, on the first base `f4bc0070…` |

Round 1's patches (`21501a5b…`, `146a0be2…`, `d99af1e4…`, `45d4b7a8…`) are replaced; copies are
in `r2/readings/round1-*.patch`. So are this round's first cut of MB-08 and `cure.patch`
(`c9beab8d…`, `b8291198…`), whose hold took the page's clock (ROOT.md, "Which time the hold
takes"), and the cut standing when the round was stopped for the reboot (`5ada1380…`,
`cf3e1a3c…`, kept as `r2/readings/cure4-mb-08.patch` and `cure4-cure.patch`), whose open ran
behind the base's (ROOT.md, "The rise's clock"). The resumed round's first cut (`69cecf79…`,
`ded6d08c…`, `cure7`) differs from this one only in a type in `sheet-travel.test.ts`'s mock,
which the test project's typecheck read as an error.

## Order, and the shared lines

- G-HS-3 and G-HF-SCROLL-1 touch different files; each applies alone, and they stack in both
  orders.
- G-HF-SCROLL-1 and MB-08 both touch `sheet/SheetContent.vue`, at different lines (its hunks at
  429 and 496 on the base, MB-08's nearest at 500). They stack in both orders.
- **G-HS-3 and MB-08 touch neighbouring lines** of `sheet/detents/use.ts`: G-HS-3 changes the
  drag's guard line (base 271), and MB-08 splits `onPointerdown` around it (base 263 to 268 and
  271 to 278) without changing it. Either applies alone; the second fails plain `git apply` in
  either order and goes in with `git apply -3`, which merges clean. In all three orders
  (G-HS-3, G-HF-SCROLL-1, MB-08; MB-08, G-HF-SCROLL-1, G-HS-3; G-HF-SCROLL-1, MB-08, G-HS-3)
  the result is `cure.patch`'s tree, on this base, on `88bb811f3` alone and on the first base.
  Landing `cure.patch` whole avoids the three-way step.

## What it stacks with

- **phone-register's `cure.patch`** (`ae79b66d2487…`, round 4): in the base. The one file the
  two lanes share is `sheet/styles.css`, through MB-08's three hunks there (59, 711 and 756 on
  the base). Every row and `cure.patch` also apply on `88bb811f3` without phone-register's
  patch, and phone-register's patch applied after `cure.patch` there gives the same tree,
  `43beb3fd…`: the two lanes land in either order. The same held on the first base.
- **The 11.1.4 merge** (`8a6228b55`): in the base. It carries the leave fix as it landed on
  11.1.2 (`c55b2add5`), so repin-leave's `landing.patch` is no longer applied: on the first base
  it stood in for the merge, and the sheet's, the dialog's and the overlay's files read the same
  on both bases. On rc.3 without the leave fix, G-HF-SCROLL-1 fails in `SheetContent.vue` at
  496 and MB-08 and `cure.patch` at 254; G-HS-3 applies. MB-08 depends on the leave fix's shape:
  it reads the scrim through its root and drops its `EXIT_EDGE`, as repin-leave's critic asked
  ("one rule for when `present` falls on the detented Sheet: the slide's end, or `EXIT_EDGE`,
  not both").
- **The ports-1112 rows.** Rows 49, 55 and 56 touch the sheet's files (`detents/use.ts`,
  `sheet-detents.test.ts`, `sheet/styles.css`) and were in rc.3 as `a91a0fcfa`, `07b6dbe3f` and
  `fded56da7`; rows 47, 52a, 52b and 146 landed after the merge (`2891db7b0`, `5239d467e`,
  `e9af5121b`, `8c2edbd54`). All are in the base, and none of the later ones touches a file these
  rows touch.
- **The dock-rail rows** (`rows/GM-5.patch`, `GM-8`, `GM-12`, `cure.patch`, `o29/GM-5.patch`), and
  the dock, select, tabs, disclosure, paper and aurora commits that landed after the merge (in
  the base): no file in common with these rows.
- **phone-scroll's `slide.patch`** (`f2b57944…ee09`): replaced by `rows/mb-08.patch` for 11.2.0.
  It does not apply to this base; land one, not both.

## The bundle ratchet

The package verifier's unpacked figure (`tools/lib-bytes.sh`, `r2/readings/bytes-base2.log`,
`bytes-cure7.log`; `cure8` differs from `cure7` only in a test): the base 3,152,294, the cure
3,163,999, so the rows add 11,705 (round 1's added 7,489; the floor, the hold and the clock are
the rest). `88bb811f3`'s committed `.bundle-ratchet` reads 3,131,947, and the verifier fails it
on the base already (this lane did not read `88bb811f3` without phone-register's patch). With
the ratchet at each tree's own figure, both pass. Whoever lands the last row of
11.2.0 sets the ratchet to that tree's figure; these rows bring no figure of their own to it.

## Semver

Fixes only. No export, prop, slot, event or token is added, renamed or removed. `travel.ts` is a
new module under `sheet/detents/`, re-exported by nothing. `data-slot="modal-scrim"` is new on
the scrim and `data-past-edge` goes from the sheet; the README names neither, and no consumer
reads either.

One type changes shape. `useSheetDetents` is reachable through the `./sheet` subpath
(`sheet/index.ts` re-exports it, and `dist/sheet.d.ts` re-exports that index). Its options
gained `parts` and `scrim` in round 1 (from `slide.patch`), both optional, and in round 2 its
return gains `floor` and `scrim` takes the floor as its second argument (round 1 passed the
slide's size there). `SheetContent.vue` is the only caller. The README, the CHANGELOG and
MIGRATION.md never name the composable, and no consumer calls it: atlas, Home Assistant and
daraksha have no line naming it, keyframes.js names it only in comments, and value.js only in
an audit note about keyframes.js (`git grep` at each one's `origin/master`, Home Assistant's
local `master`, atlas's `u/o45-atlas`). No
binding is added to any entry point; whether an optional member on this type counts as a new
public name for 11.2.0 is the owner's call.

## For the changelog

For the 11.2.0 entry. `CHANGELOG.md` is left alone so the rows do not collide with the other
lanes' entries at its head.

- **A control in a detented sheet's header takes its press.** A button, link or field inside
  the `DialogHeader` of a sheet with detents, one inside a component's open shadow root
  included, no longer starts the sheet's drag, so its click lands under a mouse or a pen. The
  grip and the rest of the header still drag the sheet.
- **A sheet keeps its wheel.** A wheel on a sheet that nothing in the sheet can scroll (its
  head, its foot, its padding, a list at its end or one that fits) no longer scrolls the page
  behind a non-modal sheet. A list in the sheet, inside a component's open shadow root too,
  still scrolls to its ends, and a pinch is the browser's.
- **A detented sheet slides in and out whole.** Its open and close slide the box at the size it
  stands at, with the scrim fading on the same clock, where the close used to shrink the box
  first. While it slides in, a press on a control holds it where it stands until the press
  ends, and a detent set or a finger that catches it moves the scrim on from where it stands.
  A drag let go toward the edge asks the host to close, and the sheet stays where it was let
  go until the open state turns false.

## Not read

- iOS Safari, an iPhone, an iPad, Firefox: no device; every engine reading is Playwright's
  headless Chromium 149 or WebKit 26.5.
- dock-hover's earlier merge tree (`953beac7`): read by `git apply --check` in round 1 only;
  the merge that landed (`8a6228b55`) is in this base, built and run.
- A tree with the dock-rail rows or the other ports rows: they share no file with these.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
