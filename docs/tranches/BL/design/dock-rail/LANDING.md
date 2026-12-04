# Dock and rail: landing

Round 14 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r14/cut.sh`.

- `trees/b14-cure` is an archive of `release/11.2.0` at `b172fbfed`, docs/ left out, with round 12's `rows/GM-12.patch` (`5d289cf5…`) applied and committed, then this round's B1 and B2 committed, then B3's change (the static plate's veil, added to the round at 15:22). The row as written at 14:55, before B3 (`ed6f8fa8…`), is kept as `readings/r14/r14-pre-veil-GM-12.patch`.
- `release/11.2.0` holds GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`). They are not changed here. `cure.patch` is GM-12 alone, byte for byte `rows/GM-12.patch`.

Every check below ran on `b172fbfed`, the head through the round (ROOT.md, "Base"). ROOT.md has the causes and the readings. Round 12's record and patches are kept under `r12/`, round 11's under `r11/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `5c45888f…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md`, `scroll-progress-rim/ScrollProgressRim.vue` (its glide marked as glass's own), the private leaf `composables/motion/core/ownAnimation.ts`, and the unit test `tests/components/custom/dock/dockMorphMeasure.fade.test.ts` | +1210 −34 | round 12's row with the round-13 critic's two blocks and the static veil cured: a copy is removed with every animation set on it cancelled (B1); the fade's own strength is an `opacity()` filter while the plate's and each seat's opacity stay the host's, the plate's copies following the plate's opacity each frame (B2); each plate copy keeps the veil's tier it was cut at, and the overlap's tier eases on the fade's clock (B3). Against round 12: `dockMorphMeasure.ts` +94 −47, the README's sentence +8 −3, the test +76 (`readings/r14/r14-change.diff`); B3 alone +21 −13, +2 −1 and +26 −1 (`r14-veil-change.diff`). Built and read in both engines; the src type-check is clean and the lane's test files pass; waiting on this round's critic | yes: it needs no other row, and no other row waits on it |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | as landed | +319 −35 | landed on `release/11.2.0` as `49cc730ea`, byte for byte this patch | landed |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed as `64ba4a8df`, byte for byte this patch | landed |
| GM-12 | `cure.patch` | `5c45888f…` | the 11 files of the row | +1210 −34 | GM-12 alone; its tree on `b172fbfed` is `b14-cure`'s src and tests (`4034c81b…`, `readings/r14/stack.txt`) | as GM-12 |

Full hashes are in `readings/r14/cut.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

GM-12 adds code to the package, so the release's `.bundle-ratchet` (3177153 bytes at `b172fbfed`) takes its rebind with it, as rc.4's did. I did not measure the packed size.

The other lanes' patches as read this round (`readings/r14/stack.txt`): dock-frames' `cure-11.1.2.patch` `89d20ea8…` (unchanged; the sha256 the base is named by) and `cure-release-11.1.2.patch` `b4e78f6f…`; repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; the surfaces lane's `r85` `362045cd…`, `r203` `200cf0db…`, `r68` `786bedd6…` and `r167` `7a7a8359…`; the sheet lane's `cure.patch` `5d200f87…`; the slider lane's `149-touch-intent.1120.patch` `9eaebf1b…`; the capsule slot's `rows/M-26.patch` `6af83e43…` (below); and the older lanes' patches the same file lists.

## What it stacks with

Each check is `git apply --cached` in a scratch index over `trees/b14-base`, an archive of `b172fbfed`, so no tree is written (`tools/r14/stack.sh`, `readings/r14/stack.txt`).

**What the release already holds.**

- GM-4b, GM-8 and GM-5 reverse-apply, and each has the patch-id of its commit outside docs/.
- The surfaces lane's four (`r85`, `r203`, `r68`, `r167`) and dock-safari's `landing-11.1.3.patch` reverse-apply.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `b172fbfed`, so GM-12 is cut over it.
- Repin-leave's two, the phone lane's two, the phone-register lane's, the hover lane's two, dock-safari's `cure.patch`, the overflow, repin-ink, specular, atlas-minor and atlas-rows lanes' and the slider lane's apply neither way: each is in the release in an amended form or was cut for 11.1.2. None that applies forward shares a file with GM-12.

**The one patch that still applies forward on `b172fbfed`:** the sheet lane's `cure.patch` (`5d200f87…`). GM-12 applies alone, over it and under it, and the two share no file. In one order (the release, the sheet lane's patch, then GM-12) nothing fails.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs).

- The sheet lane's `cure.patch`, repin-leave's `cure.patch` and the phone lane's `cure.patch` share no file with GM-12.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers, as in round 12. Its release form is under GM-12, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, the import, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near. This round's change is in `dockMorphMeasure.ts` from line 736 on.

## Landing order

Per row, so a held row holds no other:

- **GM-4b**, **GM-8** and **GM-5** have landed.
- **GM-12** lands on its own over the release as it stands, before or after the sheet lane's `cure.patch` (they share no file), with a rebind of `.bundle-ratchet`. The capsule slot's `M-26.patch` is re-cut over it (below), so M-26 lands after it.

## The capsule slot over this round's GM-12

GM-12 binds no slot and no posture. A capsule rendered inside the dock's own box fades as a region by the same rule as a seat. One rendered beside the dock is not touched.

The capsule lane's `rows/M-26.patch` as it stands (`6af83e43…`, written 14:07, unchanged at 15:37) is cut over round 12's GM-12 and applies there; over this round's it does not (`readings/r14/capsule-over-gm12.txt`, 15:07 and 15:36). Its README hunk merges clean. A three-way merge of `dockMorphMeasure.ts` (round 12's GM-12 as the base, this round's as one side, round 12's with M-26 as the other; `git merge-file` in my scratchpad, its conflicts copied to that file) meets seven places. Every line of GM-12's `dockMorphMeasure.ts` that moved this round, by its line in this round's file, so the slot can be re-cut over it:

