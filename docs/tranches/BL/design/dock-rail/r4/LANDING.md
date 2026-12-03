# Dock and rail: landing

Round 4 (build), 2026-12-03. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r4/cut.sh` and `tools/r4/cut-ports.sh`.

- `trees/r5-cure` is an archive of `release/11.2.0` at `d515ec44b` (`v11.2.0-rc.3`), docs/ left out, with the cure.
- `rows/GM-8.over-leave.patch` is round 3's, cut over repin-leave's `landing.patch` in `trees/r4-leave`, byte-identical.

ROOT.md has the causes and the readings. Round 3's record and patches are kept under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `5af556b9…` | `scroll-progress-rim/ScrollProgressRim.vue`, `scroll-progress-rim/styles.css`, its unit test, `typed-track-seam.test.ts` | +273 −35 | rebuilt this round: the glide is a Web Animation the rim runs on its root, added to any glide running, and a stream is drawn from its second frame whatever its steps. Its tests fail 3 of 45 on rc.3's source and pass 45 of 45 on the cure. Read in both engines. | yes |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `afa5d2e9…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md` | +458 −30 | round 3's fade with three changes: the reduced rules reach every run, the focus hand-off skips the copies, and the copies fade from and to the plate's own strength. Read in both engines. | yes |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | `motion/spring/springProjection.ts`, `scripts/regen-spring-tokens.mjs`, `tokens/scheme-spring.css` (generated), `springTokenMirror.test.ts`, the root `README.md` | +123 −11 | built, byte-identical to rounds 2 and 3. The generator writes nothing on a second run. RED on rc.3's source (3 of 8), GREEN on the cure. | yes, and may land first |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `2abc2f5e…` | `_shared/overlay/anchor.ts` (new), `_shared/overlay/index.ts`, `dock/styles/controls/triggers.css` (comments), `menu/DropdownMenuContent.vue`, `menu/context.ts`, `popover/PopoverContent.vue`, `select/SelectContent.vue`, `restingAnchor.test.ts` (new) | +120 −11 | built, byte-identical to round 3, which the round-3 critic read holding. On rc.3 the list moves 1 to 2 px with a mouse press; 0 on the cure in both engines, the trigger at 0.96 on both trees. | yes, on rc.3 without repin-leave's `landing.patch` |
| GM-8 over repin-leave | `rows/GM-8.over-leave.patch` | `08ac83a6…` | the same, less `menu/context.ts` | +115 −8 | built, byte-identical to round 3. Over `landing.patch` the list moves as on rc.3 without it, and 0 with it, in both engines. | over `landing.patch` only |
| all four | `cure.patch` | `fd120d33…` | the 25 files above | +974 −87 | The four rows together, with GM-8 in its rc.3 form. The rows share no file, and applied in turn they give `cure.patch`'s tree (`049825d3…`, `readings/r4/rows-tree.txt`). | on rc.3 without `landing.patch` |

Full hashes for every patch, this lane's and the others', are in `readings/r4/stack.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md). On the cure the whole unit suite fails 42 names, all among rc.3's 43; the type-checks match rc.3's (ROOT.md).

## What they stack with

Each check is `git apply --cached` in a scratch index, so no tree is written: over `trees/r4-base` for rc.3 (`tools/r4/stack.sh`, `readings/r4/stack.txt`), and over a merge of 11.1.4 into the release in `trees/r5-merge.git` (`readings/r4/stack-1114.txt`).

**What rc.3 already holds.**

- The phone lane's `landing-1112.patch` reverse-applies: it is in rc.3. The phone lane's `cure.patch` (`6bc97806…`) is cut for 11.1.1 and 11.1.2 and applies neither way on rc.3; its 11.2.0 form is `landing-1112.patch`, and every patch here is cut over it.
- Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) is the 11.1.2 form and applies neither way on rc.3. Its release form landed as `0f76cef5b`, an ancestor of rc.3.
- Repin-leave's `cure.patch` (`cb71ba28…`) applies neither way on rc.3 (`DialogContent.vue:18`). Its `landing.patch` (`4e1fb13f…`) is not in rc.3 and applies to it.
- The phone-register lane's `cure.patch` (`1538beb4…`) and the hover lane's `press-idle.patch` (`5d5173cf…`) are not in rc.3 and apply to it.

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

