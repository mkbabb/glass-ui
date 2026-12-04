# Dock and rail: landing

Round 7 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r7/cut.sh`.

- `trees/b7-cure` is an archive of `release/11.2.0` at `64ba4a8df`, docs/ left out, with round 6's GM-5 and GM-12 applied and committed, then this round's change.
- `release/11.2.0` now holds GM-4b (`2f2050b53`) and GM-8 (`64ba4a8df`), landed at 00:59 on `88bb811f3`. They are not changed here. `cure.patch` is what is left: GM-5 and GM-12 together.

At the round's end (02:49) the release had moved to `1520836d4`, three slider commits that touch no file of this lane; on an archive of it each row and `cure.patch` apply alone, GM-4b and GM-8 reverse-apply, and the phone-register cure applies before and after GM-5 and GM-12, as on `64ba4a8df` (`readings/r7/stack-head.txt`). The other checks below are on `64ba4a8df`.

ROOT.md has the causes and the readings. Round 6's record and patches are kept under `r6/`, round 5's under `r5/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | `scroll-progress-rim/ScrollProgressRim.vue`, `scroll-progress-rim/styles.css`, its unit test, `typed-track-seam.test.ts` | +319 −35 | round 6's rule; the glide now fills backwards, so a frame WebKit draws before the glide's start draws where the ring stood (+4 −2 against round 6, and one line of its test). Read on the cure in both engines: a scroll drawn in its frame (0 % behind after a stream's first frame, 0 ms on), a jump gliding at most 0.081 of the way in a frame in Chromium and 0.221 in WebKit; in WebKit none of 72 jump cells drawn whole, against 4 of 40 on round 6's rows. | yes, with its three cases named in the release notes (below) |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `f5b8b78c…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md` | +566 −30 | round 6's fade, with two changes in the region loop: a region's copy holds each animation of the region where it stood (the rim's glide), so the old place shows what it showed and only fades; and on a change back a region takes up the strength its copy shows where it stands (`dockMorphMeasure.ts` +44 −15 against round 6, the README +3 −3). Read on the cure as cut in both engines: from the critic's ring and from a ring at 30 % the old box draws the value the ring showed and moves 0; a reopen two frames into a fold only rises at the seat's place; the fold's largest one-frame share 0.151 in Chromium and 0.21 in WebKit, the overlap held at 1. | yes |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed on `release/11.2.0` as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed on `release/11.2.0` as `64ba4a8df`, byte for byte this patch | landed |
| GM-5 and GM-12 | `cure.patch` | `997e1da4…` | the 12 files of the two rows | +885 −65 | the two rows together. They share no file; applied in turn over the release, in either order, they give `cure.patch`'s tree (`b7a4c65f…`, `readings/r7/stack.txt`). | yes, as the two rows or as one |

Full hashes are in `readings/r7/sha256.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

The other lanes' patches as read this round, each unchanged since round 6: repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; dock-frames' `cure-11.1.2.patch` `89d20ea8…` and `cure-release-11.1.2.patch` `b4e78f6f…`. Repin-leave has no `cure-release-11.1.2.patch`; its release form is `landing.patch`.

## What they stack with

Each check is `git apply --cached` in a scratch index over `trees/b7-base`, an archive of `64ba4a8df`, so no tree is written (`tools/r7/stack.sh`, `readings/r7/stack.txt`).

**What the release already holds.**

- GM-4b and GM-8 reverse-apply: they are in it.
- Repin-leave's `landing.patch` came in with 11.1.4's merge. It no longer reverse-applies, because GM-8 edits three of the lines it wrote; its `cure.patch` (cut for 11.1.2) applies neither way.
- Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`, the sha256 the base is named by) and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `64ba4a8df`, so every patch here is cut over it.
- The phone lane's `cure.patch` and `landing-1112.patch` apply neither way: its 11.2.0 form is in the release, as amended there.
- The hover lane's `cure.patch` and `press-idle.patch` apply neither way on this head. That is the hover lane's re-cut, not this lane's.
- The phone-register lane's `cure.patch` is not in the release and applies to it.

**Over and under the other lanes, on `64ba4a8df`.**

| patch | alone | over the phone-register `cure.patch` | it over this |
| --- | --- | --- | --- |
| `rows/GM-5.patch` | applies | applies | applies |
| `rows/GM-12.patch` | applies | applies | applies |
| `cure.patch` | applies | applies | applies |

In one order, the release, then the phone-register cure, then GM-5 and GM-12 in turn: all apply.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs, `readings/r7/stack.txt`).

- The phone-register lane's `cure.patch`, the phone lane's `cure.patch`, repin-leave's `cure.patch` and `press-idle.patch` share no file with `cure.patch`. (The README GM-4b shared with the phone-register lane is now in the release.)
- The hover lane's `cure.patch` shares the dock's `README.md`, no hunk within 3 lines.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers; its release form is under every patch here, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near.

## Landing order

Each row lands on its own; neither holds the other.

- **GM-4b** and **GM-8** have landed.
- **GM-5** lands alone, before or after the phone-register cure, with its three cases in the release notes.
- **GM-12** lands alone, before or after the phone-register cure. Its rim copy only matters with GM-5 in (without GM-5 the rim has no glide to hold), and it holds any animation, so it needs nothing from GM-5.
- `cure.patch` is the two together on `64ba4a8df`. Land the rows rather than `cure.patch` if one of them is held.

**The capsule slot built next on the same files.** GM-12 binds no slot and no posture. What it adds is the reduced-motion fade, reached only from the morph's reduced-motion arm (`useDockMorph.ts`), and two guards that skip its copies (`[data-copy]`, in `GlassDock.vue`'s focus hand-off and `rigidRegions`). A capsule rendered inside the dock's own box would fade as a region by the same rule as a rim, its copy holding its animations where they stood; one rendered beside the dock is not touched. GM-5 touches only the rim.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page.** `ScrollProgressRim` draws a change in the frame it arrives when it follows another change in the frame before, the same way, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a `transition` a host sets on the rim no longer reaches it. Three cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; and a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide its full length, about 0.4 s, while the rest are drawn with the page.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength; outside, the old shape's glass fades out as the new one's fades in. The leaving face, the persistent seats and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place holds what it showed when the dock changed, a rim's glide included. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands. A site's own transition on a seat keeps its clock. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the three cases named: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole; type-check clean, its test files 52 of 52 |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 6; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's. On an archive of the line with both ports the src type-check is clean, the ports' test files pass 52 of 52, and the line's whole suite shows no new failure: 38 failing names with the ports, 39 without (round 5's run), 37 the same; the one only with the ports is a test file that cannot open a doc the archive leaves out (`readings/r7/suite-diff.txt`).
