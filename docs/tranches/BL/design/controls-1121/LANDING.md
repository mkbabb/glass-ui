# The 11.2.1 controls lane, round 3: landing

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 08:27 EST on 2026-12-06; v11.2.0 is not tagged. When it tags, the lane rebases onto it.

`cure.patch` is every row below in this order, from the base (sha256 2bf37c692ab2659c27f4e072265d5a972050a078f8b14dfa669e17f554032b79, 1514 lines). Each row patch is `git format-patch` of its commit on `trees/cure`, branch `r3`. "Alone" means it applies over the base by itself (`git apply --cached` into a scratch index); "on" names the rows it needs first. The rows applied in order give the tree of `cure.patch` (`d5ecc240`). Round 2's row sums are in `readings/r3/rows-r2-sums/`. Causes, cures and readings are in ROOT.md; the critiques are in `critique.md`.

## Ready (in review for round 3's critic)

| Row | State | Stack | Patch | Files | sha256 |
|---|---|---|---|---|---|
| studentsafety 5 | ready, unit witness | alone | `rows/0001-studentsafety-5-a-wrapper-s-own-pointer-key-and-blur.patch` | `dark-mode-toggle/DarkModeToggle.vue`, `dark-mode-toggle.contract.test.ts` | 6ecfe48f24c96f4254c1ff91156accaf09051c7585f20d6e271a09d8c28df08c |
| the Slider's right press | ready, unit witness and both engines; round 3 adds a Mac's Control-click (critic item 3) | alone | `rows/0002-right-press-a-press-of-any-button-but-the-main-one-m.patch` | `slider/Slider.vue`, `ui/slider/secondary-press.test.ts` | bba588972c29d7ffa849470ccc15b91f3848476350932aa4d9253976a82c2b8e |
| useDragVelocity's header | ready, comment only | alone | `rows/0003-dragvel-useDragVelocity-s-header-names-the-loupe-and.patch` | `dom/index.ts`, `dom/useDragVelocity.ts` | 0d876b035ef9cb3f5588a11822664c0fe922c3869f10256481da690f34b52dc0 |
| 240 | ready, unit witness | alone | `rows/0004-240-a-static-Chip-carries-a-role-that-claims-no-cont.patch` | `chip/Chip.vue`, `chip.contract.test.ts` | 976cfe87fcd01fab0ba9a5290295a2aaa72ad5bfff92e5d4a0e1ee9bb7dc9ff0 |
| 156 | ready, both engines, unit witness; round 3 starts the press from the drawn scale (critic item 1) | alone | `rows/0005-156-a-Button-s-press-has-one-writer-and-shrinks-the-.patch` | `button/Button.vue`, `button/styles.css`, `motion/spring/useLiquidPress.ts`, `motion/press.test.ts` | fb283c00957c0b11523ba16298315d5e8c4776c7477f8b23d7d3810d68a64b19 |
| 197 | ready, both engines, Reduce Motion read | alone | `rows/0006-197-a-Timeline-disc-s-hover-swell-and-fill-tween.patch` | `timeline/Timeline.vue` | 8dab85c70751229fc0d8af68004b5ba7c1e1ff4b6d186db341a60c3597acd5de |
| 153 | ready, both engines, unit witness | alone | `rows/0007-153-a-drag-morph-surface-follows-the-hand-and-on-rel.patch` | `motion/morph/useDragMorph.ts`, `motion/morph/useElementMorph.ts`, `motion/useDragMorph.seat.test.ts` | 7a45e89a14108b6b066d5979f0802283cd319daad48303bfecf8f33fc4009d47 |
| 153, the dock switcher's mouse click | ready, both engines, unit witness; round 3 cures its two edges (critic item 2) | on 0007 | `rows/0008-153-dock-tap-a-tap-on-a-tab-of-a-layer-switcher-whos.patch` | `motion/morph/useDragMorph.ts`, `motion/useDragMorph.tap.test.ts` | 8685121738bd19c1cc82ae83670e07351ba69b708334492dd55292aa0a5e3f5e |
| 174 | ready, both engines | on 0007 and 0008 | `rows/0009-174-a-cancelled-Tabs-drag-returns-to-its-start-and-a.patch` | `motion/morph/useDragMorph.ts` | 198324211028f59c7a3626ecd16c9790f0987571e45401c72954a880a8aa3358 |
| 238, the fling interrupt (O-116) | ready, both engines, unit witness; new in round 3 (critic item 4) | on 0007 | `rows/0010-238-interrupt-a-choice-the-owner-makes-while-a-dragg.patch` | `motion/morph/useDragMorph.ts`, `motion/useDragMorph.seat.test.ts` | 4df4acd6e1afd6aebe422db7dd4fe20059664c5dc2624ef6bba52319be8ff323 |
| 161 | ready, both engines | alone | `rows/0011-161-a-drag-or-a-double-press-that-starts-on-the-dock.patch` | `dock/styles/shell.css`, `tabs/styles/segmented.css` | fa15a18abf040482c27298529f3b83976ed428b3a0daad4dc999df66c851838e |
| 154 | ready, both engines | alone | `rows/0012-154-a-sortable-drop-lands-each-row-in-its-new-slot-i.patch` | `sortable-list/drag.ts`, `sortable-list/styles.css` | 705071b54df0fc8d0b6ad4de3d7a656ad65ebaa30a2365c24a3577281597a8ff |
| 238, Input's `enterkeyhint` | ready, type-check witness | alone | `rows/0013-238-enterkeyhint-Input-s-enterkeyhint-type-holds-und.patch` | `input/types.ts` | b30c4c6ceb8c6a1ddb11d5c57cb5b2eaf6955fa69dc6eb77497590a5b6c75708 |
| 239, the Slider's part | ready, Chromium (no WebKit path to a touch tap on a hovering context; a device read is the owner's) | on 0002 | `rows/0014-239-a-finger-s-tap-leaves-no-hover-paint-on-a-Slider.patch` | `slider/Slider.vue`, `slider/styles.css` | 70c4272d67ae7b731fbb4eb1734501e6a1de662b32e48894f91c8dbb8662d2b9 |
| the primary Button's hover over a host fill | ready, both engines | alone | `rows/0015-primary-hover-a-primary-or-secondary-Button-whose-ho.patch` | `button/styles.css` | fb99b58daf8a650498593848fae426eaa3f8d11b270fef1f99baba0f9d305057 |
| 158 (c) | ready, unit witness | alone | `rows/0016-158c-a-bare-SortableHandle-shows-a-grip.patch` | `sortable-list/README.md`, `sortable-list/SortableHandle.vue`, `sortable-list/styles.css`, `sortable-list.contract.test.ts` | 5cbb27d0858c5f08891968e9b315869c5b683c7b1f219dae01b6ad56e324765c |
| 158 (g) | ready, comment only | alone | `rows/0017-158g-the-sidebar-s-hierarchy-type-names-no-deleted-d.patch` | `sidebar/types.ts` | eb37aef91f1b32a2207e12dfe2250956021172f763319c160119a236990aa636 |
| 158 (d) | ready, both engines, Reduce Motion read | alone | `rows/0018-158d-Timeline-s-detail-pane-fades-out-under-the-next.patch` | `infinite-scroll/InfiniteScroll.vue`, `timeline/Timeline.vue` | 6b09bded000c0d76db9fc3d6f2eea0d0b773b6f486383a03bea19744d7801c66 |
| 157 (a) | ready, both engines | alone | `rows/0019-157a-a-Timeline-whose-progress-falls-drains-its-fill.patch` | `timeline/Timeline.vue` | b85dd22f056556e0e83aa314ba4cde06af32f9ab2241292f0b01a3b082b6a531 |
| 157 (i) | ready, both engines, Reduce Motion read | alone | `rows/0020-157i-PagerDots-window-slide-carries-each-pip-on-from.patch` | `pager-dots/PagerDots.vue` | 61de5394457dedce3f4f16760bee3383ea570a27fb5d8082d2458e6859c4f557 |
| 159 | ready, both engines | alone | `rows/0021-159-a-HandMark-under-an-ancestor-s-scale-draws-as-lo.patch` | `handmark/HandMark.vue`, `custom/handmark/measure-frame.ts` | 10e983ff676da50ea448ff7a8edafd7458b1b28c55d0d7fa1fd688a9602a064d |
| 173, glass's half | ready, both engines; new in round 3 | alone | `rows/0022-173-a-block-slotted-into-InfiniteScroll-s-loading-ro.patch` | `infinite-scroll/InfiniteScroll.vue` | eeb5506513927a646903658379e7d13d8664de39cb06d61e157cb3a2e9c04d2d |