**Over 11.1.4 merged into the release.** `release/11.1.2` (`7d760cd54`, 11.1.4) merged into `release/11.2.0` (`d515ec44b`) by `git merge-tree --write-tree` gives tree `d9338c70…` with five conflicts: `.bundle-ratchet`, `CHANGELOG.md`, `package.json`, `package-lock.json` and `src/components/dock/composables/useDockState.ts` (`readings/r4/merge-1114.txt`). With `useDockState.ts`, the dock README, `useDockShellProps.ts` and the persistent-hover test taken from the hover lane's resolved merge (`dock-hover/merge/`):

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

**Shared hunks.** From `tools/r2/shared.py` (`readings/r4/shared.txt`, over `cure.patch` and `GM-8.over-leave.patch`), a hunk of mine within 3 lines of one of theirs:

- **Repin-leave's `landing.patch` and GM-8** share three files, in three places:
  - `popover/PopoverContent.vue`, the overlay import block, lines 12 to 17 (theirs 8 to 23);
  - `select/SelectContent.vue`, `rootAttrs`, lines 100 to 105 (theirs 101 to 106);
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 1 to 5). This hunk applies, but not usefully: over `landing.patch` each overlay binds `reference: leaving.reference.value` after the placement props, so the rc.3 form's `reference` there would be overridden.

  So GM-8 has two forms. `GM-8.over-leave.patch` wraps the anchor each overlay hands `useLeavingPopper` (`anchor: () => … restingAnchor(trigger)`), the box the leaving popper holds and places against while open. It is cut over `landing.patch` and edits lines that patch wrote, in three places:
  - `menu/DropdownMenuContent.vue`, `dropdownRoot`, lines 112 to 118 (theirs 121 to 135);
  - `popover/PopoverContent.vue`, the import block, lines 16 to 21 (theirs 8 to 23);
  - `select/SelectContent.vue`, `useLeavingPopper({`, lines 139 to 145 (theirs 127 to 155).
- **The hover lane's merge** (`dock-hover/merge/`) shares `dock/README.md` with GM-12. On rc.3 this lane's hunk is lines 119 to 126, more than 3 lines from the merge's; GM-12 applies over the merge.
- **The phone-register lane's `cure.patch`** shares the root `README.md` with GM-4b, with no hunk within 3 lines.
- **`press-idle.patch`**: no file.
- **The phone lane's `landing-1112.patch`** is in rc.3, under every patch here. It shares four files with GM-8, which is cut over it, and four hunks of GM-8 sit within 3 lines of lines it wrote:
  - `menu/DropdownMenuContent.vue`, the import block, lines 7 to 12 (theirs 5 to 15), and `placementProps`, lines 62 to 73 (theirs 65 to 71);
  - `popover/PopoverContent.vue`, the import block, lines 12 to 17 (theirs 10 to 19);
  - `select/SelectContent.vue`, the imports, lines 27 to 32 (theirs 26 to 35);
  - `_shared/overlay/index.ts` is shared, with no hunk within 3 lines.
- **The phone lane's `cure.patch`** (`6bc97806…`) shares no file with this lane.

## Landing order

Each row is ready to land on its own:

- **GM-4b** may land first; it shares no file with any row here, and only the root README (no hunk near) with another lane.
- **GM-5** and **GM-12** land in any order, alone, before or after repin-leave's `landing.patch`, the phone-register cure, the hover merge, `press-idle.patch` and the 11.1.4 merge.
- **GM-8** lands as `rows/GM-8.patch` if it goes in before repin-leave's `landing.patch`. In that case `landing.patch` must be re-cut over it, at the three places above, wrapping each `anchor` as `GM-8.over-leave.patch` does. If `landing.patch` lands first (the 11.1.4 merge brings it), GM-8 lands as `rows/GM-8.over-leave.patch`. Never apply the rc.3 form's `DropdownMenuContent.vue` hunk over `landing.patch` by itself: it applies and does nothing.
- `cure.patch` is the four on rc.3 without `landing.patch`. Over `landing.patch` or the 11.1.4 merge, take the three rows and `GM-8.over-leave.patch`.

## For atlas's line

Atlas's `u/sp-integ-glass-o29` at `c51ee18a6`, the 10.1.2 line. Both ports are cut from an archive of that commit with the ports applied (`trees/r5-o29`, `tools/r4/cut-ports.sh`), on the line's own install.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `563e0fd8…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +268 −35 | yes. Read on the line in both engines: every stream drawn from its second frame, and a jump glides, with atlas's rim rules in place as well. Under Reduce Motion a jump is drawn in its frame, as on the line today. |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept: the line has no `reduced-motion` layer and no `--duration-control`, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump there is drawn in its frame, as it is on the line today. `o29/GM-6.patch` is round 1's, byte-identical.
