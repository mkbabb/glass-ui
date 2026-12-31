Tarball: /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1150/mkbabb-glass-ui-11.5.0.tgz, sha256 5a32fb4585bab59adb4312319e282ae9e51a0c88214cb9ec351c68e395302601, packed from 5b473187d.

# 11.5.0, joined

Build seat, claude-opus-5-6, from 07:25 on 31 December 2026 (`date`). Branch `release/11.5.0` in `/Users/mkbabb/Programming/.glass-release-1150`, on 4da7093f5. Nothing is pushed, tagged or published. `tools/c.sh <n> <path>...` commits by explicit path with `texts/msg-<n>.txt`.

| Part | Commit | Clash | How it was joined |
|---|---|---|---|
| 1. `v11.4.2` | 5e69da571 | thirteen files | This branch's side of every source, test and version; `.bundle-ratchet` stays deleted; 11.4.2's CHANGELOG section under 11.5.0's; its `run-status` test, which starts the last press on a fresh page. `trigger-resize.test.ts` waits for part 7. `coarse-target.test.ts` came through with one cell twice, so this branch's file stands |
| 4. idle-1150, writes-1150 | in 5e69da571 | none | The merge brought both. `git apply` of the two patches on 4da7093f5 gives the same source, but for 11.4.2's two cures on top: no timer on a 60 Hz display, and `(?<![-\w])display` in `DialogHeader.vue` |
| 7. `3-resize-on-1150.patch` | 4781c9e89 | none | as it stood |
| 8. N16 | 6ac1eadb2 | none | the pace is read again in the branch that skips the timer; one test |
| 2. the 26 warm rows | 326358655 | none | in file order, no fuzz |
| 3. the lens, over the warm rows | 9796ef643 | its two CHANGELOG lines | the lines by hand |
| 5. the framed Select, the short list | 4143effca | their CHANGELOG lines | the lines by hand. Keys pressed while a framed list waits are held and given to it (`framedRoom.ts`, `heldKeys`); two tests |
| 6. the toggle | bb7d29154 | CHANGELOG, MIGRATION | A alone: B's block, `data-change` and its test cells are out (the seam is in `design/toggle-1230/toggle-1150.patch`, "CHANGE B"). The guard for two presses 90 ms apart is in: `steer` waits one frame where the fade's clock reads 0 |
| 9. deploy-demo | 819c6bfb8 | none | 60 tries of 15 s; red where a release tag deploys nothing; a prerelease and a maintenance publish still skip. The step's script was run with npm stubbed, five cases |
| 10. the dock's halo | in 326358655 | | `shadow.css:34-35` are `0 0 #0000` by warm row 15, in both themes |
| CHANGELOG, MIGRATION, README | 6fa4f4390, f12b47d02, 88d748fe6 | | one 11.5.0 section on 11.4.2's; a table of corners, of edges and shadows and of the toggle in MIGRATION; the seated tab and toggle, the toggle's colour and the lens in README |
| the lens test's types | 5df89a650 | | `SegmentedTabs as Component`; 41 unit tests of tabs pass |
| Round 1's cures: one row | 10d63376e, 0738e0936, 2cf870eca | none | one rule in the same words in `button/styles.css` and `toggle-group/styles.css` for a direct child that is an Avatar, `svg` or `img`. It leaves out a column, a tile and a block pad the site writes as a class: there the same margin would pull the part into its label. Test: `tests/components/button/one-row.browser.test.ts` |
| Round 1's cures: the demo | cb5caaffa | none | Shadows shows the edge and the three stamps; Radii shows 8, 16, 20, 28 and full, by their tokens |
| `INBOUND-ANIMATIONS.md` | 617d1e1df | none | the Slider asks the boxes round it, a found region the regions closing in its scroller. `useGlobalDark.ts` is left: see LANDING |
| Three unit checks that failed on the joined head | c1cc4c6bf | none | found by running the unit files in parts: the gate roster's name for a Dialog's corner, and two sheet checks that did not know the short list's width before it is measured |
| Sizes | e4c828a18 | none | four of `payload.json`'s bounds and the boot ceiling, 564 to 570 KiB, on the fresh build of 2cf870eca |
| The Shadows page's stamps | 850158320 | none | a Card casts what `--shadow-card` names, over a stamp's class, so each card names its stamp there |
| The exits gate, a strip on touch | f56e7e1bf | none | the check compared corners as numbers past any box; it reads them as drawn |
| The theme's turn under Reduce Motion in WebKit | 5e6dfe3a9 | none | `view-transition.css` gives the new picture no animation in a theme's turn. |
| The exit clock read inside the surface that leaves | 497ba9eef, 5b473187d | none | by the orchestrator, from `patches/exit-clock.patch`: in WebKit a node put beside a Dialog or a Sheet had the whole tree restyled at each close. The dock's run still reads beside itself. Three browser tests |
| A side dock keeps its width as it folds | 667b1d549 | none | by the orchestrator, from `design/still-fast-1231/rows/1-still-1150.patch`. The tarball is of 5b473187d, which holds both |

Not taken: `design/rim-halo/rows`, the Slider's mount (`design/still-fast-1231`, row 2: its critic found nothing that blocks, but the head was being read by then), and the growing of `grow-1231`.
