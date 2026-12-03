# Sheet rows: landing

Every patch applies with `git apply` from the repo root on this lane's base:
`release/11.2.0` at `d515ec44b` (11.2.0-rc.3) with repin-leave's `landing.patch` and
phone-register's `cure.patch`. Source and tests only. The readings behind each state are in
ROOT.md, and every apply check is in `readings/apply-check.log` (`tools/apply-sr.sh`, through a
throwaway index).

| row | patch | sha256 | state |
| --- | --- | --- | --- |
| G-HS-3 | `rows/g-hs-3.patch` (5,240 B) | `21501a5b32c941b64231553c5667663b95c1bf826150e4d5d1b175ecca9ad3b3` | round 1. A press on a control in a detented sheet's header is the control's; the grip and the header's bare surface still drag. Chromium 149 (touch and mouse) and WebKit 26.5 (mouse) GREEN at 320, 390 and 430, lifted head and wrapped head; RED on the base by mouse in both engines (Chromium touch already pressed). Unit cell RED on the base, GREEN here. |
| G-HF-SCROLL-1 | `rows/g-hf-scroll-1.patch` (8,391 B) | `146a0be2647423aa5e0258ea3ac3ddfd366eca033d1cd55f184b575710d774fb` | round 1, its walk cut again along the composed path (the first cut, `18c0dcd9…`, held a list inside a component's shadow root still). The sheet cancels a wheel that nothing in it can take. Chromium and WebKit GREEN at 1440 on eight sheet shapes (the page 0 px on every part of the sheet, a list to its ends, the page's wheel beside it, nothing held after the close); RED on the base on every non-modal shape, and in WebKit on a list that fits. The swipe at 390: the page 0 px on the base and here (Chromium by touch, WebKit by script order). A list inside a component's open shadow root scrolls to its end in both engines (the first cut held it still). Units: 4 of the first 6 RED on the base, all 8 GREEN here. |
| MB-08 | `rows/mb-08.patch` (75,561 B) | `d99af1e431f33825873eaa8d4bdfe7a664697ec18a68625ff7b120c52d4d76b3` | round 1. phone-scroll's `slide.patch` re-cut over the landing form: the open and close slide the box at a fixed size. The close holds 506.39 px on every frame in Chromium and WebKit (the base shrinks to 171). The leave cells hold as on the base in both engines except atlas's 400 ms cap, which the slide's longer leave outruns (`early`, and WebKit's `wait`): the sheet's own event is right in every cell. The exits gate's sheet cells: Chromium GREEN in 3 of 3 turns (the base RED once, its 120 ms flake); **WebKit RED in 2 of 3 turns** at the press at open plus 120 ms (18/20, 8/20), where the base is GREEN 3 of 3: the click that follows Playwright's tap lands on the compositor slide where it has moved to. Open, not cured this round (ROOT.md). |
| all | `cure.patch` (88,216 B) | `45d4b7a8cacc6416492e98f6627652d55e44d479da0de03d0ccf0dab8ab67038` | the three rows together, 12 files; the tree `eed2cdf5…` |

## Order, and the shared hunk

- G-HS-3 and G-HF-SCROLL-1 touch different files; each applies alone, and they stack in both
  orders.
- G-HF-SCROLL-1 and MB-08 both touch `sheet/SheetContent.vue`, at different lines (its hunks at
  429 and 496 on the base, MB-08's nearest at 500). They stack in both orders.
- **G-HS-3 and MB-08 share a hunk** in `sheet/detents/use.ts`, `onPointerdown` (base lines 268
  to 274): G-HS-3 changes the guard's line, and MB-08 adds `takeOver()` beside it. Either
  applies alone; the second fails plain `git apply` and goes in with `git apply -3`, which
  merges clean. G-HS-3, then G-HF-SCROLL-1, then MB-08 with `-3` gives `cure.patch`'s tree,
  which is the `cure` branch's (`eed2cdf5…`, all three equal). Landing `cure.patch` whole avoids
  the three-way step.

## What it stacks with

- **phone-register's `cure.patch`** (`ae79b66d2487…`, round 4): in the base. The one file the
  two lanes share is `sheet/styles.css`, through MB-08's three hunks there (59, 711 and 756 on
  the base). Every row and `cure.patch` also apply on rc.3 with the landing form and without
  phone-register's patch, so the two lanes land in either order.
