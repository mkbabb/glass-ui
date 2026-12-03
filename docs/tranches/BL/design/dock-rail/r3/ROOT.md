# Dock and rail: root

Round 3 (build), 2026-12-03, Opus 5.5 (`claude-opus-5-5`). It answers the critic's round 2 (`critique.md`, "Round 2") and this round's brief. Round 2's record and patches are under `r2/`, round 1's under `r1/`.

**Base.** `release/11.2.0` at `d515ec44b`, rc.3's bundle-ratchet rebind, read from `~/Programming/.glass-release-1120` with `git archive`, docs/ left out, and made its own git root (`trees/r4-base`). The checkout stayed at `d515ec44b` through the round. Its `origin` still holds `2ffa97b9e` (rc.2), and rc.3 has no tag yet. The 11.1.4 merge had not reached it; the hover lane's resolved merge (`dock-hover/merge/`) is in the stacks instead.

**Trees.**

- `r4-base`: the archive.
- `r4-cure`: the archive, then round 2's commits replayed, then this round's edits. `cure.patch` and `rows/*.patch` are its diff against its root, split by file (`tools/r3/cut.sh`). Each file is in exactly one row.
- `r4-leave`: the archive with repin-leave's `landing.patch` (`4e1fb13f…`) committed, then GM-8 in the form that stacks on it. `rows/GM-8.over-leave.patch` is its diff against that commit (`tools/r3/cut-ports.sh`). `r4-lbase` is an archive of the `landing.patch` commit, the control.
- `r3-o29`: atlas's `u/sp-integ-glass-o29` at `c51ee18a6`, archived from `~/Programming/.glass-port-atlas`, with both ports, on the line's own install. Round 1's `o29-base`, an archive of the same commit, is the control for the rim.

**Witness.** `tools/r3/slim` is the witness page, built from each tree's own source (`tools/r3/build.sh`; on atlas's line the rim page alone, `build-rim.sh`). Its mounts:

- `crim`: a page `h` px tall whose scroll drives an inset rim and a border rim;
- `pdock`: fourier's AppDock shape. It is a centred collapsing pill with a leading `#persistent` seat, a `#persistent-end` seat, and a `ScrollProgressRim edge="border"` teleported into the dock's box. Two site seats sit in its run: one with an unlayered `transition: opacity 144ms linear`, and a copy of daraksha's `.hd-name` rules (an unlayered reduced transition on background, colour and opacity at 144 ms, and a base-layer `transition-duration: 144ms !important`). With `run=marked` the first seat carries `aria-current`, so the run is marked and its open seat is the wider one. With `fold=1` it sits over a 3000 px page, and a scroll down folds it, as AppDock does;
- `kdock`: keyframes' TransportDock shape: collapsing, fit to its content, with Play its one `#persistent` seat and no `#collapsed` face;
- `rail`: round 2's rail page, `run=direct` (the library's default) and `run=group`, vertical and horizontal;
- `trig`: a Select and a DropdownMenu on a dock trigger.

