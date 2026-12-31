# 11.5.0, the assembled head: what the reviews found

## READ THIS FIRST (2026-12-31 11:47, the orchestrator)

**The head is now 5b473187d**: three commits on 5e6dfe3a9, which I made while the round 2 build seat was stopped. At 11:41 every background command on this machine was ended, so `wk3.sh`'s run is gone.

1. `readExitClock` reads inside the surface that leaves (`patches/exit-clock.patch`). It put its probe beside the surface, and in WebKit every close of a Dialog or a Sheet restyled the whole tree: the house read 195 ms for its longest frame, and 53 ms with the probe inside. The dock's run reads beside itself, since its own observer takes a new child for a seat. Three new browser tests; run in Chromium, with the Dialog, Sheet, motion and dock unit folders: all pass.
2. A side dock keeps its width as it folds (`design/still-fast-1231/rows/1-still-1150.patch`, reviewed there): every icon stepped 3 px.

**What round 2 still owes, and no more.** What passed on 5e6dfe3a9 stands for everything these commits do not touch.

- On 5b473187d: build, demo, types, verify, payload, pack (write the new tarball's path and sha on line 1 of ASSEMBLY.md); the unit suite; in Chromium the browser files of the dialog, the sheet, the dock, motion and exits, and the exits gate at both sizes.
- WebKit on 5b473187d: `wk3.sh`'s group, the exits gate, parts 2 and 3 of the suite.
- The three site builds, then LANDING.md and SITES.md.
- No new pictures, but for one of the demo's side rail folded and open.

A house install holds heavy runs from 11:58 (`driver/HOLD`); do the builds, the types and the unit suite first, and write the texts while it stands.

## Before round 1: two notes the build seat may not have seen (2026-12-31 08:35, from the orchestrator)

**For the critic: read both before your verdict, and check the branch for each. What is not cured there is a blocking finding of your round, named in `blocking`, so the next build seat gets it.**

1. `INBOUND-WARM.md`: a one-row item or Button that grows with an Avatar, a swatch or an icon, against the CHANGELOG; and the demo's Shadows page, which is untrue. Both block the tag.
2. `INBOUND-ANIMATIONS.md`: three page-wide animation calls to narrow. Wanted in 11.5.0; it does not hold the tag alone, but if a second build round runs, it does this too.

**For a build seat that reads this first:** do both now.

## Round 1 (critic, claude-opus-5-6, 2026-12-31 09:02)

Read at 88d748fe6. **Verdict: does not hold.** The joined source reads well and I found no new fault in a join. But four things a site or a reader would meet are open, and nobody has built this head, so its look is unread.

### Blocks

1. **A one-row control grows with what it holds, and the CHANGELOG says it does not.** `INBOUND-WARM.md` 1. `src/components/toggle-group/styles.css:74` pads an item by 15% of its size and has no rule for a child; `src/components/button/styles.css:125` has one for an Avatar alone. The CHANGELOG still says "On one row its height is as it was." The warm lane's critic measured a `md` item with an Avatar at 54px, from 42. Cure: one rule in the same words in both files for a direct child that is an Avatar, `svg` or `img`; the CHANGELOG names what still grows; one test.
2. **The demo's Shadows page is false.** `INBOUND-WARM.md` 2. `demo/stories/foundations/routes.ts:13` says "The three elevations a surface can sit at", over three cards (`shadows.stage.vue`) that `shadow.css:23-27` now draws alike. Show the stamps and the one edge, under a line that says so. In the same pass `radii.stage.vue` lists 4, 6, 10, 12, 16, 24 and full, where glass draws 8, 16, 20, 28 and full.
3. **Nothing is built, packed or read.** There is no `dist`, no tarball, no `readings/runs.log`; the first line of `ASSEMBLY.md` says so. The pixel floor, `gate:exits`, both browser suites, the whole unit suite, the payload and the vertical swipe have no log. `next.sh` on the head after the cures is the reading that counts.
4. **Three letters state a build that has not happened.** `SITES.md:27` (atlas builds from `376f12a8` "without an edit"), `:120` (value.js, "your demo builds on it") and `:273` (fourier, "The web app builds on it from `f62g`"). `LANDING.md` lists the three site builds under "Not read". `tools/sites.sh` answers it: keep each sentence if its build is green, and correct it if not.

### In the same pass, not blocking

- `INBOUND-WARM.md` 3, the line for a Command that a site plates with its own classes: `CHANGELOG.md:250` does not have it.
- `INBOUND-ANIMATIONS.md`: the page-wide calls stand at `Slider.vue:955`, `found.ts:39` and `useGlobalDark.ts:431, 446, 466, 518`.
- `LANDING.md` expects the boot graph to pass its limit. If it does, the new number comes from the fresh demo build.

### Holds, by reading

- **The merge.** For each line v11.4.2 added to `src`, `scripts`, `tests` and `.github` I looked for it on the branch. The first sixty that were missing are in `SelectTrigger.vue`, the Slider, `control-surfaces.css` and their tests, and I read the three components against the tag: the Select's growth and its reading again on a resize, and the Slider's nearer-end press and unseen reach, are there in this branch's words. I did not go through the lines after those sixty.
- **Names against v11.4.2.** No `export` in an index file is gone, `.published-roster` only gains `--spacing`, and `exports` in `package.json` is unchanged. Three private tokens are gone from the source, `--field-control-well`, `--sheet-edge-direction` and `--slider-end-shift`, and two classes inside the toggle's drawing, which `MIGRATION.md:178` names.
- **The joins.** The lens takes the indicator's fill as drawn, so the warm tint reaches it (`useTabLens.ts`). `touch-action: pan-y` is on the strip and on the selected tab of one that pans (`segmented.css:420`). Keys held by a framed list are given back one a task and dropped when it closes (`framedRoom.ts`). `steer` waits one frame where the fade's clock reads 0. The short-idle branch reads the pace again.
- **Five CHANGELOG lines against the code:** the dock's shadows are `0 0 #0000` (`shadow.css:34-35`); the lens stands 6px out and `:lens="false"` keeps the old drag (`lens.ts:20`, `SegmentedTabs.vue:155`); a long list in a frame carries `data-form="framed"` (`SelectContent.vue`); the toggle's three golds and `--toggle-tone` (`dark-mode-toggle.css`); the Slider's knob is `#fffbf6` under `--slider-thumb-bg` (`slider/styles.css:408`).
- **Atlas's letter.** The rims and shadows it says can go are in `elevation.css` at 376f12a8, cleared to the values glass now has; its four corners in `radius.css` are glass's 20, 8, 28 and the capsule.
- **deploy-demo.** 60 tries of 15 s, inside a 45-minute job; red where a release tag deploys nothing.

### Not read

The demo as the owner would see it: light and dark, 390 and 1440, the lens under a drag, the toggle, a menu, a field in focus. My one hold (`critic/capture.sh`: the demo build, `hand.mjs`, then `critic/look.mjs`) queued for the `glass` lock at 08:40 and had not started when I stopped it at 09:02. Another lane's run has had the lock since 08:43 and nine more were waiting when I looked. Two seats have now lost their time to that line, so the next one needs the lock given to it, not a place at the end. `capture.sh` names its tree by commit; run `tools/mk-tree.sh` on the new head and change that line. `look.mjs` parses and has not been run.

## Round 2 (critic, claude-opus-5-6, 2026-12-31 14:28)

Read at 5b473187d, clean, sources the same as `trees/h-5b473187d`; the tarball's sha256 is the one `ASSEMBLY.md` gives. **Verdict: holds after fixes.** One finding, in two texts. No source changes, and `npm pack` leaves `CHANGELOG.md` out, so the tarball and every reading stand.

### Blocks

1. **The one-row rule moves a picture in a Button that a site stacks in its own CSS, and the CHANGELOG says it doesn't.** `button/styles.css:126` (and the same rule in `toggle-group/styles.css`) looks for `flex-col`, `py-` and the like among the classes. A column or a pad written in a stylesheet is not seen. `CHANGELOG.md:216` says "A control with a block pad or a `flex-col` of its own keeps the pad and the gaps you set."
   Fourier meets it: the level tiles on the morph page (`HarmonicLevelGrid.vue:40`, `f62g`) are Buttons with `flex-direction: column` and `padding-block: var(--space-atom)` in the file's style block, an `svg` over a label. I drew that tile with those values on this head's CSS in Chromium (`critic/look2.txt`, `TILE`):

   | | drawing to label, now | without the margin |
   | --- | --- | --- |
   | 390, touch | **-3.5px, the drawing lies over the label's box** | 4px |
   | 1440 | 2px | 8px |

   Its letter does not name it, and a build cannot show it. Cures:
   - `CHANGELOG.md`, that sentence: "A control with a block pad or a `flex-col` among its classes keeps the pad and the gaps you set. A column or a pad written in your CSS isn't seen: give its picture `margin-block: 0`."
   - fourier's letter, under "To change": "`HarmonicLevelGrid.vue`: add `margin-block: 0` to `.grid-svg`. A Button now draws a picture into its own padding, and your level tiles are a column, so on a phone the drawing would touch its label." The rule is outside every layer there, so it wins.

   I read the static classes of every Button and ToggleGroupItem in value.js, keyframes.js, fourier, speedtest, gaggle, daraksha and slides against their stylesheets, and found no second one. A class bound with `:class` or a rule that names a parent was not followed.

### Seen, not blocking

- **On a dark dock over a coloured ground the chosen word is the faintest.** On `dock/nav` at 1440, "People" reads about 2.7:1 on its fill and "Home" beside it 4.0:1, from the picture's pixels. The dark fill is the same line in v11.4.2 (`dark-arm.css:301` there, 300 here), so it is not this release's. It wants a cure in the next one.
- **In dark the Shadows page's three stamps can hardly be seen.** The stamps are held as they are; the page's line is true.

### The look

The built demo of this head, sixteen pages, light and dark, 390 and 1440, Chromium's GPU lane (`critic/look2.mjs`, `critic/shots2/`). Warm, flat, one edge. No bordered box with a square corner, no blurred shadow, no page wider than its window; the one cut text is the "One line" ToggleGroup, which is meant to end in an ellipsis. The lens stands past the strip with its word larger under a drag and lands on the tab it was over, at both widths. A press on the toggle turns the page and the glyph, star to crescent and back. The menu, the Select's list, the Dialog and the Sheet are whole. A focused field shows one line. No page error.

### The joins and the texts

- `exports`, `dependencies` and `peerDependencies` in `package.json` are v11.4.2's. The roster lost no name.
- Since round 1: the exit clock's probe goes into the surface, and the dock's run hands over its parent, since its own observer would take the probe for a seat (`useDockRun.ts:438`); a surface with no style inside falls back to its tree. The side dock's face takes the seat's height. The Slider and `found.ts` ask their own elements.
- Round 1's four findings are cured.
- Five CHANGELOG lines against the code: the 6px pad and the 26px bound on a 40px Button (15% twice, less a 2px border); the side dock's width; the field's one line, seen; the list in a frame, 20rem; the theme's 150 ms under Reduce Motion (`view-transition.css:531`).
- Seven branches (sci-report's first, value.js, keyframes.js, fourier's two, daraksha, gaggle's first) are still at the commits the letters name. Atlas's branch does not resolve in the checkout I asked, and the rest I did not ask.

### The logs

Read, not run again. The table in `LANDING.md` agrees with `readings/runs.log`, `readings/last/`, `readings/whole/` and `readings/sites/runs.log`. The two WebKit cells that timed out pass alone (`suite.webkit.dialog2.txt`). The pixel floor and the swipe were read on 5e6dfe3a9; the three commits after it touch neither a canvas nor a tab strip.
