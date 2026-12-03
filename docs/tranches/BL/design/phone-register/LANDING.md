# Phone register: landing

Every patch applies with `git apply` from the repo root on `release/11.2.0` at `d515ec44b`
(11.2.0-rc.3): source, tests and README only. The readings behind each state are in ROOT.md, and
every apply check is in `readings/r2/apply-check.log`.

| row | patch | sha256 | state |
| --- | --- | --- | --- |
| G-HS-2 | `rows/g-hs-2.patch` | `698f008c1051…` | round 2. A leading header that shows, only (S1). Chromium GREEN at 320, 390, 430 and 1440, RED on the base; sr-only and deep headers keep the grip's row. WebKit 26.5 the same. |
| G-HF-SCROLL-2 | `rows/g-hf-scroll-2.patch` | `687fd82442ba…` | round 2. The press follows its element (B1). Chromium GREEN (touch and script order, the backdrop's case and the next swipe), RED on the base. Units GREEN; the new case RED on round 1's lock. WebKit 26.5 the same in script order (no touch swipe in Playwright WebKit). |
| G-SCROLL-1 | none | | already on the base: every text field reads 16 px under a coarse pointer. Chromium and WebKit 26.5. |
| G-hover-1, G-HF-MAP-1 | `rows/g-hover-1-g-hf-map-1.patch` | `fb4b83d3ffa8…` | round 2. The comments' wording (S3). Chromium GREEN at 320 and 390, desktop unchanged, RED on the base. WebKit 26.5 the same. |
| all | `cure.patch` | `54a0ac1f2042…` | the three row patches together, 34,515 bytes either way |

The rows touch disjoint files, so they land in any order and each one alone. Full hashes:
`shasum -a 256 rows/*.patch cure.patch`. Round 1's patches are kept as `rows/round1/` and
`cure-round1.patch` (`8f75a05f5704…`).

## What it stacks with

- **Repin-leave's `landing.patch`** (sha256 `4e1fb13f2041…`).
  - It shares one file with this lane, `src/components/sheet/styles.css`, and no hunk:
    repin-leave's hunks are at 73 and 422, this lane's at 81, 302, 312, 389 and 619.
  - Both orders apply. So do both orders with the leave fix as it landed on `release/11.1.2`
    (`c55b2add5`, 11.1.4), whose `sheet/styles.css` hunks are the same two.
  - When 11.1.4 merges forward into `release/11.2.0`, this lane's styles hunks move by 8 and 13
    lines.
- **Dock-frames' `cure-11.1.2.patch`** (`89d20ea86351…`) and **`cure-release-11.1.2.patch`**
  (`b4e78f6fbdea…`). The brief names the second as repin-leave's; it is dock-frames' file. Their
  landing, `0f76cef5b`, is in the base, so neither applies either way there. They share no file
  with this lane.
- **The phone lane's fix.** It landed as `cec95c8e5`, in the base: its `landing-1112.patch`
  (`15da229802d1…`) applies in reverse. Its `cure.patch` as it stands (`6bc97806d45b…`) applies
  neither way, being the pre-rebase form. This lane's lock row builds on that landing's
  `root-scroll-lock.ts`.
- **The phone lane's `slide.patch`** (`f2b57944cfdc…`, rides 11.2.0).
  - It does not apply to the base: its `SheetContent.vue` hunk fails, which is that lane's
    rebase.
  - It shares `sheet/styles.css` with this lane. Its hunks there are the side sheet's width
    rule and the past-edge translate; this lane's are the shared row and the floor's comment.
  - Its `sheet/styles.css` hunks, taken alone (`--include`), stack with `cure.patch` in both
    orders.

## The bundle ratchet

This lane moves the packed bytes from 3,131,947 to 3,136,108 (+4,161), so `.bundle-ratchet` needs
its rebind at landing, with whatever else lands beside it. The patch leaves the file alone. With
the file at 3,136,108 the package verifier is CLEAN on the built cure, and
`tests/public-surface.spec.ts` passes all 100.

## Semver

A minor:
- one new public name, `useRootScrollLock`, on `/dom` and the root barrel, documented in README;
- one new token, `--type-caption-floor`, on `:root` (not in `@theme`, so `.published-roster`
  does not move);
- nothing renamed or removed.

The 14 px small step is the owner's ruling, kept.

## For the changelog

These are for the 11.2.0 entry. I left `CHANGELOG.md` alone so the rows do not collide with the
other lanes' entries at its head.

- **A bottom sheet's header shares the close button's row.** On a bottom sheet with detents whose
  content leads with a `DialogHeader` that shows:
  - the grip moves into the plate's top padding;
  - the header keeps the close button's gutter at its end;
  - a title that leads the header is centred on the button's 44 px row.

  A sheet without such a header keeps the grip's row.
- **`useRootScrollLock`**, on `/dom` and the root barrel, holds the page still while `active()`
  is true, through the one counted lock glass's modal scrim, `ExpandableContainer` and
  touch-opened surfaces take. When the last hold lets go while a finger is down, the page waits
  for the finger to lift, also when the pressed element leaves the page.
- **Captions and small controls read 14 px on touch.** Under a coarse pointer the caption step
  floors at 14 px (`--type-caption-floor`), and the `-sm` control rung is the caption step. So
  `sm` and `xs` Buttons, Badge `sm`, menu secondaries and shortcuts read 14 px at the least.
  Under a mouse nothing changes.

## Not read this round

- the consumers' own suites and pages;
- daraksha's route totals on 11.2.0;
- touch in WebKit.

SITES.md's notes were read from each site's code and from copies of its sheet heads.
