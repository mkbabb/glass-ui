# Dock and rail: landing

Round 12 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r12/cut.sh`.

- `trees/b12-cure` is an archive of `release/11.2.0` at `b172fbfed`, docs/ left out, with round 11's `rows/GM-12.patch` (`4fea6c25…`) applied and committed, then this round's change.
- `release/11.2.0` holds GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`). They are not changed here. `cure.patch` is GM-12 alone, byte for byte `rows/GM-12.patch`.

Every check below ran on `b172fbfed`, the head from 10:31 (rc.4's version and changelog commit `0c8e590a6`, then its bundle-ratchet commit), read again at the end of the round (ROOT.md, "Base"). ROOT.md has the causes and the readings. Round 11's record and patches are kept under `r11/`, round 10's under `r10/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `5d289cf5…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md`, `scroll-progress-rim/ScrollProgressRim.vue` (its glide marked as glass's own), the private leaf `composables/motion/core/ownAnimation.ts`, and the unit test `tests/components/custom/dock/dockMorphMeasure.fade.test.ts` | +1082 −34 | round 11's row with the orchestrator's ruling of 10:27 built: a region's copy runs a page's running animation on the page's clock (its start time and rate) instead of holding it at the fold, and the CSS animations the page's stylesheet starts afresh on the copy are cancelled. Glass's own glide is held and handed back as round 11 built it. Against round 11: `dockMorphMeasure.ts` +23 −6, the README's sentence (8 lines for 8), the test +66 −7 (`readings/r12/r12-change.diff`). Read in both engines, painted and frame (ROOT.md). | **yes**, on `b172fbfed` |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | as landed | +319 −35 | landed on `release/11.2.0` as `49cc730ea`, byte for byte this patch | landed |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed as `64ba4a8df`, byte for byte this patch | landed |
| GM-12 | `cure.patch` | `5d289cf5…` | the 11 files of the row | +1082 −34 | GM-12 alone; its tree on `b172fbfed` is `b12-cure`'s src and tests (`421527da…`, `readings/r12/stack.txt`) | yes |