| line | what moved this round | M-26 over round 12 | the re-cut |
| --- | --- | --- | --- |
| 768 (`first()`) | the paint record takes `--dock-expand-t` with `background-color`, `border-color` and `backdrop-filter` | `bodyOf` takes the three colours | `bodyOf` takes `--dock-expand-t` as well, so a body's look carries its tier |
| 943 (`fade()`, the read) | `plate.style.removeProperty("visibility")` | lifts the plate's and the capsule plate's `opacity` (conflict 1) | lift the capsule plate's `visibility` as the plate's |
| 947 | `const tier`: the plate's `--dock-expand-t` after the change | none | none |
| 957 to 962 | `live()` and `strength`: the plate's opacity; `fadeOf` reads the fade's strength from the `opacity()` at the end of an element's filter | reads a copy's strength from its opacity | read it with `fadeOf` |
| 975 to 980 | `fadeBy`, and `fadeIn(el, from = 0)` and `fadeOut(el, from = 1)`: each takes the strength it starts from, where round 12's `fadeIn(el, to = strength)` took its end | `fadeIn(castIn, 1)` and `fadeOut(castOut, 1)` | `fadeIn(castIn)`, `fadeOut(castOut)`: as written, `fadeIn(castIn, 1)` compiles and starts the new cast at full strength beside the old one |
| 992 to 1005 (`copy()`) | a copy is cut at the plate's opacity (`strength`) with `transition: none !important`, and with `--dock-expand-t` written on it (`tier`, or the look's for a copy that leaves) | `copy()` gains the `"cast"` part (conflict 2, the comment and the signature) | keep both: the cast part, and the tier written on every copy |
| 1044, 1050 (a change back) | the hold's look carries `--dock-t`, and its ease back ends on `tier` | none | none |
| 1052 (a copy that returns) | `fadeIn(el, from)` | `start(el, [{ opacity: from }, { opacity: cast ? 1 : strength }])` (conflict 3) | `fadeIn(el, from)` for every returning copy, the cast's included: the strength is the filter's, and a plate copy's opacity is the plate's, set each frame |
| 1072 to 1075 (the overlap) | the comment | the overlap loop over each pair of bodies (conflict 4) | the loop, with the comment's tier clause |
| 1088 to 1092 (the hold) | `--dock-expand-t: var(--dock-t)` on the hold, and `"--dock-t"` from the recorded tier to `tier` in its keyframes | the hold's keyframes from `from.ink` to `to.ink` (conflict 5) | `Side.ink` carries `--dock-t` from each body's look (`look["--dock-expand-t"]`), the hold sets `--dock-expand-t: var(--dock-t)`, and its keyframes take `"--dock-t": from.ink["--dock-t"] \|\| to.ink["--dock-t"]` to `to.ink["--dock-t"]`, so the capsule's overlap eases its veil as the dock's does |
| 1101 (the stand-down) | `plate.style.setProperty("visibility", "hidden")` | the plate's and the capsule plate's `opacity: 0` (conflict 6) | the capsule plate `visibility: hidden` as the plate |
| 1231 to 1236 (`follow`) | every plate copy takes the plate's opacity at the start of each frame | none | the capsule plate's copies follow the capsule plate's opacity the same way, so a host's fade of the capsule shows through as the dock's does |
| 1242 to 1244 (`done`) | `drop(el)` for each copy, then `plate.style.removeProperty("visibility")` | lifts both opacities (conflict 7) | lift the capsule plate's `visibility` |
| 895 to 899, 1194 | `drop(copy)`: a copy goes with every animation set on it, at a change back (`drop(left)`) and at the end | none | none: the capsule's copies are taken away through `allCopies` with the rest |
| 742 to 745, 885 to 893, 1195 to 1198 | `facesOf`, the regions' fades on each child of a persistent region, `letGo` giving each its own filter back | none | none |

The capsule's own copies get the tier written in `copy()` with no change of theirs: one that leaves takes its body's look, which carries the tier once `bodyOf` records it, and one that comes takes `tier`, the dock plate's value, which the capsule plate inherits from the same root. The `veil` cell is to be read again on the re-cut, in both engines, with the capsule.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page** (landed as `49cc730ea`; the line as its commit has it). `ScrollProgressRim` draws a change in the frame it arrives when it follows a change the same way in the frame before, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a transition a host sets on the rim no longer reaches it. Five cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide, landing in about a quarter second; Page Down or End with smooth scrolling off glides for about 0.4 s instead of landing with the page; and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength and its tint eases across, a static dock's veil included; outside, the old shape's glass fades out as the new one's fades in, each in its own tint. The leaving face, the persistent seats and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place is a copy: a rim's glide holds still in it, and the page's own running animations run on in it on the page's clock. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands, a rim back in its place takes up its glide from what its copy showed, and a seat takes up the page's animations where its copy showed them. The fade never sets the opacity of the plate or of a seat: its strength is an `opacity()` filter, so a page's own fade of the dock runs on under it and the fade ends on the page's value. The page's own transitions and animations are never paused, played, finished or set to a time; a change the page makes to one during those 140 ms is not copied. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names, and go with every animation set on them. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Neither port changed this round.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the five cases named as the release's commit names them: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole, and the streams are drawn with the page; type-check clean, its test files 52 of 52 (the round-13 critic, again on the line) |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 12; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s; it does not carry GM-12's mark, which only the fade reads, and the line has no fade. On the same archive of the line with and without both ports (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both; the 3 more tests are the ports'. No new failure. GM-12 is not ported.
