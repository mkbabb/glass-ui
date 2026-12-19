# W-I.8: the thirteenth pass, measured

Part H is the harness seat's, part S the source seat's, and the top line and part M the measuring seat's.

## Part H: the harness

Seat harness-13, claude-opus-5-5 (asserted from its own system identity), 2026-12-19 from 16:08 to 17:20 by this Mac's clock (`date`). Items H1 to H5 of RULINGS-12's "The thirteenth pass's order (final, after the fold)", with ORCH-LINES-12, -11 and -10. No commit of this seat touches `src/`; M0 is the source seat's.

**Where part H stands.** H4 (the strips for the owner) and H5 (the three tools) are built. H3 has seven of its thirteen causes read, and H1 and H2 have some of their items; the rest were not built in this seat's session and are listed under "Not built". No item was found unbuildable. So part H is **not complete**, and the next harness seat starts from that list.

**Branch and build.** `bl/dock/wi8` at `d79caf8cc` when the seat started (src `5fe1aa045`, the twelfth tip `01bbb68e7`'s source); this seat's six commits run from `2abbf8b68` to `65d394682`, pushed, none touching `src/`, sparse patterns unchanged. This record is in the main checkout, not staged. Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`. The harness is `harness/m13/`.
- H reads `01bbb68e7`'s build, as the order says: `.m10-tip` (`git archive 01bbb68e7`, 715 `src/` files, checked equal to `01bbb68e7` by `pm/clean.py` after every build) with its kept `dist-tip` and `wdist-tip`, and v11.2.2's `.m11-1122/wdist-v1122` for RU-325's hypothesis.
- Plants and prototypes are exact replacements (`m13/plant13.py`). `revert` writes each replacement back, so no copy of the tree is kept and nothing is removed.
- Each build goes to one reused directory that the build itself empties: `m13/build13.sh` for the demo page (`dist-h13`) and `m13/wbuild13.sh` for the invitation-form page (`wdist-h13`). No tree was removed by any route.
- In `.m10-tip`, beside the twelfth's caches, this seat's builds remain: `dist-h13` (13 MB; the last build in it is `diag13`), `dist-h13d` (13 MB, a logged copy of the prototype, built once) and `wdist-h13` (0.7 MB, `proto13-cast`). The rows are gzipped (1.4 MB in all).
- **Runs.** Every browser run went through `~/.claude/guard/guarded`, one heavy run at a time, logged with its start load in `logs/m13-q.log`. Chromium ran in its headless shell with `--cpu-cores 0`, and WebKit 2287 under `--exclusive webkit`. Start loads were 5.3 to 22.0 where logged at the start. The runmark and band WebKit runs logged their load when queued (12.2 and 13.7), not at their start, and the band run waited on the WebKit lock for a time the log does not hold (85 s is the longest wait logged). Nothing was refused. The disk stood at 36 to 47 GB free; no run was refused for the disk. No cost cell was run, so no run used the GPU lane.

### H4. The strips before S (shot first, for the owner now; ORCH-LINES-12 item 6)

In the main checkout's `fold/` (not staged; `*.png` is ignored there). Chromium's headless shell, device scale 2. Each label is written from the frame it names, and none was refused by the scheme or posture check (`m13/strips13.py`):

- `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-q29-13h.chromium.png` (question 29). Three columns: A as today (the bare row, `w-atlas`), B from the prototype (the same row) and atlas's lift (`w-films`, production's header). Each is shown folded, open, 1 s after the pointer leaves, and folded again by a press outside, light then dark.
- `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-q23-13h.chromium.png` (question 23, with 18 closed into it). A hover beside the current page, with the current page's edge: light at 6.5 % and 5 %, and dark at 5 %. Shot on nav, the action row, canvas tools and dials on the warm page, and on nav on the white grid page.
- `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-q23zpair-13h.chromium.png` (questions 23 and 24). Layers hovered beside the current Grid: light at 6.5 % and 5 %, and dark at 5 %.
- `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-q24-13h.chromium.png` (question 24). The grid and the pencil, each hovered and current, enlarged, light and dark; and the current Grid beside a hovered Layers with 11.4.0's 10 px card corner set on the page.
- `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-q21-13h.chromium.png` (question 21). Dark: today's dock (the twelfth's 11.0.2 frames, with their labels), then the prototype at 10 % and at 8 %. Each current word is read by both readers on the same frame (RU-330).

**The prototype** (`proto13`, built with `H13_EDGE_LIGHT=72% H13_EDGE_DARK=76%`; frames in `logs/m13-owner/`, their records in `owner13.{build,proto}.chromium.json`):
- **RU-353 (R6, C4): the current edge.** The edge is a 1 px inset edge in the dock's ink, at the shares H3 names. It sits on a selector of its own: an `aria-current` seat or tab, `[data-active]`, `.is-active`, `.active`, the run's mark, the seat that paints in the mark's place under Reduce Motion, and a selected segment in a dock (the recess stays struck). It is read as `var(--dock-active-shadow, <edge>)`, with the token's declared `none` dropped.
- **RU-342 (R4): the relay.** A seat's corner is `max(var(--radius-md), dock corner − --dock-padding-block)`; `--radius-md` stands for `--radius-control` until 11.4.0's merge. It is the fallback of `--dock-control-radius` in the three seat files, and the in-dock Select trigger, segmented control and run trigger take it too.
- **RU-356 (R1, C1, R2): B.** B reads the dock's row from layout after `[data-morphing]` is set, so a host's lift keyed on it has already taken the dock out of the row. A dock whose box, or the nearest wrapper it fills alone, lies in flow beside an in-flow sibling on its line keeps its folded footprint. Both used inline margins are pinned at the open's start, and the side away from the edge the dock rests against takes minus the growth, written in a ResizeObserver, which reports before paint. The dock takes `z-index: 1` and `flex-shrink: 0`.

**The readings on the frames.**
- **q29 (B).** A moves the bare row's legend 33.34 px in one frame on the open and again on the fold, light and dark (the twelfth's figure). B moves it at most 0.02 px in any painted frame of the open and 0 px on the fold, light and dark, and the open plate covers 683 px² of the legend. The dock's computed `box-shadow` is one value in every frame of both. Open, both docks are 202 px wide (102 folded). A's 100 px of growth is shared by three auto margins (the legend's and the dock's two), so its legend moves a third of it. With atlas's lift in, B does not act (0 px in every frame); with the lift out (`&lift=none`), B holds the films row at 0 px.
  - *Reader note.* A row read inside `requestAnimationFrame`, or in a task between a resize and the next rendering, reads a layout that never paints: the first reads showed 71 and 100 px, then 10.2 px (the logged probe, `m13/bdiag13.mjs`, `logs/m13-bdiag.chromium.json`). The recorder now reads in a ResizeObserver created after the dock's, so it runs after B's, and marks as stale a posted-task row whose width that observer has not delivered.
  - *The prototype's two corrections, read.* A root centred by `margin: auto` in a row shares the row's free space with its siblings' auto margins, so both used margins are pinned. With both margins pinned, the open dock had no room in the row for one layout and the row shrank it to 191.78 px. The margin then freed room and it widened to 202 px, a second resize that the observer's loop limit holds to the next frame (`logs/m13-bdiag.chromium.json`). So the dock takes `flex-shrink: 0`.
- **q23 (light 6.5 %).** A hover reads 1.06 to 1.09:1 from the current highlight and 1.14 to 1.19 from the dock, as the twelfth read it.
  - The current one's edge, against the dock: nav 7.05, canvas tools 6.77, dials' 5Y 3.62, nav on the grid page 6.72. Against the hovered button: 5.96 to 6.31.
  - In dark at 5 %, against the dock: nav 4.91, canvas tools 5.16, dials 3.41, grid 8.07; against the hovered button 4.32 to 9.43.
  - The action row's Format is a toggle pressed with `aria-pressed` alone and takes no edge (C4's bare cell, on the strip).
- **q23zpair.** Each button is a 40 px square with an 8 px corner (16 px dock less 8 px padding). Grid's edge reads 6.77:1 against the dock and 5.97 against the hovered Layers in light, and 5.18 and 4.53 in dark.
- **q24.** The icon is 0.9 of an 8 px-corner button. With 11.4.0's 10 px card corner set on the page, the dock rests at 10 px and each button at 6 px, the control corner.
- **q21, dark.** In each pair, the labeller's figure is first and the ink reader's second.

| | Reports, warm page | Reports, grid | 5Y | Lin | highlight off the dock |
|---|---|---|---|---|---|
| 10 % (the build's) | 4.26, 4.26 | 10.34, 10.40 | 4.50, 4.51 | 4.37, 4.38 | 1.29 (1.37 on the grid) |
| 8 % | 4.50, 4.50 | 11.11, 11.18 | 4.76, 4.76 | 4.62, 4.62 | 1.22 (1.27 on the grid) |

  The edge reads 3.3 to 8.1:1 against the dock. The 7 % step and the five grounds of G-15 are not read (H1, not built).

### H1. Judges

**Built.**
- **RU-353 M17: the current edge's statistic** (`m13/edgeread13.mjs` `EDGE_READ`, `m13/edge13.mjs`). The statistic is the 5th percentile, over the straight runs of the current element's perimeter (its corner arcs left out), of the contrast between the edge's pixel 0.5 CSS px inside and the pixel 1 CSS px outside, at device scale 2. The current element is the run's mark, else the `aria-current` seat, else the selected segment. Beside it, the edge on the side facing the hovered neighbour is read against that neighbour's fill. Readings: H3. *Plant* (the tip's form, no edge): not read through this reader.
- **RU-352 C5, RU-357: the band as a clause and the cast count** (`m13/band13.mjs`). Outer `box-shadow` layers are counted across the root, the dock's plate and the capsule's plate. The band clause: along the middle row at each end, every pixel beyond the cast's reach of the glass (12 px blur and 2 px) within 1.02:1 of the page's own pixel 40 px above. Read on the invitation-form page only; readings: H3. *Plants that bite*: the tip's root cast (the band at 1.074 to 1.127:1 in light, 1.028 in dark, 320 to 440, both engines), and a host cast on `.glass-dock` with form (1) built (the root's count 1, the band 1.169), both engines.
- **RU-344 M3: hard cell 5 from the loop's last frame** (`m13/lead13.py`, on `diag13`'s log). It prints the landing from the aim and from the loop's last frame before the aim; the judge takes the second. Readings: H3. *Plant*: `ru211-floor` was not read again (the twelfth's bite stands: 61 and 82 ms).
- **RU-356: B's witness, the row in every painted frame** (`m13/owner13.mjs` `q29`: the legend's and the title's edges, the plate's box and the root's and plates' `box-shadow`, read at paint as described under H4). *Plant*: the tip's in-flow open (A), RED by 33.34 px in both schemes, Chromium. WebKit was not read.

**Not built in this session:**
- vpane over every shown frame (RU-323);
- the lane clause's port exemption (RU-337);
- G-3 at 0.05 px with the painted 0.5 printed (RU-338; its roles are read, H3);
- the swap's turn, (1) on the diag build and (2) on the edge that moves most (RU-339);
- G-13 on the relay's law with its host-corner cells (RU-342; the prototype's corners are read only in q23zpair and q24);
- the press variant (RU-345);
- RU-281's root clause in its two cases (RU-346);
- hasym on the content's box (RU-347);
- G-4's rest with its destination (RU-351);
- the control clock (RU-354);
- the fold waits by four causes (RU-355);
- the corner gates by token (RU-324);
- G-10 with the backdrop frozen in both engines (RU-329);
- bites12m keyed on the logs' words (RU-331);
- G-15's dark words at 8 and 7 % on five grounds (RU-368; q21's three pages are read, H4);
- G-14 by first failing assertion (RU-373);
- RU-378's four clauses;
- the README row over every props-table default (RU-379).

### H2. Cells

**Built.**
- **`runmark-fold` (RU-325 as amended M15;** `m13/runmark13.mjs`, `logs/m13-runmark.{tip,v1122}.{chromium,webkit}.json`). The invitation-form page is mounted folded (`n=6&mount=closed&compact=0&cur=3`) and opened by a hover, a press and the keyboard, and once more after a fold with the current page moved to 5 while folded. Read at 390 and 1440, at +1,100 and +2,500 ms, the mark against the current seat's plate (its content box, where a tab's fill is clipped).
  - **The tip, both engines:** at 390 no `.dock-run-mark` in any of the four ways, RED, which is the tip's form and so the plant. At 1440 the mark is drawn on the plate, 0.17 to 0.46 px off.
  - **v11.2.2 (`.m11-1122`), both engines:** the mark is drawn in every way at both widths, 0 to 0.46 px off, except WebKit at 1440 after a hover and after a press (12.19 px: the mark on the border box, printed).
  - So RU-325's hypothesis holds: 11.2.2 showed the current page after a folded mount at 390, and the tip does not.
- **B's prototype** on the bare row, and on w-films with atlas's lift in and out (H4's q29 readings). Not read: keyframes's transport, gregg's figure dock, and the three docks that must not change (the demo's pager dock, keyframes's ChromeDock bar, value.js's band dock).
- **The 184 px route per row, fine and coarse** (RU-340): H3.
- **The edge's bare cell:** the action row's `aria-pressed` toggle reads no edge (q23). Not read: fourier's theme-seat form in dark, an icon trigger with its menu open, and the carrying cells (`shape="tab"` with `active`, a seat under Reduce Motion).
- **G-11's twenty w-seat unfolds:** the records logged (H3), on the default headless shell. The trace's stacks on the GPU lane were not run.

**Not built in this session:**
- CAPSULE-RADIUS, the card and rounded per-frame corners, the host `--radius-card` and `--radius-dock: 1rem` cells, and `w-pillgrow` (RU-324);
- the w-ha page on names both trees export (RU-346);
- the coverage witnesses (RU-335);
- the shadow compositions (RU-357);
- the concentric host cells (RU-342);
- the mount-open and `expand()` fold cells (RU-355);
- the `ringd` plant and the plain-seat press-glide scene (RU-351);
- the segment's press on ink9's press rows (RU-374).

The edge-mix reader is M's, on the merged build.

### H3. Causes read before cures

**Read.**
- **RU-341 (M1): the record, and both reads** (`diag13`, `m13/unfold13.mjs`, `logs/m13-unfold.chromium.json`). On all 20 w-seat unfolds, the only records that reach `followCurrent` and `watchCurrent` are the run's own two `childList` records, 4.7 to 6.7 ms after the flip: a comment node removed (Vue's placeholder for the mark's `v-if`) and `.dock-run-mark` added. Both reads run on each: `followCurrent`'s `currentSeatOf` 0.6 to 0.9 ms, `watchCurrent`'s 0.4 to 0.9 ms. The mark hypothesis holds, with one addition for S1: a record that removes only that comment node is the mark's too. Whether these reads force the layout is the trace's to say (G-11, M's GPU lane).
- **RU-344 (M3): hard cell 5's lead** (`diag13`, `m13/lead13.sh`, `m13/lead13.py`; `logs/m13-lead.{chromium,webkit}.judge.txt`, the carrier's log in `logs/m13-h3-carrierlog.json`, rows in `rows/m13-lead.*`, six takes each). Every retarget finds the loop running, with a frame pending, and the next frame steps the new leg by a whole interval.

| | Chromium | WebKit |
|---|---|---|
| the lead, from the loop's last frame to the aim | 4.1 to 7.2 ms | 4 to 9 ms |
| the first `dt` | 7.2 to 8.5 ms | 9 to 12 ms |
| the landing, from the aim | 152.7 to 185.3 ms | 159 to 178 ms |
| the landing, from the loop's last frame | 156.8 to 189.5 ms | 163 to 186 ms |
| at 167 ms less one row interval or more | 5 of 6 | 6 of 6 |

  Chromium's take 4 lands at 156.8 ms from the loop's frame, 2.5 ms short of 167 less its 7.7 ms interval. So the lead is on every take and is most of the cause; by RU-344's last line, Chromium's take 4 is the reading the bound is restated with.
- **RU-338: the reversal's roles** (`diag13`, `m13/rev13.sh`, `logs/m13-rev.judge.txt`, rows in `rows/m13-rev.*`). On all twelve reversal cells, in both engines, the exchange's reversal branch RU-338 names (`useDockBody.ts:392-396`, `ret = rectOf(enter)`) never runs: there are 0 exchange reversals, and 2 or 3 posture flips per cell. That branch excludes posture faces (`!posture(enter) && !posture(leave)`), and the face judge12 calls staying is a posture face (`summary` or `full`). So the re-placed face is not the one the clause reads, and by RU-338 the cure follows the log. Which write gives a posture face its counter-translate in the reversal's first row is not read here.
- **RU-340: the route's timing** (`m13/route13.sh`, `m13/route13.py`, `logs/m13-route.{chromium,webkit}.txt`, rows in `rows/m13-route.*`, two takes each, the tip). In both routes, seats 5 to 8 leave and seats 0 to 4 stay.

| | fine route | coarse route |
|---|---|---|
| where the pointer was | it rested on the fifth button (`seat#4`) and left 2.5 ms before the route | the tap that opened the dock was on `seat#2` |
| the staying seats start to travel | 10.9 to 14.3 ms after the route (WebKit 16 to 17) | 50.9 to 56.2 ms (WebKit 58 to 65) |
| the leaving seats under 0.1 | 83 to 89 ms (WebKit 87 to 88) | 80.5 to 84.5 ms (WebKit 90 to 96) |
| glyph boxes overlapping at 0.1 or more | 33.5 to 35.5 px (WebKit 32.3 to 34.6) | 0 |

  So the staying seats wait for the leaving fade on the coarse route and not on the fine one, a path that depends on the pointer. Which path it is is not read; S1 follows it, by RU-340.
- **RU-352 (R8, C5, M16): the cast's form (1)** (`proto13-cast`, `m13/band13.mjs`, `logs/m13-band.{tip,cast1}.{chromium,webkit}.json`). The invitation-form page, open, two capsule seats; 320 to 440 coarse and 1440 fine, light and dark, with and without a host cast. Both engines read the same, cell for cell.
  - **The cost.** The capsule's plate is a second `.dock-plate` (`capsule.css:218-223`), so it already takes the plate's one cast (`dock.css:96-98`). The second cast is the root's rule (`capsule.css:169-171`), and form (1) is that rule out: −3 code lines, with no cast to add.
  - **The tip:** casts on the root, the plate and the capsule's plate (3). Beyond the reach, the band reads 1.074 to 1.127:1 in light (WebKit 1.054 to 1.118) and 1.028 in dark, but 1.012 at 390 dark.
  - **Form (1):** the root casts none and each plate one. The band is 1.000 at every width in both themes.
  - **The neck at 1440:** an 8 px gap whose median colour equals the tip's (the pair cast 11.3.0 ships, unchanged in 11.3.1), so 1:1, within 1.02.
  - **A host cast on `.glass-dock`:** the root's count goes back to 1 and the band to 1.169 (C5's plant). The invitation's draft already asks it to move to `--shadow-dock-override`.