- **repin-leave's `landing.patch`** (`4e1fb13f2041…`): in the base, and needed. Without it,
  G-HF-SCROLL-1 fails in `SheetContent.vue` at 496 (the template's context) and MB-08 at 32 (the
  imports), on rc.3 alone and on rc.3 with phone-register's patch; G-HS-3 applies on both. MB-08
  also depends on its shape: it reads the scrim through the landing form's root and drops its
  `EXIT_EDGE`, as repin-leave's critic asked ("one rule for when `present` falls on the
  detented Sheet: the slide's end, or `EXIT_EDGE`, not both").
- **The 11.1.4 merge into 11.2.0** (dock-hover's `merge/MERGE.md`, tree `953beac7`): it carries
  the leave fix as it landed on 11.1.2 (`c55b2add5`), which is the landing form. On `953beac7`
  with phone-register's `cure.patch`, every row and `cure.patch` apply. If the merge lands on
  `release/11.2.0` as that tree, the patches apply as they are; repin-leave's `landing.patch` is
  then already in.
- **The ports-1112 rows.** Rows 49, 55 and 56 touch the sheet's files (`detents/use.ts`,
  `sheet-detents.test.ts`, `sheet/styles.css`) and are already in rc.3 as `a91a0fcfa`,
  `07b6dbe3f` and `fded56da7`; this base carries them. No other ports row shares a file with
  these rows (47, 52a, 52b and 146 included).
- **The dock-rail rows** (`rows/GM-5.patch`, `GM-8`, `GM-12`, `cure.patch`, `o29/GM-5.patch`):
  no file in common.
- **phone-scroll's `slide.patch`** (`f2b57944…ee09`): replaced by `rows/mb-08.patch` for 11.2.0.
  It does not apply to this base; land one, not both.

## The bundle ratchet

The verifier's unpacked figure: rc.3's committed `.bundle-ratchet` reads 3,131,947; this lane's
base (rc.3, the landing form, phone-register's `cure.patch`) reads 3,145,349 and already fails
it; with `cure.patch` the tree reads 3,152,838, so these rows add 7,489. Set `.bundle-ratchet`
once, to the tree's own figure after the last of the lanes has landed: on this lane's tree,
3,152,838. The verifier passes with the ratchet at each tree's own figure
(`readings/queue.log.bytes`).

## Semver

Fixes only. No export, prop, slot, event or token is added, renamed or removed. `travel.ts` is
a new module under `sheet/detents/`, internal to the Sheet and not on any entry point.

## For the changelog

For the 11.2.0 entry. `CHANGELOG.md` is left alone so the rows do not collide with the other
lanes' entries at its head.

- **A control in a detented sheet's header takes its press.** A button, link or field inside
  the `DialogHeader` of a sheet with detents no longer starts the sheet's drag, so its click
  lands under a mouse or a pen. The grip and the rest of the header still drag the sheet.
- **A sheet keeps its wheel.** A wheel on a sheet that nothing in the sheet can scroll (its
  head, its foot, its padding, a list at its end or one that fits) no longer scrolls the page
  behind a non-modal sheet. A list in the sheet, inside a component's open shadow root too,
  still scrolls to its ends, and a pinch is the browser's.
- **A detented sheet slides out whole.** Its open and close slide the box at the size it stands
  at, with the scrim fading on the same clock, where the close used to shrink the box first. A
  drag let go toward the edge asks the host to close, and the sheet stays where it was let go
  until the open state turns false.

## Not read this round

- iOS Safari, an iPhone, an iPad, Firefox: no device; every engine reading is Playwright's
  headless Chromium 149 or WebKit 26.5.
- A tree with the 11.1.4 merge (`953beac7`): read by `git apply --check` only, not built or run.
- A tree with the dock-rail rows or the other ports rows: they share no file with these.
- The consumers' own pages: copies of their sheets stand for them (ROOT.md).
