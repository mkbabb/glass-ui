# Dock and rail: landing

Round 5 (build), 2026-12-03. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r5/cut.sh` and `tools/r5/cut-ports.sh`.

- `trees/b5-cure` is an archive of `release/11.2.0` at `d515ec44b` (`v11.2.0-rc.3`), docs/ left out, with the cure.
- `rows/GM-8.over-leave.patch` is round 3's, cut over repin-leave's `landing.patch`, byte-identical.

ROOT.md has the causes and the readings. Round 4's record and patches are kept under `r4/`, round 3's under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `0b05682d…` | `scroll-progress-rim/ScrollProgressRim.vue`, `scroll-progress-rim/styles.css`, its unit test, `typed-track-seam.test.ts` | +317 −35 | round 4's rule, unchanged, with one change this round: the glide falls back to `ease-out` where the engine cannot read the `linear()` curve (Safari 16.4 to 17.1), and to drawing the change in its frame where it refuses the glide, so it never throws. The new test fails on round 4's rim and passes on this one. Two cases the rule reads the wrong way are named in ROOT and SITES (a jump followed the next frame by a further move the same way; a stream written every other frame). | yes, with those two named |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `ac394743…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md` | +529 −30 | round 4's fade with three changes: what a seat holds takes the seat's fade at one attribute's weight, so the dock Select's chevron keeps its own fade; the fade runs on the dock's frame clock from the first frame drawn, each part starting at its first keyframe in its own style; a region's copy drops names as well as ids, and the README names the copies as deep clones. Read in Chromium, 8 folds plain and 8 busy; not yet read in WebKit, where round 4's fault was seen. | not yet: hold until it is read in WebKit |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | `motion/spring/springProjection.ts`, `scripts/regen-spring-tokens.mjs`, `tokens/scheme-spring.css` (generated), `springTokenMirror.test.ts`, the root `README.md` | +123 −11 | byte-identical to rounds 2, 3 and 4, which the critics read holding. | yes, and may land first |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `2abc2f5e…` | `_shared/overlay/anchor.ts` (new), `_shared/overlay/index.ts`, `dock/styles/controls/triggers.css` (comments), `menu/DropdownMenuContent.vue`, `menu/context.ts`, `popover/PopoverContent.vue`, `select/SelectContent.vue`, `restingAnchor.test.ts` (new) | +120 −11 | byte-identical to rounds 3 and 4, which the critics read holding in both engines. In Chromium on rc.3 the list moves 1.4 to 2.1 px with a mouse press; 0 on the cure in both engines, the trigger at 0.96 on every tree. | yes, on rc.3 without repin-leave's `landing.patch` |
| GM-8 over repin-leave | `rows/GM-8.over-leave.patch` | `08ac83a6…` | the same, less `menu/context.ts` | +115 −8 | byte-identical to rounds 3 and 4. | over `landing.patch` or the 11.1.4 merge only |
| all four | `cure.patch` | `0d62166c…` | the 25 files above | +1089 −87 | The four rows together, with GM-8 in its rc.3 form. The rows share no file, and applied in turn they give `cure.patch`'s tree (`c3527dd0…`, `readings/r5/rows-tree.txt`). | on rc.3 without `landing.patch` |

Full hashes for every patch, this lane's and the others', are in `readings/r5/stack.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md). On the cure the whole unit suite fails 42 names, all among rc.3's 43; the type-checks match rc.3's (ROOT.md).

The other lanes' patches as read this round: repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…` (read at 12:07, 12:37 and 12:44; the file was last written at 06:21:03); the hover lane's `press-idle.patch` `5d5173cf…` and its resolved merge in `dock-hover/merge/`; dock-frames' `cure-11.1.2.patch` `89d20ea8…` and `cure-release-11.1.2.patch` `b4e78f6f…`.

## What they stack with

Each check is `git apply --cached` in a scratch index, so no tree is written: over `trees/r4-base` for rc.3 (`tools/r5/stack.sh`, `readings/r5/stack.txt`), and over a merge of 11.1.4 into the release in `trees/r5-merge.git` (`tools/r5/stack-1114.sh`, `readings/r5/stack-1114.txt`). Every result is the same as round 4's.