- **RU-353 (R6), RU-369: the edge's shares** (`m13/edge13.mjs` on `proto13`, `logs/m13-edge.chromium.json`, `logs/m13-edge-dark.chromium.json`, `logs/m13-edge.webkit.{json,txt}`). The cells: nav on the warm field, the grid page, daraksha's ground and the flat page; the paper dock; and dials on the warm field, a selected segment in a live dock. The dials cell was added after q23's dark frame read 2.59:1 there at 52 %. Chromium decides.

| | the five grounds' docks alone (nav and paper) | with the dials segment |
|---|---|---|
| light: the lowest share at 3:1 against the dock and the hovered button | 64 % (paper's hovered segment 3.13; 2.91 at 60) | 72 % (the dials segment 3.14 against its hovered neighbour, 2.92 at 68) |
| dark | 52 %; the perimeter rung, 48 %, reads 2.82 (nav) and 2.89 (paper) against the hovered button | 76 % (the dials segment 3.03; 2.89 at 72) |

  - The shares named are **72 % in light**, 11.3.1's 0.72 by R6's own fallback, and **76 % in dark**, the dark arm's own share by RU-369, since the perimeter rung reads under 3:1. The prototype carries both.
  - WebKit, printed (read from 40 to 80 % in light and 40 to 72 % in dark, without the dials cell): nav on the field, daraksha and the flat page, and the paper dock, clear 3:1 at 72 % in both themes. On the grid page the edge reads 1.1 to 1.8:1 against the dock: WebKit draws no blur, and the 5th percentile lands on grid lines behind the glass. WebKit's dials cell and its 76 % dark arm are not read.

**Not read in this session:**
- the 1.0221 frame and the open's late start (RU-329);
- the press variant's residual, and one WebKit take at scale 2 (RU-345);
- `capsule.css:161-163` and 6414dddec's guard (RU-351);
- `:1228`'s k3 case (RU-332);
- Rooms' and Media's box residuals (RU-347);
- `:683`'s tail seat, and the end seat's ring clause on `.m11-1122` (RU-373).

### H5. Tools

- **q33's label filter (RU-326;** `m13/owner13w.mjs`, owner12w with its `SHOWS` reader replaced). A page is named when its box lies wholly inside the run's port; Home, the divider, the face and the capsule's seats are named when theirs lies inside the glass (the union of the two plates as painted). Tried on the tip (`logs/m13-owner13w/owner12w.chromium.json`): open, the label names Home, the divider, Afternoon, Kids, Menu and the capsule's two seats, the three pages the frame shows, where the twelfth's named six. M shoots q33 after RU-325's cure.
- **q21's label (RU-330;** `m13/owner13.mjs` `q21`). Each current word is printed by the labeller and by the ink reader (`m12/fivey12.mjs`'s two readers, `m13/edgeread13.mjs` `WORDS_READ`) on the same frame (H4's table).
- **The coverage's selector list (RU-335;** `m13/covsel13.sh`, `logs/m13-covsel.txt`, `logs/m13-cov-selectors.01bbb68e7.json`). The list is rebuilt from the measured tree's own style files (`m12/covmap12.mjs selectors`) before a tour reads it, and named by the tree's commit. On `01bbb68e7` it holds 287 rules. Seven of the eleventh's are gone (the `[data-fading]` rules S3 removed, the folded circle and the cards' folded `--radius-pill` rests S4 removed, and `.shape-card` on a capsule), and nine are added. The tour's added samples (the invitation-form page, the vertical and card cells) are not built.

### What part H hands on

*For the source seat.*
- **RU-341.** The records after an unfold are the mark and its `v-if` comment; a comment-only record goes with the mark.
- **RU-344.** Judge from the loop's last frame (0 lines). Chromium's take 4 still lands 2.5 ms under 167 less one interval, so the bound needs restating with that reading.
- **RU-338.** The re-placed face is not the staying face on these cells: the staying face is a posture face, and the cure follows the posture travel's counter-translate, which is still unread.
- **RU-340.** A path that depends on the pointer starts the staying seats' travel at once on the fine route; the coarse route waits for the fade.
- **RU-352.** Form (1) is `capsule.css:169-171` out, −3 lines, with no cast added.
- **RU-353.** The edge's shares are 72 % in light and 76 % in dark (Chromium).
- **RU-342.** On 11.3.x a default dock's seats take 8 px, and 6 px once the card corner is 10 px. `layer-group.css:38`, which RU-342 names, is the separator's round caps on a 1 px rule, not a seat; the prototype leaves it.
- **RU-356.** B holds its witness on the bare row, and does not act under atlas's lift. As prototyped it costs 46 TypeScript and 4 CSS code lines by `s8/codelines.mjs`'s rule, 50 against RU-356's 40, and it needs its margins pinned and `flex-shrink: 0`. If S's form also passes 40, question 29 goes back to the owner with its cost, by RU-356.

*For the measure seat:* the `m13/` judges and readers above, with `dist-tip`, `wdist-tip` and the reused `dist-h13` and `wdist-h13` in `.m10-tip`.

*For the orchestrator:* H4's five strips above, for the owner with questions 21, 23, 24 and 29.