Full hashes are in `readings/r12/cut.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

GM-12 adds code to the package, so the release's `.bundle-ratchet` (3177153 bytes at `b172fbfed`) takes its rebind with it, as rc.4's did. I did not measure the packed size.

The other lanes' patches as read this round (`readings/r12/stack.txt`): dock-frames' `cure-11.1.2.patch` `89d20ea8…` (unchanged; the sha256 the base is named by) and `cure-release-11.1.2.patch` `b4e78f6f…`; repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; the surfaces lane's `r85` `362045cd…`, `r203` `200cf0db…`, `r68` `786bedd6…` and `r167` `7a7a8359…`; the sheet lane's `cure.patch` `631a185f…`; the slider lane's `149-touch-intent.1120.patch` `9eaebf1b…`; the capsule slot's `rows/M-26.patch` `729f0796…` (replaced at 11:20 by `28efbdb6…`, below); and the older lanes' patches the same file lists.

## What it stacks with

Each check is `git apply --cached` in a scratch index over `trees/b12-base`, an archive of `b172fbfed`, so no tree is written (`tools/r12/stack.sh`, `readings/r12/stack.txt`).

**What the release already holds.**

- GM-4b, GM-8 and GM-5 reverse-apply, and each has the patch-id of its commit outside docs/.
- The surfaces lane's four (`r85`, `r203`, `r68`, `r167`) and dock-safari's `landing-11.1.3.patch` reverse-apply: the surfaces lane's landed with the sheet fixes between `908a3d985` and `a3a53575b`.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `b172fbfed`, so GM-12 is cut over it.
- Repin-leave's two, the phone lane's two, the phone-register lane's, the hover lane's two and the slider lane's apply neither way: each is in the release in an amended form or was cut for 11.1.2. None shares a file with GM-12.

**The one patch that still applies forward on `b172fbfed`:** the sheet lane's `cure.patch` (`631a185f…`). GM-12 applies alone, over it and under it, and the two share no file.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs).

- The sheet lane's `cure.patch`, repin-leave's `cure.patch` and the phone lane's `cure.patch` share no file with GM-12.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers, as in round 11. Its release form is under GM-12, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, the import, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near. This round's change is in `dockMorphMeasure.ts` from line 778 on.

## Landing order

Per row, so a held row holds no other:

- **GM-4b**, **GM-8** and **GM-5** have landed.
- **GM-12** lands alone on `b172fbfed`, after rc.4 is tagged, in rc.5. It needs nothing from another row. It marks the landed rim's glide as glass's own, and holds and hands back only what glass marks.

## The capsule slot, re-cut over GM-12

GM-12 binds no slot and no posture. What it adds is the reduced-motion fade, reached only from the morph's reduced-motion arm (`useDockMorph.ts`), and two guards that skip its copies (`[data-copy]`, in `GlassDock.vue`'s focus hand-off and `rigidRegions`). The guards and the fade's shape are as round 8 left them. A capsule rendered inside the dock's own box fades as a region by the same rule as a seat: its copy holds glass's own animations and runs the page's on the page's clock, and on a change back the capsule takes up its copy's strength and, of glass's own animations in it, what the copy drew. One rendered beside the dock is not touched.

**What moved, against round 11's row** (`4fea6c25…`, which `capsule-slot/rows/M-26.patch` is cut over; `readings/r12/r12-change.diff`).

In `rows/GM-12.patch`, by patch line:

- lines 1 to 514 stay where they were. Lines 40 to 47 (the README sentence) and 222 to 223 (the fade's doc comment) change in place, and the hunk header at 183 counts 459 lines for 449;
- round 11's 515 to 517 (the clone's comment) are 515 to 520 now, so 518 to 534 are 521 to 537;
- 7 lines follow round 11's 534 (the copy running a page's animation), so 535 to 552 are 545 to 562;
- 7 lines follow round 11's 552 (the copy's own CSS animations cancelled), so 553 on are 570 on; round 11's 561 is 578, changed in place;
- the test file's part is after all of these.

So the design's citations, as the round-11 critic counted them for round 11's patch (lines 171 to 199 and 351 to 363: `carried()`, the two `:scope > .dock-plate:not([data-copy])` queries, the old and new boxes and the copies' radius and shadow), are where they were: 171 to 199 and 351 to 363. Against round 10's patch, which the design cites (169 to 197 and 348 to 360), they are 2 and 3 lines on.

In `src/components/dock/composables/dockMorphMeasure.ts`, by line of GM-12's tree:

| round 11 | this round | what |
| --- | --- | --- |
| 1 to 1073 | 1 to 1073 | in place; 781 and 782 (the fade's doc comment) changed in place |
| 1074 to 1076 | 1074 to 1079 | the clone's comment, rewritten |
| 1077 to 1093 | 1080 to 1096 | the clone and the copy's animations, as before |
| – | 1097 to 1103 | new: a page's running animation runs on in the copy |
| 1094 to 1111 | 1104 to 1121 | the hold, the noted ones, the copy's attributes, its place and its insertion |
| – | 1122 to 1128 | new: the copy's own CSS animations cancelled |
| 1112 to 1350 | 1129 to 1367 | `fadeOut` of the copy and the rest of the file; 1120 (now 1137) changed in place |

The README's sentence (lines 133 to 140) changes in place; no README line moves.

**What it means for `M-26.patch`** (`729f0796…`; `readings/r12/capsule-over-gm12.txt`). It applies over round 11's row and not over this one. Two of its hunks in `dockMorphMeasure.ts` meet this round's lines:

- `@@ -1069,7`, the carried-region loop's skip: its trailing context is the clone's comment, rewritten here. With one line of context it applies, 4 lines on;
- `@@ -1106,10`, the capsule plate copy's look and `if (!showsNow) continue;` after `fadeOut`: its context runs through `else region.after(ghost);` and `fadeOut(…)`, between which this round puts the 7 lines that cancel the copy's own CSS animations. It does not apply with any context. The 7 lines stay between the insertion and `fadeOut`, and the capsule's `continue` stays after `fadeOut`, so every copy, the capsule plate's among them, is cleared before it fades.

The other way round, this round's change applies over round 11's row with `M-26.patch` on it, every hunk with one line of context (tree `68cc1dad…`), and the merged file reads in that order: `region.after(ghost)` at 1213, the cancel at 1217 to 1220, `fadeOut` at 1221, `if (!showsNow) continue;` at 1222. That tree is the re-cut to aim for.

**The capsule slot's patch as it stood at 11:20.** While this round ran, the capsule lane replaced `rows/M-26.patch` (now `28efbdb6…`, written 11:20). That patch applies over this round's GM-12 and over round 11's, on `b172fbfed` (`readings/r12/capsule-over-gm12.txt`). Over this round's the merged `dockMorphMeasure.ts` reads `region.after(ghost)` at 1322, the cancel at 1326 to 1329 and `fadeOut` at 1330, so every copy is cleared before it fades (tree `e1c8e943…`). The capsule lane's own record still names `729f0796…` at the time of writing; its readings are its own.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page** (landed as `49cc730ea`; the line as its commit has it). `ScrollProgressRim` draws a change in the frame it arrives when it follows a change the same way in the frame before, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a transition a host sets on the rim no longer reaches it. Five cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide, landing in about a quarter second; Page Down or End with smooth scrolling off glides for about 0.4 s instead of landing with the page; and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength; outside, the old shape's glass fades out as the new one's fades in. The leaving face, the persistent seats and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place is a copy: a rim's glide holds still in it, and the page's own running animations run on in it on the page's clock. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands, a rim back in its place takes up its glide from what its copy showed, and a seat takes up the page's animations where its copy showed them. The page's own transitions and animations are never paused, played, finished or set to a time; a change the page makes to one during those 140 ms is not copied. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Neither port changed this round; both apply there alone and in either order (`readings/r12/o29-apply.txt`).

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the five cases named as the release's commit names them: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole, and the streams are drawn with the page; type-check clean, its test files 52 of 52 |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 11; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s; it does not carry GM-12's mark, which only the fade reads, and the line has no fade. On the same archive of the line with and without both ports (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both; the 3 more tests are the ports'. No new failure. GM-12 is not ported.
