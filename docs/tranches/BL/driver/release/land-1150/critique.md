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