## Round 2's blocking items

| Item | State | Where |
|---|---|---|
| 1, row 156 cut a site's own `scale` at the press | cured in 0005: a press that begins at rest shrinks from the scale its element is drawn at, and `data-pressing` follows the inline `scale` exactly. `sitepress`: no step over 0.01 in Chromium light and dark and WebKit light | ROOT, item 1 |
| 2 (a), a release far from the press was a tap | cured in 0008: the travel is measured at the release too | ROOT, item 2 |
| 2 (b), a swallowed click left the redirect armed | cured in 0008: one capture listener reads the last tap's control, and every press clears it | ROOT, item 2 |
| 2 (c), the same defect as dock-1112's row 11 | one mechanism, at the root: 0008 stays, and dock-1112's row 11 comes out (its critic's B1). With (a) cured, dock-1112's slop case passes on the stack, and a mouse click commits once in both engines | ROOT, item 2 |
| 2 (d), the words | the click line names the mouse and the indicator's vanishing after a click or a nudge; 153's line no longer names it | CHANGELOG |
| 3, a Mac's Control-click | cured in 0002: the gate stops a Control-click on a Mac or an iOS device. `slctrl`: held at 40 with no grab in both engines | ROOT, item 3 |
| 4, the fling interrupt routed on a reason that no longer held | built in 11.2.1 as 0010, the critic's five lines in `rebase()`, no new name. `tabinterrupt`: model `two`, pill on the second tab, in both engines and on the stack. The scaena letter is corrected | ROOT, item 4 |

## Closed, met on the base

| Row | Reading | Met by |
|---|---|---|
| 155 | the toggle item's selection tweens from transparent, 23 frames Chromium, 12 WebKit | `58522dd79`, `697e7b750` |
| 159's second half (O-230 (3)) | no settling transform exists | `0aa2253f3` |
| 238's press legs (R2-04-05, the zero-distance press) | `tabpress`: no move, no commit, the gesture closes, in both engines | the base's press seat and the K-1 line |
| 238's Collapsible, touch-floor, Web Bluetooth and comment legs | at source on the base | before 11.2.0 |
| the liquid-fill comment | the Slider's fill tweens a host's colour over 200 ms Chromium, 216 ms WebKit | true as written |

## Open, for round 4

196's first frame; 157 (b) to (h) and (j) to (l); 158 (e) and (f); 237; G-HF-CAR-1; the reduced lane's hand-off. ROOT lists what each needs. A first load with no layout shift needs the first page reserved in the site's own list, as fourier's gallery does (its page was not read this round); glass's half of 173 is 0022.

## Routed, with the reason

| Row or read | Where | Reason |
|---|---|---|
| 196's width half | 11.3.0 | `useAnimatedNumber` owns no element and no glass component renders one, so holding the number's width needs a new component or class, a public name |
| 239's library-wide half (W-I.3's script half) | 11.3.0 | a last-pointer marker on the page is an attribute sites see and style (ROOT, round 2's rule), and 27 `(hover: hover)` rules in 22 files move with it |
| O-315's other legs, O-323's `::before` leg, 161's vizzes (O-339) | the next controls round | these rows cure the legs the train names; Escape during a pointer carry waits on a ruling |
| O-121 | Z-20, with a keyframes floor | keyframes 6.0.0 still drops an unchanged target, so the K-1 line stays |
| O-334 (a) | the owner, in Safari | a look in Safari comes before any design |
| R-384 | atlas (SITES) | its words are in no record this seat can read; the reading is in ROOT |
| the device reads | the owner | a Control-click and a right press in Safari; the 239 read on a touch laptop or an iPad with a trackpad |

The fling interrupt (O-116) is no longer routed: it is 0010.

## Beside the other 11.2.1 lanes

Checked at 08:32 with `tools/r3/stackcheck.sh` (`git apply --cached` into a scratch index over the base), logged in `readings/r3/stackcheck.log`.
- `cure.patch` applies in either order with each of menus-1121's (`2305cac23209`), reduced-1121's (`5e8352d0f97b`), sheets-1121's (`3f2edd4ab8f0`), dock-linger's (`126421447c89`), surfaces-1121's (`bb92ccefa510`) and demo-site's (`16bac576534b`) `cure.patch`; after reduced, menus and sheets together; and with dock-1112 (`03246fb4dfdb`) over the fold, in either order. rings-1121 has no `cure.patch` yet.
- Menus' row 114 and this lane's 156 both change `useLiquidPress.ts`. 156 leaves the lines 114 rewrites in `activate()` alone, and the two apply in either order. With both applied, `activate()` reads the drawn scale and then marks the press down.
- demo-site's O-390 (i) and 156 both change `Button.vue` and `button/styles.css`, in separate hunks.
- dock-1112's row 11 and 0008 cure one defect; dock-1112's row 11 comes out (above).
- 197, 158 (d) and 157 (a) all change `Timeline.vue`, and 158 (d) and 0022 both change `InfiniteScroll.vue`, in separate hunks; each applies alone.

## Landing chores

- The bundle ratchet (3233902 at rc.5) needs a rebind measured by `npm pack` after the landed tree builds.

## Not run

- Every Safari, iPhone and Firefox read. The device reads named above go to the owner.
- WebKit for 239's hybrid read: no touch tap on a hovering context. `docktouch` and `tabtouch` are Chromium only (CDP touch).
- WebKit under Reduce Motion and in dark for round 3's rows: Chromium read both; no WebKit run was made for them this round.
- A Control-click on Windows or Linux.
- A layout-shift score for 173's first load: not claimed (ROOT).

## The orchestrator's ruling at the close (2026-12-06 09:08)

The lane closed after three rounds. Round 3 holds after fixes, with one item.
- **Every row in the table lands in 11.2.1**, in its stack order.
- **Row 0010** (238, the fling interrupt) lands with the critic's three-line fix from critique.md's round 3. `rebase()` reads which snap target the base sits on, not any move of 0.5 px or more, so a reflow during the fling no longer throws it away. It also adds the unit witness `tools/critic-r3/unit/critic-reflow.test.ts`. The 11.2.1 close's integration critic reads that row again in both engines, with the `tabreflow` cell.
- **Owed to the next controls round:** 173's first load with no layout shift and 196's first frame of the animated number. Also 157 (b to h, j to l), 158 (e, f), 237 and G-HF-CAR-1.
- **Routed, as ROOT and LANDING state them:**
  - 239's library-wide half goes to 11.3.0;
  - O-121 goes to Z-20;
  - O-334 (a) goes to the owner's Safari look;
  - R-384 goes to atlas's answer.
- **A note for the sites:** 0022 moves a site's own small loading mark from the list's centre to its left edge. No consumer was found doing it. SITES says so in one line.
