# Dock and rail: landing

Round 6 (build), 2026-12-03. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r6/cut.sh`.

- `trees/b6-cure` is an archive of `release/11.2.0` at `8c2edbd54`, docs/ left out, with round 5's four rows applied and committed, then this round's change.
- `release/11.2.0` now holds 11.1.4 (merged at `8a6228b55`), and with it repin-leave's `landing.patch`. So GM-8 is cut over it: `rows/GM-8.patch` is round 5's `GM-8.over-leave.patch`, byte-identical. The rc.3 form is not needed on the release any more, and is kept with round 5's record under `r5/rows/`.

ROOT.md has the causes and the readings. Round 5's record and patches are kept under `r5/`, round 4's under `r4/`, round 3's under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `0b05682d…` | `scroll-progress-rim/ScrollProgressRim.vue`, `scroll-progress-rim/styles.css`, its unit test, `typed-track-seam.test.ts` | +317 −35 | byte-identical to round 5's, which the round-5 critic read holding in both engines. Two cases the rule reads the wrong way are named in ROOT and SITES (a jump followed the next frame by a further move the same way; a stream written every other frame). | yes, with those two named |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `5a13215a…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md` | +537 −30 | round 5's fade with one change: the leaving face's hide steps on the fade's clock, so the face hides in the frame its fade ends (`dockMorphMeasure.ts`, +17 −9 against round 5). Read this round in both engines on fourier's shape folding on scroll (10 reads plain, 10 busy, 8 after one 80 ms frame, each engine) and on keyframes' shape (8 each): no part more than 0.21 of its change in a frame, 0.263 after the long frame, the leaving face included; the overlap held at 1; the dock Select's chevron cross-fades. | yes |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | `motion/spring/springProjection.ts`, `scripts/regen-spring-tokens.mjs`, `tokens/scheme-spring.css` (generated), `springTokenMirror.test.ts`, the root `README.md` | +123 −11 | byte-identical to rounds 2 to 5, which the critics read holding. | yes, and may land first |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | `_shared/overlay/anchor.ts` (new), `_shared/overlay/index.ts`, `dock/styles/controls/triggers.css` (comments), `menu/DropdownMenuContent.vue`, `popover/PopoverContent.vue`, `select/SelectContent.vue`, `restingAnchor.test.ts` (new) | +115 −8 | round 5's `GM-8.over-leave.patch`, byte-identical, cut over the overlay leave the release now holds. Read this round on the release and the cure in both engines: a mouse press held 160 ms, then Escape. On the release the Select's list moves 2.06 px and the menu's 1.41 px in Chromium, light and dark, and the menu's 1.41 px in WebKit in dark; on the cure neither moves in either engine, and the trigger still presses to 0.96. | yes |
| all four | `cure.patch` | `eaccfb28…` | the 24 files above | +1092 −84 | the four rows together. The rows share no file, and applied in turn over the release they give `cure.patch`'s tree (`d5e934eb…`, `readings/r6/stack.txt`). | yes, as the four rows or as one |

Full hashes for every patch, this lane's and the others', are in `readings/r6/stack.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

The other lanes' patches as read this round, each unchanged since round 5: repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `press-idle.patch` `5d5173cf…`; dock-frames' `cure-11.1.2.patch` `89d20ea8…` and `cure-release-11.1.2.patch` `b4e78f6f…`. Repin-leave has no `cure-release-11.1.2.patch`; its release form is `landing.patch`.

## What they stack with

Each check is `git apply --cached` in a scratch index over `trees/b6-base`, an archive of `8c2edbd54`, so no tree is written (`tools/r6/stack.sh`, `readings/r6/stack.txt`).

**What the release already holds.**

- Repin-leave's `landing.patch` reverse-applies: it is in the release, by the 11.1.4 merge. Its `cure.patch` (cut for 11.1.2) applies neither way.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `8c2edbd54`, so every patch here is cut over it.
- The phone lane's `cure.patch` (cut for 11.1.1 and 11.1.2) applies neither way. Its 11.2.0 form, `landing-1112.patch`, was in rc.3; on `8c2edbd54` it applies neither way (`SheetContent.vue`, which a later release commit touched), so it is in the release as amended there.
- The hover lane's `press-idle.patch` applies neither way (`useDockState.ts:454`), as the round-5 critic found on this head. That is the hover lane's patch to re-cut, not this lane's.
- The phone-register lane's `cure.patch` is not in the release and applies to it.