`tools/r3/probe.mjs` reads every animation frame, with one browser per run and a context per tree and cell, all closed in `finally`. `analyze.mjs` turns the frames into figures, and `tables.mjs` prints the tables below. The page is 1440 × 900 at device scale 2. Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`, one at a time (`tools/r3/chain.sh` and `chain6.sh`, which call `engine.sh`; logs `readings/r3/chain*.log`).

The engines: Playwright's Chromium headless shell 149.0.7827.55, whose frames came every 8 ms at the median, and Playwright's WebKit 26.5, every 15 to 16 ms. The machine's load ran at about 30 to 45 through the runs (`chain5.log` for Chromium, 03:21 to 03:34; `chain6.log` for the suites and WebKit, 03:36 to 03:59). Playwright's WebKit is not Safari.

## Round 2's critique, item by item

- **B1, the rim trails where a notch is over 2 % of the sweep.** Cleared. The rule no longer turns on the step's size alone: a change is a scroll when the reader's wheel or finger moved within 100 ms, when it is within 2 % of the sweep, or when it follows another change within 100 ms and is at most four times the last step drawn. The witness runs on pages of 3000, 3930 and 9000 px, in both engines, on rc.3 and on atlas's line, with the flick added. Each stream cell is RED on rc.3 and GREEN on the cure. `o29/GM-5.patch` carries the same rule.
- **B2, persistent seats and a rim in the box cut.** Cleared by carrying them. Each persistent region, and anything a host places in the dock's own box, that the change moved fades out where it painted, as an inert copy, while it fades in where it stands. Witnessed on fourier's shape and on keyframes' shape, in both engines.
- **B3, the reduced width rule takes a site's transitions.** Cleared. The seat fade and the width ease are normal declarations in the `reduced-motion` layer, reaching only a marked run, the one run whose open seat the dock sizes. A site's unlayered rule wins, in an unmarked run and in a marked one, and daraksha's `.hd-name` keeps its colour and opacity fades.
- **S1.** The lag is `--_scroll-progress-rim-lag`.
- **S2.** `fade()` reads `--dock-fade-reduced` in `ms` or `s` (`milliseconds()`, `dockMorphMeasure.ts`).
- **S3.** SITES claims what was read this round and names what was not.
- **S4, the overlap.** Ruled by the owner for this round: in the overlap the plate's alpha never dips below 1.00, with no doubled backdrop. One copy holds the overlap at full strength while its ink eases across; witnessed per frame in both engines, including an open closed 70 ms into its fade.
- **S5, the dark press.** Read again, and the squish is kept by the owner's ruling (GM-8 below).
- **S6, WebKit's per-frame share for GM-12.** Read this round, at a load of about 30 to 45. The overlap holds in WebKit as in Chromium, but its frames around a change ran 27 to 54 ms, and single frames carried up to 0.61 of a change (GM-12 below).

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. Round 2's cure sorted a scroll from a jump by size alone, so a page whose notch is over 2 % of the sweep still trailed. | The clip has no transition. A change is drawn in its frame when the reader's wheel or finger moved within 100 ms, when it is within 2 % of the sweep, or when it follows another change within 100 ms and is at most four times the last step drawn. Anything else glides through a held lag. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame: the plate, its shadow, the faces' boxes, the persistent seats, a rim in the box and the open seat's width all changed in that frame. Round 2's cross-fade thinned the overlap to 0.75 and left the persistent seats and the rim to cut. | No morph runs under Reduce Motion. The overlap is held by one copy at full strength, the rest of each box cross-fades, the moved regions fade out where they were and in where they are, and the run's seat fade and width ease sit in the `reduced-motion` layer. |
| GM-4b | The published clocks run to 0.1 % of the end, so a page that waits on a motion waits out its last 1 %. | `--spring-<name>-arrival-duration`, generated beside the other clocks. |
| GM-8 | A pressed dock trigger shrinks to 0.96 about its centre, and the list it opens is placed against the shrunken box, so it moves with the press. | The trigger keeps its squish. The list is placed against the trigger's box at rest (`restingAnchor`). |

G-HF-CAR-1 is a reading, after the rows.

## GM-5: the rim draws a scroll in its frame and glides a jump

**Cause.** On rc.3 the rim's fill and stroke carry `transition: clip-path var(--spring-dock-duration) var(--spring-dock)`. A page that feeds the rim its scroll gives it a new value every frame, so each frame restarts a 0.43 s glide from where the ring stands. The ring trails the page by the glide's lag and keeps moving after the page stops. Round 2 drew a change in its frame when it was within `max(2 %, 2 × the last drawn step)`, and a glided step set no stream size. On a page where a notch is over 2 % of the sweep the first notch glided, and every notch after it.

**Cure** (`ScrollProgressRim.vue`, `styles.css`):

- The clip has no transition, so a value is drawn in the frame it arrives.
- One pair of passive capture listeners per page (`wheel`, `touchmove`) records when the reader last moved the page.
- A change is a scroll, drawn in its frame, when any of these holds:
  - the reader's wheel or finger moved within the last 100 ms;
  - it is within 2 % of the sweep;
  - it follows another change within 100 ms and is at most four times the last step drawn (a programmatic glide, a fling's tail, the flick).
- Anything else is a jump (a route, a re-measure). The ring is held where it stood by `--_scroll-progress-rim-lag`, a registered `<number>` in % of the sweep, set with no transition. The lag then runs to 0 on `transition: --_scroll-progress-rim-lag var(--spring-dock-duration) var(--spring-dock)`.
- A jump sets no step, so a jump after a jump glides too. A change during a glide moves the ring by its own size: a scroll step leaves the lag running, and a jump starts from where the lag stands, so the ring never cuts.
- Under Reduce Motion the lag eases over `--duration-control` (0.12 s) on `--exit-curve`. The rule sits in `@layer reduced-motion`, more specific than its zero clock, so a site's own rule still wins.

**Readings.** Twelve wheel notches of 100 px, 50 ms apart; the flick, per-frame steps rising to 6.3 % of the sweep and falling back, written by the page frame by frame with no wheel; "behind" is the largest gap between the value given and the fraction drawn, in % of the sweep, up to the page's last scroll frame; "on" is how long the ring moved after it.

| page (a notch, in % of the sweep) | case | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| 3000 px (4.76 %) | twelve notches | 11.36 % / 233.2 ms | 0.00 % / 0 ms | 12.77 % / 252 ms | 0.00 % / 0 ms |
| 3000 px (4.76 %) | the 6.3 % flick | 38.01 % / 266.3 ms | 0.00 % / 0 ms | 32.43 % / 267 ms | 0.00 % / 0 ms |
| 3930 px (3.3 %) | twelve notches | 7.99 % / 210.3 ms | 0.00 % / 0 ms | 8.63 % / 228 ms | 0.00 % / 0 ms |
| 3930 px (3.3 %) | the 6.3 % flick | 37.93 % / 266.1 ms | 0.00 % / 0 ms | 32.23 % / 272 ms | 0.00 % / 0 ms |
| 9000 px (1.23 %) | twelve notches | 2.84 % / 166.2 ms | 0.00 % / 0 ms | 3.27 % / 192 ms | 0.00 % / 0 ms |
| 9000 px (1.23 %) | the 6.3 % flick | 38.09 % / 261.4 ms | 0.00 % / 0 ms | 31.37 % / 274 ms | 0.00 % / 0 ms |

The brief's 7.7 % case is the 3930 px page, where rc.3 reads 7.99 % in Chromium and 8.63 % in WebKit.

The jump cells: a jump to 80 %, then a 40 px write 16, 50, 110 or 150 ms later (`jw16` to `jw150`); a jump to 80 % and another to 20 % 50 ms later (`jj`); a jump to 50 %, then twelve notches from 110 ms in (`jn`). "Share" is the largest one-frame move of the fill or the stroke over the jump's size.

| page | mode | Chromium rc.3 | Chromium cure: all frames; on-time frames; the longest frame | WebKit rc.3 | WebKit cure: all frames; on-time frames; the longest frame |
| --- | --- | --- | --- | --- | --- |
| 3000 px | motion | 0.085 (jj) | 0.129 (jn); 0.129 (jn); 11.6 ms | 0.134 (jw110) | 0.171 (jn); 0.171 (jn); 21 ms |
| 3930 px | motion | 0.084 (jn) | 0.111 (jn); 0.111 (jn); 11.7 ms | 0.147 (jw110) | 0.161 (jw150); 0.161 (jw150); 20 ms |
| 9000 px | motion | 0.072 (jw110) | 0.082 (jw50); 0.082 (jw50); 10.8 ms | 0.134 (jn) | 0.147 (jw50); 0.147 (jw50); 19 ms |
| 3000 px | Reduce Motion | 1 (jw16) | 0.151 (jn); 0.151 (jn); 11.5 ms | 1 (jw16) | 0.204 (jn); 0.204 (jn); 20 ms |

Every jump cell lands on its value, on both trees in both engines.

No frame carries more than a third of a jump on the cure: the most is 0.151 in Chromium and 0.204 in WebKit. The highest share is often `jn`'s, where a notch drawn in its frame adds to the glide's own step: on the 3000 px page a notch is a tenth of the 50 % jump. Under Reduce Motion rc.3 cuts every jump (share 1); the cure eases it over 0.12 s.

**The long frame after a jump.** The first jump on a page that had not been scrolled read a 60 to 70 ms frame, on rc.3 and on the cure alike, with shares of 0.29 to 0.48. It came on both trees alike and went away once each page was scrolled through before it was read, so it belongs to the page's first scroll, not to the rim. Each page is now scrolled through once first, and the jump cells' longest frames are 9 to 12 ms in Chromium and 19 to 21 ms in WebKit. The tables give the share over all frames and over the frames that came on time (at most 1.5 times the median).

**Tests.** The rim's and the seam's tests pass, 45 of 45. Against rc.3's source three of them fail: the rim's stroke with no transition, the rim's scroll-and-jump test, and the seam's pin of the rim's glide on the dock spring (`readings/r3/bite-cure-names.txt`).

**What the rule reads the wrong way.**

- A page moved in big steps with no wheel or finger and no run of small steps glides behind instead of being drawn: a scrollbar dragged fast, or Page Down and End with smooth scrolling off.
- A jump that lands while the reader's wheel or finger is moving (within 100 ms) is drawn in its frame.

Both are named in SITES.

## GM-12: a dock never cuts under Reduce Motion

**Cause.** Under Reduce Motion the dock spring lands its scalar in one frame, so the plate, the root's shadow, the faces' boxes, the persistent regions and a rim in the dock's box change in that frame. In a marked run the open seat's width exchange lands in one frame too, and rc.3's reduced rule for a marked run is `transition: background-color var(--duration-fast) var(--exit-curve) !important` on every child, which takes a site's own transition off the seat.

**Cure.**

- `useDockMorph.ts`: under Reduce Motion no morph runs. The dock settles in its new posture and calls `fade()`.
- `dockMorphMeasure.ts`, `fade()`. Before the change, `first()` records the root's, the faces' and every carried region's painted boxes, the corners, the shadow and the plate's ink. Then:
  - Where the two boxes overlap (their rounded intersection), one copy of the plate (`data-copy="hold"`), clipped to `path()` of the overlap, holds the glass at full strength throughout. Its `background-color` and `backdrop-filter` ease from the old posture's to the new's.
  - Outside the overlap, a copy of the old box's glass, clipped out of the overlap with an even-odd path, fades out in the paint it showed, and a copy of the new box's glass fades in, each with its own shadow.
  - The two edges cross-fade as separate copies with no backdrop.
  - Each persistent region, and anything a host placed in the dock's own box (a border rim), that the change moved fades out where it painted, as a deep copy (`data-copy="region"`: inert, `aria-hidden`, no ids), while the region fades in where it stands. A copy of a leading region sits just before it and any other after it, so adjacency selectors keep matching.
  - The face that left fades out at the box it painted (layers.css), as in round 2.
  - The real plate is hidden while the copies run and is back, at full strength, when the last fade in ends.
- **A change during a fade.** The copies sit in the root, so a change moves them with it; they are put back at their painted boxes first. If the new box is the box the running fade is leaving (an open closed at once), the fade plays back from where it stands: the hold copy eases its ink back, the copies at that box return to full strength, and the others fade out, each in its own part's look (a glass copy keeps the glass it showed, an edge copy its edge). Any other change fades every copy out from the strength it shows and fades the new box in whole.
- `run.css`: rc.3's `!important` rule is gone. In `@layer reduced-motion`, as normal declarations, a marked run's declared seats fade their plates over `--dock-fade-reduced` on `--exit-curve`, and its direct children ease `inline-size` (`block-size` when vertical) and `background-color` on the same clock. The layer's fallback is `* { transition-duration: 0s }` at no specificity; these rules beat it, and a site's unlayered rule beats them.
- `--dock-fade-reduced` is read in `ms` or `s`.

**Readings.** Reduce Motion on. Before each change the dock is opened and closed once to learn both rest boxes. Points inside the overlap and in the part only one box covers are then read every frame:

- the composite alpha of every glass layer over the point, `1 − Π(1 − opacity)`, with each layer's clip tested by `Path2D`;
- how many of those layers carry a `backdrop-filter`;
- for each persistent seat and the rim, what shows at its old box and at its new one (the region or its copy), and how far the real one moves while it shows.

`pquick` opens fourier's shape and closes it 70 ms into the fade.

| dock, change | rc.3: largest frame share outside the overlap | cure: overlap's lowest alpha / most backdrops | cure: largest frame share outside | cure: seats and rim, largest step at either place | cure: seats and rim, largest move while shown |
| --- | --- | --- | --- | --- | --- |
| pdock-unmarked open | 1 · 1 | 1 / 1 · 1 / 1 | 0.067 · 0.154 | 0.067 · 0.156 | 0 px · 0 px |
| pdock-unmarked close | 1 · 1 | 1 / 1 · 1 / 1 | 0.074 · 0.352 | 0.074 · 0.355 | 0 px · 0 px |
| pdock-marked open | 1 · 1 | 1 / 1 · 1 / 1 | 0.075 · 0.205 | 0.075 · 0.2 | 0 px · 0 px |
| pdock-marked close | 1 · 1 | 1 / 1 · 1 / 1 | 0.077 · 0.323 | 0.077 · 0.331 | 0 px · 0 px |
| pfold fold | 1 · 1 | 1 / 1 · 1 / 1 | 0.122 · 0.606 | 0.122 · 0.614 | 0 px · 0 px |
| kdock open | 1 · 1 | 1 / 1 · 1 / 1 | 0.068 · 0.13 | 0.068 · 0.13 | 0 px · 0 px |
| kdock close | 1 · 1 | 1 / 1 · 1 / 1 | 0.068 · 0.237 | 0.069 · 0.245 | 0 px · 0 px |
| rail-direct v-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.075 · 0.225 | none · none | none · none |
| rail-direct v-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.076 · 0.321 | none · none | none · none |
| rail-direct h-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.07 · 0.154 | none · none | none · none |
| rail-direct h-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.079 · 0.23 | none · none | none · none |
| rail-group v-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.077 · 0.158 | none · none | none · none |
| rail-group v-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.077 · 0.22 | none · none | none · none |
| rail-group h-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.073 · 0.138 | none · none | none · none |
| rail-group h-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.073 · 0.227 | none · none | none · none |
| pquick quick | - · - | 1 / 1 · 1 / 1 | 0.159 · 0.521 | 0.081 · 0.239 | 0 px · 285.9 px |

Each cell is Chromium · WebKit.

On rc.3 the overlap reads 1.00 with one backdrop as well, because nothing fades there: the plate and everything on it change in one frame (share 1), and the persistent seats and the rim move 107 to 382 px in that frame.

In `pquick` the share outside the overlap is of the way the change went before it turned back, since it ends where it began.

**WebKit's frames.** In WebKit the overlap holds as in Chromium, at 1.00 with one backdrop in every change, including the interrupted one, and no seat or rim moves while it shows. But single frames carry more of each change: 0.13 to 0.36 of an open or close, 0.61 of the fold, 0.52 of the interrupted change, and 0.39 of a seat change's width. The frames around a change ran long:

- the longest frame within 250 ms of a change was 27 to 54 ms on the cure and 33 to 99 ms on rc.3, against a median of 15 to 16 ms, and a 140 ms fade has nine frames at 16 ms;
- during a seat change's width ease, every frame was a layout of the run, at a median of 29 to 31 ms;
- in Chromium the same longest frames were 9 to 17 ms on the cure and 14 to 30 ms on rc.3.

The readings were taken at a load of about 30 to 45. I have not read WebKit on an idle machine. One lead, not built: start the fade's clock on the frame after the copies are first painted, so a long first frame does not count against the fade.

In `pquick` in WebKit, the rim and the seats read a move while shown. In the first change's first frame, which came 57 ms after the one before, the real ones already stood at their new place at opacity 0.06, while their copies stood at the old place at 0.94. That is the start of their fade in, at the per-place step the table gives, not a seat crossing over.

**A site's own transitions, and the run.**

| seat | rc.3: transition / largest frame share | cure: transition / largest frame share |
| --- | --- | --- |
| a site seat, unmarked run, its own `opacity 144ms` | opacity / 0.073 · opacity / 0.132 | opacity / 0.067 · opacity / 0.125 |
| `.hd-name`, unmarked run | background-color, color, opacity / 0.106, colour 0.105 · background-color, color, opacity / 0.189, colour 0.185 | background-color, color, opacity / 0.098, colour 0.1 · background-color, color, opacity / 0.22, colour 0.225 |
| a site seat, marked run, its own `opacity 144ms` | background-color / 1 · background-color / 1 | opacity / 0.067 · opacity / 0.125 |
| `.hd-name`, marked run | background-color / 1, colour 1 · background-color / 1, colour 1 | background-color, color, opacity / 0.129, colour 0.13 · background-color, color, opacity / 0.182, colour 0.18 |
| rail, run=direct, vertical: a seat change, largest frame share of any seat's box | 1 · 1 | 0.071 · 0.392 |
| rail, run=direct, horizontal: a seat change, largest frame share of any seat's box | 1 · 1 | 0.079 · 0.38 |
| rail, run=group, vertical: a seat change, largest frame share of any seat's box | 0 · 0 | 0 · 0 |
| rail, run=group, horizontal: a seat change, largest frame share of any seat's box | 0 · 0 | 0 · 0 |

Each cell is Chromium · WebKit.

On rc.3 a seat in a marked run loses its own fade: its `transition-property` is `background-color`, so its opacity cuts, and so do `.hd-name`'s colour and opacity. On the cure each keeps its own list and clock in both runs. In a direct run the seat change's width exchange now eases over the 140 ms; in the grouped run no seat changes size.

A site's transition in a layer before `reduced-motion` (a Tailwind utility, say) is zeroed by the fallback on rc.3 and on the cure alike. In a marked run the cure's rule also replaces its property list, which changes nothing that showed.

**Pixels.** The rail page with a striped page behind it, every animation paused in the frame after the change and seeked through the fade (`readings/r3/<engine>-pix.json`, PNGs in `readings/r3/pix/`). Over the overlap, inset 6 px, "toward" is the share of the way from a straight cross-fade of the two rest frames toward the bare page.

| change | Chromium: the first frame off the old rest frame (of the page's own difference) | Chromium: "toward" through the fade | WebKit: the first frame off the old rest frame (of the page's own difference) | WebKit: "toward" through the fade |
| --- | --- | --- | --- | --- |
| vertical, open | 8.76 (0.116) | -0.008 to -0.002 | 0.27 (0.033) | -0.045 to 0.018 |
| vertical, close | 6.06 (0.083) | 0.000 to 0.012 | 0.27 (0.022) | -0.017 to 0.049 |
| horizontal, open | 2.14 (0.028) | -0.006 to 0.001 | 1.39 (0.176) | -0.042 to 0.026 |
| horizontal, close | 2.81 (0.035) | -0.001 to 0.001 | 1.47 (0.114) | -0.022 to 0.029 |

Round 2's whole-copy cross-fade read +0.22 to +0.25 toward the page at the middle of the fade. Here "toward" stays within 0.012 of 0 in Chromium and within 0.05 in WebKit, so the plate does not thin in the overlap. At the change's first frame in Chromium, the overlap differs from the old rest frame by about a ninth of the page's own difference on the vertical open, and less elsewhere, but not toward the page. In WebKit the striped page differs little through the overlap (8 to 13 of 255, against 73 to 79 in Chromium), so its ratios are of a small number. I have not traced that difference. The hold copy's backdrop is filtered within the new box rather than the old one, which would change the blur near the overlap's edges; that is unverified.

**Tests.** The dock's tests pass, 33 files and 300 tests, alone and in the whole suite. jsdom has no `Element.animate`, so the fade has no unit test.

**Residuals.**

- A change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole. The witness has no such change; a dock re-measured mid-fade would make one.
- `DockCrossfade` faces still swap at once under Reduce Motion.
- The copies keep every attribute but ids, so a test that finds a seat by its test id may find two for the 140 ms. SITES says so.

## GM-4b: the 1 % arrival token

Unchanged since round 2 (`dae84744…`, byte-identical).

Each spring row publishes `-settle` (its clock to 0.1 % of the end), `-duration` (that clock times `--motion-tempo`) and `-exit-duration`. A page that gates work on a motion's end can only wait on `-duration`, and on the dock row 44 % of that clock goes to the last 1 % of the travel. `springArrivalSeconds` (`springProjection.ts`) is the last time the spring is outside 1 % of its end, rounded up to 10 ms. `regen-spring-tokens.mjs` generates `--spring-<name>-arrival-duration: calc(var(--spring-<name>-settle) * <arrival ÷ settle> * var(--motion-tempo))` beside the exit block.

| row | -settle | token | sampled | token past sampled |
| --- | --- | --- | --- | --- |
| press | 0.28 s | 0.210 s | 0.2020 s | 8.0 ms |
| present | 0.33 s | 0.240 s | 0.2320 s | 8.0 ms |
| dock | 0.43 s | 0.240 s | 0.2310 s | 9.0 ms |
| panel | 0.67 s | 0.420 s | 0.4195 s | 0.5 ms |
| bloom | 0.58 s | 0.350 s | 0.3425 s | 7.5 ms |
| world | 0.72 s | 0.510 s | 0.5070 s | 3.0 ms |

On rc.3 with the cure the generator's second run writes nothing. Against rc.3's source the token tests fail 3 of 8 (`readings/r3/bite-cure.txt`); on the cure the lane's tests pass, 421.

**Not run.** No consumer is switched to the token; SITES asks atlas. The design and canon docs' clock tables and the changelog line are the landing seat's.

## GM-8: a pressed trigger keeps its squish, and its list holds still

**Ruling.** The owner keeps the squish. Round 2's cure, which took the scale off the press, is withdrawn.

**Cause.** `.dock-trigger:active` sets `scale: var(--scale-press-dock)` (0.96) on the press spring, about the trigger's centre. The Select, DropdownMenu or Popover that opens on the press is placed by floating-ui against the trigger's painted box, so the list moves with that box as the press shrinks it and lets it go.

**Cure.** `restingAnchor(trigger)` (`_shared/overlay/anchor.ts`) is a virtual reference whose box is the trigger's box with its `scale` undone about its `transform-origin`, and whose `contextElement` is the trigger, so floating-ui still watches the trigger's scroll and resize. It is memoized per trigger, so the reference stays one object. Each overlay places against it unless a `reference` or an anchor names another:

- `rows/GM-8.patch`, on rc.3: SelectContent and DropdownMenuContent pass it as `reference`, and PopoverContent wraps its own trigger. `menu/context.ts` exposes the trigger element to the menu's content.
- `rows/GM-8.over-leave.patch`, over repin-leave's `landing.patch`: there each overlay binds `reference: leaving.reference.value` after the placement props, so a `reference` prop would be overridden. This form wraps the `anchor` each overlay hands `useLeavingPopper` instead, the box the leaving popper holds and places against while open. `context.ts` is untouched; `landing.patch` already exposes the trigger.

The trigger's styles change only in their comments.

**Readings.** Each trigger on a fresh page: opened from the keyboard (the placement against the trigger at rest), then by a press (a mouse held 160 ms; in Chromium also a touch held 240 ms through CDP), then closed by Escape. "Moves" is the list's largest distance from where it first stood, until Escape.

| opened by | Chromium rc.3 | Chromium cure | Chromium over landing.patch | Chromium with GM-8.over-leave | WebKit rc.3 | WebKit cure | WebKit over landing.patch | WebKit with GM-8.over-leave |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Select, keyboard | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 |
| Select, mouse press | 2 px, scale 0.96 | 0 px, scale 0.96 | 2 px, scale 0.96 | 0 px, scale 0.96 | 0 px, scale 0.96 | 0 px, scale 0.96 | 0 px, scale 0.96 | 0 px, scale 0.96 |
| DropdownMenu, keyboard | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 |
| DropdownMenu, mouse press | 1 px, scale 0.96 | 0 px, scale 0.96 | 1 px, scale 0.96 | 0 px, scale 0.96 | 1 px, scale 0.96 | 0 px, scale 0.96 | 1 px, scale 0.96 | 0 px, scale 0.96 |
| Select, held touch | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | - | - | - | - |
| DropdownMenu, held touch | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | 0 px, scale 1.00 | - | - | - | - |

With a mouse, Chromium's Select moves 2 px and its DropdownMenu 1 px on rc.3 and over `landing.patch`, and 0 with GM-8 in either form. In WebKit the Select does not move on rc.3 either (as round 2 read), and the DropdownMenu moves 1 px; GM-8 holds both at 0. The trigger reaches 0.96 on every tree. Chromium's CDP touch does not take `:active` (scale 1.00 on every tree), so the touch rows show nothing on either side; WebKit has no touch cell.

**The dark press against hover.** The paint at rest, hovered and pressed:

|  | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| light | hover 0.14, press 0.20, scale 0.96 | hover 0.14, press 0.20, scale 0.96 | hover 0.14, press 0.20, scale 0.96 | hover 0.14, press 0.20, scale 0.96 |
| dark | hover 0.08, press 0.11, scale 0.96 | hover 0.08, press 0.11, scale 0.96 | hover 0.08, press 0.11, scale 0.96 | hover 0.08, press 0.11, scale 0.96 |

The press is the hover's tint at a higher alpha, 0.08 to 0.11 in dark and 0.14 to 0.20 in light, with the squish. The paint is the same on rc.3 and the cure, in both engines: GM-8 changes neither the press nor the hover.

**Tests.** `restingAnchor.test.ts` pins the box undone about the centre and about an origin off it, a trigger with no scale, and one anchor per trigger. Against rc.3's source its three tests fail, as the module is not there (`readings/r3/bite-cure-names.txt`). On r4-leave the overlay, held-leave, leaving-popper and popover contract tests pass, 31.

**Not run.** The Popover takes the same change, but no Popover was read in a browser.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only. No carousel file changed between `27a8330cf`, where round 1 read it, and `d515ec44b`. Of what the carousel imports, two files changed: `button/styles.css` (the press scale's clock) and `deck/styles/turn.css` (the push turn's `--turn-dur` line), neither on the strip's path. Round 1's reading stands for rc.3: in WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. `trees/r3-o29` runs on the line's own install, `~/Programming/.u-build/sp-integ-glass/node_modules`, read only. The line's rim and its tests are byte-identical to rc.3's.

**`o29/GM-5.patch`** (`be9a2b1d…`) is `rows/GM-5.patch` without the reduced-motion rule: the line has no `reduced-motion` layer and no `--duration-control`. There the fallback zeroes the glide, so a jump under Reduce Motion is drawn in its frame, as it is on the line today.

| page | case | Chromium the line | Chromium with the port | WebKit the line | WebKit with the port |
| --- | --- | --- | --- | --- | --- |
| 3000 px | notches | 10.95 % / 214.5 ms | 0.00 % / 0 ms | 12.69 % / 220 ms | 0.00 % / 0 ms |
| 3000 px | flick | 38.04 % / 210.1 ms | 0.00 % / 0 ms | 31.35 % / 212 ms | 0.00 % / 0 ms |
| 3930 px | notches | 7.69 % / 212.1 ms | 0.00 % / 0 ms | 8.74 % / 220 ms | 0.00 % / 0 ms |
| 3930 px | flick | 37.91 % / 214.2 ms | 0.00 % / 0 ms | 32.70 % / 222 ms | 0.00 % / 0 ms |
| 9000 px | notches | 2.71 % / 212.4 ms | 0.00 % / 0 ms | 3.29 % / 223 ms | 0.00 % / 0 ms |
| 9000 px | flick | 37.93 % / 216.3 ms | 0.00 % / 0 ms | 31.77 % / 212 ms | 0.00 % / 0 ms |
| 3000 px, the jump cells' largest share | motion | 0.082 | 0.133 | 0.141 | 0.181 |
| 3000 px, the jump cells' largest share | reduce | 1 | 1 | 1 | 1 |

On the line as it stands, the twelve notches leave the ring 2.7 to 12.7 % behind and moving 212 to 223 ms after the page, and the flick 31 to 38 % behind, as on rc.3. With the port every stream reads 0 behind and 0 ms on, in both engines. The jump cells' largest share with the port is 0.133 in Chromium and 0.181 in WebKit, and under Reduce Motion a jump cuts with and without it, as the line does today.

**Sound to port.** The rule is the same code, read in both engines on the line and on rc.3.

**`o29/GM-6.patch`** (`26f03bc1…`) is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. Sound to port. Not read in a browser on the line.

**Type-check and unit suite on the line** (`readings/suites/r3-o29-ports.*`):

| | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| the line as it stands (round 1's run, `readings/suites/o29-base.vitest.json`) | 0 errors | 2 errors (`FourierField.smoke.test.ts`) | 2677 | 39 names |
| the line with both ports (`r3-o29`) | 0 errors | the same 2 | 2679 | 38 names |

- One failure is new by name, `docs/consumer-paths-exist.test.ts`. It opens `docs/audits/overfitting-audit.md`, which this archive leaves out (round 1's archive left out `tests/docs/` as well).
- Two pass now: `comment-ratio.test.ts`'s two, which read git, and this archive is a git root.
- The run matches round 2's port run name for name (`readings/r2/o29-ports.vitest.json`).
- Bite: on the line's own source the ports' tests fail 4 of 51: the rim's two, the seam's one and the run mark's one (`readings/r3/bite-o29-names.txt`).

## Unit suites on the release

Each through `guarded`, one at a time (`tools/suites.sh`; `readings/suites/r3-*`): the src and test type-checks and the whole unit suite, vitest at two workers. `tools/r3/suite-diff.mjs` compares the failures by name.

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| rc.3 (`r4-base`, `r3-rc3`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` (`@mkbabb/glass-ui/fourier-math` does not resolve in the archive) | 2665 | 40 tests and 3 files that fail to load: 43 names |
| rc.3 with the cure (`r4-cure`, `r3-cure`) | 0 errors | the same 2 | 2671 | the same 43 names |

