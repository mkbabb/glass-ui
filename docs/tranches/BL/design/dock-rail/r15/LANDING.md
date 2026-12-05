# Dock and rail: landing

Round 15 (build), 2026-12-04. Every patch here is a `git diff` of a tree against its root commit, cut by `tools/r15/cut.sh`.

- `trees/b15-cure` is an archive of `release/11.2.0` at `b172fbfed`, docs/ left out, with round 14's `cure.patch` (`5c45888f…`, kept as `r14/cure.patch`) committed, then this round's change committed (`705c50d`).
- `release/11.2.0` holds GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`). They are not changed here. `cure.patch` is GM-12 alone, byte for byte `rows/GM-12.patch`.

ROOT.md has the causes and the readings. Round 14's record and patches are kept under `r14/`, round 12's under `r12/`, and so on back to `r1/`.

## The patches

| row | patch | sha256 | files | lines | state | ready to land on its own |
| --- | --- | --- | --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `rows/GM-12.patch` | `1275225c…` | `dock/GlassDock.vue`, `dock/composables/dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts` (comments), `dock/styles/layers.css`, `morph.css` (comments), `run.css`, `dock/README.md`, `scroll-progress-rim/ScrollProgressRim.vue` (its glide marked as glass's own), the private leaf `composables/motion/core/ownAnimation.ts`, and the unit test `tests/components/custom/dock/dockMorphMeasure.fade.test.ts` | +1296 −34 | round 14's row with the round-14 critic's two blocks cured and S3 taken: the fade goes through a `display: contents` wrapper to the boxes it holds (B1); each face takes its own filter back on the fade's second frame (B2); a hold let go by a change that is not a change back keeps the look it showed (S3). Against round 14's row: `dockMorphMeasure.ts` +40 −14 (code +21 −4), the README's sentence +4 −1, the test +63 −6 (`readings/r15/r15-change.diff`). Built and read in both engines; the src type-check is clean, the lane's test files and the whole suite show no new failure; waiting on this round's critic | yes: it needs no other row, and no other row waits on it |
| GM-5, the rim draws a scroll in its frame and glides a jump | `rows/GM-5.patch` | `6372b3b2…` | as landed | +319 −35 | landed on `release/11.2.0` as `49cc730ea`, byte for byte this patch | landed |
| GM-4b, the 1 % arrival token | `rows/GM-4b.patch` | `dae84744…` | as landed | +123 −11 | landed as `2f2050b53`, byte for byte this patch | landed |
| GM-8, a pressed trigger keeps its squish and its list holds still | `rows/GM-8.patch` | `08ac83a6…` | as landed | +115 −8 | landed as `64ba4a8df`, byte for byte this patch | landed |
| GM-12 | `cure.patch` | `1275225c…` | the 11 files of the row | +1296 −34 | GM-12 alone; its tree on `b172fbfed` is `b15-cure`'s committed tree (`8ff26771…`, `readings/r15/stack.txt`) | as GM-12 |

Full hashes are in `readings/r15/cut.txt`. G-HF-CAR-1 is a reading and has no patch (ROOT.md).

GM-12 adds code to the package, so the release's `.bundle-ratchet` (3177153 bytes at `b172fbfed`) takes its rebind with it, as rc.4's did. I did not measure the packed size.

## The head the row is cut over

`release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 17:10, 17:27, 17:39, 17:43 and 17:44: its head is `b172fbfed` throughout, and rc.4 is not tagged (the newest tags are `v11.1.4` and `v11.2.0-rc.3`). GM-12 is cut over `b172fbfed`: `rows/GM-12.patch` and `cure.patch`, `1275225c06d016a8ff02e63627c862d57159695d11c6b8c24fe6a921e862d2a0`, giving the tree `8ff26771…`.

