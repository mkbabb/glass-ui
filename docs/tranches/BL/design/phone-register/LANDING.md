# Phone register: landing

Every patch applies with `git apply` from the repo root on `release/11.2.0` at `d515ec44b`
(11.2.0-rc.3): source, tests and README only. The readings behind each state are in ROOT.md, and
every apply check is in `readings/r3/apply-check.log`, and round 4's in
`../sheet-rows/readings/pr4-apply-check.log`.

## Round 4 (cured by the sheet-rows seat)

Round 3's critic's S1 to S3, cured on 2026-12-03 by the sheet-rows lane's build seat (ROOT.md,
"Round 4"). `rows/g-hs-2.patch` and `cure.patch` change; the other two rows are round 3's bytes.
Round 3's patches are kept as `rows/round3/` (G-HS-2 `32cbafb56d49…`) and `cure-round3.patch`
(`1538beb4e3d3…`).

| row | patch | sha256 | state |
| --- | --- | --- | --- |
| G-HS-2 | `rows/g-hs-2.patch` (10,156 B) | `3d887dea2571…` | round 4. Round 3's rule, and a sheet whose region scrolls (`scroll`) and a header with Tailwind's `hidden` class keep the grip's row (round 3's critic's S1, S2). Chromium 149 and WebKit 26.5 GREEN at 320, 390, 430 and 1440, RED on the base; the wrapper, the form, `scroll`, `v-show`, `v-if`, the `hidden` attribute and the `hidden` class keep the base's row; without `:has()` the sheet is the base's. |
| G-HF-SCROLL-2 | `rows/g-hf-scroll-2.patch` (26,776 B) | `02b23ef8db6e…` | round 3. A press whose start is unheard counts no finger; a lost lift ends at the next touch (S2). Chromium GREEN (touch, script order, taps; the closed root as the base, the backdrop and open root waiting), RED on the base. Units GREEN; two new cases RED on round 2's lock. WebKit 26.5 the same in script order and taps (no touch swipe in Playwright WebKit). |
| G-SCROLL-1 | none | | already on the base: every text field reads 16 px under a coarse pointer. |
| G-hover-1, G-HF-MAP-1 | `rows/g-hover-1-g-hf-map-1.patch` (4,084 B) | `fb4b83d3ffa8…` | round 2's, unchanged. Chromium and WebKit 26.5 GREEN at 320 and 390, desktop unchanged, RED on the base. |
| all | `cure.patch` (41,016 B) | `ae79b66d2487…` | the three row patches together: 12 files |

The rows touch disjoint files, so they land in any order and each one alone; applied together
they give `cure.patch`'s tree (`e35189a1`). Full hashes: `shasum -a 256 rows/*.patch cure.patch`.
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

This lane moves the packed bytes from 3,131,947 to 3,136,920 (+4,973; round 3 read 3,136,812),
measured by the package verifier after the library build of the cure. `.bundle-ratchet` needs
its rebind at landing, to 3,136,920 for this lane alone, or to the figure measured after
whatever else lands beside it. The patch leaves the file alone. With the file at 3,136,920 the
package verifier is CLEAN on the built cure; `tests/public-surface.spec.ts` passed all 100 on
round 3's build, and round 4 changes no export.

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
  detents whose region does not scroll (no `scroll`) and whose first child is a `DialogHeader`
  that shows (not the class `sr-only` or `hidden`, not the `hidden` attribute, not hidden by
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