No new failure, and none fixed. The 43 are the same names on both trees. By file: the checks of the built `dist/` and `dist-demo/` and the published roster (`public-surface.spec.ts`'s 7, `boot-graph.test.ts`'s 3, the lightningcss polyfill and backdrop prefix checks), tests that open docs the archive leaves out (`drive-tokens`, `consumer-paths-exist`, `consumer-prose`'s 2), the gate register (22), the comment ratio's committed figure, the CI sparse checkout, value.js's selector pin in `easing.contract.test.ts`, `FourierField.smoke.test.ts`, and one `dissolve.test.ts` test of the vaporize's reduced-motion exit. Each fails on rc.3 without the cure (`readings/suites/r3-rc3.vitest.json`).

## Where this lane meets the others

LANDING.md has the stacks and the shared hunks, which come to this:

- GM-5, GM-12 and GM-4b apply alone, over and under repin-leave's `landing.patch`, over and under `press-idle.patch`, and over the hover lane's merge. The one shared hunk is the dock README, with the hover merge (lines 119 to 126 against its 55 to 70).
- GM-8 in its rc.3 form fails over and under `landing.patch` at `PopoverContent.vue`; `GM-8.over-leave.patch` applies over it, and in the full order.
- The phone lane's `cure.patch` (`6bc97806…`) and repin-leave's `cure.patch` (`cb71ba28…`) apply neither way on rc.3; their rc.3 forms are `landing-1112.patch` (in rc.3) and `landing.patch`.

## Trees and readings

**Readings.** `readings/r3/`: each engine's frames (`<engine>.json`, `-quick`, `-leave`, `-pix`, `-o29`), their figures (`-figures.json`, `.txt`), the pixel frames (`pix/`), the stacks (`stack.txt`, `shared.txt`), the bites (`bite-cure.txt`, `bite-cure-names.txt`, `bite-o29-names.txt`) and the run logs (`chain*.log`). The whole suites are in `readings/suites/r3-*`.

**Trees.** This round's trees are `r4-base`, `r4-cure`, `r4-leave` and `r4-lbase` (28 MB each) and `r3-o29` (26 MB); round 1's `o29-base` took a rim page (`slim/` and `slim-dist/`, about 0.5 MB). node_modules are symlinks and are not counted. Once every reading was taken I asked to remove `trees/r4-lbase` by its absolute path, and the permission system refused it. I did not try again or another way, so no tree was removed and nothing was logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The trees hold nothing the record needs beyond the patches, which are cut, and the slim pages, which `tools/r3/build.sh` rebuilds. Earlier rounds' trees are listed in `r2/ROOT.md`.

**Runs that did not give the reading.** `chain.log` to `chain4.log` are earlier passes of the same chain. I stopped each while its WebKit run waited for the lock (or, in `chain4.log`, while the guard waited for headroom), because the fade's code had changed since its Chromium readings; none was refused. Their Chromium frames were overwritten by `chain5.log`'s, which every Chromium figure here comes from. I stopped `chain5.log`'s WebKit run too, after about 6 minutes waiting for the lock, which other sessions' WebKit runs held and queued for, so the whole suites could run first; `chain6.log` runs the suites and then WebKit. `webkit.log` is an earlier WebKit run that I stopped while it waited for the lock.

## Deviations

- In `trees/r4-leave` I ran `cd <the tree> && git checkout -q -- src/components/menu/context.ts`, which put back my own edit to that file there. The law asks for `git -C <the tree's absolute path>`. It was chained to the `cd`, so it could not run elsewhere, and the main checkout was not touched.
- `npx prettier --check` on three files in `trees/r4-leave` ran outside the guard, twice. It only checks, and it wrote nothing.

## Not run

- Safari and a phone. Playwright's WebKit is not Safari.
- A held touch that takes `:active`: Chromium's CDP touch did not, and WebKit has no touch cell.
- The Popover in a browser, for GM-8.
- The sites themselves. The witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- The dock's fade in dark: the pixel cell is light only.
- A change during a fade to a third box, and `DockCrossfade` and the run's scroll glide under Reduce Motion.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- `o29/GM-6.patch` in a browser on atlas's line; `o29/GM-5.patch` was read there on the rim page only.
- The removal of this round's trees (refused; above).
- WebKit on an idle machine, and the lead for WebKit's long first frame.
- The 11.1.4 merge into the release itself: the stacks use the hover lane's resolved merge.
