## Part M: the one whole measure

Seat measure-15, claude-opus-5-6 (asserted from its own system identity), 2026-12-24 07:59 to 20:44 and 2026-12-28 22:52 to @@END@@ by this Mac's clock. Item M of RULINGS-14's order. No commit of this part touches `src/`. Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`; the harness is `harness/m15m/`, the queue's log `logs/m15m/q.log`.

### M0. The build and the runs

- **The one build.** `42c321015` (its `src/` is `cd92c1b31`'s) over `.s13-tree`, 718 `src/` files equal to the commit after every build and plant (`pm/clean.py`), built once at 08:00 on 24 December. The resume of 28 December found it equal and built nothing again. v11.4.0 (`380ec2b57`) is read beside it from `.m15-1140`, v11.2.2 from `.m11-1122`, both published tags.
- **11.4.1.** @@TAG@@
- **Chromium** is Playwright's headless shell with the GPU and ANGLE flags (every launch logged "ANGLE Metal Renderer: Apple M5 Max"); the frame-cost cells ran on the GPU lane. **WebKit** is build 2287 under the machine-wide lock, headless and without blur; it is not Safari. 2311 where named.
- **The queue.** One heavy run of this seat at a time. The attempt of 24 December read every Chromium cell but the plants and stopped at 20:44; the resume kept all of it. One item was void for a sleep (a published spec file, 24 December) and was read again. The Mac did not sleep after 22:52 on 28 December. The guard refused nothing. It set DISK-LOW twice (03:13 to 03:53 and 06:54 to 06:58 on 29 December); both were waited out.
- **The WebKit lock** was the limit. Ten to fifteen runs of other seats waited for it all day. This seat read in sittings of 40 minutes, one lock each: @@SITTINGS@@. Two of its own faults cost time: 00:57 to 01:31, when one lane waited for the lock the other held, and 02:57 to 04:42, when four sittings gave the lock back with nothing read. Both are mended in `q15mm.py`.
- **Start loads** 3 to 36; a run that would start over 36 waits. Disk 26 to 47 GB free.
- **Three readers corrected on the way**, none changing `src/`:
  - Part S took `data-morphing` off a change of the seats. `judge13`, `ink10` and `read6` read only rows that carry it, so 62 seat changes in Chromium were read by their edges alone. `seatmark15m.py` marks those rows from the boxes and they were judged again: 262 windows, every verdict the same, and `ru208-nofresh`, which had stopped biting, bites again.
  - The strips' label check took "round ends" for "round" and refused honest frames; mended.
  - The owner shooter's edge figure for the dials was read in a fixed column (1.15); the captions now take the judged reading.

### M1. What was read, by the ready list's lines

A Chromium reading whose blur figure is over the bound is printed and judges nothing. WebKit's time clauses within two rows are printed (RU-196). A line is GREEN in an engine only where its plant bites there (M3).

| line | Chromium | WebKit 2287 | verdict |
|---|---|---|---|
| The row (RU-434): the bare row, atlas's header with its lift, the README's cell, the bare row after the page has moved it | 0 of 1,120 tracks RED; 0 loop errors; the README cell's neighbours 0 px (its plant, the dock left in the flow, 33.33 px at 1440 and 45 at 390) | 0 of 1,120; 0 loop errors; 0 px (2311 too) | **GREEN** |
| ... printed on question 29: the bare row's neighbour | moves 33.33 px at 1440 and 45 at 390, where the page wraps; v11.4.0's moves 36 and 45 | the same | printed RED |
| The row under Reduce Motion (RU-472) | 752 tracks; the bare row, atlas's header and the README's cell 0 RED. 10 RED are atlas's header at 390 as a seat arrives or leaves (60 px, the page's own wrap) | the same, 11 RED | GREEN but for the wrap |
| atlas's header, a seat arriving folded | GREEN at 1440 and 390 | GREEN at both | **GREEN** |
| atlas's header, a seat leaving folded | 1440 GREEN; **390 one 60 px step**, the title unwrapping; v11.4.0's does the same | the same | RED at 390, the page's |
| atlas's rows in one plate (RU-435, RU-473) | glass and rows GREEN on every act at both widths; one shadow; 0 loop notices at load and at every act, five loads each on this build and on v11.4.0. **The Filters seat's own icon and word leaving at 390** step 2 to 3.3 px under the site's 75 ms animation (v11.4.0 12 to 21) | the same; one take of five has the second row's way out start with an 8.56 px step, over (a); the other four GREEN | GREEN but for the site's own seat; one WebKit take RED |
| gaggle's search bar (RU-469), with the letter's two steps | the focus goes in, Escape gives it back, 0 loop errors. 17 of 24 records GREEN. **7 RED**: words that ease 1.95 to 1.98 px (clause (d) counts under 2 px as held); capsule icons over (b), up to 5.4 px on a 15 ms row; one take's first move 8.2 px in a 4 ms row | RED on the same words (1.87 to 1.96 px) and on capsule icons by 0.5 px or less | **RED by the clause**, small |
| ... under Reduce Motion (new; part S had not read it) | **every open and close of the search, 10 of 10 RED: the words jump 10.15 px at 1440 and 8.94 at 390 in one frame** | 10.18 and 8.92 | **RED** |
| ... its plants: the letter's steps not taken; the wrapper left inert | 210 and 147 px in one frame | the same | bite |
| G-10, gregg's dock under Reduce Motion, its branch out (RU-445) | 8 tracks GREEN: largest step 11.97 of 118 px, 4.30 of 45.7; the title 0 px | GREEN in 2287 and 2311: 14.58 of 118, 5.53 of 45.6; the title 0 px | **GREEN** |
| ... its branch in, printed for the letter | 6 of 8 RED: the glass 98 px the wrong way and 120 back at 1440, 36 and 42 at 390; the title 0 px | 5 of 8 RED: 114 and 143; 44 and 54 | printed |
| G-10's overlap and equal-t clauses | 16 of 16 within 1.02; no layer differs at equal t. **Four more takes: 1 of 8 over at +120 ms (1.085)** | static and live open at +120 ms 1.085, 14 of 16 within | printed: one plate only. Under Reduce Motion the seats now glide, and the word tab passing under the still pointer wears its hover for a frame or two (`g10shot`) |
| G-1, the waits by cause | hover 2,406 ms; controls 2,411 after a hover, 3,016 after a press; press 6,008; focus 2,405; `expand()` 6,006; a held menu holds after 72 s | the same; press 5,996 and controls press 2,995, one row under | GREEN |
| G-2 and G-4, the first row (RU-387, RU-441) | the glass moves at 85.4 to 89.1 ms against 91.0; the slowed plant 113.1 | 94, 98, 99 and 105 against 94.4, one fade at 26 against 20 | GREEN in Chromium; WebKit printed, as ruled |
| judge13's path and lane clauses | 262 windows, the retired and reversal lines apart 0 new; the lane clause read on marked rows (M0) | the same | GREEN |
| `p3-swap-xf-dark`, ten and ten (RU-442) | worst 33.7 ms, median about 29; the thirteenth's worst 32.6; none over 34 | - | GREEN |
| `p3-swap-xf-rm`'s landing (RU-443) | 0 outside the witness | `p3-swap-layers-rm`: two 3.8 px edges land 78 ms from the mark | printed |
| the swap's turn by path | 60 writes, all on path | 60, all on path | GREEN |
| G-3, the returning face | 12 of 12 | 12 of 12 | GREEN |
| G-4's rest with its destination | 0 off | 0 off | GREEN |
| G-6 to G-9, G-12, G-13 | as the fourteenth's; the corner tokens now rest at 10 px (0 px off through every fold and open) | the same | GREEN |
| G-11 (GPU lane) | at 4x, 160 of 160 trigger frames at 3 layouts or fewer; w-flow's two frames after force one in 20, the published landing's read. At 1x the first open reads 6 (4 on the fourteenth): the place read again, S.9's cure | - | GREEN on its 4x clause; 1x printed |
| G-15, the dark words | lowest current word 4.811 at rest, 4.614 pressed, every frame blurred | printed | GREEN |
| G-15, the edge (RU-437), natural place | lowest **4.38:1** (dials, dark, scale 1, right, hovered); 4.34 at 390; no side under 3:1 at scales 1, 2 and 3 | printed, no side under 3:1 | **GREEN**; question 23 is settled |
| ... at forced fractions of a pixel | at scale 1, 6 sides under 3:1 (lowest 2.30); scales 2 and 3 none | printed | printed: glass places the mark on whole pixels (S.4), so it doesn't stand there |
| ... the mark on its tab | 264 marks, 0 over half a pixel | 264, 0. `w-drawer`'s mark stands 0.33 to 0.67 px off its rest for its first two frames | GREEN |
| Format's edge (RU-440) | light 6.26 and 5.44 on the flat ground, dark 11.10 and 9.76 | - | light printed (its card is too plain to prove the blur) |
| the toggle's face | lowest 3.11 | 3.12 | GREEN; a site's own button keeps its ink in both |
| the control clock (RU-438) | every fill and edge leg 119.9 to 126.1 ms; hovers 119.5 to 123.4 | 121 to 124; one hover's colour 132 against 130 | GREEN |
| the button's held step | 1.126 to 1.138 against the hover (at least 1.1), reading the real press | the same reader | GREEN |
| the press in a glide (RU-450) and under Reduce Motion (RU-444) | 22 takes, 0 RED; v11.2.2's 10 of 10 RED (49 to 57 px) | 22 takes, 0 RED; one other reader's take moved 0.56 px against 0.5 and was chosen | GREEN |
| the solid switch and the plate's level (RU-455) | GREEN on dials and nav, light and dark | the same | GREEN |
| the phone, 320 to 440 px with two capsule buttons | as before; four capsule buttons printed (RU-451) | the same | GREEN |
| w-ha | seats 0 to 0.03 px apart; its box 9 to 53 px narrower than v11.2.2's from 1,000 px up, the same at 390 | the same | GREEN |
| the long press, `dblpress`, `menupress`, `hold`, on 11.2.1's pages | every outcome as the fourteenth's; 0 of 24 second presses act on a hidden capsule button | @@W1121@@ | GREEN |
| the mix page | 66 cells, 0 crashes | @@MIX@@ | @@MIXV@@ |
| types; names; no id in `src`; the README's defaults | 0 errors; 79; none; 11 of 11 | | GREEN |

**Units** (`logs/m15m/units*`, one clean tree each with its own `dist/`): this build 4 failed of 3,437, v11.4.0 2 of 3,497, the same two comment-ratio cases. The two this build adds are both `boot-graph`: the byte ceiling (571,017 B against 564,224, 6,793 over) and "the demo is newer than the source", which is this measure's own doing (plants had touched the tree's files). RU-447's four cases pass.