**What rc.3 already holds.**

- The phone lane's `landing-1112.patch` reverse-applies: it is in rc.3. The phone lane's `cure.patch` is cut for 11.1.1 and 11.1.2 and applies neither way on rc.3; its 11.2.0 form is `landing-1112.patch`, and every patch here is cut over it.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way on rc.3. The release form landed as `0f76cef5b`, an ancestor of rc.3.
- Repin-leave's `cure.patch` applies neither way on rc.3 (`DialogContent.vue:18`). Its `landing.patch` is not in rc.3 and applies to it.
- The phone-register lane's `cure.patch` and the hover lane's `press-idle.patch` are not in rc.3 and apply to it.

**Over and under the other lanes, on rc.3.**

| patch | alone | over repin-leave's `landing.patch` | `landing.patch` over it | over the phone-register `cure.patch`, and it over this | over `press-idle.patch`, and it over this |
| --- | --- | --- | --- | --- | --- |
| `rows/GM-5.patch` | applies | applies | applies | both apply | both apply |
| `rows/GM-12.patch` | applies | applies | applies | both apply | both apply |
| `rows/GM-4b.patch` | applies | applies | applies | both apply | both apply |
| `rows/GM-8.patch` | applies | **fails** (`PopoverContent.vue:12`) | **fails** (`PopoverContent.vue:8`) | both apply | both apply |
| `rows/GM-8.over-leave.patch` | does not apply (it is cut over `landing.patch`) | applies | - | - | applies |
| `cure.patch` | applies | **fails**, by GM-8 | **fails**, by GM-8 | both apply | both apply |

In one order, rc.3, then `landing.patch`, the hover lane's merge and `press-idle.patch`, then GM-5, GM-12, GM-4b and `GM-8.over-leave.patch`: all apply. With the three rows first, then `landing.patch`, then `GM-8.over-leave.patch`: all apply.

**Over 11.1.4 merged into the release.** `release/11.1.2` (`7d760cd54`, 11.1.4) is not merged into `release/11.2.0` (`d515ec44b`), so there is no rc.4 head. Merged by `git merge-tree --write-tree`, they give tree `d9338c70…` with five conflicts: `.bundle-ratchet`, `CHANGELOG.md`, `package.json`, `package-lock.json` and `src/components/dock/composables/useDockState.ts`. With `useDockState.ts`, the dock README, `useDockShellProps.ts` and the persistent-hover test taken from the hover lane's resolved merge (`dock-hover/merge/`):

| patch | over the merge |
| --- | --- |
| `rows/GM-5.patch` | applies |
| `rows/GM-12.patch` | applies |
| `rows/GM-4b.patch` | applies |
| `rows/GM-8.patch` | **fails** (`PopoverContent.vue:12`): 11.1.4 brings repin-leave's leave |
| `rows/GM-8.over-leave.patch` | applies |
| `cure.patch` | **fails**, by GM-8 |
| GM-5, GM-12, GM-4b and `GM-8.over-leave.patch` in turn | all apply |
| the hover lane's `press-idle.patch` | applies |

11.1.4 shares four files with this lane: the dock README (GM-12; it auto-merges, and GM-12 applies over the hover lane's resolved README), and the three overlay files GM-8 edits (`DropdownMenuContent.vue`, `PopoverContent.vue`, `SelectContent.vue`), which is why GM-8 lands there in its over-leave form.

**Shared hunks.** From `tools/r2/shared.py` (`readings/r5/shared.txt`, over `cure.patch` and `GM-8.over-leave.patch`), a hunk of mine within 3 lines of one of theirs. They are round 4's, line for line: this round changed no file another lane touches but the dock README, and its hunk there did not move.

- **Repin-leave's `landing.patch` and GM-8** share three files, in three places:
  - `popover/PopoverContent.vue`, the overlay import block, lines 12 to 17 (theirs 8 to 23);
  - `select/SelectContent.vue`, `rootAttrs`, lines 100 to 105 (theirs 101 to 106);
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 1 to 5). This hunk applies, but not usefully: over `landing.patch` each overlay binds `reference: leaving.reference.value` after the placement props, so the rc.3 form's `reference` there would be overridden.

  So GM-8 has two forms. `GM-8.over-leave.patch` wraps the anchor each overlay hands `useLeavingPopper` (`anchor: () => … restingAnchor(trigger)`), the box the leaving popper holds and places against while open. It is cut over `landing.patch` and edits lines that patch wrote, in three places:
  - `menu/DropdownMenuContent.vue`, `dropdownRoot`, lines 112 to 118 (theirs 121 to 135);
  - `popover/PopoverContent.vue`, the import block, lines 16 to 21 (theirs 8 to 23);
  - `select/SelectContent.vue`, `useLeavingPopper({`, lines 139 to 145 (theirs 127 to 155).
