# Dock and rail: landing

Round 17 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r17/cut.sh`.

- `trees/b17-cure` is an archive of `release/11.2.0` at `b172fbfed`, docs/ left out, with round 16's `cure.patch` (`c141ea8c…`, kept as `r16/cure.patch`) committed, then the round-16 critic's `alt.diff` (`1e8e53a7…`) committed, then that critic's three unit cases (`readings/critic-r16/unit-cases.diff`) committed.
- `release/11.2.0` holds GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`). They are not changed here. `cure.patch` is GM-12 alone, byte for byte `rows/GM-12.patch`.

ROOT.md has the causes and the readings. Round 16's record and patches are kept under `r16/`, round 15's under `r15/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | ready to land on its own |
| --- | --- | --- | --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `d9774934…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md`, `scroll-progress-rim/ScrollProgressRim.vue` (its glide marked as glass's own), the private leaf `composables/motion/core/ownAnimation.ts`, and the unit test `tests/components/custom/dock/dockMorphMeasure.fade.test.ts` | +1390 −34 | round 16's row with the round-16 critic's read cure taken as it reads, by the orchestrator's ruling (19:50): the fade gives a seat its own filter back only where the seat's style still holds the filter the fade wrote (B1), and keeps the dock root's own `box-shadow` while it holds the shadow off, writes the stand-down as `none !important`, and gives the root's value back only where the stand-down still stands (B2). Against round 16's row: `dockMorphMeasure.ts` +21 −7 (code +16 −6), the test +44, the critic's three cases (`readings/r17/r17-change.diff`). Built and read in both engines; the src type-check is clean, the lane's test files and the whole suite show no new failure; waiting on this round's critic | yes: it needs no other row, and no other row waits on it |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | as landed | +319 −35 | landed on `release/11.2.0` as `49cc730ea`, byte for byte this patch | landed |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed as `64ba4a8df`, byte for byte this patch | landed |
| GM-12 | `cure.patch` | `d9774934…` | the 11 files of the row | +1390 −34 | GM-12 alone; its tree on `b172fbfed` is `b17-cure`'s committed tree (`c7330a41…`, `readings/r17/stack.txt`) | as GM-12 |

Full hashes are in `readings/r17/cut.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

GM-12 adds code to the package, so the release's `.bundle-ratchet` (3177153 bytes at `b172fbfed`) takes its rebind with it, as rc.4's did. I did not measure the packed size.

## The head the row is cut over

