# Dock and rail: root

Round 1 (build), 2026-12-01, Opus 5.5 (`claude-opus-5-5`).

**Base.** An archive of `release/11.2.0` at `27a8330cf` (read with `git -C ~/Programming/.glass-release-1120`; still its head at the end of the round), docs/ left out, made its own git root (`trees/base`). Over it, dock-frames' `cure-release-11.1.2.patch` (`e1d25acadbae1298efff3801fe89de3378d5fee6db7dd63317a3acdafa589af1` when the round started; `trees/df`). dock-frames' `cure-11.1.2.patch` (`ed2e5cf3…` then, `89d20ea8…` now) does not apply over `release/11.2.0` (`button/styles.css:102`, `slider/styles.css:309`), so the release form is the base. dock-frames rewrote both at 11:33 (`b4e78f6f…` for the release form); the rewrite changes only the scroll cascade's column stagger, and every patch here applies over it with the spring tokens unchanged (LANDING.md, `readings/stack.txt`, `readings/stack-tokens.txt`).

**Cure tree.** `trees/cure`, a copy of `trees/df` with the four rows. `cure.patch` and `rows/*.patch` are its `git diff`.

**Witness.** A slim page built from each tree's own source (`tools/slim`, after dock-frames' slim harness): `rim` (a 9000 px page whose scroll fraction drives an inset rim and a border rim, set on each scroll event), `rail` (a collapsing vertical rail and a collapsing horizontal row, each with a five-seat run whose current seat the page sets), `trig` (a static dock with a Select and a DropdownMenu on `DockTrigger`), `hero` (the carousel lane's hero page, cut to its picture and blank contents). `tools/probe.mjs` reads every animation frame in the page (one browser per run, a context per tree and cell, all closed in `finally`), and `tools/analyze.mjs` turns the frames into the figures below. 1440 × 900, device scale 2, light. Chromium is Playwright 1.61.1's headless shell 149.0.7827.55 with `--use-angle=metal`, whose frames ran at 120 Hz (8.3 ms); at 60 Hz each frame carries about twice the shares quoted, still under a third. WebKit is the same Playwright's WebKit, through `guarded --exclusive webkit`.

## The rows

| row | cause | cure | base | cure |
| --- | --- | --- | --- | --- |
| GM-5 | every change to the rim's value starts a fresh clip-path glide on the dock spring (0.43 s), so a scroll that changes it every frame restarts the glide every frame | a value that changes frame after frame is drawn in its frame (`data-follow`, no transition); a change after a pause still glides; under Reduce Motion a jump eases on the control clock | trails by 2.82 % of its sweep and runs on 166 ms in Chromium (2.85 %, 201 ms in WebKit); under Reduce Motion a jump cuts | 0 behind from the stream's second change, runs on 0 ms; a jump eases in both modes |
| GM-12 | under Reduce Motion the dock spring snaps the morph scalar in one frame, and the plate, the root's shadow and the leaving face's box change in that frame; the run's reduced cross-fade misses a seat that sits inside a group | no morph under Reduce Motion: the dock lands at once and two copies of the plate cross-fade between the two painted boxes with their shadows; the leaving face is held at the box it painted while it fades; the seat itself takes the reduced fade | one frame carries the whole plate change and the whole seat change; the leaving face jumps up to 245 px while it shows | no frame carries more than 0.08 of any change in Chromium (120 Hz) or 0.20 in WebKit (60 Hz); no face moves while it shows |
| GM-4b | the clocks the tokens publish run to 0.1 % of the end, so a page that waits for a motion to land waits out its last 1 % | `--spring-<name>-arrival-duration`, the time to within 1 %, generated beside `-settle`, `-duration` and `-exit-duration` | none | six tokens, each 0.5 to 9 ms past the sampled curve's last time outside 1 % |
| GM-8 | the dock trigger shrinks to 0.96 on a press, and the list placed against it moves with the shrink, then back | the trigger family does not scale on a press (it already did not on hover, for the same reason); a press darkens it | the list moves up to 2 px with the press and back (Chromium; 1 px in WebKit, the DropdownMenu) | the list does not move |

G-HF-CAR-1 is a reading, at the end.

## GM-5: the rim draws the scroll in its frame

**Cause.** `scroll-progress-rim/styles.css` puts `transition: clip-path var(--spring-dock-duration) var(--spring-dock)` on the inset fill (`:69`) and on the border stroke (`:126`). A page that ties the rim to its scroll gives it a new value on every scroll frame, and each one restarts a 0.43 s glide from wherever the ring stands. So the ring is always behind the page while it moves, and keeps moving after the page has stopped.

**Cure.** `ScrollProgressRim.vue` keeps the time of the last change of its value. A change that comes within 100 ms of the one before it is part of a stream, and the root carries `data-follow` while it is. Under `[data-follow]` neither the fill nor the stroke has a transition, so each frame draws the value it was given. The flag and the value land in the same render, so a change after a pause (a new route, a re-measure, a jump the page makes at once) clears the flag in the render that carries the change, and that change glides on the dock spring as before. 100 ms is a few frames, so a page painting at 30 Hz, or a scroll handler that skips a frame, still follows. Under Reduce Motion a jump used to cut (`transition: none`). It now eases on the control clock (`--duration-control`, 120 ms) and `--exit-curve`, the even curve glass's reduced fades take, `!important` because the reduced-motion fallback is a later layer and zeroes every unmarked transition, and only while the value is not followed. The first build used `--ease-standard`, whose middle put 0.35 of the jump in one WebKit frame; `--exit-curve` keeps every frame under a fifth.

**Readings** (Chromium: `readings/chromium-rim-r4.json`, read after the last change to the rim; WebKit below). Twelve wheel notches of 100 px, 50 ms apart, from the top of the page, then, after a second at rest, a jump to 80 % of the page with `scrollTo({ behavior: "instant" })`. "Behind" is the largest gap between the value the rim was given (`aria-valuenow`) and the fraction its clip draws, in % of the sweep, from the first notch to the page's last scroll frame. "Runs on" is the time from the page's last scroll frame to the ring's last moving frame (a step over 0.05 % of the sweep).

| Chromium | behind (from the stream's second change) | runs on | jump: frames to within 1 % | jump: most of it in one frame |
| --- | --- | --- | --- | --- |
| base, motion allowed | 2.82 % (2.82 %) | 166 ms | 29 | 0.072 |
| cure, motion allowed | 1.24 % (0) | 0 ms | 29 | 0.069 |
| base, Reduce Motion | 0 (0) | 0 ms | 1 | 1.00 (a cut) |
| cure, Reduce Motion | 1.24 % (0) | 0 ms | 16 | 0.080 |

The border stroke and the inset fill read the same in every cell. The cure's 1.24 % is the stream's first notch: it comes after a pause, so it glides, and the second notch 50 ms later lands it. The row's 7.7 % and 210 ms were read on another page and input; on this page the base reads 2.82 % and 166 ms in Chromium and 2.85 % and 201 ms in WebKit, from the same glide.

The unit test (`ScrollProgressRim.test.ts`) adds "follows a value that changes frame after frame, and glides to one after a pause" and checks the reduced-motion carve; on the base it fails 2 of 14, on the cure it passes 14 of 14.

In WebKit (`readings/webkit-r4.json`, read after the last change to the rim; its frames ran at 60 Hz):

| WebKit | behind (from the stream's second change) | runs on | jump: frames to within 1 % | jump: most of it in one frame |
| --- | --- | --- | --- | --- |
| base, motion allowed | 2.85 % (2.85 %) | 200 ms | 15 | 0.139 |
| cure, motion allowed | 1.24 % (0) | 0 ms | 15 | 0.139 |
| base, Reduce Motion | 0 (0) | 0 ms | 1 | 1.00 (a cut) |
| cure, Reduce Motion | 1.24 % (0) | 0 ms | 9 | 0.168 |

The first build's `--ease-standard` read 0.346 in this last cell (`readings/webkit-r3.json`).

**What is not run or not cured.** A jump made in the middle of a stream (a re-measure while the page scrolls) is drawn at once, as part of the stream; the time test cannot tell it from a fast scroll frame, and a size test would need a scroll speed to compare against. A phone's touch scroll and Safari are not read.

## GM-12: a dock never cuts under Reduce Motion

**Cause.** `useDockSpring` arms the dock spring with `respectReducedMotion: true`, which jumps the morph scalar from 0 to 1 in one frame. Under Reduce Motion the layers already cross-fade their faces in place over `--dock-fade-reduced` (0.14 s, `layers.css`), but in the frame the posture changes the plate takes its new box, the root's shadow redraws at that box, and the leaving face, now absolutely placed in the new box, jumps there and fades out from it. The run's mark is not drawn under Reduce Motion and the current seat paints its own plate; the reduced block gives `background-color` a fade on `.dock-run[data-marked] > *` and on `[data-glass-dock-seat] *`, which reaches neither a seat inside a group (the demo's category rail) nor any seat itself, so the plate changed seats in one frame. Its clock was `--duration-fast` (0.2 s), past the 150 ms the reduced fades keep.

**Cure.** Under Reduce Motion `useDockMorph` runs no spring: it lands the dock in its new posture at once and calls `fade()` (`dockMorphMeasure.ts`). `first()`, which already ran before the change, now also keeps each painted box (the root, the two faces, any copies) and the root's radius, shadow and `--dock-expand-t`. `fade()` places one copy of the plate at the old box, in the old look, fading 1 → 0, and one at the new box, in the new look, fading 0 → 1, both on `--dock-fade-reduced` and `--exit-curve` (WAAPI, which the reduced-motion layer does not stop), each with the root's shadow; the plate itself and the root's shadow stand down until the new copy has landed, and then the copies go and the plate is back where the last copy stood. The face that left is held at the box it painted (its border box and its position) while it fades, and a run that leaves keeps the scroll it showed. A change while a fade runs fades every copy out from the strength it shows and fades a new one in. In `run.css` the reduced fade also reaches `[data-glass-dock-seat]`, and runs on `--dock-fade-reduced`.

**Readings** (`readings/chromium-r3.json`; WebKit below). Under `reducedMotion: "reduce"`, open, a seat change (first seat to third) and close, on each dock. "Plate" is the most of the change one frame carries on any point of the plate's painted silhouette (a 41 × 41 grid over both boxes; a point's alpha is one minus the product of one minus each covering plate's opacity; points whose alpha changes by more than half). "Faces" and "seats" are the same for each face's opacity and each changed seat's background alpha. "Moves" is the largest one-frame move of a face while its opacity is above 0.05.

| Chromium | plate | faces | seats | moves |
| --- | --- | --- | --- | --- |
| base, vertical open | 1.00 | 0.075 | | 13.5 px |
| base, vertical seat | | | 1.00 | |
| base, vertical close | 1.00 | 0.072 | | 243 px |
| base, horizontal open | 1.00 | 0.068 | | 209.7 px |
| base, horizontal seat | | | 1.00 | |
| base, horizontal close | 1.00 | 0.074 | | 245 px |
| cure, vertical open | 0.070 | 0.071 | | 0 |
| cure, vertical seat | | | 0.069 | |
| cure, vertical close | 0.069 | 0.069 | | 0 |
| cure, horizontal open | 0.070 | 0.070 | | 0 |
| cure, horizontal seat | | | 0.073 | |
| cure, horizontal close | 0.070 | 0.070 | | 0 |

The mark reads `display: none` in every frame under Reduce Motion, as before. The longest frame in any cure cell is 12.7 ms. The vertical rail is 58 × 58 closed and 64 × 325 open, so the plate's cross axis changes too; the first build placed the copies along the morph axis only and cut a 6 px strip on the vertical dock (1.00), and held the leaving face by its content box (8 px), both cured before these readings.

In WebKit (`readings/webkit-r3.json`; its frames ran at 60 Hz, 17 ms at the median, the longest 39 ms on the base and 31 ms on the cure):

| WebKit | plate | faces | seats | moves |
| --- | --- | --- | --- | --- |
| base, vertical open | 1.00 | 0.200 | | 30 px |
| base, vertical seat | | | 1.00 | |
| base, vertical close | 1.00 | 0.199 | | 243 px |
| base, horizontal open | 1.00 | 0.138 | | 209.7 px |
| base, horizontal seat | | | 1.00 | |
| base, horizontal close | 1.00 | 0.138 | | 245 px |
| cure, vertical open | 0.155 | 0.155 | | 0 |
| cure, vertical seat | | | 0.144 | |
| cure, vertical close | 0.200 | 0.200 | | 0 |
| cure, horizontal open | 0.139 | 0.139 | | 0 |
| cure, horizontal seat | | | 0.138 | |
| cure, horizontal close | 0.138 | 0.138 | | 0 |

So in both engines no frame of the cure carries more than a fifth of any change, against the whole of it on the base.

**What is not run or not cured.** A persistent region whose box differs between the two postures still takes its new box at once (no such region is on the witness page). `DockCrossfade`'s face swap and the run's scroll glide (`useDockRun`) still snap under Reduce Motion: the first is the layer group's, and the second is a scroll position, which reduced motion may set at once. No unit test covers `fade()`: jsdom has no `Element.animate`, and the fade returns early there. Safari and a phone are not read.

## GM-4b: the 1 % arrival token

**Cause.** Each spring row publishes `-settle` (its clock to 0.1 % of the end), `-duration` (that clock times `--motion-tempo`) and `-exit-duration`. A page that gates work on a motion's end can only wait on `-duration`, and spends the last part of it on the last 1 % of the travel: on the dock row, 44 % of the clock.

**Cure.** `springArrivalSeconds` (`springProjection.ts`) is the last time the spring is outside 1 % of its end, rounded up to 10 ms. `regen-spring-tokens.mjs` writes it into each mirror row (`arrival`) and generates `--spring-<name>-arrival-duration: calc(var(--spring-<name>-settle) * <arrival ÷ settle> * var(--motion-tempo))` beside the exit block, so a page that re-declares a row's `-settle` moves it too. The name follows the grammar of `-exit-duration`. `scheme-spring.css` documents it under the clock paragraph: a length to wait, never a curve's length.

**Readings** (`readings/arrival.txt`: the token as the stylesheet computes it against the sampled curve's last time outside 1 %, in 0.5 ms steps):

| row | -settle | factor | token | sampled | token past sampled |
| --- | --- | --- | --- | --- | --- |
| press | 0.28 s | 0.7500 | 0.210 s | 0.2020 s | 8.0 ms |
| present | 0.33 s | 0.7273 | 0.240 s | 0.2320 s | 8.0 ms |
| dock | 0.43 s | 0.5581 | 0.240 s | 0.2310 s | 9.0 ms |
| panel | 0.67 s | 0.6269 | 0.420 s | 0.4195 s | 0.5 ms |
| bloom | 0.58 s | 0.6034 | 0.350 s | 0.3425 s | 7.5 ms |
| world | 0.72 s | 0.7083 | 0.510 s | 0.5070 s | 3.0 ms |

`springTokenMirror.test.ts` adds the arrival anchor to its bite case and a "spring arrival clock" block: each token is within 10 ms after the sampled last time outside 1 %, equals the mirror row's arrival, and is shorter than the row's clock. It passes on the cure, and over dock-frames' rewritten patch. A second run of the generator writes nothing.

**What is not run.** No consumer is switched to the token here (SITES.md asks atlas). The changelog line is the release's to write.

## GM-8: a pressed trigger's list stays at its rest box

**Cause.** `.dock-trigger:active` set `scale: var(--scale-press-dock)` (0.96) on the press spring, and `b32eb36b8` turned it off under Reduce Motion only. The list, menu or popover that opens on the press is placed against the trigger's box, so while the press holds it follows the trigger in, and when the press lets go it follows it out. The family already had no hover scale for the same reason (its comment at the top of `triggers.css`).

**Cure.** The trigger does not scale on a press: `:active` darkens it (`--dock-control-press-bg`), and the `scale` leg leaves both transition lists. The reduced-motion block goes with it. `DockTrigger.vue`'s docblock says so. The dock's icon and tab buttons keep their press squish; `DockTrigger` is the dock's one overlay trigger.

**Readings** (`readings/chromium-r3.json`). Each trigger on a fresh page: opened from the keyboard (the placement against the trigger at rest), then by a press (a mouse held 160 ms; in Chromium also a touch held 240 ms, through CDP), then closed by Escape. Each frame reads the list's positioned wrapper against the keyboard placement.

| Chromium | trigger's smallest scale | list off its rest placement, press held | after the press lets go | through Escape |
| --- | --- | --- | --- | --- |
| base, Select, mouse | 0.959 | 2.0 px | 2.0 px, back to 0 as the trigger springs out | 0 |
| base, DropdownMenu, mouse | 0.960 | 1.0 px | 1.0 px, back to 0 | 0 |
| base, Select, touch | 0.959 | not open (it opens on the lift) | 2.0 px, and back | 0 |
| base, DropdownMenu, touch | 0.960 | 0 (the trigger shrinks after the lift) | 1.0 px, and back | 0 |
| cure, all four | 1.000 | 0 | 0 | 0 |

The base's list moves with the trigger every frame (a 0.5 px step at a time, rounded), then back. A Select opens on the lift of a touch, so on a phone its list opens against the trigger as it springs back from the press.

In WebKit (`readings/webkit-r3.json`, a mouse only):

| WebKit | trigger's smallest scale | list off its rest placement, press held | after the press lets go | through Escape |
| --- | --- | --- | --- | --- |
| base, Select | 0.959 | 0 | 0 | 0 |
| base, DropdownMenu | 0.960 | 1.0 px | 1.0 px, and back | 0 |
| cure, both | 1.000 | 0 | 0 | 0 |

In WebKit the Select's list opens in the press's first frame, against the box at rest, and stays there while the trigger shrinks and grows back under it; the DropdownMenu's follows the trigger, as in Chromium.

**What is not run.** A held touch in WebKit (Playwright's WebKit sends no held touch). Safari and a phone.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

**It reproduces.** The hero page (the carousel lane's `carousel-hero.vue`, cut to its two contents: atlas's home deck on glass's own Carousel, `projection="travel"`, eight members, the split layout) built from the release archive itself (`trees/base`, `27a8330cf`, no patch), in Playwright's WebKit 26.5 at 1440 × 900. Input: atlas's `home-film.mjs` wheelraw, verbatim: a rise of 8 steps and a tail of 26 decaying by 0.86, 60 % of the strip's width in all, one `mouse.wheel(dx, 0)` every 16 ms, twice ("wheel", then "wheel2" after 900 ms at rest). Reversals are counted as atlas's `home-analyze.mjs` counts them: a moving step over 0.5 px against the last moving step, still frames skipped, on the landing member's content box (`readings/webkit-r3.json`).

| WebKit, release/11.2.0 | turn | lands | reversals (largest) | the steps, ms after the turn's first wheel event | strip's scrollLeft |
| --- | --- | --- | --- | --- | --- |
| pictures (webp) | 1 | member 1 | 2 (29 px) | +21 px at 55 ms, −29 px at 72 ms | 0 → 1036, 2 reversals (29 px) |
| pictures (webp) | 2 | member 2 | 2 (29 px) | +21 px at 63 ms, −29 px at 79 ms | 1036 → 2072, 2 reversals (29 px) |
| blank cards | 1 | member 1 | 2 (29 px) | +21 px at 66 ms, −29 px at 83 ms | 0 → 1036, 2 reversals (29 px) |
| blank cards | 2 | member 2 | 2 (29 px) | +21 px at 63 ms, −29 px at 79 ms | 1036 → 2072, 2 reversals (29 px) |

Two reversals in every turn, 21 and 29 px, as atlas's film has them (2 a turn, 22 to 33 px): about 60 ms into the wheel the strip itself steps back 21 px, to the snap point it is leaving, and the next moving frame takes it 29 px on to rejoin the wheel. The pictures are not the cause: the blank cards do the same.

**The cause, as far as it is known.** This is the early snap-back the carousel lane read on its own page for 11.1.2 (`design/carousel/ROOT.md` §2.2: 21 px at 1440, three runs of three) and left open. It needs both of two things on the strip: the travel projection's scale, a scroll-driven animation on each member's content (`carousel/styles.css`, `carousel-member-travel` on a view timeline), and the neighbours' dimming, an opacity of 0.7 with its transition on each member, the snap area (`styles.css:46-49`). Take either away and the strip keeps the wheel. Why WebKit then snaps a strip that is being wheeled is inside WebKit and is not named. On the release, with each half switched off by a stylesheet (`readings/webkit-r4.json`, pictures): with the dimming off (the members at opacity 1, no transition) both turns run with no reversal and land on members 1 and 2, as with the dimming on; with the travel scale off (no animation on the content) both turns run with no reversal, but the strip does not stop where the wheel leaves it and snaps on one member further (0 → 2070 px, member 2, then 2071 → 3108 px, member 3), as the carousel lane found at 1440 for 11.1.2. So the dimming is the half to change: without it the wheel is clean and lands where it does now. The carousel lane left the dimmed neighbours against a clean trackpad as the owner's choice (its §2.2), and the 0.999 rest it added since does not touch this step.

**A deck row for 11.2.x**: in WebKit, a trackpad-like wheel on a `projection="travel"` Carousel steps the strip back 21 px about 60 ms in and on 29 px a frame later, two reversals a turn, on 11.2.0 as on 11.1.2; the cause is the travel scale's scroll-driven animation together with the neighbours' dimming on the snap areas (either alone is clean), the dimming is the half whose removal keeps the landing, and WebKit's own reason is unread. Safari with a real phased trackpad is not read, and it may not show it (Playwright's WebKit wheel is unphased steps).

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29` at `c51ee18a6` (read with `git -C ~/Programming/.glass-port-atlas`). Two archives of that commit: one with the ports (`trees/o29`, its own git root) and one as it stands (`trees/o29-base`), both on the line's own install (`~/Programming/.u-build/sp-integ-glass/node_modules`, read only). On each: `vue-tsc --noEmit -p tsconfig.src.json`, `-p tsconfig.test.json`, and the whole unit suite (`tools/suites.sh`, two workers; `readings/suites/`).

| | src type-check | test type-check | unit tests | failing |
| --- | --- | --- | --- | --- |
| the line as it stands | 0 errors | 2 errors (`FourierField.smoke.test.ts`) | 2677 | 37 |
| the line with both ports | 0 errors | the same 2 | 2679 | 35 |

No failure is new. The two that pass with the ports are `comment-ratio.test.ts`'s, which read git: the archive with the ports was made a git root and the other was not. The rim's test file passes 14 of 14 (13 before), the run mark's 6 of 6 (5 before).

**`o29/GM-5.patch`: sound to port.** The line's `ScrollProgressRim.vue`, `styles.css` and unit test are byte-identical to the release's, so the same-frame draw is self-contained there: the `.vue` change, the `[data-follow]` rule and the unit test, without the reduced-motion half (the line keeps `transition: none` under Reduce Motion, so a jump still cuts there, as it does today). The browser witness above ran on the release, on the same code.

**`o29/GM-6.patch`: sound to port.** `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`, whose `plateOf` takes no direction (no right-to-left arm), so `x` is `rect.left + left`. The offset chain needs the run positioned, and on the line the active layer is `position: relative` and the leaving one `absolute` (`layers.css`), as on the release. Not read in a browser on the line.

## Unit suites on the release

The whole unit suite and both type-checks on the base and the cure (`tools/suites.sh`, `readings/suites/`): src type-check clean on both; the test type-check's same 2 errors (`FourierField.smoke.test.ts`) on both; 2560 tests on the base and 2563 on the cure, 39 failing on each, the same 39 (the built `dist/` and `dist-demo/`, the docs/ the archive leaves out, the published roster, value.js's selector). After the last comment edits the touched suites ran again on the cure (`readings/suites/cure-final-targeted.txt`: dock, scroll rim, motion, styles, easing, public surface; 971 tests, 10 failing, each in the base's 39).

## Trees and readings

`trees/base`, `trees/df` and `trees/cure` hold the release archive, the base and the cure, with their slim builds (`slim/`, `slim-dist/`); `trees/o29` and `trees/o29-base` the two archives of atlas's line. Every reading is taken from them, and they are to go, but the permission system refused both removals this round (a `rm -rf` of each by its absolute path), so they are still on disk: about 34 MB, 35 MB, 35 MB, 25 MB and 16 MB (node_modules are symlinks, not counted). They hold nothing the record needs. One scratch tree of the stack check (in the session's scratchpad) was removed and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

`readings/chromium-r1.json` and `chromium-trig.json` were the first runs: in the first, the probe's sampler had not started (it was passed to `page.evaluate` as a string), and the trigger cells reused one page for the keyboard open and the press, after which `:active` never applied. `chromium-r2.json` is the cure re-read after the copies were placed in both axes. `chromium-r3.json` is the reading. The first WebKit run (`webkit-r1.log`) was stopped by me while it waited for the lock, because of the same sampler fault, and run again as `webkit-r3`.

## Not run

- The removal of this round's five trees (refused by the permission system; above).
- Safari, a phone, and a held touch in WebKit.
- A browser reading of either port on atlas's line.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- A mid-stream jump on the rim (drawn at once, by design of the time test).
- `DockCrossfade` and the run's scroll glide under Reduce Motion.