- **The hover lane's merge** (`dock-hover/merge/`) shares `dock/README.md` with GM-12. This lane's hunk is rc.3's lines 119 to 126; the merge's are lines 55 to 70. GM-12 applies over the merge.
- **The phone-register lane's `cure.patch`** shares the root `README.md` with GM-4b, with no hunk within 3 lines.
- **`press-idle.patch`**: no file.
- **The phone lane's `landing-1112.patch`** is in rc.3, under every patch here. It shares four files with GM-8, which is cut over it, and four hunks of GM-8 sit within 3 lines of lines it wrote:
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 5 to 15), and `placementProps`, lines 62 to 73 (theirs 65 to 71);
  - `popover/PopoverContent.vue`, the import block, lines 12 to 17 (theirs 10 to 19);
  - `select/SelectContent.vue`, the imports, lines 27 to 32 (theirs 26 to 35);
  - `_shared/overlay/index.ts` is shared, with no hunk within 3 lines.
- **The phone lane's `cure.patch`** shares no file with this lane.

## Landing order

GM-4b, GM-5 and GM-8 are each ready to land on their own. GM-12 is built and read in Chromium, and is held until its WebKit read.

- **GM-4b** may land first; it shares no file with any row here, and only the root README (no hunk near) with another lane.
- **GM-5** lands alone, in any order with the others, before or after repin-leave's `landing.patch`, the phone-register cure, the hover merge, `press-idle.patch` and the 11.1.4 merge, with its two cases named in the release notes.
- **GM-12** applies alone in every place GM-5 does, but hold it until the fold, the chevron and the busy page are read in WebKit (ROOT.md, "WebKit was not read this round"). `cure.patch` carries it, so land the rows, not `cure.patch`, until then.
- **GM-8** lands as `rows/GM-8.patch` if it goes in before repin-leave's `landing.patch`. In that case `landing.patch` must be re-cut over it, at the three places above, wrapping each `anchor` as `GM-8.over-leave.patch` does. If `landing.patch` lands first (the 11.1.4 merge brings it), GM-8 lands as `rows/GM-8.over-leave.patch`. Never apply the rc.3 form's `DropdownMenuContent.vue` hunk over `landing.patch` by itself: it applies and does nothing.
- `cure.patch` is the four on rc.3 without `landing.patch`. Over `landing.patch` or the 11.1.4 merge, take the three rows and `GM-8.over-leave.patch`.

## For atlas's line

Atlas's `u/sp-integ-glass-o29` at `c51ee18a6`, the 10.1.2 line. Both ports are cut from an archive of that commit with the ports applied (`trees/b5-o29`, `tools/r5/cut-ports.sh`), on the line's own install.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `8fd076aa…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +312 −35 | yes, with the two cases named to atlas: a jump followed the next frame by a further move the same way of a quarter of it or more is drawn whole, and a ring fed every other frame trails, about half as far as on the line today. Round 4 read it on the line in both engines: every stream drawn from its second frame, and a jump glides, with atlas's rim rules in place as well. This round adds the curve fallback and its test, which the engines here never take. Under Reduce Motion a jump is drawn in its frame, as on the line today. |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept: the line has no `reduced-motion` layer and no `--duration-control`, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump there is drawn in its frame, as it is on the line today. The rim's `.vue` is byte-identical to the release row's. `o29/GM-6.patch` is round 1's, byte-identical. On the line the rim's, the seam's and the run mark's tests pass 52 of 52, and the whole suite fails the same 38 names as round 4's port run.
