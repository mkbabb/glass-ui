# Dock and rail: landing

Round 3 (build), 2026-12-03. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r3/cut.sh` and `tools/r3/cut-ports.sh`.

- `trees/r4-cure` is an archive of `release/11.2.0` at `d515ec44b` (11.2.0-rc.3), docs/ left out, with the cure.
- `trees/r4-leave` is the same archive with repin-leave's `landing.patch` committed, then GM-8 in the form that stacks on it.

ROOT.md has the causes and the readings. Round 2's record and patches are kept under `r2/`, round 1's under `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `23c28e1e…` | `scroll-progress-rim/ScrollProgressRim.vue`, `scroll-progress-rim/styles.css`, its unit test, `typed-track-seam.test.ts` | +195 −35 | built. RED on rc.3, GREEN on the cure, on pages of 3000, 3930 and 9000 px in Chromium and WebKit (ROOT.md). Unit tests RED on rc.3's source (3 of 45), GREEN on the cure. | yes |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `3e675f9e…` | `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md` | +452 −27 | built. RED on rc.3, GREEN on the cure in Chromium and WebKit: the plate, the overlap at alpha 1.00 with one backdrop, the persistent seats, a rim in the dock's box, the open seat's width, and a site's own fades. In WebKit under load single frames carried up to 0.61 of a change (ROOT.md). | yes |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | `motion/spring/springProjection.ts`, `scripts/regen-spring-tokens.mjs`, `tokens/scheme-spring.css` (generated), `springTokenMirror.test.ts`, the root `README.md` | +123 −11 | built, byte-identical to round 2's. The generator writes nothing on a second run on rc.3. RED on rc.3's source (3 of 8), GREEN on the cure. | yes, and may land first |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `2abc2f5e…` | `_shared/overlay/anchor.ts` (new), `_shared/overlay/index.ts`, `dock/styles/controls/triggers.css` (comments), `menu/DropdownMenuContent.vue`, `menu/context.ts`, `popover/PopoverContent.vue`, `select/SelectContent.vue`, `restingAnchor.test.ts` (new) | +120 −11 | built. On rc.3 the list moves 2 px (Select) and 1 px (DropdownMenu) in Chromium, and 1 px (DropdownMenu) in WebKit; 0 on the cure in both, with the trigger at 0.96 on both trees. | yes, on rc.3 without repin-leave's `landing.patch` |
| GM-8 over repin-leave | `rows/GM-8.over-leave.patch` | `08ac83a6…` | the same, less `menu/context.ts` | +115 −8 | built. Over `landing.patch` the list moves as on rc.3 without it, and 0 with it, in Chromium and WebKit. | over `landing.patch` only |
| all four | `cure.patch` | `642c53a3…` | the 24 files above | +890 −84 | The four rows together, with GM-8 in its rc.3 form. The rows share no file. | on rc.3 without `landing.patch` |

