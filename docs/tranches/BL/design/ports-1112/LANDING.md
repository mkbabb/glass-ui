# Ports for 11.1.2: landing

Every patch is in `patches/`, one per row, source and tests only. Each applies with `git apply` from the repo root. "The tip" is release/11.1.2 at `952126cf2` (repin-ink landed). The sibling checks on the tip are in `record/stack-tip.txt`: the carousel, specular, dock-frames, the phone cure and repin-leave's release patch, each read both ways against every row that shares a file. "No sibling shares its file" below means none of those five does. The readings behind each state are in ROOT.md.

## Ready to land: the early five (11.1.2, for the Nov 30 18:00 freeze)

Land in this order, each as its own commit with its test. All five apply on the tip in sequence.

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 46 | `46-slider-range-ends-named.patch` | ready to land | Applies over specular's `Slider.vue` hunks, and specular applies over it. The slider lane (B25) and row 146 take it. |
| 49 | `49-sheet-slider-keeps-drag.patch` | ready to land | The phone cure, in either order. Repin-leave: the two conflict in `detents/use.ts` both ways (repin-leave's edge constant sits on the lines above the list). If repin-leave lands first, land `49-sheet-slider-keeps-drag.over-repin-leave.patch` instead, which applies on the tip with repin-leave's `cure-release-11.1.2.patch` (10:03). If row 49 lands first, repin-leave rebases that one hunk. B4 and the atlas minor take it. |
| 56 | `56-sheet-option-tap-picks.patch` | ready to land, after 49 | Cut over row 49 (same list, same lines). With repin-leave first, land `56-sheet-option-tap-picks.over-repin-leave.patch` after 49's variant. B4 and the atlas minor take it. |
| 55 | `55-sheet-close-whole-face.patch` | ready to land | The phone cure and repin-leave, both ways (`sheet/styles.css`). B4 takes it. |
| 50 | `50-command-keeps-host-term.patch` | ready to land | No sibling shares `Command.vue`. M1 ports (B14) take it. |

## In review: the rest of the lane (11.2.0, as fixes)

On the tip, these apply in this order after the early five: 44, 47, 48, 51, 53, 54, 57, 60, 61, 62, then 45. Row 52 waits for specular and dock-frames.

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 44 | `44-select-chevron-own-trigger.over-stack.patch` | in review: unit and Chromium GREEN; WebKit not run | Over repin-ink as landed. Specular's `SelectTrigger.vue` hunk, both ways. |
| 45 | `45-select-command-coarse-floor.patch`, or `.over-stack.patch` | in review: unit and Chromium GREEN; WebKit not run | Without specular, the first applies on the tip over row 44. Once specular's `SelectTrigger.vue` hunk is in, use `.over-stack.patch` (over 44 and that hunk). |
| 47 | `47-indicator-layout-pixels.patch` | in review: unit only | No sibling shares its file. |
| 48 | `48-disclosure-armed.patch` | in review: unit only | Over repin-ink's `disclosure.css` as landed. |
| 51 | `51-dock-cap-scroll-timeline.patch` | in review: unit only | Dock-frames' `run.css`, both ways. The dock lane (B5) takes it. |
| 52 | `52-no-overshoot-past-panel.over-stack.patch` | in review: unit and Chromium GREEN; WebKit not run; needs the release seat's patch-rule ruling and a DESIGN.md correction (ROOT, row 52) | Applies on the tip after dock-frames' `cure-11.1.2.patch` (whole), specular's `btn.css`, `toggle-group/styles.css` and `SelectTrigger.vue` hunks, and rows 44 and 45 (`.over-stack`). Specular's patch no longer applies whole on the tip: its `DockTrigger.vue` hunk conflicts with repin-ink as landed, so specular rebases. If specular's or dock-frames' `btn.css` block changes, row 52's `btn.css` hunk is cut again. BM-3 (B23) stacks over it. |
| 53 | `53-static-dock-hairline.patch` | in review: unit only | No sibling shares its file. B5 takes it. |
| 54 | `54-pager-never-run-destination.patch` | in review: unit only | Specular's `glass-capsule.css`, both ways. B5 takes it. |
| 57 | `57-pager-end-dot-whole.patch` | in review: unit only | Lands after 54 (both edit `PagerDots.vue`). Row 176 builds over both. |
| 60 | `60-dock-compact-slop.patch` | in review: unit only | No sibling shares its file. |
| 61 | `61-aurora-fallback-ellipse.patch` | in review: unit only | No sibling shares its file. |
| 62 | `62-paper-grid-knob.patch` | in review: unit only. The read finds no public name added | No sibling shares `paper.css`. |

## Routed, with the reason

| row | where | reason |
| --- | --- | --- |
| 58 | closed, nothing built | The item already meets 44 px on a coarse pointer by its `--control-floor`. Chromium reads the chips 60 px tall at 390 (ROOT). Round 2 reads WebKit's box. |
| 59 | rings (B9) or controls (B10), with the reading | Measured: the selected chip's label clears 4.5:1 on both trees. The unselected chip's label reads 4.09:1 in light, on the base and with row 52. That fault is not row 52's. |
| 64 | round 2 | Its four reads were not reached. |
| 146 | round 2, over B25 | It writes `slider/styles.css` and `Slider.vue` from the same hour as the slider lane (the check's L9 (a)). It builds over B25's patch and row 46. Riding 11.2.0 moves a promise by one release: CLASSIFY §3 tells atlas, and section 8 keeps for Home Assistant, that from 11.1.2 a two-value range rings its focused end. Their notes must say 11.2.0, unless the orchestrator takes row 146 into 11.1.2 with B25. |
| 176 | round 2 | It builds over rows 54 and 57 and the carousel's patch. |
| 178 | closed with row 52 | The re-read is in ROOT under rows 52 and 178. |