**Over and under the other lanes, on `8c2edbd54`.**

| patch | alone | over the phone-register `cure.patch` | it over this |
| --- | --- | --- | --- |
| `rows/GM-5.patch` | applies | applies | applies |
| `rows/GM-12.patch` | applies | applies | applies |
| `rows/GM-4b.patch` | applies | applies | applies |
| `rows/GM-8.patch` | applies | applies | applies |
| `cure.patch` | applies | applies | applies |

In one order, the release, then the phone-register cure, then GM-5, GM-12, GM-4b and GM-8 in turn: all apply.

**Over the release's head at the round's end.** At 13:37 `release/11.2.0` stood at `88bb811f3`, one commit past `8c2edbd54` (the demo's dependency scan: two demo stories and `vite.config.ts`). Over it the four rows apply in turn, and `cure.patch` and then the phone-register cure apply (`tools/r6/stack-head.sh`, `readings/r6/stack-head.txt`).

**Shared hunks.** From `tools/r2/shared.py` (`readings/r6/shared.txt`), a hunk of mine within 3 lines of one of theirs. This round changed one file, `dockMorphMeasure.ts`, which no other lane's patch touches near the change; the rest are round 5's, line for line.

- **Repin-leave's `landing.patch`**, in the release, shares three files with GM-8, which is cut over it and edits lines it wrote:
  - `menu/DropdownMenuContent.vue`, `dropdownRoot`, lines 112 to 118 (theirs 121 to 135);
  - `popover/PopoverContent.vue`, the import block, lines 16 to 21 (theirs 8 to 23);
  - `select/SelectContent.vue`, `useLeavingPopper({`, lines 139 to 145 (theirs 127 to 155).
- **The phone lane's `landing-1112.patch`**, in the release, shares four files with GM-8: `menu/DropdownMenuContent.vue` (the import block, lines 10 to 15, and `dropdownRoot`, 112 to 118), `popover/PopoverContent.vue` (the import block, 16 to 21, and `useLeaveFinished({`, 187 to 193), `select/SelectContent.vue` (the imports, 28 to 33), and `_shared/overlay/index.ts` with no hunk near.
- **Dock-frames' patches** share eleven files with this lane, in their 11.1.2 line numbers; their release form is under every patch here, so these are not conflicts on the release, only places a re-cut of dock-frames onto 11.2.0 would meet this lane: `regen-spring-tokens.mjs` and `scheme-spring.css` (GM-4b), `dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts`, `layers.css` and `run.css` (GM-12).
- **The phone-register lane's `cure.patch`** shares the root `README.md` with GM-4b, with no hunk within 3 lines.
- **`press-idle.patch`** and **the phone lane's `cure.patch`**: no file.

## Landing order

Each row is ready to land on its own, in any order; none holds another.

- **GM-4b** may land first. It shares no file with any row here, and only the root README (no hunk near) with the phone-register lane.
- **GM-5** lands alone, before or after the phone-register cure, with its two cases named in the release notes.
- **GM-12** lands alone, before or after the phone-register cure. It is the round-5 row with the leaving face's hide on the fade's clock; the critic's one block on it is the case read above.
- **GM-8** lands as `rows/GM-8.patch`, over the overlay leave the release holds. It edits lines repin-leave's `landing.patch` and the phone lane's `landing-1112.patch` wrote (above), and applies over both as they stand in the release.
- `cure.patch` is the four together on `8c2edbd54`. Land the rows rather than `cure.patch` if any one of them is held.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Both ports are round 5's, byte-identical: this round changed neither row they come from (GM-5's rule, the run mark).

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `8fd076aa…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +312 −35 | yes, with the two cases named to atlas: a jump followed the next frame by a further move the same way of a quarter of it or more is drawn whole, and a ring fed every other frame trails, about half as far as on the line today. Round 4 read it on the line in both engines; the round-5 critic read its tests on the line (52 of 52). Under Reduce Motion a jump is drawn in its frame, as on the line today. |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion). The rim's `.vue` is byte-identical to the release row's. On the line the whole suite fails the same 38 names with the ports as without them (round 5's runs, `readings/suites/o29-base` and `b5-o29-ports`).
