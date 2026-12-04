# Dock and rail: landing

Round 10 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r10/cut.sh`.

- `trees/b10-cure` is an archive of `release/11.2.0` at `49cc730ea`, docs/ left out, with round 9's `rows/GM-12.patch` (`68aabc97…`) applied and committed, then this round's change.
- `release/11.2.0` holds GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`). They are not changed here. `cure.patch` is GM-12 alone, byte for byte `rows/GM-12.patch`.

Every check below ran on `49cc730ea`, the head when this round began (07:55). At 08:17 the branch moved to `908a3d985` (eight commits, one in a dock file, `useDockHold.ts`, none in a file of GM-12); the stack check ran again on an archive of it (`trees/b10-head`, `readings/r10/stack-head.txt`), and GM-12's nine files come out there byte-identical to `b10-cure`'s, with the src type-check clean and the lane's test files passing. ROOT.md has the causes and the readings. Round 9's record and patches are kept under `r9/`, round 8's under `r8/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `e13f30fb…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md`, and a new unit test, `tests/components/custom/dock/dockMorphMeasure.fade.test.ts` | +944 −30 | round 9's fade with the hand-off on a change back taking a page's animation by its time, not its play state (`dockMorphMeasure.ts` +17 −17 against round 9, a README sentence, the test +46 −6; `readings/r10/r10-change.diff`). A taken animation is left running and set to the fade's clock each frame for the fade's length; the hand-off never calls `pause()` or `play()` on it, and drops it as soon as the page pauses, finishes or cancels it. Read in both engines (ROOT.md): a CSS animation in a seat pauses from the page's stylesheet after a change back, inside the fade or after it, and a pause the page makes during the fade holds, where round 9 ran both on; the rim's hand-off and the second jumps paint as on round 9. | **yes**, on `49cc730ea` and on `908a3d985` |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | as landed | +319 −35 | landed on `release/11.2.0` as `49cc730ea`, byte for byte this patch | landed |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed as `64ba4a8df`, byte for byte this patch | landed |
| GM-12 | `cure.patch` | `e13f30fb…` | the 9 files of the row | +944 −30 | GM-12 alone; its tree on `49cc730ea` is `b10-cure`'s src and tests (`6f944c74…`, `readings/r10/stack.txt`) | yes |

Full hashes are in `readings/r10/cut.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

The other lanes' patches as read this round (`readings/r10/stack.txt`): dock-frames' `cure-11.1.2.patch` `89d20ea8…` (unchanged; the sha256 the base is named by) and `cure-release-11.1.2.patch` `b4e78f6f…`; repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; the surfaces lane's `r85` `362045cd…`, `r203` `200cf0db…`, `r68` `786bedd6…` and `r167` `7a7a8359…`; the sheet lane's `cure.patch` `48d8f424…`; the slider lane's `149-touch-intent.1120.patch` `9eaebf1b…` (new to this check: it touches `useDockHold.ts`); and the older lanes' patches the same file lists. The surfaces lane's `r85` has changed since round 9 (`3bc0dd7c…` then).

## What it stacks with

Each check is `git apply --cached` in a scratch index over `trees/b10-base`, an archive of `49cc730ea`, so no tree is written (`tools/r10/stack.sh`, `readings/r10/stack.txt`).

**What the release already holds.**

- GM-4b, GM-8 and GM-5 reverse-apply, and each has the patch-id of its commit outside docs/.
- The phone-register lane's `cure.patch` and dock-safari's `landing-11.1.3.patch` reverse-apply.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `49cc730ea`, so GM-12 is cut over it.
- Repin-leave's `cure.patch` and `landing.patch`, the phone lane's `cure.patch` and `landing-1112.patch`, and the hover lane's `cure.patch` and `press-idle.patch` apply neither way: each is in the release in an amended form or was cut for 11.1.2. None shares a file with GM-12.

**Over and under the patches that still apply forward, on `49cc730ea`.**

| patch | alone | over and under the surfaces lane's `r85`, `r203`, `r68`, `r167`, each | over and under the sheet lane's `cure.patch` | over and under the slider lane's `149-touch-intent.1120.patch` |
| --- | --- | --- | --- | --- |
| `rows/GM-12.patch` (= `cure.patch`) | applies | applies, and each of theirs applies over it | applies, and theirs applies over it | applies, and theirs applies over it |
| the same, on `908a3d985` | applies | the same | the same | in the release there in an amended form (`48226de2a`); it applies neither way, and shares no file with GM-12 |

In one order (the surfaces lane's four, the sheet lane's `cure.patch`, the slider lane's patch, then GM-12) only the sheet lane's `cure.patch` fails, over the surfaces lane's patches, as in rounds 8 and 9; that is between those two lanes, and GM-12 shares no file with either and applies at the end.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs).

- The surfaces lane's four, the sheet lane's `cure.patch`, the slider lane's patch, repin-leave's `cure.patch` and the phone lane's `cure.patch` share no file with GM-12.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers. Its release form is under GM-12, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near. This round's change is in `dockMorphMeasure.ts` from line 820 on, near none of them.

## Landing order

- **GM-4b**, **GM-8** and **GM-5** have landed.
- **GM-12** lands alone on `49cc730ea`, and on `908a3d985`. It needs nothing from another row: it holds and hands back any animation in a carried region, the landed rim's glide among them.

**The capsule slot built next on the same files.** GM-12 binds no slot and no posture. What it adds is the reduced-motion fade, reached only from the morph's reduced-motion arm (`useDockMorph.ts`), and two guards that skip its copies (`[data-copy]`, in `GlassDock.vue`'s focus hand-off and `rigidRegions`). Both stay as round 8 left them. A capsule rendered inside the dock's own box would fade as a region by the same rule as a rim: its copy holds its animations where they stood, and on a change back the capsule takes up what its copy drew running and what it began since, by their time, and leaves alone what the copy held still or the page pauses. One rendered beside the dock is not touched.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page** (landed as `49cc730ea`; the line as its commit has it). `ScrollProgressRim` draws a change in the frame it arrives when it follows a change the same way in the frame before, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a transition a host sets on the rim no longer reaches it. Five cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide, landing in about a quarter second; Page Down or End with smooth scrolling off glides for about 0.4 s instead of landing with the page; and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength; outside, the old shape's glass fades out as the new one's fades in. The leaving face, the persistent seats and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place holds what it showed when the dock changed, a rim's glide included. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands, and a seat or rim back in its place takes up each animation it showed running there from what it showed, and each begun since from its start, even one that has ended since, by setting its time each frame for the fade's length; it never pauses or plays one, so one the page pauses, before or during the fade, is left as it is, and a CSS animation still answers its `animation-play-state`. A site's own transition on a seat keeps its clock, but for that change back. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Neither port changed this round.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the five cases named as the release's commit names them: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole, and the streams are drawn with the page; type-check clean, its test files 52 of 52 |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 9; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s. On the same archive of the line with and without both ports (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both; the 3 more tests are the ports'. No new failure. GM-12 is not ported: the line has no reduced-motion fade to cure, so this round's change does not reach the ports.
