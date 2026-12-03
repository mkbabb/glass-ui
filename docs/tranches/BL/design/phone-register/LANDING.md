# Phone register: landing

Every patch applies with `git apply` from the repo root on `release/11.2.0` at `d515ec44b`
(11.2.0-rc.3): source, tests and README only. The readings behind each state are in ROOT.md, and
every apply check is in `readings/r3/apply-check.log`.

| row | patch | sha256 | state |
| --- | --- | --- | --- |
| G-HS-2 | `rows/g-hs-2.patch` (9,850 B) | `32cbafb56d49…` | round 3. The pinned header alone, one `:has()` for the four rules, hidden headers keep the grip's row (S1, S3, S4). Chromium GREEN at 320, 390, 430 and 1440, RED on the base; the wrapper, `v-show`, `v-if` and `hidden` keep the base's row; without `:has()` the sheet is the base's in Chromium, WebKit 26.5 and Firefox 151. WebKit 26.5 GREEN on every sheet cell, RED on the base. |
| G-HF-SCROLL-2 | `rows/g-hf-scroll-2.patch` (26,776 B) | `02b23ef8db6e…` | round 3. A press whose start is unheard counts no finger; a lost lift ends at the next touch (S2). Chromium GREEN (touch, script order, taps; the closed root as the base, the backdrop and open root waiting), RED on the base. Units GREEN; two new cases RED on round 2's lock. WebKit 26.5 the same in script order and taps (no touch swipe in Playwright WebKit). |
| G-SCROLL-1 | none | | already on the base: every text field reads 16 px under a coarse pointer. |
| G-hover-1, G-HF-MAP-1 | `rows/g-hover-1-g-hf-map-1.patch` (4,084 B) | `fb4b83d3ffa8…` | round 2's, unchanged. Chromium and WebKit 26.5 GREEN at 320 and 390, desktop unchanged, RED on the base. |
| all | `cure.patch` (40,710 B) | `1538beb4e3d3…` | the three row patches together: 12 files, 585 insertions, 52 deletions |

The rows touch disjoint files, so they land in any order and each one alone; applied together
they give `cure.patch`'s tree (`0401e63f`). Full hashes: `shasum -a 256 rows/*.patch cure.patch`.
Round 2's patches are kept as `rows/round2/` (G-HS-2 `698f008c1051…`, G-HF-SCROLL-2
`687fd82442ba…`, the type row `fb4b83d3ffa8…`) and `cure-round2.patch` (`54a0ac1f2042…`); round
1's as `rows/round1/` and `cure-round1.patch`.

## What it stacks with

The one file this lane shares with the others is `src/components/sheet/styles.css`. Its hunks
there are at 81, 302, 312, 389 and 619 on the base.

- **Repin-leave's `landing.patch`** (`4e1fb13f2041…`): hunks at 73 and 422, none in common.
  It applies forward on the base, and it and `cure.patch` stack in both orders.
- **The leave fix as it landed on `release/11.1.2`, `c55b2add5` (11.1.4):** its
  `sheet/styles.css` hunks are repin-leave's two. Its diff and `cure.patch` stack in both orders,
  and each row applies on top of it.
- **The phone lane's `slide.patch`** (`audit/phone-scroll/slide.patch`, `f2b57944cfdc…`): it does
  not apply to the base (its `SheetContent.vue` hunk fails: that lane's rebase). Its
  `sheet/styles.css` hunks (59, 573 and 613: the side sheet's width rule and the past-edge
  translate), taken alone with `--include`, stack with `cure.patch` in both orders.
- **Dock-hover's merge of 11.1.4 into `release/11.2.0`** (`design/dock-hover/merge/MERGE.md`,
  tree `953beac7`): every patch of this lane applies on it. The sheet stylesheet's hunks land 8
  lines later (hunks 1 to 4) and 13 (hunk 5), the leave fix's two hunks. `slide.patch`'s styles
  hunks and then `cure.patch` also apply there. If the merge lands on `release/11.2.0` as that
  tree, the patches apply as they are, at those offsets.
- **Already in the base:** the phone lane's fix (`cec95c8e5`; its `landing-1112.patch` applies in
  reverse, and this lane's lock row builds on its `root-scroll-lock.ts`) and dock-frames' landing
  (`0f76cef5b`; neither of its patches applies either way, and they share no file with this lane).

## The bundle ratchet

This lane moves the packed bytes from 3,131,947 to 3,136,812 (+4,865), measured by `npm pack`
after the library build of the cure. `.bundle-ratchet` needs its rebind at landing, to 3,136,812
for this lane alone, or to the figure measured after whatever else lands beside it. The patch
leaves the file alone. With the file at 3,136,812 the package verifier is CLEAN on the built cure,
and `tests/public-surface.spec.ts` passes all 100.

## Semver

A minor:
- one new public name, `useRootScrollLock`, on `/dom` and the root barrel, documented in README;
- one new token, `--type-caption-floor`, on `:root` (not in `@theme`, so `.published-roster`
  does not move);
- nothing renamed or removed.

The 14 px small step is the owner's ruling, kept. The text fields' 16 px and the export's name
are kept.

## For the changelog

These are for the 11.2.0 entry. `CHANGELOG.md` is left alone so the rows do not collide with the
other lanes' entries at its head.

- **A bottom sheet's leading header shares the close button's row.** On a bottom sheet with
  detents whose first child is a `DialogHeader` that shows (not `sr-only`, `hidden` or hidden by
  `v-show`):
  - the grip moves into the plate's top padding;
  - the header keeps the close button's gutter at its end;
  - a title that leads the header is centred on the button's 44 px row.

  Every other bottom sheet keeps the grip's row, as does every sheet in a browser without
  `:has()`.
- **`useRootScrollLock`**, on `/dom` and the root barrel, holds the page still while `active()`
  is true, through the one counted lock glass's modal scrim, `ExpandableContainer` and
  touch-opened surfaces take. When the last hold lets go while a finger is down, the page waits
  for the finger to lift, also when the pressed element leaves the page. A press the lock cannot
  hear to its end (inside a closed shadow root) lets go as before.
- **Captions and small controls read 14 px on touch.** Under a coarse pointer the caption step
  floors at 14 px (`--type-caption-floor`), and the `-sm` control rung is the caption step. So
  `sm` and `xs` Buttons, Badge `sm`, menu secondaries and shortcuts read 14 px at the least.
  Under a mouse nothing changes.

## Not read this round

- the consumers' own suites and pages, and atlas's side sheet after its head's lift;
- daraksha's route totals on 11.2.0;
- Firefox 114 to 120 themselves (read by selector logic and by deleting `:has()` rules);
- touch in WebKit, and Safari on a device.

SITES.md's notes were read from each site's code and from copies of its sheet heads and strips.