`release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 20:39 and at 21:03: its head is `b172fbfed` throughout, as in round 16, and the newest tags are `v11.1.4` and `v11.2.0-rc.3`. GM-12 is cut over `b172fbfed`: `rows/GM-12.patch` and `cure.patch`, `d9774934a93c6046714f6ac4142b40540364d77afc737d387d673921525caa33`, giving the tree `c7330a41…`.

The two rows named to land next both apply forward there and share no file with GM-12: the slider press lane's `cure.patch` (now `48276b44…`; it was `47d01a5f…` in round 16) and MB-08, the sheet lane's `cure.patch` (`5d200f87…`). GM-12 applies over each and under each (`readings/r17/stack.txt`), and over both in that order: the release, the slider press row, MB-08, then GM-12, nothing fails (tree `2af8d021…`, `readings/r17/order-rc4-rc5.txt`). So either landing first leaves this cut as it is. If anything else lands first, `git apply --check` of `cure.patch` over the head as it then stands is the check.

## What it stacks with

Each check is `git apply --cached` in a scratch index over `b17-cure`'s root commit, an archive of `b172fbfed`, so no work tree is written (`tools/r17/stack.sh`, `readings/r17/stack.txt`).

The other lanes' patches as read this round: dock-frames' `cure-11.1.2.patch` `89d20ea8…` (unchanged; the sha256 the base is named by) and `cure-release-11.1.2.patch` `b4e78f6f…`; repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; dock-safari's `cure.patch` `a327a0f5…` and `landing-11.1.3.patch` `a281e27d…`; the overflow lane's `cure.patch` `32e67d9e…`; repin-ink's `cure.patch` `80f404b2…`; specular's `cure-release-11.1.2.patch` `bf67e5b8…`; the surfaces lane's `r85` `362045cd…`, `r203` `200cf0db…`, `r68` `786bedd6…` and `r167` `7a7a8359…`; the sheet lane's `cure.patch` `5d200f87…`; atlas-rows' `cure.patch` `b66d6735…`; the slider lane's `149-touch-intent.1120.patch` `9eaebf1b…`; the slider press lane's `cure.patch` `48276b44…`; atlas-minor's `cure.patch` `20a8344d…` and rows `4-M-5` `e127c7d9…`, `5-M-4` `d19c1a2f…` and `7-M-11-dialog` `cf6dbb29…`; the capsule slot's `rows/M-26.patch` `6af83e43…` (below).

**What the release already holds.**

- GM-4b, GM-8 and GM-5 reverse-apply, and each has the patch-id of its commit outside docs/.
- The surfaces lane's four (`r85`, `r203`, `r68`, `r167`) and dock-safari's `landing-11.1.3.patch` reverse-apply.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `b172fbfed`, so GM-12 is cut over it.
- Repin-leave's two, the phone lane's two, the phone-register lane's, the hover lane's two, dock-safari's `cure.patch`, the overflow, repin-ink, specular, atlas-minor (its `cure.patch` and its three rows) and atlas-rows lanes' and the slider lane's apply neither way: each is in the release in an amended form or was cut for 11.1.2. None that applies forward shares a file with GM-12.

**The patches that still apply forward on `b172fbfed`:** the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's `cure.patch` (`48276b44…`). GM-12 applies alone, over each and under each, and shares no file with either. In one order (the release, the two, then GM-12) nothing fails.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs).

- The sheet lane's, the slider press lane's, repin-leave's and the phone lane's `cure.patch` share no file with GM-12.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers, as in rounds 12 to 16. Its release form is under GM-12, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, the import, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near. This round's change is in `dockMorphMeasure.ts` from line 835 on, away from all of them.

## Landing order

Per row, so a held row holds no other:

- **GM-4b**, **GM-8** and **GM-5** have landed.
- **GM-12** is ready to land on its own over the release as it stands, before or after the sheet lane's and the slider press lane's `cure.patch` (they share no file), with a rebind of `.bundle-ratchet`, once this round's critic holds it. The capsule slot's `M-26.patch` is re-cut over it (below), so M-26 lands after it.

## The capsule slot over GM-12

GM-12 binds no slot and no posture. A capsule rendered inside the dock's own box fades as a region by the same rule as a seat. One rendered beside the dock is not touched.

The capsule lane's `rows/M-26.patch` as it stands (`6af83e43…`, written 14:07, unchanged at 20:44) is cut over round 12's GM-12 (`5d289cf5…`, `r12/cure.patch`) and applies there; over this round's it does not (`readings/r17/capsule-over-gm12.txt`). A three-way merge of `dockMorphMeasure.ts` (round 12's GM-12 as the base, this round's as one side, round 12's with M-26 as the other; `git merge-file` in my scratchpad, `tools/r17/capsule.sh`) meets seven places, the same seven rounds 14 to 16 named, each 10 to 13 lines lower than in round 16 (this round's lines 978 to 979, 1028 to 1033, 1088, 1114 to 1117, 1129 to 1134, 1143 to 1145 and 1288 to 1290). Conflicts 1, 6 and 7 are the three places this round writes the root's `box-shadow`, as the round-16 critic said.

### Every hunk of GM-12 that moved since round 15's row (`1275225c…`)

Of GM-12's eleven files, two moved since round 15's row: `dockMorphMeasure.ts` and the fade's test. The other nine (the README among them) are byte for byte round 15's. Each moved hunk of `dockMorphMeasure.ts` by its line in this round's file and the line of `rows/GM-12.patch` (`d9774934…`) that carries it (`tools/r15/moved.py` against `r15/cure.patch`, `readings/r17/moved-since-r15.txt`); the round that moved it; what M-26 does there; and the re-cut:

| source line | patch line | round | what moved | M-26 over round 12 | the re-cut |
| --- | --- | --- | --- | --- | --- |
| 835 to 845 | 284 to 294 | 17 | `ownShadow` (the root's own `box-shadow` while a fade holds the shadow off) and `shadowBack(root)`, which gives it back only while the root's `box-shadow` is still the stand-down's `important` one; each entry of `regionFades` keeps the filter the fade wrote beside the face's own | none | none |
| 910 to 912 (`ownFilters`) | 359 to 361 | 17 | a face takes its own filter back only while its style still holds the filter the fade wrote | none | none |
| 918 to 926 (`letGo`) | 367 to 375 | 16 | `letGo` gives the faces their filters back, reads each face's style, then cancels the fades | none | none |
| 978 (`fade()`, the read) | 427 | 17 | `shadowBack(root)` where round 15 removed the root's `box-shadow` | the line beside it (conflict 1: the plate's and the capsule plate's opacity lifted, after `root.style.removeProperty("box-shadow")`) | keep `shadowBack(root)`, and lift the capsule plate's `visibility` beside the plate's |
| 1144 to 1145 (the stand-down) | 593 to 594 | 17 | `ownShadow = root.style.getPropertyValue("box-shadow")`, then `root.style.setProperty("box-shadow", "none", "important")`, where round 15 wrote `none` with no priority | conflict 6: the plate's and the capsule plate's `opacity: 0`, `box-shadow: none` on the root, then the pair's cast | the plate and the capsule plate `visibility: hidden`, then these two lines as written (the record, then the stand-down with its priority), then the cast. The cast's copies read `shadow`, which `shadowBack` leaves the root's own value for, so a site's shadow in the dock's `style` reaches the cast as it reaches the glass copies |
| 1240 to 1241 | 689 to 690 | 17 | each face's fade is made first, and its entry keeps the filter the fade wrote (`el.style.getPropertyValue("filter")` after `fadeIn`) | none | none |
| 1289 to 1290 (`done`) | 738 to 739 | 17 | `shadowBack(root)`, then `ownShadow = null`, where round 15 removed the root's `box-shadow` | the line beside it (conflict 7: both opacities lifted, then `root.style.removeProperty("box-shadow")`) | lift both `visibility`s, then these two lines as written |
| test 500 to 528 | 1510 to 1538 | 16 | the case for a change in the fade's first frame: the face's filter given back and its style read before the cancel | none (M-26 does not touch the test) | none |
| test 530 to 572 | 1540 to 1582 | 17 | the round-16 critic's three cases: the page's write of a seat's filter in the fade's first and fourth frame, and a `box-shadow` in the root's own style through a fold and written during a later fade | none | none |

The re-cut must not put back a bare `root.style.removeProperty("box-shadow")` or a `box-shadow: none` without its priority anywhere M-26 lifts or sets the stand-down: either takes a site's own shadow away again (ROOT.md, "Round 17, B2").

### Every hunk that moved since round 12's row, at this round's lines

The table rounds 14 to 16 kept, at this round's lines (`readings/r17/moved-since-r12.txt`); the places since round 15 are above.

| source line | patch line | round | what moved | M-26 over round 12 | the re-cut |
| --- | --- | --- | --- | --- | --- |
| 739 to 752 (`facesOf`) | 188 to 201 | 14, then 15 | round 14 set the regions' fades in on each element child of a persistent region; round 15 goes through a `display: contents` child to the boxes it holds, and names what takes none | none | none |
| 774 (`first()`) | 223 | 14 | the paint record takes `--dock-expand-t` with `background-color`, `border-color` and `backdrop-filter` (the static veil) | `bodyOf` takes the three colours | `bodyOf` takes `--dock-expand-t` as well, so a body's look carries its tier |
| 789 to 824 (the fade's comment) | 238 to 273 | 14, then 15 | the overlap's tier, the filter, the host's opacity, the second-frame lift, the look a change mid-fade keeps, the dated lines | merges | none |
| 834 to 845 (`fading`, `ownShadow`, `shadowBack`, `regionFades`) | 283 to 294 | 14, then 17 | the clock gains `follow`; each region fade keeps the face's own filter and (17) the one the fade wrote; (17) the root's own shadow and `shadowBack` | none | none |
| 865, 869 to 873 (`step`) | 314, 318 to 322 | 15 | on the fade's second frame the clock calls `ownFilters()` once | none | none |
| 905 to 926 (`ownFilters`, `letGo`) | 354 to 375 | 14, 15, 16, then 17 | round 14: `letGo` gives each face its filter back where round 12 gave the region its opacity; round 15: that is `ownFilters()`, which the second frame and `letGo` call; round 16: `letGo` reads each face's style before it cancels; round 17: only where the face's style still holds the fade's write | none | none |
| 931 to 936 (`drop`) | 380 to 385 | 14 | a copy goes with every animation set on it | none | none: the capsule's copies are taken away through `allCopies` with the rest |
| 978 to 979 (`fade()`, the read) | 427 to 428 | 14, then 17 | `shadowBack(root)` (17) and `plate.style.removeProperty("visibility")` (14): the stand-downs lifted for the read | conflict 1 | as above |
| 983 | 432 | 14 | `const tier`: the plate's `--dock-expand-t` after the change (the static veil) | none | none |
| 989 to 998 | 438 to 447 | 14 | `live()` and `strength`: the plate's opacity; `fadeOf` reads the fade's strength from the `opacity()` at the end of an element's filter | reads a copy's strength from its opacity (`shown`) | read it with `fadeOf` |
| 1002 (`start`) | 451 | 14 | takes an `SVGElement` too | none | none |
| 1011 to 1016 (`fadeBy`, `fadeIn`, `fadeOut`) | 460 to 465 | 14 | each takes the strength it starts from: `fadeIn(el, from = 0)`, `fadeOut(el, from = 1)`, where round 12's `fadeIn(el, to = strength)` took its end | `fadeIn(castIn, 1)` and `fadeOut(castOut, 1)` | `fadeIn(castIn)`, `fadeOut(castOut)`: as written, `fadeIn(castIn, 1)` compiles and starts the new cast at full strength beside the old one |
| 1028 to 1041 (`copy()`) | 477 to 490 | 14 | a copy is cut at the plate's opacity (`strength`) with `transition: none !important`, and with `--dock-expand-t` written on it (the static veil: `tier`, or the look's for a copy that leaves) | `copy()` gains the `"cast"` part (conflict 2, the comment and the signature) | keep both: the cast part, and the tier written on every copy |
| 1064 to 1065 | 513 to 514 | 15 | the comment: a change mid-fade that is not a change back keeps the hold's look | merges | none |
| 1078 to 1086 (a change mid-fade) | 527 to 535 | 14 | `fadeOf(el)`; the look carries `--dock-t`; each copy's filter is lifted; the hold's ease back ends on `tier` | none | none |
| 1088 (a copy that returns) | 537 | 14 | `fadeIn(el, from)` | `start(el, [{ opacity: from }, { opacity: cast ? 1 : strength }])` (conflict 3) | `fadeIn(el, from)` for every returning copy, the cast's included: the strength is the filter's, and a plate copy's opacity is the plate's, set each frame |
| 1092 to 1099 (a copy let go) | 541 to 548 | 15 | a hold that a change other than a change back lets go writes the `background-color`, `backdrop-filter` and `--dock-t` it showed into its style before it fades out | none | none: every hold M-26 makes (one per pair of bodies) takes the same branch |
| 1114 to 1116 (the overlap) | 563 to 565 | 14 | the comment's tier clause | the overlap loop over each pair of bodies (conflict 4) | the loop, with the comment's tier clause |
| 1130, 1133 to 1134 (the hold) | 579, 582 to 583 | 14 | `--dock-expand-t: var(--dock-t)` on the hold, and `"--dock-t"` from the recorded tier to `tier` in its keyframes (the static veil) | the hold's keyframes from `from.ink` to `to.ink` (conflict 5) | `Side.ink` carries `--dock-t` from each body's look (`look["--dock-expand-t"]`), the hold sets `--dock-expand-t: var(--dock-t)`, and its keyframes take `"--dock-t": from.ink["--dock-t"] \|\| to.ink["--dock-t"]` to `to.ink["--dock-t"]`, so the capsule's overlap eases its veil as the dock's does |
| 1143 to 1145 (the stand-down) | 592 to 594 | 14, then 17 | `plate.style.setProperty("visibility", "hidden")` (14); the root's own shadow recorded and the stand-down written `none !important` (17) | conflict 6 | as above |
| 1150 | 599 | 14 | `fadeNow`: each region's strength from its first face (`fadeOf(facesOf(region)[0] ?? region)`); round 15's `facesOf` makes that the first box | none | none |
| 1212 | 661 | 14 | `fadeOut(ghost, fadeNow.get(region))` | none | none |
| 1236 to 1242 | 685 to 691 | 14, then 17 | `kept = left ? fadeOf(left) : 0`, `drop(left)`, and a fade in on each face from `facesOf(region)`, with the face's own filter and (17) the filter the fade wrote | none | none |
| 1275 to 1280 (`follow`) | 724 to 729 | 14 | every plate copy takes the plate's opacity at the start of each frame | none | the capsule plate's copies follow the capsule plate's opacity the same way, so a host's fade of the capsule shows through as the dock's does |
| 1286, 1288 to 1290 (`done`) | 735, 737 to 739 | 14, then 17 | `drop(el)` for each copy, then `plate.style.removeProperty("visibility")` (14); `shadowBack(root)` and `ownShadow = null` (17) | conflict 7 | as above |
| README 128 to 129, 133 to 141 | 35 to 36, 40 to 48 | 14, then 15 | the static veil's tint; the host's opacity and the filter; round 15: the walk through a `display: contents` wrapper and what it leaves | merges (round 14's capsule re-cut merged clean) | none |

The capsule's own copies get the tier written in `copy()` with no change of theirs: one that leaves takes its body's look, which carries the tier once `bodyOf` records it, and one that comes takes `tier`, the dock plate's value, which the capsule plate inherits from the same root. A capsule inside the dock's box that is a persistent region's child takes its fade in on itself (it makes a box); one inside a `display: contents` wrapper takes it on the boxes the wrapper holds, and a filter the page writes on it during the fade stays the page's as on a seat. The `veil` cell is to be read again on the re-cut, in both engines, with the capsule.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page** (landed as `49cc730ea`; the line as its commit has it). `ScrollProgressRim` draws a change in the frame it arrives when it follows a change the same way in the frame before, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a transition a host sets on the rim no longer reaches it. Five cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide, landing in about a quarter second; Page Down or End with smooth scrolling off glides for about 0.4 s instead of landing with the page; and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength and its tint eases across, a static dock's veil included; outside, the old shape's glass fades out as the new one's fades in, each in its own tint. The leaving face, the persistent seats (a seat inside a `display: contents` wrapper included) and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place is a copy: a rim's glide holds still in it, and the page's own running animations run on in it on the page's clock. What a persistent region paints itself (a background, border or pseudo-element) and text placed in it with no element around it show at the new place at once. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands, a rim back in its place takes up its glide from what its copy showed, and a seat takes up the page's animations where its copy showed them. The fade never sets the opacity of the plate or of a seat: its strength is an `opacity()` filter, so a page's own fade of the dock runs on under it and the fade ends on the page's value; a page that turns the dock's shadow off during those 140 ms sees the shadow's last part go in one frame when the fade ends. A `filter` the page sets on a persistent seat, and a `style` on the dock (a `box-shadow` in it included), stay the page's (a `box-shadow` given in the dock's `style` shows twice during those 140 ms); a seat's `filter` the page changes during those 140 ms shows when the fade ends, in one frame. The page's own transitions and animations are never paused, played, finished or set to a time; a change the page makes to one during those 140 ms is not copied. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names, and go with every animation set on them. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Neither port changed this round.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the five cases named as the release's commit names them: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole, and the streams are drawn with the page; type-check clean, its test files 52 of 52 (the round-13 critic, again on the line) |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 16; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s; it does not carry GM-12's mark, which only the fade reads, and the line has no fade. On the same archive of the line with and without both ports (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both; the 3 more tests are the ports'. No new failure. GM-12 is not ported.

## The orchestrator's landing note (21:39)

Round 17's critic holds after fixes on one record item, F1: a `box-shadow` given in the dock's `style` through Vue shows twice during the fade. Under the 19:50 ruling it is a residual for 11.2.1; ROOT, SITES and the release-note line above now say so, with S1 (a site's `!important` comes back without its priority). The critic's root cure (`readings/critic-r17/alt.diff`) rides 11.2.1's reduced-motion lane. GM-12 lands in rc.5 as `rows/GM-12.patch` `d9774934…`, alone, over release/11.2.0 as it then stands (the slider press row landed at `a1f55e7a0`; the critic applied GM-12 there).