The two rows named to land next both apply forward there and share no file with GM-12: the slider press lane's `cure.patch` (`47d01a5f…`, which rc.4's tag is to carry) and MB-08, the sheet lane's `cure.patch` (`5d200f87…`, for rc.5). GM-12 applies over each and under each (`readings/r15/stack.txt`), and over both in that order: the release, the slider press row, MB-08, then GM-12, nothing fails (tree `725c6989…`, `readings/r15/order-rc4-rc5.txt`). So either landing first leaves this cut as it is. If anything else lands first, `git apply --check` of `cure.patch` over the head as it then stands is the check.

## What it stacks with

Each check is `git apply --cached` in a scratch index over `b15-cure`'s root commit, an archive of `b172fbfed`, so no work tree is written (`tools/r15/stack.sh`, `readings/r15/stack.txt`).

The other lanes' patches as read this round: dock-frames' `cure-11.1.2.patch` `89d20ea8…` (unchanged; the sha256 the base is named by) and `cure-release-11.1.2.patch` `b4e78f6f…`; repin-leave's `cure.patch` `cb71ba28…` and `landing.patch` `4e1fb13f…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; the phone-register lane's `cure.patch` `ae79b66d…`; the hover lane's `cure.patch` `5545b990…` and `press-idle.patch` `5d5173cf…`; dock-safari's `cure.patch` `a327a0f5…` and `landing-11.1.3.patch` `a281e27d…`; the surfaces lane's `r85` `362045cd…`, `r203` `200cf0db…`, `r68` `786bedd6…` and `r167` `7a7a8359…`; the sheet lane's `cure.patch` `5d200f87…`; the slider lane's `149-touch-intent.1120.patch` `9eaebf1b…`; the slider press lane's `cure.patch` `47d01a5f…`; atlas-minor's `cure.patch` `418da694…` and rows `4-M-5` `e127c7d9…`, `5-M-4` `6aa2aa68…` and `7-M-11-dialog` `44b9892f…`; the capsule slot's `rows/M-26.patch` `6af83e43…` (below).

**What the release already holds.**

