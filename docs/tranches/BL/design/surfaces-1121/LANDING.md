# Surfaces for 11.2.1: landing (round 3)

`release/11.2.0` read `24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5) at 06:10, 06:47,
07:20 and 07:36 on 2026-12-06: no `v11.2.0` tag. The lane rebases on `v11.2.0` when it tags: read
the head's log, then `git apply --check` each patch over it. Every patch is source and tests only
and applies with `git apply` from the repo root. Nothing is committed on any branch. Causes, cures
and readings are in ROOT.md; the critiques are in critique.md.

## What round 3 changed

Round 2's critic found the ten rows holding in code and two blocking items in the record.

- **Row 185, blocking.** fourier's gallery card is an opaque Card whose one action is a button
  stretched over it, and it names Card's descendant-focus rung as a focus channel; the cure
  removes that lift. ROOT now names the case. The fourier note gives the one rule that keeps
  the lift on their side, and round 3's `stretch` cells read that rule giving `0 8px 24px` back
  on the cure in all four projects, light and dark. Question 6 asks the owner whether the
  library should keep a lift for such cards.
- **Row 181, blocking.** The three sentences that said every rung, and all glass, inside an
  opaque plate stop sampling now say what holds: the plate and the pieces that compose their
  blur from the five tokens (a rung, the search bar, the capsule track). ROOT names what keeps
  sampling (a deep rung's saturate, the control register, a dock) and why; taking those too is
  row 160's ground, routed below. The CHANGELOG line and the fourier note are narrowed to match.
- **Should-fix 1 (O-213).** Question 5 offers the critic's floor-a in place of the bare base floor.
- **Should-fix 2 (row 181).** ROOT says that over an image or a plot inside an opaque plate the
  search bar and the capsule track lose their frost and keep their tint.
- **Should-fix 3 (row 82).** ROOT names the reversal mid-glide that steps the title's size once,
  on the base too; not built.
- **Should-fix 4 (row 82 under Reduce Motion).** reduced-1121's LANDING (07:13) does not carry it.
  This seat writes only its own folder, so the route is listed below for the driver to hand on.
- **Should-fix 5.** The fetch sentence under Machine is corrected.
- **Row 225 built**, first in the order round 2 gave round 3: the ConfiguratorLayer header, a row's
  labels and the easing literal wrap and never ellipsize.

## The cut

Eleven rows. Each applies alone on the base except 82, which stacks on 83 (both change
CardHeader's reader). Applied in the order below they give `cure.patch` exactly. 82 and O-100
share `card/scroll.css` in separate hunks and apply in either order.

| order | row | patch | sha256 | bytes | lines | state |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | the server render | `rows/ssr.patch` | `a5c17aee4ff6` | 3806 | +55 −3 | ready alone (held by round 2's critic) |
| 2 | non-modal focus | `rows/nonmodal-focus.patch` | `ff0941fa52f7` | 1197 | +6 | ready alone |
| 3 | 83 | `rows/83.patch` | `fd923d4a34c3` | 5653 | +86 −19 | ready alone (held by round 2's critic) |
| 4 | 82 | `rows/82.patch` | `b77c400afd09` | 4641 | +34 −9 | ready over 83 (held; the reversal step named) |
| 5 | O-100 R-2 | `rows/O-100.patch` | `df4a2a9fdab1` | 685 | +4 | ready alone |
| 6 | O-213 (1) | `rows/O-213.patch` | `7bb52d490d8b` | 1459 | +8 −4 | ships on question 5 |
| 7 | 80 | `rows/80.patch` | `5e2524b1e4c5` | 1767 | +7 −16 | ready alone |
| 8 | 227 | `rows/227.patch` | `0d7907da36ec` | 3525 | +13 −13 | ready alone |
| 9 | 181 | `rows/181.patch` | `2f85f1cc5fd2` | 1779 | +15 | ready alone; the record narrowed in round 3 |
| 10 | 185 | `rows/185.patch` | `16b9b35cf9cd` | 2202 | −24 | ready alone; the site case named, question 6 |
| 11 | 225 | `rows/225.patch` | `0f55905470b4` | 7388 | +29 −18 | in review: round 3's build |
| | all eleven | `cure.patch` | `bb92ccefa510` | 32849 | | |

The sha256 column is the first twelve characters. Lines count added and removed lines that are
not blank. Rows 1 to 10 are byte for byte round 2's.

Each browser witness named in ROOT is red on the base and green on the cure in Chromium and
Playwright WebKit, at 390 and at 1440, with the two exceptions ROOT names (row 80's at 390 only,
row 185's keyboard read in Chromium only). Row 225's seven cells are red on the base and green on
the cure in all four projects (`readings/r3/`). The suites on the eleven rows: the configurator,
easing and card units pass but one case that reads a file under `docs/`, which the tree leaves
out and which fails on the base too; `vue-tsc` is clean over the source; the build packs 972 bytes
over `.bundle-ratchet` (round 2's 492 and row 225's 480), which the release rebinds once for the
stacked lanes (ROOT).

## The stack with the other 11.2.1 lanes

Read at 07:35 on one fresh archive of the head (`tools/r3/stack.sh`, `readings/r3/stack.log`),
with each lane's `cure.patch` at: reduced-1121 `5e8352d0`, menus-1121 `2305cac2`, sheets-1121
`3f2edd4a`, controls-1121 `528fbe8a` (changed since round 2's `ab366c3b`) and demo-site `9a041cff`.
With the four applied first, this cure applies, and demo-site's applies after all five; with this
cure applied first, each of the four applies, and then all four apply in turn. The only file this
cure shares with another lane is `styles/glass/surface-axis.css` (row 181's opaque tier, menus-1121
in another hunk). Row 225's files (`configurator/ConfiguratorLayer.vue`, `ConfiguratorRow.vue`,
`styles.css`, `easing/EasingPicker.vue`) are in no other lane's patch; menus-1121 changes
`easing/usePicker.ts` and the easing contract test beside them. A lane that changes after these
hashes is read again before landing.

## Questions for the owner

Each needs a ruling before its row is built or ships. None was found in the records at 07:36.

1. **64 (c) with LF-9** (`surfaces-1112/r64c.patch`, `c69c8c52`, still applies on rc.5): where the
   engine has no anchor positioning, the sheet's graded band has no box. Should the plate keep its
   rung's blur there (as r64c does under `@supports (anchor-name: --a)`), or take none and show no
   frost? Recommendation: keep r64c as it is. Without the band the plate's own blur is the sheet's
   only frost, so this is the sheet's ordinary look, not a fallback hiding a broken one.
2. **218 (a) with O-358**: a live GlassDock in a shadow root with no field canvas samples nothing
   (its luma stays 0), by aa34d832c's rule, which holds in the light DOM too. Should the dock walk
   elements to sample there, as O-358 asks, or keep the rule? Recommendation: keep the rule and say
   it in the dock's README. A walk would be a second sampler beside the canvas path.
3. **GL-18's N1**: a body with scroll range stops the selection group's reveal. Should the reveal
   take the body only when its scrollport is no larger than the root's (the narrow form), or keep
   the rule and have ROOT name the condition? Recommendation: keep the rule and name it. The narrow
   form adds a measurement to every reveal, and the lane has no site page that meets the condition
   to witness it against.
4. **Row 72**: should only fixed chrome docks rank above a non-modal sheet, with an in-flow dock
   staying in the page's layer under the sheet? The brief asks to read atlas's PlateDock seat first;
   it is not on atlas's `origin/master` (`bbcbd503`) and the live line's folder is gone, so atlas's
   seat is unread. Recommendation: yes, fixed docks only, built once atlas's seat is read.
5. **O-213's floor**: the built floor or floor-a? The built floor (`contain-intrinsic-inline-size:
   20rem` capped by `max-inline-size: 100%`) cures the case the row names, a studio with its own
   16 px margins in a narrow column (313 px in fourier's 345, where rc.5 runs 7 past), and ends the
   0 px collapse beside a `1fr` track, but holds 320 in an `auto` or `1fr` grid track narrower than
   20rem. Floor-a (rc.5's `min(20rem, 100%)` plus `contain-intrinsic-inline-size: 20rem`) is never
   worse than rc.5 and also ends the collapse, but leaves the margins case to the site.
   Recommendation: the built floor, since the margins case is the row; a narrow content-sized
   track takes `minmax(0, 1fr)` at the site. Floor-a is the choice if no layout rc.5 held may move.
6. **Row 185's stretched-action Card**: a Card whose one action is a button stretched over it
   (fourier's gallery card) lost its lift on keyboard focus with the rest. Keep the deletion, with
   the one-line site rule in the fourier note, or keep a lift for such cards in the library, which
   needs a new public hook and so goes to 11.3.0? Recommendation: keep the deletion; the library
   cannot tell such a card from one holding a field, and the site's rule is one line.
7. **Row 225's narrow end**: with an action on line 1, a header narrower than about 260 px leaves
   the label a few letters a line (11 to 13 lines at 220). Keep the ask's fixed line 1, or let the
   actions drop below the label under a width floor (a container query, which the ask passed
   over)? Recommendation: keep it as built; no site was read at that width.

## Routed, with the reason

- **189**: taking the ground's hue in light changes a default fill; it goes to 11.3.0 with BM-2's
  plate strengths, as the row says (ROOT).
- **160, with row 181's reach**: a nested glass control dropping its own sampling reverses
  `material.css`'s rule that a nested plate keeps its sampling up to a depth of two. It needs the
  owner's word, with 84, before it is built. Row 181's deep rung (its saturate), the control
  register (`.control-surface`, `.input-pill`) and a dock inside an opaque plate keep sampling
  until that ruling (ROOT).
- **O-277 (b)**: a Safari-only gap over the filter drawer's title. Playwright's WebKit is not
  Safari; it is read on the owner's Safari and iPhone.
- **82, the plate's part**: O-326 also asked for the plate to change at once. Nothing in the
  library changes at once, so only the glide is built.
- **82 under Reduce Motion, to reduced-1121**: the condense is now a cut on both trees, the title
  changing at once with no animation. Whether the reduced path should cross-fade the title instead
  is that lane's call under the same law. reduced-1121's LANDING (07:13) does not carry it; this
  seat cannot write there, so the driver hands it on.
- **The non-modal predicate's helper**: no behaviour changes, and the two other copies sit in
  `DialogContent.vue` and `SheetContent.vue`, held by the menus and sheets lanes; it goes with
  whichever of them lands last.
- **233**: a dark page prints its light ink, because print flattens glass but leaves the theme on
  its dark values (ROOT has the reading); taking the dark arm out of print touches the token root
  and every file with a `.dark` rule. Not reached in round 3.
- **To round 4, in this order** (not reached in round 3): 233, 69 (the Dialog's Close against a
  sticky header), 79 (LabeledField's error line on the disclosure tween), 84 and 232 (the static
  Card's warmth, read together with the ruled Card), 81, 66, 73 with MB-15's inline half, 74 with
  R-01 and O-341's padding, 78, 170, 229, 230, 231, 251, O-388 (b) to (d) and (f), and G-C1-6's
  read at 390. reduced-1121 now changes `expandable-container/` and `_shared/disclosure/` (rows 73,
  74 and 79's ground); those rows stack over it.
- **Reads only a person or a device can make**: O-277 (b) on the owner's Safari and iPhone. Every
  built row is read in Chromium and Playwright's WebKit only: none is read in Safari, on an iPhone
  or in Firefox, which the harness does not run. Row 233's read is print emulation in both
  engines, not a printed page. Row 225's keyframes cell (their side sheet at 844 × 390) is read on
  keyframes' page, which the harness does not hold; the keyframes note asks for it.

## Notes to the sites

SITES.md has one note per site, to send once 11.2.1 is published: fourier (the shell floor, the
opaque plates, the gallery card's focus lift, the layer headers, its bottom-left toasts; the floor
paragraph follows question 5), value.js (the layer headers, row labels and easing literal, the
picker's scroll host, its toasts), keyframes (the layer headers in the side sheet, the easing
literal, toasts), daraksha (the bench's scroll host), atlas (`backdrop-filter: none` in its dark
card rule), and one for every site on headings with `truncate` and inside `nowrap`, Cards and
focus, non-modal Dialogs, the server render and CardHeader's scroll.

## Machine and deletions

Every browser run went through `guarded` (WebKit through `guarded --exclusive webkit`), headless,
one worker, one browser a run, and one heavy run at a time. Round 3's runs: one Chromium run on
each tree while the cells were written (07:26 and 07:27), `tools/r3/seq.sh` twice (07:28 to 07:30,
and 07:32 to 07:33 after the cells changed; `readings/r3/seq.log` holds the second), three Chromium
probes of the easing chip, the checks (`tools/r3/checks.sh`, 07:34) and the base's easing unit. No
run was refused or stopped, and no run logged a wait for the WebKit lock. The
kernel zone read 109,849 elements at 07:36 and the disk had 102 GB free.

Round 2's sentence on the fetch was wrong. At 06:47 round 2 ran `git fetch -q origin` in the
release worktree, which the brief does not allow. The worktree keeps its own `FETCH_HEAD`
(`.git/worktrees/-glass-release-1120/FETCH_HEAD`), which round 2's critic read as written at
06:47, so the fetch did complete; the 00:35 file round 2 read was the main checkout's. (That
`FETCH_HEAD` was written again at 07:23:41, not by this seat.) No remote ref moved:
`origin/release/11.2.0`'s reflog was last written by a push at 2026-12-05 23:33:20. Round 3 read
the release worktree with `git log`, `git tag`, `git rev-parse`, `git reflog` and `git archive`
only.

The removal of round 3's own trees and caches was refused by the session's safety check (twice,
once by path), so they are still here and nothing was logged to
`~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/stack3` (28,964 K), `trees/base3` (29,076 K),
`trees/r3` (29,428 K, the eleven rows committed in order), `cache/vite-base3` and `cache/vite-r3`
(10,632 K each). Removing them loses nothing: the readings are in `readings/r3/`,
`tools/r3/mk.sh <name>` remakes the ten-row tree, `git apply rows/225.patch` adds row 225 and
`tools/r3/seq.sh` reads it. Round 2's trees and caches were deleted in round 2.
`trees/critic-base`, `trees/critic-cure`, `trees/critic2-*` and their Vite caches belong to the two
critics and are left for them or the driver.

## The orchestrator's ruling at the close (2026-12-06 08:11)

The lane closed after three rounds.
- **Rows 1 to 10 land in 11.2.1**, in this table's order. Round 2's critic held them, and round 3 left them byte for byte the same. The landing also corrects row 181's comment in ladder-undershadow.css to the narrowed claim (round 3's should-fix 1).
- **Row 225 leaves 11.2.1.** At keyframes' resting side sheet (304 px), titles break a letter a line, and on touch the label overlaps the action. It also unhides the literal chip that keyframes' sidebar hides with `button:has(> code)`, and it breaks EasingPicker's one-height rule with a 10 px step at once. It goes to the next surfaces round with round 3's cells and should-fixes 2 to 5.
- **The owner's questions** (64 (c) with LF-9, 218 (a) with O-358, GL-18's N1, row 72, and row 160) stand as LANDING states them, each with its default.