Full hashes for every patch, this lane's and the others', are in `readings/r3/stack.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md). With the cure, rc.3's whole unit suite fails the same 43 tests by name as without it, and atlas's line with both ports fails what it failed before but for one test that reads a doc the archive leaves out (ROOT.md).

## What they stack with

Each check is `git apply --cached` in a scratch index over `trees/r4-base`, so no tree is written (`tools/r3/stack.sh`, `readings/r3/stack.txt`).

**What rc.3 already holds.**

- The phone lane's `landing-1112.patch` reverse-applies: it is in rc.3. The phone lane's `cure.patch` (`6bc97806…`) is cut for 11.1.1 and 11.1.2 and applies neither way on rc.3. Its 11.2.0 form is `landing-1112.patch`, and every patch here is cut over it.
- Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) is the 11.1.2 form and applies neither way on rc.3. Its release form landed as `0f76cef5b`, which round 2 matched by patch-id to `cure-release-11.1.2.patch`.
- Repin-leave's `cure.patch` (`cb71ba28…`) applies neither way on rc.3 (`DialogContent.vue:18`). Its `landing.patch` (`4e1fb13f…`) is not in rc.3 and applies to it.

**Over and under the other lanes, on rc.3.**

| patch | alone | over repin-leave's `landing.patch` | `landing.patch` over it | over `press-idle.patch`, and it over this | over the hover lane's merge of 11.1.4 |
| --- | --- | --- | --- | --- | --- |
| `rows/GM-5.patch` | applies | applies | applies | both apply | applies |
| `rows/GM-12.patch` | applies | applies | applies | both apply | applies |
| `rows/GM-4b.patch` | applies | applies | applies | both apply | applies |
| `rows/GM-8.patch` | applies | **fails** (`PopoverContent.vue:12`) | **fails** (`PopoverContent.vue:8`) | both apply | applies |
| `rows/GM-8.over-leave.patch` | does not apply (it is cut over `landing.patch`) | applies | - | applies | applies |
| `cure.patch` | applies | **fails**, by GM-8 | **fails**, by GM-8 | both apply | applies |

In one order, rc.3, then `landing.patch`, the hover merge and `press-idle.patch`, then GM-5, GM-12, GM-4b and `GM-8.over-leave.patch`: all apply. With the three rows first, then `landing.patch`, then `GM-8.over-leave.patch`: all apply.

**Shared hunks.** From `tools/r2/shared.py` (`readings/r3/shared.txt`, over `cure.patch` and `GM-8.over-leave.patch`), a hunk of mine within 3 lines of one of theirs:

- **Repin-leave's `landing.patch` and GM-8** share three files, in three places:
  - `popover/PopoverContent.vue`, the overlay import block, lines 12 to 17 (theirs 8 to 23);
  - `select/SelectContent.vue`, `rootAttrs`, lines 100 to 105 (theirs 101 to 106);
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 1 to 5). This hunk applies, but not usefully: over `landing.patch` each overlay binds `reference: leaving.reference.value` after the placement props, so the rc.3 form's `reference` there would be overridden.

  So GM-8 has two forms. `GM-8.over-leave.patch` wraps the anchor each overlay hands `useLeavingPopper` (`anchor: () => … restingAnchor(trigger)`), which is the box the leaving popper holds and the one it places against while open. It is cut over `landing.patch` and edits lines that patch wrote, in three places:
  - `menu/DropdownMenuContent.vue`, `dropdownRoot`, lines 112 to 118 (theirs 121 to 135);
  - `popover/PopoverContent.vue`, the import block, lines 16 to 21 (theirs 8 to 23);
  - `select/SelectContent.vue`, `useLeavingPopper({`, lines 139 to 145 (theirs 127 to 155).
- **The hover lane's merge** (`dock-hover/merge/`) shares `dock/README.md` with GM-12: on rc.3 this lane's hunk is lines 119 to 126, the merge's 55 to 70. They are more than 3 lines apart.
- **`press-idle.patch`**: no file.
- **The phone lane's `landing-1112.patch`** is in rc.3, under every patch here. It shares four files with GM-8, which is cut over it, and four hunks of GM-8 sit within 3 lines of lines it wrote:
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 5 to 15), and `placementProps`, lines 62 to 73 (theirs 65 to 71);
  - `popover/PopoverContent.vue`, the import block, lines 12 to 17 (theirs 10 to 19);
  - `select/SelectContent.vue`, the imports, lines 27 to 32 (theirs 26 to 35);
  - `_shared/overlay/index.ts` is shared, with no hunk within 3 lines.
- **The phone lane's `cure.patch`** (`6bc97806…`) shares no file with this lane.

## Landing order

- **GM-4b** may land first; it shares no file with any row or lane here.
- **GM-5** and **GM-12** land in any order, alone, before or after repin-leave's `landing.patch`, the hover merge and `press-idle.patch`.
- **GM-8** lands as `rows/GM-8.patch` if it goes in before repin-leave's `landing.patch`. In that case `landing.patch` must be re-cut over it, at the three places above, wrapping each `anchor` as `GM-8.over-leave.patch` does. If `landing.patch` lands first (the 11.1.4 merge brings it), GM-8 lands as `rows/GM-8.over-leave.patch`. Never apply the rc.3 form's `DropdownMenuContent.vue` hunk over `landing.patch` by itself: it applies and does nothing.
- `cure.patch` is the four on rc.3 without `landing.patch`. Over `landing.patch`, take the three rows and `GM-8.over-leave.patch`.

## For atlas's line

Atlas's `u/sp-integ-glass-o29` at `c51ee18a6`, the 10.1.2 line. Both ports are cut from an archive of that commit with the ports applied (`trees/r3-o29`, `tools/r3/cut-ports.sh`), on the line's own install.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `be9a2b1d…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +186 −37 | yes |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` without the reduced-motion rule: the line's rim and its tests are byte-identical to rc.3's, and the line has no `reduced-motion` layer and no `--duration-control`. On the line the fallback zeroes the glide, so a jump under Reduce Motion is drawn in its frame, as it is there today. The rule that sorts a scroll from a jump is the same code, read in both browsers on rc.3 and, on the rim page, on the line. `o29/GM-6.patch` is round 1's, byte-identical.