- GM-4b, GM-8 and GM-5 reverse-apply, and each has the patch-id of its commit outside docs/.
- The surfaces lane's four (`r85`, `r203`, `r68`, `r167`) and dock-safari's `landing-11.1.3.patch` reverse-apply.
- Dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch` apply neither way. The release form landed as `0f76cef5b`, an ancestor of `b172fbfed`, so GM-12 is cut over it.
- Repin-leave's two, the phone lane's two, the phone-register lane's, the hover lane's two, dock-safari's `cure.patch`, the overflow, repin-ink, specular, atlas-minor (its `cure.patch` and its three rows) and atlas-rows lanes' and the slider lane's apply neither way: each is in the release in an amended form or was cut for 11.1.2. None that applies forward shares a file with GM-12.

**The patches that still apply forward on `b172fbfed`:** the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's `cure.patch` (`47d01a5f…`). GM-12 applies alone, over each and under each, and shares no file with either. In one order (the release, the two, then GM-12) nothing fails.

**Shared hunks** (`tools/r2/shared.py`: a hunk of mine within 3 lines of one of theirs).

- The sheet lane's, the slider press lane's, repin-leave's and the phone lane's `cure.patch` share no file with GM-12.
- Dock-frames' `cure-11.1.2.patch` shares seven files with GM-12, in its 11.1.2 line numbers, as in rounds 12 and 14. Its release form is under GM-12, so these are not conflicts on the release, only the places a re-cut of dock-frames onto 11.2.0 would meet this lane: `dockMorphMeasure.ts` (lines 1 to 5, the import, and 146 to 151, `UseDockExpandedSizeReturn`), `useDockMorph.ts` (100 to 107), `useDockSpring.ts` (11 to 21, the header comment), `layers.css` (149 to 157 and 208 to 215), `run.css` (609 to 617), and `GlassDock.vue` and `morph.css` with no hunk near. This round's change is in `dockMorphMeasure.ts` from line 739 on.

## Landing order

Per row, so a held row holds no other:

- **GM-4b**, **GM-8** and **GM-5** have landed.
- **GM-12** is ready to land on its own over the release as it stands, before or after the sheet lane's and the slider press lane's `cure.patch` (they share no file), with a rebind of `.bundle-ratchet`, once this round's critic holds it. The capsule slot's `M-26.patch` is re-cut over it (below), so M-26 lands after it.

## The capsule slot over GM-12: every line that moved since round 12's row

GM-12 binds no slot and no posture. A capsule rendered inside the dock's own box fades as a region by the same rule as a seat. One rendered beside the dock is not touched.

The capsule lane's `rows/M-26.patch` as it stands (`6af83e43…`, written 14:07, unchanged at 17:25) is cut over round 12's GM-12 (`5d289cf5…`, `r12/cure.patch`) and applies there; over this round's it does not (`readings/r15/capsule-over-gm12.txt`). A three-way merge of `dockMorphMeasure.ts` (round 12's GM-12 as the base, this round's as one side, round 12's with M-26 as the other; `git merge-file` in my scratchpad, `tools/r15/capsule.sh`) meets seven places, the same seven round 14 named; this round's three changes (`facesOf`, the second-frame lift, the hold's kept look) merge with M-26 without a conflict.

Of GM-12's eleven files, three moved since round 12's row: `dockMorphMeasure.ts`, the README and the fade's test. The other eight are byte for byte round 12's. Every hunk of `dockMorphMeasure.ts` and the README that moved, by its line in this round's file and the line of `rows/GM-12.patch` (`1275225c…`) that carries it (`tools/r15/moved.py`, `readings/r15/moved-since-r12.txt`); the round that moved it; what M-26 does there; and the re-cut:

| source line | patch line | round | what moved | M-26 over round 12 | the re-cut |
| --- | --- | --- | --- | --- | --- |
| 739 to 752 (`facesOf`) | 188 to 201 | 14, then 15 | round 14 set the regions' fades in on each element child of a persistent region; round 15 goes through a `display: contents` child to the boxes it holds, and names what takes none | none | none |
| 774 (`first()`) | 223 | 14 | the paint record takes `--dock-expand-t` with `background-color`, `border-color` and `backdrop-filter` (the static veil) | `bodyOf` takes the three colours | `bodyOf` takes `--dock-expand-t` as well, so a body's look carries its tier |
| 789 to 824 (the fade's comment) | 238 to 273 | 14, then 15 | the overlap's tier, the filter, the host's opacity, the second-frame lift, the look a change mid-fade keeps, the dated lines | merges | none |
| 834 to 836 (`fading`, `regionFades`) | 283 to 285 | 14 | the clock gains `follow`; each region fade keeps the face's own filter | none | none |
| 856, 860 to 864 (`step`) | 305, 309 to 313 | 15 | on the fade's second frame the clock calls `ownFilters()` once | none | none |
| 896 to 910 (`ownFilters`, `letGo`) | 345 to 359 | 14, then 15 | round 14: `letGo` gives each face its filter back where round 12 gave the region its opacity; round 15: that is `ownFilters()`, which the second frame and `letGo` call | none | none |
| 915 to 920 (`drop`) | 364 to 369 | 14 | a copy goes with every animation set on it | none | none: the capsule's copies are taken away through `allCopies` with the rest |
| 963 (`fade()`, the read) | 412 | 14 | `plate.style.removeProperty("visibility")`: the plate's stand-down lifted for the read | lifts the plate's and the capsule plate's `opacity` (conflict 1) | lift the capsule plate's `visibility` as the plate's |
| 967 | 416 | 14 | `const tier`: the plate's `--dock-expand-t` after the change (the static veil) | none | none |
| 973 to 982 | 422 to 431 | 14 | `live()` and `strength`: the plate's opacity; `fadeOf` reads the fade's strength from the `opacity()` at the end of an element's filter | reads a copy's strength from its opacity (`shown`) | read it with `fadeOf` |
| 986 (`start`) | 435 | 14 | takes an `SVGElement` too | none | none |
| 995 to 1000 (`fadeBy`, `fadeIn`, `fadeOut`) | 444 to 449 | 14 | each takes the strength it starts from: `fadeIn(el, from = 0)`, `fadeOut(el, from = 1)`, where round 12's `fadeIn(el, to = strength)` took its end | `fadeIn(castIn, 1)` and `fadeOut(castOut, 1)` | `fadeIn(castIn)`, `fadeOut(castOut)`: as written, `fadeIn(castIn, 1)` compiles and starts the new cast at full strength beside the old one |
| 1012 to 1025 (`copy()`) | 461 to 474 | 14 | a copy is cut at the plate's opacity (`strength`) with `transition: none !important`, and with `--dock-expand-t` written on it (the static veil: `tier`, or the look's for a copy that leaves) | `copy()` gains the `"cast"` part (conflict 2, the comment and the signature) | keep both: the cast part, and the tier written on every copy |
| 1048 to 1049 | 497 to 498 | 15 | the comment: a change mid-fade that is not a change back keeps the hold's look | merges | none |
| 1062 to 1070 (a change mid-fade) | 511 to 519 | 14 | `fadeOf(el)`; the look carries `--dock-t`; each copy's filter is lifted; the hold's ease back ends on `tier` | none | none |
| 1072 (a copy that returns) | 521 | 14 | `fadeIn(el, from)` | `start(el, [{ opacity: from }, { opacity: cast ? 1 : strength }])` (conflict 3) | `fadeIn(el, from)` for every returning copy, the cast's included: the strength is the filter's, and a plate copy's opacity is the plate's, set each frame |
| 1076 to 1083 (a copy let go) | 525 to 532 | 15 | a hold that a change other than a change back lets go writes the `background-color`, `backdrop-filter` and `--dock-t` it showed into its style before it fades out | none | none: every hold M-26 makes (one per pair of bodies) takes the same branch |
| 1098 to 1100 (the overlap) | 547 to 549 | 14 | the comment's tier clause | the overlap loop over each pair of bodies (conflict 4) | the loop, with the comment's tier clause |
| 1114, 1117 to 1118 (the hold) | 563, 566 to 567 | 14 | `--dock-expand-t: var(--dock-t)` on the hold, and `"--dock-t"` from the recorded tier to `tier` in its keyframes (the static veil) | the hold's keyframes from `from.ink` to `to.ink` (conflict 5) | `Side.ink` carries `--dock-t` from each body's look (`look["--dock-expand-t"]`), the hold sets `--dock-expand-t: var(--dock-t)`, and its keyframes take `"--dock-t": from.ink["--dock-t"] \|\| to.ink["--dock-t"]` to `to.ink["--dock-t"]`, so the capsule's overlap eases its veil as the dock's does |
| 1127 (the stand-down) | 576 | 14 | `plate.style.setProperty("visibility", "hidden")`: the plate stands down by visibility, its opacity left to the host | the plate's and the capsule plate's `opacity: 0` (conflict 6) | the capsule plate `visibility: hidden` as the plate |
| 1133 | 582 | 14 | `fadeNow`: each region's strength from its first face (`fadeOf(facesOf(region)[0] ?? region)`); round 15's `facesOf` makes that the first box | none | none |
| 1195 | 644 | 14 | `fadeOut(ghost, fadeNow.get(region))` | none | none |
| 1219 to 1224 | 668 to 673 | 14 | `kept = left ? fadeOf(left) : 0`, `drop(left)`, and a fade in on each face from `facesOf(region)`, with the face's own filter | none | none |
| 1257 to 1262 (`follow`) | 706 to 711 | 14 | every plate copy takes the plate's opacity at the start of each frame | none | the capsule plate's copies follow the capsule plate's opacity the same way, so a host's fade of the capsule shows through as the dock's does |
| 1268, 1270 (`done`) | 717, 719 | 14 | `drop(el)` for each copy, then `plate.style.removeProperty("visibility")` | lifts both opacities (conflict 7) | lift the capsule plate's `visibility` |
| README 128 to 129, 133 to 141 | 35 to 36, 40 to 48 | 14, then 15 | the static veil's tint; the host's opacity and the filter; round 15: the walk through a `display: contents` wrapper and what it leaves | merges (round 14's capsule re-cut merged clean) | none |

The capsule's own copies get the tier written in `copy()` with no change of theirs: one that leaves takes its body's look, which carries the tier once `bodyOf` records it, and one that comes takes `tier`, the dock plate's value, which the capsule plate inherits from the same root. A capsule inside the dock's box that is a persistent region's child takes its fade in on itself (it makes a box); one inside a `display: contents` wrapper takes it on the boxes the wrapper holds. The `veil` cell is to be read again on the re-cut, in both engines, with the capsule.

## Release-note lines

For 11.2.0's notes, in the changelog's voice:

- **The scroll ring keeps up with the page** (landed as `49cc730ea`; the line as its commit has it). `ScrollProgressRim` draws a change in the frame it arrives when it follows a change the same way in the frame before, when a wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the sweep. Any other change, such as a new route, glides there on the dock spring, or under reduced motion over the control clock, where it used to cut. The glide is the rim's own animation, so a transition a host sets on the rim no longer reaches it. Five cases read the wrong way: a jump followed in the very next frame by a further move the same way is drawn whole in that frame; a ring written every other frame, with no wheel or touch, trails, about half as far as before; a page that writes the ring from its own animation-frame loop, asking for its next frame before it writes, sees its first step glide, landing in about a quarter second; Page Down or End with smooth scrolling off glides for about 0.4 s instead of landing with the page; and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.
- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in its new size at once and fades over 140 ms. Where its closed and open shapes overlap the glass holds at full strength and its tint eases across, a static dock's veil included; outside, the old shape's glass fades out as the new one's fades in, each in its own tint. The leaving face, the persistent seats (a seat inside a `display: contents` wrapper included) and anything placed in the dock's box (a border rim) fade out where they were and in where they are, and what fades out at the old place is a copy: a rim's glide holds still in it, and the page's own running animations run on in it on the page's clock. What a persistent region paints itself (a background, border or pseudo-element) and text placed in it with no element around it show at the new place at once. A rail's highlight fades from the item left to the item picked, and the open seat's width eases on the same clock. Opened and closed again before the fade ends, it plays back from where it stands, a rim back in its place takes up its glide from what its copy showed, and a seat takes up the page's animations where its copy showed them. The fade never sets the opacity of the plate or of a seat: its strength is an `opacity()` filter, so a page's own fade of the dock runs on under it and the fade ends on the page's value; a page that turns the dock's shadow off during those 140 ms sees the shadow's last part go in one frame when the fade ends. The page's own transitions and animations are never paused, played, finished or set to a time; a change the page makes to one during those 140 ms is not copied. For those 140 ms the dock holds copies of its plate and of each seat region that moved (`[data-copy]`), hidden from assistive tech and taking no input, which keep every attribute but ids and names, and go with every animation set on them. `DockCrossfade` faces still swap at once.

## For atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`, the 10.1.2 line. Neither port changed this round.

| patch | sha256 | files | lines | sound to port |
| --- | --- | --- | --- | --- |
| `o29/GM-5.patch` | `52f0aa03…` | the rim's `.vue`, `styles.css`, its unit test, `typed-track-seam.test.ts` | +314 −35 | yes, with the five cases named as the release's commit names them: on the line's source none of 36 WebKit and 18 Chromium jump cells is drawn whole, and the streams are drawn with the page; type-check clean, its test files 52 of 52 (the round-13 critic, again on the line) |
| `o29/GM-6.patch` | `26f03bc1…` | `dock/composables/useDockRunMark.ts`, `GlassDock.run-mark.test.ts` | +75 −4 | yes, as code; byte-identical to rounds 1 to 14; not read in a browser on the line |

`o29/GM-5.patch` is `rows/GM-5.patch` with the line's Reduce Motion behaviour kept (the line has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, and a jump is drawn in its frame there, as on the line today). Its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s; it does not carry GM-12's mark, which only the fade reads, and the line has no fade. On the same archive of the line with and without both ports (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both; the 3 more tests are the ports'. No new failure. GM-12 is not ported.
