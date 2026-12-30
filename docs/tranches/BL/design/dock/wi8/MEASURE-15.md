# W-I.8: the fifteenth pass, measured

Part H is the harness seat's, part S the source seat's, and the top line and part M the measuring seat's.

**Top line (part M, to 20:35 on 29 December 2026): NOT READY for land-1200's merge.** One build of `42c321015` (v11.4.0, 11.4.1's dock rows by hand, and part S's S.2 to S.10), read in Chromium with its blur and in headless WebKit 2287. By RULINGS-14's final ready list, every failing line, in both engines unless one is named:

1. **Code lines**: 6,719 against 4,741, 1,978 over (233 under the published 11.4.1's 6,952). Question 26, whose default is A: the release waits.
2. **G-16**: 113,325 B against 104,297, 9,028 over (5,208 under 11.4.0). Question 26.
3. **gaggle's search bar** (RU-469). It works as a face of the crossfade, with 0 loop errors, but 7 of 24 records in Chromium and 5 in WebKit are over the clause: words that ease 1.9 px, and capsule icons over by up to 5.4 px in Chromium and 0.5 in WebKit. **Under Reduce Motion the words jump 10.15 px at 1440 and 8.94 at 390 in one frame**; that wasn't known before this part.
4. **atlas's figure header at 390** (RU-434, RU-472): a seat leaving the folded dock moves the header 60 px in one frame, and under Reduce Motion a seat arriving does too. It is the page's own title wrapping, and 11.4.0 does the same.
5. **atlas's rows in one plate** (RU-435): the Filters seat's own icon and word, leaving at 390, step 2 to 3.7 px under the site's own 75 ms animation, and one WebKit take of the second row's way out starts with 8.56 px. The glass and the rest are GREEN and no loop notice is raised.
6. **One published test** (G-14): `release-11-1-1.spec.ts:86`, Chromium's phone project, 5 of 5 against 11.4.0's none. The test's fixed tap now lands in the list's last 2 px; its point has to move.
7. **One unit**: `boot-graph`'s byte ceiling, 6,793 B over 11.4.0's. It is set again at a release.
8. **Plants**: 77 of the earlier passes' plants, and `:683`'s, were not read in WebKit on this build, so the lines that rest on them are GREEN in Chromium only (M8). Two clauses WebKit decides, `ru239-settle` (the run comes to rest on its current page) and `ru260-arms` (the leading corner), are therefore GREEN in neither. Each line's own WebKit reading is taken and reads as the fourteenth's did.

Printed as ruled, not failing: a bare row's neighbour moves 33.33 px in one frame at 1440 and 45 at 390 (question 29, default A); WebKit's first row on the seat-set route, 98 to 105 ms against 94.4 (RU-441). **S.4 to S.9 hold**: the row, the bare row and atlas's header under Reduce Motion as they fold and open, the dials' edge at 4.38:1, the control clock and the press are GREEN, and each cure's plant bites. The names are 79.

## Part H: the harness

Seat harness-15, claude-opus-5-6 (asserted from its own system identity), 2026-12-24 00:29 to 2026-12-24 04:23 by this Mac's clock (`date`). Items H.1 to H.4 of RULINGS-14's "The fifteenth pass's order". No commit of this seat touches `src/`.

**What H.3 gives the source seat.**

| step | has it anything to build? | the reading |
|---|---|---|
| S.4, the mark's placement | **yes** | RU-437: at device scale 1 the edge falls to 2.45:1 where the line splits over two pixels, and to 2.89:1 at the place glass gives it today (dials, dark, right side, against a hovered neighbour). Scales 2 and 3 hold 4.40 or more |
| S.5, the control clock | **no** | RU-438: every fill and edge leg fades in 117 to 127 ms, both engines, both schemes |
| S.8, the `#search` slot | **no** | RU-469: gaggle's bar works as one more face of its crossfade, in two steps the letter must name (mount the bar before its first opening; keep the theme's button in the capsule) |
| S.9, anything else of glass's | **yes, four** | (1) the carrier opens from a stale place after the page has moved a resting dock; (2) under Reduce Motion every icon jumps, up to 66.67 px in one frame; (3) `data-morphing` on a seat change breaks two of atlas's rules, one of them into a 432 px oscillation with 3 to 6 loop errors an act; (4) a seat leaving the capsule moves the seam 44 px in one frame. Each has its cause below |

RU-442, RU-444, RU-445, RU-446 and RU-450's `pressglide` close with nothing for S.

**Branch and build.** `bl/dock/wi8` at `2abc8c061` when the seat started. This seat's commits: `338d32f80` (RU-467), `596f834bf` (H.1), `70aa91a54` (H.2), `60baa02b2` (H.3) and `28e85f613` (H.4). The dock's `src/` is the fourteenth tip's throughout. This record is in the main checkout, not staged. Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`; the harness is `harness/m15/`.
- "A" is the build with the open form over the row out (the plant `s13-b`), "the tip" the build with it in, "published" v11.4.0 (`380ec2b57`). v11.4.1 had no tag when this part closed.
- **Runs.** Every browser run went through `guarded`, one of this seat's at a time (`seat15.py`), one browser a run and a context a cell. Chromium is the headless shell with the GPU and ANGLE flags (renderer "ANGLE Metal, Apple M5 Max" on every launch, `logs/m15/renderer.log`); WebKit is 2287 under `--exclusive webkit`, and 2311 where named. The start loads are in `logs/m10-load.log`; none was over 36. The guard refused nothing. The longest waits for the WebKit lock were about 30 minutes; from 02:13 the WebKit runs went in one sitting of 20 minutes (`sit15.sh`).
- **Sleep.** `kern.sleeptime` and `kern.waketime` did not move in any run, so none was void.

### H.1 The move

- **RU-467**: the measure's own logs committed (`338d32f80`).
- **RU-447**: the measure's pages leave `demo/__anim/` for `harness/pages/`, and `demo/main.ts` is the published one again. `layout-canon` reads 24 of 24 on the branch. *Plant* (RU-428's, layable now; `laid15.sh`: the pages put back in a clean tree's `demo/`): RED, `layout-canon` fails 2 of 24. The same pages fail none of G-14's 34 Chromium tests in one round.

### H.2 The readers

| ruling | built | the plant's bite |
|---|---|---|
| RU-434 | `cont15.py`, clauses (a) to (d) as amended. A capsule that splits off the plate is read as one glass (the union's outer edges) with its seam as two tracks | all 32 `s14-reread` edges RED; the 66.6 and 33.3 px pair RED in 24 of 24 frame pairs on both clocks; the tip's icons RED in both engines (33.32 px at 1440, 123.48 at 390); gregg's branch-in rows RED on 21 of 24; atlas's 7.08 px GREEN |
| RU-441 | the dock's clock slowed by a third, in the plant's tree only (`p15-slowx`); the ceiling unchanged | RED on 3 of 3 in Chromium (the icons cross 0.1 at 107 to 112 ms against 91; the glass moves at 116 to 120) and 3 of 3 in WebKit, whose tip is over the ceiling too and is printed |
| RU-444 | `press15.mjs`: the pressed seat's centre inside the page, in the pointerdown, on every held frame and in the pointerup before the choice | the run moved under the button from the down: 63 px, RED on 4 of 4 in both engines. The page choosing on the down is no plant: a held press holds the run, so it reads 0 |
| RU-437 | `edge15.mjs`: both sides, four pixel positions, scales 1 to 3, the strongest column and the fixed sample | the line at half ink: 24 sides RED, 2.26 lowest (Chromium) |
| RU-438 | `clock15.mjs`: an icon seat outside a marked run, and a tab made current by the page with the pointer away | the fades cut to one frame: 16 of 16 legs RED (Chromium); `s14-lists`: the tab's edge RED in 7 to 12 ms, both engines |
| RU-440 | `format15.mjs`, the patch over the card | not needed: it changed nothing (H.3) |
| RU-448 | `step15.mjs`: the held step read from the paint under the mouse | `ru214-2pct` reads 1.03 to 1.05 against the build's 1.13 to 1.16 (bound 1.1): RED in both engines |
| RU-462 | `labels15.py`, against the cells' own fields | it refuses 16 of the fourteenth's 160 labels ("white grid" on dark frames; a shape with no field) and its self-test catches a wrong ground, shape and side |
| RU-463 | `face15.mjs`, the old square clause out | none needed: the one-glyph faces pass at 56 by 56 and 60 by 60, and figure-tools at 102 by 56 and 110 by 60 |
| RU-473 | `row15.mjs`, notices by act and at load | the tip's bare row at 390 raises 1 an open |
| RU-476 | `reaim15.mjs`, +160 and +240 ms | both act, and both controls click no capsule seat, in both engines |
| RU-479 | `pressprobe15.mjs` | its six cells print "a held press holds the dock" (read on the tip in Chromium) |
| RU-475 | the four plants out of the kept list (`plant15m.py`) | none |
| RU-480 | `lay15.sh`, `units15.sh`: each ref in its own empty directory with its own `dist/` | the published `search.css` left in `src/`: `orphan-css-partial` fails |

**Units on the clean trees.** `dev-warnings` and `orphan-css-partial` pass on both. The first full run failed 32 tests in 9 files on each tree, the same ones, because `docs/` was left out (it is 8 GB). With `docs/`'s Markdown, BJ's and BK's JSON and the demo's build laid in, two causes are left:
- `comment-ratio` fails 2 on both trees. It counts tracked files, and an archive has no git.
- **`boot-graph`'s byte ceiling fails on the tip only**: the demo's eager graph is 524,153 B against the tip's 518,144. v11.4.0 passes its own ceiling. The merge (S.1) brings v11.4.0's ceiling; the source seat reads this gate again after it.

**Corrections to the fourteenth's record (RU-463).** `w-atlas-preset` was read, and holds 0 px over 119 to 157 frames; its `&reserve=live` plant bites by 52. The start loads reached 28, and none was over 36. **RU-481**: WebKit 2336 is not owed. **RU-477, RU-478**: dropped as ruled, nothing built.

### H.3 The readings

**RU-435, the bare row and atlas's header on A.** Every glass and icon track is GREEN: 1440 and 390, a hover and a press, two takes, Chromium and WebKit 2287, 0 loop errors. The bare row's neighbour is RED, as question 29 says: the legend moves 33.33 px in one frame at 1440, and at 390 the title moves 45 px as the page wraps. v11.4.0's bare row is GREEN at 1440 and RED at 390 (28 px).
*Closed.*

**RU-435, the README's cell on A.** The neighbours move 0 px and no loop error is raised, in Chromium, WebKit 2287 and 2311. *Plant* (the dock left in the flow): 33.33 px at 1440 and 45 at 390. But at 390 every open is RED: the glass starts 3 px above its place (3.09 in WebKit).
*A fault of glass's: S.9.* **The carrier opens from a stale place.** At rest it keeps the box it read at its last sync, in page coordinates, and only a window's resize marks that box stale (`useDockBody.ts:1484-1514`). Anything else that moves a resting dock leaves it wrong; here it was the page's font arriving. With a 40 px block put above the row while the dock rests, the next open starts 40 px off (43 in the README's cell at 390), on A in both engines and on the tip in Chromium. v11.4.0 starts in place at 1440, so this is a regression. *The cause is shown*: with the box read again wherever a travel is asked (a diagnostic, `p15-fresh`), all 32 records are GREEN in Chromium, 0 of 448 tracks.

**RU-435, atlas's header, a seat arriving and leaving folded.**

| | arrives | leaves |
|---|---|---|
| A, 1440 | GREEN | RED: 24 px off, then 24 back (Chromium); up to 72 (WebKit), with 1 loop error |
| A, 390 | RED, 60 px | RED, 60 px |
| A, atlas's lift on the open state only | GREEN at both widths | GREEN at 1440; one 60 px step at 390, the page's own wrap |
| v11.4.0 | 48 and 60 px in one frame | the same |

*A fault of glass's, or a line for atlas's letter: the rulings have to choose.* atlas lifts its dock while `data-morphing=""` is on it. v11.4.0 sets that mark for a fold or an open only; the redesign sets it for any change of seats (`useDockBody.ts:1014`), so the lift now runs on a folded dock. No other mark on the root tells the two apart.

**RU-435 and RU-473, atlas's rows in one plate on A.**
- *At 390* every glass and word track is GREEN with atlas's own spring in, both engines, one shadow in the form the letter asks for (the root none, the plate one), 0 notices. Two acts are RED on the Filters seat's own icon and word (4 to 6 px in a frame) while the site's own 75 ms animation closes and opens that seat; the glass is GREEN there. v11.4.0's seat steps 14 px on the same act.
- *At 1440* **every act is RED: the glass's right edge swings 432 px in one frame, again and again**, both engines. The notices, over ten page loads (five each, alternating), in each engine:

| act at 1440 | A | v11.4.0 |
|---|---|---|
| at load | 0 | 1 |
| the second row's first arrival | 4 to 5 | 0 |
| a later arrival, a leave, a reversal | 3 to 6 | 0 |

- *With atlas's spring out* the words step 49 px on both builds, because the row then arrives whole in one frame.

*A fault of glass's: S.9, with the same cause.* atlas gives the plate and its rows `inline-size: 100%` only at `:not([data-morphing])`. The redesign sets the mark for the new row, the plate drops to its content's width, that is a new change to travel, the mark goes, the width comes back, and it starts again. *The cause is shown*: with the width at 100 % through a travel too (`platew`), every act is GREEN in both engines and Chromium raises 0 notices. So one rule in atlas also ends it, but the published form of that rule works on v11.4.0 and breaks here.

**RU-472, Reduce Motion on A.** RED in both engines, at 1440 and 390, on every open and fold: the always-shown Table icon moves its whole distance in one frame, 66.67 px and 23.48 px on the bare row and 56 px on atlas's header, while the glass eases beside it. v11.4.0 steps too, glass and all (72, 23 and 56 px). *Plant* (the tip): 99.99 px at 1440 and 123.48 at 390, RED in both engines.
*A fault of glass's: S.9.* In the trigger frame under Reduce Motion only the plate's edges are put on the reduced clock; every region and seat is set to its rest at once (`useDockBody.ts:982-994`). The dip that hides such a move runs only when the dock neither opens nor folds.

**RU-469, gaggle's search bar on A.** One more face of the crossfade works: the bar takes the focus on opening, Escape gives it back to the search button, a press outside closes it, 0 loop errors, both engines. *Plant* (the wrapper still inert): the focus never reaches the field. The glass's outer edges are inside the clause on every search act once the letter names two steps:
1. *Mount the bar before its first opening.* gaggle's lazy part arrives while the day's face is fading, and that face re-centres by 210 px at 1440 and 147 at 390 in one frame. v11.4.0 does the same.
2. *Keep the theme's button in the capsule while the search is up.* When it leaves, the seam between the two plates moves 44 px in one frame. v11.4.0's glass steps 32.

With both, 390 is GREEN on every act in both engines, and at 1440 what is left is marginal: words that ease 1.9 px over the act (clause (d) reads any travel under 2 px as held), and capsule icons at most 1.3 px over (b) on one or two rows in Chromium.
*The slot stays out: S.8 has nothing to build.* Two findings go with it:
- *Glass's, for S.9:* the capsule's length isn't carried when a seat leaves or joins it, so the seam jumps where he asked that nothing change at once.
- *The shadow (C14-3).* With gaggle's shadow on the root the dock draws three: the root's, the plate's and the capsule's. Moved to `--shadow-dock-override` it draws one on each plate. In both forms its value changes in one frame between folded and open, as on v11.4.0; it does not ease.

**RU-437, the dials' edge** (Chromium, every blur figure 0.0002 or less; `logs/m15/edge*.txt`). The strongest column, lowest of dials and paper, light and dark:

| device scale | lowest at the four positions | sides under 3:1 |
|---|---|---|
| 1 | 2.45 (dials, dark, right, hovered) | 5, all where the line splits over two pixels |
| 2 | 4.40 | 0 |
| 3 | 4.48 | 0 |

The five are dials in light (2.76 left, 2.66 right), dials in dark (2.59 left, 2.45 right) and paper in light (2.995 right). At the place glass gives the mark today, one side of all of them is under: dials in dark at scale 1, right, 2.89 against the hovered neighbour. The fourteenth's 2.89 was at scale 2 on the left, and that one was the fixed sample's: its strongest column reads 4.57. WebKit is printed: 2.13 at scale 1.
*S.4 has the placement to build, for scale 1.*

**RU-440, Format in light.** With the patch over the card the figure is still 0.088, on the field and on the flat ground, so the frame stays refused as a strip of the glass. By the ruling the edge is read on the flat ground and printed: **6.26 against the dock and 5.44 against the hovered neighbour**, at every scale (11.10 and 9.76 in dark, where the figure is 0.02).
*Closed: printed, not judged in light.*

**RU-438, the control clock.** All 16 judged legs are GREEN in both engines: Chromium 117 to 127 ms, WebKit 122 to 125. The dark fill leg fades with no pointer on the seat. A tab pressed by the mouse shows no fill change, in light and in dark, as R14-5 expects; its edge fades in 120 to 124 ms. The first run of this reader printed one-frame edges; that was its own parser, and it was read again.
*Closed: S.5 has nothing to build.*

**RU-442, `p3-swap-xf-dark`**, ten and ten, alternating. Milliseconds from the turn to the edge leaving its path, the later of left and right:

| build | the ten takes | median | over 34 |
|---|---|---|---|
| fourteenth | 30.4, 28.5, 26.9, 24.0, 28.1, 30.3, 26.5, 28.6, 29.2, 29.4 | 28.6 | 0 |
| thirteenth | 29.2, 30.1, 26.7, 30.2, 30.6, 29.4, 27.8, 30.7, 34.5, 32.0 | 30.2 | 1 |
| plant, the turn taken up a frame late | 30.7, 32.7, 37.0, 37.2, 35.2, 30.0, 31.1, 29.0, 30.7, 30.6 | 30.9 | 3 |

The plant named first, `ru339-xlate1`, doesn't bite: it defers the mark with the turn, so the reader can't see the delay. `p15-turn1` marks the turn where it is asked, and is over on three more takes than the tip, which is the ruling's line.
*Closed.* RU-443 is closed as ruled.

**RU-444, the press under Reduce Motion.** The seat moves 0.00 px while the button is down on all 6 readings (6 more with full motion), on the page and in a shadow root, in both engines, on the fourteenth and the thirteenth. In Chromium the glide after the choice is GREEN on every one.
*Closed.*

**RU-445, gregg's dock under Reduce Motion, branch out, on A.** The plate is GREEN at 1440 and 390, open and fold, both engines (largest step 12.03 px of 118, 5.62 of 45.7). The title moves 0 px at both widths in both engines, 0 loop errors. Printed for gregg's draft, branch in: RED on 6 of 8 tracks in Chromium and 5 in WebKit (up to 134 px in a frame of a 118 px travel). The cell carries the plate only; its icons are RU-472's fault wherever they move.
*Closed.*

**RU-446, G-14 against v11.4.0.** The fourteenth's 36 open failures come from 34 tests in Chromium and 2 in WebKit; each was run five times on each tree, alternating, with the GPU flags in Chromium. **No test failed on either tree in any round**: 0 of 170 and 0 of 10 on the tip (2 of the Chromium tests skip themselves in every round, on both trees), so no test is worse and the pooled line reads 0 against 0. The ruling asked for a start load of 6 or under, and the machine gave none in an hour of waiting: the rounds started between 6.9 and 25.5, each load printed (`logs/m15/g14-*.txt`). A heavier load can only add failures to timing tests, and there were none. No plant was asked for this comparison and none was laid.
*Closed: nothing for S.*

**RU-450.** *`pressglide`*: ten takes an engine, every one chosen; the seat moves at most 0.41 px while held in Chromium and 0.36 in WebKit (the run comes to rest on a whole pixel). Control, v11.2.2: 50 to 56 px and none chosen, 10 of 10 RED in both engines. *Closed; RU-399's halt isn't built.*
*`ringd`*: the plant is built (`p15-ringd`, the run's reserve at 0 on both axes) and **bites nowhere**: at 1440 in both engines and at 340 and 280 in Chromium, no ring is cut on a whole seat. The line is printed as unwitnessed.

**RU-439**'s strip is part M's.

### H.4 The pairing table (RU-448, RU-475, RU-479)

`pairs15.py`, `logs/m15/pairs.txt`. "M3" is the fourteenth's plant table, read on this same source.

| retired | the line | the plant that bites | Chromium | WebKit | |
|---|---|---|---|---|---|
| `g2-curve` | G-2: the corner on the plate through a travel | `s14-capcorner` | bites (M3's table) | bites (M3's table) | the same corner under a host's 999px |
| `g4-scroll` | G-4: the run's rest with its destination | `ru293-g4all` | bites (read by hand) | bites (read by hand) | RU-405 |
| `g6-overflow` | G-6: the reach of a fitting run's seats | `g6-flow` | bites (counted) | bites (counted) |  |
| `touchcure` | RU-72: a finger's press on a sheet's trigger and scrim | `g8-trigger` | bites (counted) | bites (counted) | its select-touch cell has no other plant: that cell unwitnessed |
| `ru190-ends12` | RU-190: the ends concentric (conc) | **none: unwitnessed** |  |  |  |
| `ru237-ignore` | RU-237: the inline density input | **none: unwitnessed** |  |  |  |
| `ha3pitch` | RU-251, RU-400: w-ha's seats at one pitch | `s14-mark` | bites (M3's table) | bites (M3's table) |  |
| `ru194-atrest` | RU-194: a window resize at rest | `ru422-nostale` | bites (M3's table) | bites (M3's table) |  |
| `ru195-hasempty` | RU-195: no :has(:empty) walk (Chromium's insert cell) | **none: unwitnessed** |  |  |  |
| `ru213-cross` | RU-213: a one-line pill's corner by its cross | `ru324-nomin2` | bites (M3's table) | bites (M3's table) |  |
| `s12-crossbefore` | RU-270: the same corner read with the cross behind it | `ru324-nomin2` | bites (M3's table) | bites (M3's table) |  |
| `s12-facesunset` | RU-272: the posture faces known from mount | **none: unwitnessed** |  |  |  |
| `ru224-keep` | RU-224: the leftover outside the plate | `ru224-even` | bites (read by hand) | bites (read by hand) | with s12-noshed |
| `ru273-squarefill` | RU-273: a seat's painted corner at the run's end | **none: unwitnessed** |  |  |  |
| `ru273-squaremark` | RU-273: the mark's painted corner at the run's end | **none: unwitnessed** |  |  |  |
| `ru311-mixtokens` | RU-311: the edge tokens in WebKit 2311 | `s14-static` | not claimed | bites (M3's table) | read in 2311 |
| `s12-halt` | RU-287: a press halts the run where it shows | `ru222-nohold` | bites (read by hand) | bites (read by hand) |  |
| `s12-legcross` | RU-286, hard cell 5: the leg's length | `ru211-floor` | bites (read by hand) | not claimed | Chromium decides (RU-449) |
| `s12-rects` | RU-279, G-11: no box read in the trigger frame | `s13-callback` | bites (M3's table) | not claimed |  |
| `s4-cureqhover` | RU-94: the current step off the hover's, in light | `g15-onestep` | bites (counted) | bites (counted) | in dark the build's own form (RU-419) |
| `ru346-ghosts` | RU-346 (2): a fitting run's root is its content and its 8 px ends | **none: unwitnessed** |  |  | cannot fail on this build; part (1), the root where the run sheds, is GREEN by ru346-window in both |
| `ru324-nomin` | RU-324: the pill host's one-row rule | `ru324-nomin2` | bites (M3's table) | bites (M3's table) |  |
| `s14-arm` | RU-407: the pinned arm | none needed |  |  | no line rests on it: the arm is out |
| `s13-guard` | menupress | `rex-8ae5c93d2` | bites (M3's table) | bites (M3's table) | 9 and 10 menus against 4 (RU-479) |
| `s13-guard` | expandpress | **none: unwitnessed** |  |  | it cannot fail on this build (RU-351) |
| `s13-guard` | pressprobe, its cells that fold the dock | **none: unwitnessed** |  |  | the click lands exactly when the seat is under the pointer at the release |
| `s13-race` | dblpress | `s13-race+s13-guard+s13-waits` | bites (logs/m15) | bites (logs/m15) | 6 of 24 second presses act on a hidden capsule seat in each engine, the tip 0 (logs/m15/race-dblpress.*) |
| `hc3` | hard cell 3: the plate's edge off the root while nothing travels | **none: unwitnessed** |  |  | RU-448's replacement p15-hc3 moves neither p10-edge-fine, -390 nor the toolbar cell in either engine (logs/m15/hc3*) |
| `(owed)` | RU-292: ringd, the current seat's ring uncut | **none: unwitnessed** |  |  | the reserve at 0 (p15-ringd) cuts no ring at 1440 (both engines), 340 or 280 (Chromium) |

Lines left with no plant that bites, so printed as unwitnessed and not GREEN: the ends concentric (`ru190-ends12`), the inline density input (`ru237-ignore`), the `:has(:empty)` walk (`ru195-hasempty`), the posture faces known from mount (`s12-facesunset`), the run's end corners (`ru273-squarefill`, `ru273-squaremark`), `touchcure`'s select cell, RU-346's part 2, `expandpress`, `pressprobe`'s folding cells, hard cell 3 and `ringd`. Hard cell 3's fixed edge holds within 0.01 px with and without its new plant.
- *Chromium decides, WebKit printed (RU-449)*: hard cell 5, the current word's carriage, the glide to a tabbed seat, the dark words.
- *WebKit decides*: `ru239-settle`, `ru260-arms`. *Kept as a pair*: `g8-nohold` with `ru255-noportal`.

### What this part leaves

No tree was removed. In the worktree, untracked: `.m15-tip`, `.m15-1140` (v11.4.0; its `node_modules` is a read-only link into the 11.4.0 release tree) and `.m15-13`, each with its `.ref`; `.m15-laid-anim` (the plant's pages, moved out); and in `.s13-tree` (clean at `596f834bf`) the page builds `rdist15b`, `rdist15b2`, `rdist15t`, `rdist15f` and `gdist15b`, and the plant builds `dist-p15-late`, `-slowx`, `-ringd`, `-hc3`, `-lists`, `-press2` and `-tabclip`. The plant builds are read and can go; the session refuses this seat's `rm -rf`, so they are listed here instead.


## Part S: the source

Seat source-15, claude-opus-5-6 (from its own system identity), 2026-12-24, 04:30 to 07:50 by `date`. S.1 to S.11 of RULINGS-14's "The fifteenth pass's order", on `bl/dock/wi8`. The branch is pushed; its tip is `42c321015`.

**At the tip.** Dock code lines **6,719** (`s8/codelines.mjs`), 26 over the ruled 6,684 to 6,693. Public names **79** (`m14/names14.mjs`), under 80. Typecheck: only the two old errors in `FourierField.smoke.test.ts`. The 61 dock unit files: 564 pass, 1 expected fail, 1 skipped.

| item | commit | dock lines after | names |
|---|---|---|---|
| S.1 v11.4.0 | `ea3633f87` | 6,674 (+7) | 81, a README slip; 80 at the next commit |
| S.1 11.4.1's rows | `a3256e2ed` | 6,740 (+66) | 80 |
| S.2 B out | `b770e174f` | 6,707 (−33) | 80 |
| S.3 `graspHeld` | `68228c500` | 6,706 (−1) | 79 |
| S.4 the mark | `b40286a20` | 6,706 | 79 |
| S.5 | nothing to build | | |
| S.6 the inert seat | `68bb30e05` | 6,706 | 79 |
| S.7 | `4e1f38784` | 6,704 (−2) | 79 |
| S.8 | nothing to build | | |
| S.9 four cures | `035249bcd` | 6,719 (+15) | 79 |
| S.10 the changelog | `ee5eb547e` | 6,719 | 79 |
| S.1, two cures from the readings | `cd92c1b31` | 6,719 | 79 |
| S.11 | nothing: he has named no part | | |

`568355fef` holds the readers and logs, `8ce1975b2` takes out a runner's temporary file, and `42c321015` adds one log.

**How it was read.** `harness/s15/`: `check.sh` (types and the 61 files), `pw15.sh` (a tree's own published specs on its own dev server), `read15.sh` (part H's `row15`, `cont15` and `edge15` on a build of the head), and three new readers, `rest15.mjs`, `fit15.mjs` and `mat15.mjs`. Every Chromium run had the GPU and ANGLE flags, every WebKit run build 2287 on the exclusive lock. Logs are in `logs/s15/`, rows in `rows/m15/s-*`. The disk-low flag held the runs twice (from 05:32 and from 06:07); each cleared and nothing was skipped for it.

### S.1 The merges

**v11.4.0.** Four conflicts. `.bundle-ratchet` takes the tag's figure. `CHANGELOG.md` keeps the Unreleased section above 11.4.0's. `dark-mode-toggle.css` keeps BM-1's face and takes the tag's `--radius-control` corner. `DialogContent.vue` keeps the dock's part and takes the tag's comments. `dockMorphMeasure.ts` stays deleted and `ownAnimation.ts` stays. No code line of the dock comes from the tag. The +7 are the rulings': `adaptive-legibility.css` 5 (the plate's blur goes at level 0), `dock.css` 1 and `shell.css` 1 (the level eases). One thing found on the way: 11.4.0's edge on a seated segment comes later in the cascade than the dock's current edge and would have replaced it, so it is narrowed to `[data-seats]`.

*Gate, both engines* (`mat15.mjs`, dials and nav, light and dark): dock and plate rest at 10 px, seats at 6; the seated segment draws one edge; with `data-glass="opaque"` the level eases to 0 (14 or 15 values in Chromium, 11 or 12 in WebKit) and the blur is `none` at rest; it goes back to the same glass. In Chromium the solid plate equals the one under emulated reduced transparency. *Plant* (the switch's rules taken out): 12 RED.

**11.4.1.** No tag exists. Its rows are taken by hand from `release/11.4.1` at `9898ed065`, whose third critic finished clean at 04:54. When the tag comes it is merged for its record; the Slider's row, the ratchet and its changelog section come with it. By file: `GlassDock.vue` 6, `useDockBody.ts` 2, `useDockRun.ts` 58. (The commit's message gives another split, which is wrong.)

This is 12 over the +50 to +54 estimated. The rows were written for a dock whose run changes in one frame. Here the carrier glides the run, and three things had to be added:
- a change of the seats starts from the offset the run last showed, not from the engine's own re-snap;
- a seat's rest position is read without the translate the carrier holds it by. Two resizes a beat apart lost the seat before;
- under Reduce Motion a seat that stays put no longer jumps up to 21 px.

A fourth came from 11.4.1's wheel cell in WebKit (`cd92c1b31`): after a wheel stopped the glide, the carrier wrote the old offset back over it.

*The cells.* 11.4.1's per-frame clause read the scroll offset. Here the offset and the seats glide together, so the clause now reads where the seat paints. The press cell sends a click, since the run no longer shows a cut seat. One cell allows 2 px: a run at its end whose range shortens by 2 px stands 2 px off in its first frame.
- Chromium: 168 of 168 over the two specs (fine light, and coarse dark with Reduce Motion), and the 30 resize and rotation cells again on `cd92c1b31`.
- WebKit: 162 pass, and the wheel cell failed; with the cure, 59 of 60. The one left is Playwright's own limit, no wheel in touch WebKit.
- *Plant* (11.4.1's own, the rest read once and not waited for): the wheel cell is RED in WebKit.
- One rotation cell lost its focus once in Chromium at about 05:30, and passed in the two later Chromium runs that held it.

**Published specs on the head, Chromium.** 10.1.1, 10.1.2, 10.1.3, 11.1.1 and its two companions: 300 pass, 7 fail, all Tooltip cells. The same 7 fail on v11.4.0's own tree. 10.1.5, 11.0.1 and 11.0.2: 165 pass, 8 fail, all on the Slider's thumb. The same 8 fail on v11.4.0's own tree.

**`boot-graph`, read again.** 571,017 B against v11.4.0's ceiling of 564,224: **6,793 over**, 60 files of 69 allowed. 11.4.0 itself read 563,793 and 11.4.1 rebinds to 565,248, so about 6,300 B are the redesign's, much as before the merge (6,009 over). I didn't move the ceiling. It is bound at a release, or question 26's parts bring it down.

**The whole suite** on the head in its own tree (`.m15-s15`): 3,398 pass, 33 fail in 10 files. 29 of them, and the one file that doesn't load, fail on the published tree too. Three are `boot-graph`'s: the demo wasn't built yet, and with it built only the ceiling above is left. One was mine, a rule outside its layer in `a11y-fallback.css`, cured in `cd92c1b31`.

### S.2 to S.4

**S.2.** `cb1fa0c0f` is out whole, with the one `sync("row")` line of `8b19683b3`; RU-386's returning face stays. The README has the ruled sentence. The bare row, atlas's header and the README's cell are GREEN by RU-434's clause: 80 records and 0 of 1,120 tracks RED in each engine, no loop error. The README cell's neighbours move 0 px. The bare row's neighbour is question 29's, not judged here.

**S.3.** One name and one line. No reader inside glass breaks.

**S.4: built, and the edge holds.** The mark's two sides are written on whole device pixels. In Chromium at the place glass gives it, the lowest side is **4.39:1** (dials, dark, scale 1, against a hovered neighbour), with no side under 3:1 at scales 1, 2 and 3. It was 2.89 there. The ink is unchanged. *Fit gate*: on five pages with a SegmentedTabs and on the switcher the mark is at most 0.5 px from its tab at scale 1, 0.25 at 2 and 0.17 at 3; WebKit the same on three pages and the switcher. *Plant*: part H's uncured form, 2.45. A unit case holds both clauses at three scales.
*What it doesn't hold.* When a strip moves by a fraction of a pixel after its mark is placed, the mark goes with it. On dials at 390, scale 1, its sides stand 0.36 px off a device pixel, so the edge splits there. The contrast was not read at 390.

### S.6 and S.7

**S.6.** The arrows, Home and End pass over an inert seat, and it holds no Tab stop until it is live again. Unit case; *plant*: the focus is lost. 0 lines. The README's first example keeps its controls in the run.

**S.7.** The comment and the two tokens are done. The unit case turns the theme with the `color-scheme` write out: one crossfade starts, lands and ends.
**RU-458's cancel cell can't be built.** It rests on `DockLayerGroup.vue:154`, where v11.4.0's switcher drags. The redesign's switcher has no drag (`668e02a82` took it out), so there is no drag to cancel. The 11.5.0 lane's cure still matters for SegmentedTabs.

### S.9 The four faults

1. **The stale place: cured.** Where a travel is asked at rest, the dock compares its place with the one it was read at. The 40 px cells are GREEN in both engines. *Left*: a change of the seats, unlike a fold or an open, is seen only after it has happened, so a dock the page has moved since still starts that glide from its old place.
2. **Reduce Motion: cured.** Every quantity of a fold or an open eases on the reduced clock. The bare row, atlas's header and the README's cell: 48 records, 0 of 672 tracks RED in each engine. The icon jumped 66.67 px.
3. **`data-morphing` on a seat change: cured.** The mark is a fold's or an open's alone, as in v11.4.0, so atlas needs no new rule. Its rows in one plate raise 0 loop notices on every act, and every act is GREEN at 1440, where the glass swung 432 px. A seat arriving in the folded header is GREEN at both widths, and one leaving at 1440. The carrier marks its own travel `data-carried`, which no document names. **For the readers**: one that waits for `data-morphing` to go after a seat change now returns at once.
4. **The capsule's seam: cured.** Its length is carried. No act of gaggle's search has a RED seam in either engine, where it moved 44 px.

*Still RED by the clause:*
- atlas's header at 390, a seat leaving: one 60 px step, the page's own wrap, as part H read.
- atlas's Filters seat at 390, leaving: 1 to 4 px a frame under the site's own 75 ms animation, as part H read. On its return 0.6 to 0.7 px the wrong way in some takes.
- gaggle at 1440: words that ease 1.9 px, which clause (d) reads as held (both engines).
- gaggle in Chromium: a capsule icon over (b) by up to 2.7 px on one or two frames of a close or a fold. Part H read 1.3. None in WebKit.

One WebKit round of the row and Reduce Motion cells ran beside a Chromium suite and read 14 tracks RED on uneven frames. Taken again alone, it read 0.

### S.10

The section is "12.0.0 — Unreleased". It opens with what is removed and what each becomes, then the defaults. B's bullet is out.

### Not run

- The row cells in WebKit on `cd92c1b31`: they were read on `ee5eb547e`, before the halt's cure. Chromium's were read on both.
- The README cell in WebKit 2311, gregg's figure dock, the frame cost, the gzip size (G-16) and the strips: the measure's.
- A seat arriving or leaving, and gaggle's search, under Reduce Motion.
- A right-to-left or vertical dock with a seat joining or leaving its capsule: written, never read.

### What this part leaves

No tree was removed. New: `.m15-s15` (28 MB; the head at `ee5eb547e` with `cd92c1b31`'s `a11y-fallback.css` laid over it, `dist/` and `dist-demo/`; its `node_modules` is a link into the 11.4.0 release tree), and small Vite caches named `s15*` under the worktree's `node_modules/.vite` and in `.m15-1140`. `.s13-tree` is laid at `cd92c1b31` with `rdist15b` and `dist-s13` built from it, and its `node_modules` link now points into the 11.4.0 release tree, which the merged source needs. The worktree's own `node_modules/@mkbabb` is a link there too, so **that release tree has to stay** while this branch is built.


## Part M: the one whole measure

Seat measure-15, claude-opus-5-6 (asserted from its own system identity), 2026-12-24 07:59 to 20:44 and 2026-12-28 22:52 to 2026-12-29 20:35 by this Mac's clock (`date`), with a stop from 19:28 to 20:07 on 29 December while its queue ran on. Item M of RULINGS-14's order. No commit of this part touches `src/`. Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`; the harness is `harness/m15m/`, the queue's log `logs/m15m/q.log`.

### M0. The build and the runs

- **The one build.** `42c321015` (its `src/` is `cd92c1b31`'s) over `.s13-tree`, 718 `src/` files equal to the commit after every build and plant (`pm/clean.py`), built once at 08:00 on 24 December. The resume of 28 December found it equal and built nothing again; the library in the pack is the same source. v11.4.0 (`380ec2b57`) is read beside it from `.m15-1140`, v11.2.2 from `.m11-1122`, both published tags.
- **11.4.1 is not merged.** It was tagged at 15:27 on 29 December (`c7432612c`) and published at 15:33, five days after S.1 and after most of this build's readings. Its `src/` equals `9898ed065`, whose dock rows part S took by hand (RU-456). A dry merge conflicts in `CHANGELOG.md`, `useDockRun.ts` and `release-10-1-2.spec.ts`, so merging it means another source and another build. The orchestrator's pickup order kept this head and asked for no new build. land-1200 brings the tag, and with it the Slider's fix.
- **Chromium** is Playwright's headless shell with the GPU and ANGLE flags (every launch logged "ANGLE Metal Renderer: Apple M5 Max"); the frame-cost cells ran on the GPU lane. **WebKit** is build 2287 under the machine-wide lock, headless and without blur; it is not Safari. 2311 where named.
- **The queue.** One heavy run of this seat at a time. The attempt of 24 December read every Chromium cell but the plants and stopped at 20:44; the resume kept all of it. One item was void for a sleep (a published spec file, 24 December) and was read again. The Mac did not sleep after 22:52 on 28 December. The guard's disk flag was up five times that the queue met (08:17 to 08:57 and 11:07 to 11:47 on 24 December; 03:13 to 03:53, 06:54 to 06:58 and 18:27 to 18:28 on 29 December), and each was waited out. **A sixth, from 14:35 to 15:18 on 29 December, was not**: this seat's sitting script asked the guard again every 20 s, about 128 refusals in a loop. No reading was taken or lost. `wkhold15m2.sh` waits for the flag instead and has run the lane since 20:13. The guard refused nothing for the kernel zone.
- **The WebKit lock** was the limit. Ten to fifteen runs of other seats waited for it all day. This seat read in sittings of 40 minutes, one lock each. Between 06:09 and 19:08 on 29 December a sitting ended every 70 to 190 minutes, so the waits ran from half an hour to two and a half. The Chromium lane went on while it had items. Two of its own faults cost time: 00:57 to 01:31, when one lane waited for the lock the other held, and 02:57 to 04:42, when four sittings gave the lock back with nothing read. Both are mended in `q15mm.py`.
- **Start loads** 3 to 36; a run that would start over 36 waits. Disk 26 to 47 GB free. No tree or build was added at the resume.
- **Three readers corrected on the way**, none changing `src/`:
  - Part S took `data-morphing` off a change of the seats. `judge13`, `ink10` and `read6` read only rows that carry it, so 62 seat changes in Chromium were read by their edges alone. `seatmark15m.py` marks those rows from the boxes and they were judged again: 262 windows, every verdict the same, and `ru208-nofresh`, which had stopped biting, bites again.
  - The strips' label check took "round ends" for "round" and refused honest frames; mended.
  - The owner shooter's edge figure for the dials was read in a fixed column (1.15); the captions now take the judged reading.

### M1. What was read, by the ready list's lines

A Chromium reading whose blur figure is over the bound is printed and judges nothing. WebKit's time clauses within two rows are printed (RU-196). A line is GREEN in an engine only where its plant bites there (M3). **GREEN†** means GREEN in Chromium, with WebKit's reading taken and its plant not read on this build (M8).

| line | Chromium | WebKit 2287 | verdict |
|---|---|---|---|
| The row (RU-434): the bare row, atlas's header with its lift, the README's cell, the bare row after the page has moved it | 0 of 1,120 tracks RED; 0 loop errors; the README cell's neighbours 0 px (its plant, the dock left in the flow, 33.33 px at 1440 and 45 at 390) | 0 of 1,120; 0 loop errors; 0 px (2311 too) | **GREEN** |
| ... printed on question 29: the bare row's neighbour | moves 33.33 px at 1440 and 45 at 390, where the page wraps; v11.4.0's moves 36 and 45 | the same | printed RED |
| The row under Reduce Motion (RU-472) | 752 tracks; the bare row, atlas's header and the README's cell 0 RED. 10 RED are atlas's header at 390 as a seat arrives or leaves (60 px, the page's own wrap) | the same, 11 RED | GREEN but for the wrap |
| atlas's header, a seat arriving folded | GREEN at 1440 and 390 | GREEN at both | **GREEN** |
| atlas's header, a seat leaving folded | 1440 GREEN; **390 one 60 px step**, the title unwrapping; v11.4.0's does the same | the same | RED at 390, the page's |
| atlas's rows in one plate (RU-435, RU-473) | glass and rows GREEN on every act at both widths; one shadow; 0 loop notices at load and at every act, five loads each on this build and on v11.4.0. **The Filters seat's own icon and word leaving at 390** step 2.0 to 3.2 px under the site's 75 ms animation (v11.4.0 12 to 21), and on one take of its return they go 0.7 px the wrong way. One reversal of the second row steps 3.33 px; a reversed act isn't this clause's (RU-434) | the same, 3.3 to 3.7 px; of the takes of the second row's way out, one starts with an 8.56 px step, over (a), and the rest are GREEN | GREEN but for the site's own seat; one WebKit take RED |
| gaggle's search bar (RU-469), with the letter's two steps | the focus goes in, Escape gives it back, 0 loop errors. 17 of 24 records GREEN. **7 RED**: words that ease 1.95 to 1.98 px (clause (d) counts under 2 px as held); capsule icons over (b), up to 5.4 px on a 15 ms row; one take's first move 8.2 px in a 4 ms row | RED on the same words (1.87 to 1.96 px) and on capsule icons by 0.5 px or less | **RED by the clause**, small |
| ... under Reduce Motion (new; part S had not read it) | **10 of 12 records RED.** On the six that open it or close it by Escape, the day's words or the bar's field **jump 10.15 px at 1440 and 8.94 at 390 in one frame**. On the four that close or fold it by a press outside, a capsule icon is over (b) by 0.3 to 3.3 px. The two opens from folded are GREEN | the same ten: 10.18 and 8.92; at 1440 one close also moves the seam 16 px in a frame | **RED** |
| ... its plants: the letter's steps not taken; the wrapper left inert | 210 and 147 px in one frame | the same | bite |
| G-10, gregg's dock under Reduce Motion, its branch out (RU-445) | 8 tracks GREEN: largest step 11.97 of 118 px, 4.30 of 45.7; the title 0 px | GREEN in 2287 and 2311: 14.58 of 118, 5.53 of 45.6; the title 0 px | **GREEN** |
| ... its branch in, printed for the letter | 6 of 8 RED: the glass 98 px the wrong way and 120 back at 1440, 36 and 42 at 390; the title 0 px | 5 of 8 RED: 114 and 143; 44 and 54 | printed |
| G-10's overlap and equal-t clauses | 16 of 16 within 1.02; no layer differs at equal t. **Four more takes: 1 of 8 over at +120 ms (1.085)** | static and live open at +120 ms 1.085, 14 of 16 within | printed: one plate only. Under Reduce Motion the seats now glide, and the word tab passing under the still pointer wears its hover for a frame or two (`g10shot`) |
| G-1, the waits by cause | hover 2,406 ms; controls 2,411 after a hover, 3,016 after a press; press 6,008; focus 2,405; `expand()` 6,006; a held menu holds after 72 s | the same; press 5,996 and controls press 2,995, one row under | GREEN (`s13-waits` bites in both); its older cells GREEN† |
| G-2 and G-4, the first row (RU-387, RU-441) | the glass moves at 85.4 to 89.1 ms against 91.0; the slowed plant 113.1 | 94, 98, 99 and 105 against 94.4, one fade at 26 against 20 | GREEN in Chromium; WebKit printed, as ruled |
| judge13's path and lane clauses | 262 windows, the retired and reversal lines apart 0 new; the lane clause read on marked rows (M0) | the same | GREEN |
| `p3-swap-xf-dark`, ten and ten (RU-442) | worst 33.7 ms, median about 29; the thirteenth's worst 32.6; none over 34 | - | GREEN |
| `p3-swap-xf-rm`'s landing (RU-443) | 0 outside the witness | `p3-swap-layers-rm`: two 3.8 px edges land 78 ms from the mark | printed |
| the swap's turn by path | 60 writes, all on path | 60, all on path | GREEN |
| G-3, the returning face | 12 of 12 | 12 of 12 | GREEN |
| G-4's rest with its destination | 0 off | 0 off | GREEN† |
| G-6 to G-9, G-12, G-13 | as the fourteenth's; the corner tokens now rest at 10 px (0 px off through every fold and open) | the same | GREEN† |
| G-11 (GPU lane) | at 4x, 160 of 160 trigger frames at 3 layouts or fewer; w-flow's two frames after force one in 20, the published landing's read. At 1x the first open reads 6 (4 on the fourteenth): the place read again, S.9's cure | - | GREEN on its 4x clause; 1x printed |
| G-15, the dark words | lowest current word 4.811 at rest, 4.614 pressed, every frame blurred | printed | GREEN |
| G-15, the edge (RU-437), natural place | lowest **4.38:1** (dials, dark, scale 1, right, hovered); 4.34 at 390; no side under 3:1 at scales 1, 2 and 3 | printed, no side under 3:1 | **GREEN**; question 23 is settled |
| ... at forced fractions of a pixel | at scale 1, 6 sides under 3:1 (lowest 2.30); scales 2 and 3 none | printed | printed: glass places the mark on whole pixels (S.4), so it doesn't stand there |
| ... the mark on its tab | 264 marks, 0 over half a pixel | 264, 0. `w-drawer`'s mark stands 0.33 to 0.67 px off its rest for its first two frames | GREEN |
| Format's edge (RU-440) | light 6.26 and 5.44 on the flat ground, dark 11.10 and 9.76 | - | light printed (its card is too plain to prove the blur) |
| the toggle's face | lowest 3.11 | 3.12 | GREEN; a site's own button keeps its ink in both |
| the control clock (RU-438) | every fill and edge leg 119.9 to 126.1 ms; hovers 119.5 to 123.4 | 121 to 124; one hover's colour 132 against 130 | GREEN |
| the button's held step | 1.126 to 1.138 against the hover (at least 1.1), reading the real press | the same reader | GREEN† |
| the press in a glide (RU-450) and under Reduce Motion (RU-444) | 22 takes, 0 RED; v11.2.2's 10 of 10 RED (49 to 57 px) | 22 takes, 0 RED; one other reader's take moved 0.56 px against 0.5 and was chosen | GREEN |
| the solid switch and the plate's level (RU-455) | GREEN on dials and nav, light and dark | the same | GREEN |
| the phone, 320 to 440 px with two capsule buttons | as before; four capsule buttons printed (RU-451) | the same | GREEN |
| w-ha | seats 0 to 0.03 px apart; its box 9 to 53 px narrower than v11.2.2's from 1,000 px up, the same at 390 | the same | GREEN |
| the long press, `dblpress`, `menupress`, `hold`, on 11.2.1's pages | every outcome as the fourteenth's; 0 of 24 second presses act on a hidden capsule button; 18 of 18 taps after a long press land on the capsule's button | the same: 0 of 24, 18 of 18, menus shown on 4 of 36. One held press on a menu button under Reduce Motion shows its menu where the fourteenth's did not (printed) | GREEN |
| the mix page (RU-395) | 66 of 66 drawn | 2311: 26 crash, v11.3.1's same 26; 2370: 66 of 66 drawn | GREEN |
| the unfold cell on Home Assistant's copy (ORCH line 5) | - | 0 loop errors in 12, but its control reads 0 in 6 too (6 of 6 on the fourteenth) | printed: it no longer witnesses anything |
| the browser unit files | 644 of 644, both engines together | | GREEN |
| types; names; no id in `src`; the README's defaults | 0 errors; 79; none; 11 of 11 | | GREEN |

**Units** (`logs/m15m/units*`, one clean tree each with its own `dist/`): this build 4 failed of 3,437, v11.4.0 2 of 3,497, the same two comment-ratio cases. The two this build adds are both `boot-graph`: the byte ceiling (571,017 B against 564,224, 6,793 over) and "the demo is newer than the source", which is this measure's own doing (plants had touched the tree's files). RU-447's four cases pass, and so do `dev-warnings` and `orphan-css-partial`. By the ready list the byte ceiling is **RED**: v11.4.0 passes its own.

### M2. The published tests (G-14) against v11.4.0

Each spec on the tip's clean tree in four projects, then each test that failed there on v11.4.0's tree, compared by first failing assertion (`logs/m15m/g14clause.txt`).

| spec | Chromium | WebKit |
|---|---|---|
| release-10-1-1 | 46 pass, 4 fail | 46, 4 |
| release-10-1-2 | 156 pass | 155, 1 (touch WebKit has no wheel) |
| release-10-1-3 | 130 pass | 126, 4 skipped |
| release-10-1-4 | 46 pass | 30, 16 skipped |
| release-10-1-5 | 210, 8 fail | 210, 8 |
| release-11-0-1 | 18 pass | 18 |
| release-11-0-2 | 82, 8 fail, 20 skipped | 78, 8, 24 skipped |
| ro-loop; dark-semantic-contrast | 8; 4 | 8; not in its config |
| the 11.1.1 config | 273, **1 fail**, 32 skipped | 246, 60 skipped |
| scroll-progress-rim | 1 fail | - |

43 tests fail. 31 fail on v11.4.0 by the same clause; 11 are touch-WebKit cells v11.4.0's record doesn't hold, ten of them the same tests that fail there in the other projects. **One counts**: `release-11-1-1.spec.ts:86`, "outside", in the phone project. Five rounds each, alternating: the tip fails 5 of 5 and v11.4.0 none. By RU-446 that is a fault, so the line is **RED**.

*The cause is shown, and it's the test's* (`logs/m15m/selout.txt`). The test closes a dock's Select by a tap at a fixed point, y = 300. A dock's trigger is now one button square, 44 px where it was 32, so the list stands at 72 to 302 px instead of 66 to 296 and the tap lands in its last 2 px. A tap at 60 or at 700 closes the list on both trees. The point has to move; no source line does. This seat changes no test.

The 32 film and fade timings that failed on the fourteenth in software drawing all pass with the GPU flags.

*Plants, Chromium and WebKit*: `s14-2615` 2 and 2 fail, `s14-o1` 4 and 4, `s14-1405` 4 and 4, `s15-rest` 1 and 1, `s15-halt` 0 and 1 (its fault was WebKit's alone).

### M3. The plants

Each is applied to the measure tree, built into one reused directory, read, reverted, and the tree checked equal to the tip.

**This pass's.**

| plant | what it puts back | Chromium | WebKit |
|---|---|---|---|
| `s15-stale` (S.9) | the stale place | bites: 40 px | bites: 43.09 px, 48 of 448 tracks |
| `s15-rmstep` (S.9) | Reduce Motion's step | bites: 66.67 px | bites: 66.67 at 1440, 56 on atlas's header at 390 |
| `s15-morphing` (S.9) | the mark on a seat change | bites: 432 px | bites: 24 of 350 tracks |
| `s15-seam` (S.9) | the capsule's seam uncarried | bites | bites: 6 of 276 tracks |
| `s15-place` (S.4) | the mark off whole pixels | bites: 2.89:1 | bites: 2.76:1 |
| `s15-inert` (S.6) | the inert seat reachable | bites, by the unit case | the unit has no engine of its own |
| `s15-rest`, `s15-halt` (S.1) | 11.4.1's rest read; the halt | M2 | M2 |
| `p15-slowx` (RU-441) | the exchange clock slowed by a third | bites: 113.1 ms against 91.2 | bites: 120 against 94.4 |
| `p15-hc3`, `p15-ringd` | hard cell 3; the run's reserve at 0 | neither bites | neither bites |
| `s13-race` with its other hunks (RU-448) | `dblpress` | bites: 8 of 24 | bites: 6 of 24 |
| `rex-8ae5c93d2` (RU-479) | the race rule out | bites: 10 menus of 36 against 4 | bites: 11 against 4 |

**The thirteenth's and fourteenth's.** All bite in both engines but where the pairing table (H.4) says otherwise: `s13-mark`, `s13-route`, `s13-relay`, `ru342-floor`, `ru342-dock`, `s13-edge`, `edge-oldsel`, `s13-segstrike`, `s13-clock`, `s13-cast`, `s13-waits`, `ru337-lane4`, `ru346-window`, `ru324-capinherit`, `ru324-circle`, `ru324-literal`, `ru324-cardpill`, `ru324-nomin2`, `ru339-xlate1`, `ru339-xlate2`, `ru422-nostale`, `s14-face`, `s14-capcorner`, `s14-mark`, `s14-lists`, `s14-long`, `s14-format`. `s13-callback` bites in Chromium (20 unfolds forced after the trigger, one frame at 4 layouts). `s13-heldpress` fails 4 of 4 in Chromium. `s14-ids` prints its line. `s13-region`, the plant for `release-10-1-5.spec.ts:683`, had been marked read on the fourteenth's files by a wrong name in the queue. Read again on this build at 20:22, it fails 4 of 4 in Chromium where the tip passes 4; WebKit's pair is not read. `s14-landing` was not read again; its case passes in the units. `s13-forced` bites by its unit. `s14-static` crashes 26 in 2311. `s14-toggle` bites on a site's own button in WebKit. `s14-darkstep` reads over 4.5 in WebKit, as RU-449 expects.

**The earlier passes', Chromium**, all read. 62 bite by the counter (`logs/m15m/bites.chromium.txt`) and these by hand: `ru140-out`, `ru190-platedock` (28 px against 104), `ru190-segpress` (1.004 against 1.039), `ru208-nofresh`, `ru211-floor` (a step of 46.6 % against 40), `ru214-2pct` (1.03 against 1.13), `ru224-even`, `ru238-onefr`, `ru239-stand`, `ru293-g4all`, `ru293-ru140all`, `s12-coarse`, `s12-noshed`, `s12-oneframe`. `g8-nohold` bites with `ru255-noportal`. These don't: `ru239-settle` and `ru260-arms`, whose clauses WebKit decides; `s12-tabclip`; and `s3-moresel`, which bit on the fourteenth and reads the tip's value here.

**The earlier passes', WebKit.** One of 78 was read: `ru190-segpress` bites (dials 1.008 against nav 1.039 in light, 1.010 against 1.049 in dark; the tip within 0.001). **The other 77 were not read** (M8). On the fourteenth build 70 of these 77 bit in WebKit.

**Lines printed as unwitnessed**: H.4's list stands, with `ringd` and hard cell 3 read again in both engines on this build. The unfold cell joins it.

### M4. The budget

| | code lines (`src/components/dock`) | the page that loads the dock, gzip 6 | public names |
|---|---|---|---|
| v11.1.0 | 4,741 (the bound) | 104,297 B (the bound) | 80 |
| v11.3.1 | 6,893 | 116,663 | 85 |
| v11.4.0 | 6,893 | 118,533 | 85 |
| v11.4.1 | 6,952 | not read | not read |
| the fourteenth, `ae083394b` | 6,667 | 113,023 | 80 |
| **this build, `42c321015`** | **6,719: 1,978 over, 233 under v11.4.1** | **113,325: 9,028 over, 5,208 under v11.4.0** | **79**, under 80 |

- The lines are 26 over the top of RULINGS-14's projection (6,693): 11.4.1's rows took 66 where 50 to 54 were estimated, and the four cures 15 (part S).
- By D, the bound is the published dock on the day he answers, which is now 11.4.1's 6,952. This build is under it.
- The names' plant, a README line documenting one more attribute, reads 80.
- The start-up bundle is 571,017 B against v11.4.0's ceiling of 564,224. 11.4.1 sets it at 565,248, still 5,769 under this build.

### M5. The strips and the owner's page

In the main checkout's `fold/`, not staged, 28 files named `*-15*`, composed at 18:44 on 29 December by `m15m/strips15mm.py`. Every Chromium frame carries its renderer (ANGLE Metal) and a blur figure under the bound; the composer refuses one that doesn't. Every label is checked against its cell's own ground, shape and side (RU-462). WebKit's say "headless WebKit without blur".

| question | strip |
|---|---|
| 10 | `strip-q10-warm-15`, the third step beside the second and 11.0.2's; `strip-q10-grid-15` |
| 21, 23 | `strip-q21-15`, `strip-q23-15`, and `strip-q23-beside-q21-15` |
| 24 | `strip-q24-15`, `strip-q23zpair-15`, and `strip-q24-beside-q23zpair-15` |
| 29 | `strip-q29-15`, `strip-q29-first-15` |
| 31 | `strip-q31-360-15`, `-390-`, `-430-`, `-440-`, both engines; `strip-cap4-15`, printed, not part of the question (RU-451) |
| 33, 19, 20 | `strip-q33-15`, `strip-q19-15`, `strip-q20-15`, both engines |
| buttons leaving a row | `strip-row184-15`, both engines, now with the glass's end closing |

- The action row in light is refused twice (its card is too plain to prove the blur); its places say so and give the edge's figures.
- In `strip-q29-first-15`, on the first frame of a fold, the glass touches the legend's last word: the row gives the space back at once while the glass eases closed. That is question 29's form, as today.
- In `strip-q10` "today's dock" is 11.0.2's, as in the fourteenth's, because that is what the question's 1.01 was read on.
- `OWNER-READ.md`, "Added 2026-12-29, after the fifteenth build was measured", carries this file's findings in his words and every question of RULINGS-14 with these strips. Not staged.

### M6. The pack

**`/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.cache/glass-ui-dock15.tgz`: 1,223,088 bytes**, 951 files, sha256 `5117d53e5bafe24e40d4720a8379576b443467bf5399916e8639576ec4468e00`, built from `42c321015`'s source. Its `package.json` says `@mkbabb/glass-ui` 11.4.0, the branch's version. It is for value.js's budget run.

### M7. The step-10 messages

A list, not sent: the build is NOT READY. RULINGS-14's final drafts with this build's figures (`m15m/drafts15m.py` makes each edit once or stops). What changed, each on a reading above: atlas's hover times, its `data-morphing` bullet (the mark now means what it means today), its rail, its plate of rows (the spring stays) and the notice; the 60 px wrap on a phone; Home Assistant's dock width; gregg's Reduce Motion figures; the sizes and the pack's name; and gaggle's two steps, with the jump under Reduce Motion named as glass's. Each cited line was read at its site's ref of 29 December (`logs/m15m/cited-1229.txt`), but the dashboards' under `svf/tool`, which aren't in the tree read, and the wedding tracker's. The refs are read again on the day they are sent.

#### atlas

*Read again at `be90b8da` (29 December). atlas's newer branch `u/r13-l-atlas` (`0727a5bb`) moves the lift two lines, to `ChartFrame.css:475-512`; re-read every line at the ref atlas takes the release on.*

Hi,

Here's what the dock redesign changes in the docks atlas mounts and what I found on your own layouts. It's part of glass 12.0.0, and it comes after 11.4.0, which brings the new corners for buttons, cards and hints.

- **Corners.** A dock now rests on the card's corner by default, open and folded, at any height: 10 px on 11.4.0's corners. Your docks already ask for `shape="rounded"` (`PlateDock.vue:441`, `PlateControls.vue:161`, `PlateReadingDock.vue:69`, `StickyScene.vue:211`, `EntityDetail.vue:988`, `Dock.vue:326` and `:368`, and the four in `DockPlate.vue`), so they take it as they are. Your recipes layer still sets each dock's corner from `--radius-dock` (`recipes/containers.css:45-47`), and that equals your `--radius-card` (both `--radius-surface`, `tokens/radius.css:28` and `:31`), so their corners don't change. In my last test the dock held its corner in every frame of a fold and an open; I'll read your docks with the counter-scaled corner in `recipes/containers.css:54-59` taken out and tell you whether it can go.
- **The dashboards.** 12.0.0 has no `shape="pill"` any more, and the dashboards ask for it on 18 docks in 13 files. None of them folds, so it's one attribute out of each: `HeroStage.vue:136`, `UpdateFrontMatter.vue:81`, `ReportBody.vue:239`, and under `svf/tool`, `ToolBody.vue:371`, `ChangesSection.vue:265` and `:301`, `ChecksSection.vue:234` and `:269`, `ToolDocks.vue:253`, `:280` and `:337`, `OverridesView.vue:159` and `:172`, `TableDock.vue:58`, `ChangeTable.vue:309`, `YearChart.vue:274`, `ToolMap.vue:789` and `YearDock.vue:166`. Your recipe sets the corner there too, but I haven't read those pages, so please look at one.
- **Buttons follow the dock's corner.** A button's corner is the dock's less its padding, never under the 6 px control corner, so with your 10 px docks and 4 px padding the buttons are 6 px: the value your `--dock-control-radius` and `--dock-layer-tab-radius` set (`recipes/containers.css:49-50`, and `DockPlate.vue:170`). They can go when you take the release. Selects and segmented controls set in a dock take the same corner.
- **The current button** carries a thin edge at 3:1 beside its fill, the form 11.3.1 gave the selected segment, so the current page reads without relying on colour. It fades in and out over 120 ms. A hover, a button whose menu is open and a switch whose icon shows its own state get none; a word button that switches on and off can pass `active` to carry it. Your recipe already takes the edge off a segmented control in a dock (`recipes/containers.css`, section 3), and that stays. Glass's edge would still show on PlateDock's Table button (`:467`) and on any seat with `aria-current`. Your own rule is that what sits in a dock draws no edge, so if you want none there either, `--dock-active-shadow: none` on `.glass-dock` in the same recipe takes it off everywhere. In dark that leaves a current button and a hovered one with the same fill, so your heavier stroke and 2 px rule would have to tell them apart.
- **Hovers** fade in over 120 ms instead of 200; in my last test they settled in 119 to 132 ms, and the current button's edge faded in and out over 120 to 126 ms on an icon button and on a tab, in both browsers I test.
- **How long a dock waits.** A dock a hover opened, like PlateDock outside a panel, folds 2.4 s after the pointer and focus leave it. A dock opened by a press, mounted open, or opened by your own `expand()` (`PlateDock.vue:139`, `useDockCollapse.ts:110`) keeps 6 s, and 3 s for the controls preset. In my last test those were 2.41 s, 6.0 s and 3.0 s, in both browsers I test.
- **Your figure headers as production has them.** In my last test nothing beside the dock moved in any frame at 1440 and at 390, light and dark, opened by hover or by a press and closed by a press outside, a pick or Escape, in both browsers I test. Please keep the lift that takes the open dock out of its row (`ChartFrame.css:473-510`, with `PlateDock.vue:641` and `StoryCard.vue:391`): a dock laid in a row still takes its open width there, as it does today, and your lift is what keeps the title and the legend still. One thing on a phone: at 390 px, when the Table button leaves the folded dock, your title unwraps and the header moves 60 px in one frame. It's the page's own line break, and your docks do the same today, so I left it. I tried having glass do the lifting and dropped it, because the icons jumped as the dock opened. The dock's guide now describes your way as the one to use.
- **`data-morphing` means what it does today.** It's on the dock for a fold or an open, with one empty value, and not for a change of the dock's buttons, so your lift and your plate's width rules need no change. The separate `"resize"` value you were expecting isn't coming. I read a folded figure dock on a copy of your header while its Table button arrived with the data: the glass glided and nothing jumped, at 1440 and at 390.
- **Your home rail as it folds and as its rows change.** The dock carries its own glass through a fold and through a change of its buttons, the resize morph your `useRailResize.ts` header waits for. In my last test, on the home rail at 900 and 1024 px, and on an open rail taking and losing a row, the glass folded and opened the same with your width and inset rides in or out. As a row came or went, it glided without `useRailResize` and jumped 46 to 59 px in one frame with it. So please delete all four in one commit with the bump: the width ride (`Dock.css:77-83`), the inset ride (`:46-49`), the home rail's ride (`:91-100`), and `useRailResize` with its rules (`:184-211`). Your `Dock.home.browser.spec.ts` "rail morph" cases are the check. Reading `--dock-expand-t` for paint stays fine; the size, scale, place and margin of the dock's own box and regions should be the dock's alone.
- **Your plate of rows** (`DockPlate.vue`). Each piece of glass now draws its own shadow and rims, and your rule on the root (`:177-180`) would draw them a second time on every page but the home. Please take that `box-shadow` out and set `--shadow-dock-override: var(--dock-paper-shadow)` on the same dock instead. The dock also glides a change of its own height now, which `DockPlate.vue:15` says it didn't at 11.3.1. Please keep your spring on the second row: in my last test the glass and the rows moved together with it, at 1440 and at 390, and in an earlier test without it the row arrived whole and its words jumped 49 px.
- **Shadows.** Every dock keeps its one shadow. A dock that sits in the page is flattened by `--shadow-dock-override: 0 0 0 transparent` on it, as your sheet dock does (`EntityDetail.vue:1895`); `none` would drop the dock's rims too. Your sentinel can set or clear it on a stuck dock. `data-glass="opaque"` on `<html>` turns the dock solid with every other surface.
- **The ends.** In a horizontal dock the padding at each end follows the padding at the sides: 8 px where the ends had 12. The cockpit preset your figure docks use goes from 6 px at each end to its 4 px sides. Wherever you set the inline padding yourself, your value stays.
- **On a touch tablet.** A dock with nothing in `#collapsed` rests open on a device that can't hover. Your home rail is that kind of dock from 768 to 1023 px; one `collapse()` once the rail binds rests it folded as today.
- **Button fills.** Hovered and current buttons are light steps of the dock's own text colour: 6.5 % on hover in light and 5 % in dark; the current button a little stronger in light and a hover's fill in dark, so every current word reads at AA's 4.5 to 1 on a warm dark page, pressed or not, where today's step left a few at 4.3 (in my last test 4.8 at rest and 4.6 pressed, the lowest, with the glass's blur). In dark its thin edge is what tells it from a hovered button. A press adds 2 %, more under Reduce Motion, where a press doesn't shrink the button. If you set `--dock-control-hover-bg` or `--dock-control-active-bg`, please set them on the dock itself, as `DockPlate.vue` does with its 7 %.
- **Icons.** An icon you haven't sized fills nine tenths of its button, about 40 px in your 2.75rem buttons. A size of your own stays, so PlateDock's More handle keeps its 18 px.
- **Your dials.** A dock trigger's word is drawn at full ink, so the colour in `PlateDial.vue:172-176` can go. Your own well and edge on the dials stay the way to draw them. `--scale-press-dock: 1` stays your opt-out from the press's squish.
- **Focus.** A figure dock you opened by keyboard, which then folded under a still pointer, opens again when the pointer moves inside it.
- **The controls preset** folds once it holds two or more controls. Folded it's a 52 px square, 16 px in from its corner.
- **Not in this release:** the paper option (your interim rule stays right), the scroll fold (your own scroll rule stays), and most of your dock rows of 21 December: rows in one plate as a form of glass's own, a focus moving the Tab stop, the run's toolbar named, the notice for a dock seated in another's run, and Safari's press between seats. So please keep `useRowStops`, and keep any filter you have for that ResizeObserver notice. My last test raised none, on five page loads each of the new build and of 11.4.0, but the dock can still raise one. One of them is in: a button you make inert now leaves the arrow keys' path.
- **Search.** The dock's search helper and its `#search` slot are deleted in the redesign. atlas calls neither.
- **The search bar and the control bar.** In glass, the order's "the search bar and control bar should be better" reaches the docks they're built from, through the changes above: the corners, a segmented control seated in a dock with its edge, the hover clock and the waits. The Command field took the 6 px control corner in 11.4.0. How the bar folds and what it holds stay yours; tell me if it needs a part glass doesn't have.
- **The theme toggle.** Your rail and phone bar now mount your own `DockThemePicker`, so glass's new toggle face doesn't reach them; nothing to change.

Thanks,
Mike

#### fourier

Hi,

Here's what the dock redesign, part of glass 12.0.0, lets fourier delete, what to keep, and how the docks will look.

- The scroll fold comes in a later release, so please keep folding the app dock on scroll in your own code for now.
- The three lines that set `--dock-trigger-min-height: var(--dock-control-size)` can go: `AppDock.vue:820` (`:817` on `f62g`), `StageDock.vue:130` and `AnimationControls.vue:540`. A trigger in a dock is at least one button square, so your trigger-width check should pass at 390.
- The `keepOpen()` and `release()` calls around your menus can go, in `AppDock.vue`, `UserSlugBar.vue` and `AnimationControls.vue`, with the `keep-dock-open` on your three Popovers. A menu, popover, dialog or sheet opened from a dock button holds the dock on its own.
- `StageDock.vue` can give way to the controls preset: one `ControlsDock` with `corner="top-end"` and `within="parent"`, passing `expand-on="press"` through, with the folded icon in `#collapsed` and Edit contour in `#persistent-end`. Its `fold` prop, the counted hold and the collapse after an outside press (lines 45 to 76) go. `EditorControlsDock` never folds, so it's best left a `GlassDock`.
- The `ScrollProgressRim` you teleport into the app dock can sit in the dock's `#rim` slot and follow the glass's outline in every frame.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your app dock asks for it (`AppDock.vue:610`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it. `AnimationControls.vue:395`'s `shape="card"` dock never folds (`:collapse="false"`, `:396`), so only its open corner changes.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your theme seat sets `aria-pressed` as an attribute rather than `active` (`DarkModeToggle.vue:36-46`), so it gets no edge, and neither does a button whose menu is open; in my last test both stayed bare in both browsers I test.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, or one your `expand()` calls open (`AppDock.vue:531`, `:578`), keeps 6 s.
- When the app dock's buttons change, its glass glides to its new width, and a fold or an open ends without a small step back. A row that just fits no longer scrolls, so your theme press moves the row 0 px at each width where it used to.
- On a phone the app dock's row keeps scrolling as today; the new carousel is for a row of buttons of one size with no divider in it.
- **The look.** In dark the glass is firmer (1.44 to 1 off a warm dark page instead of 1.01, the page still showing through) and blurs 11.2 px where light blurs 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark; the current one is a little stronger in light and takes a hover's fill in dark, so its words read at AA's 4.5 to 1, and its edge tells it from a hovered one. In the animation and editor docks an unsized icon fills nine tenths of its button; the stage dock's icons are half their button once it's the controls preset; the app dock keeps your 24 px.
- **The theme toggle.** Your theme seat is your own `DarkModeToggle.vue`, a `DockControl` that draws your morph, so glass's new toggle face doesn't reach it; nothing changes there.
- **Not in this release:** the overflow button you asked for (please keep your own measure), and a ceiling for menus over a live stage.

Thanks,
Mike

#### Home Assistant

*Only if the owner takes the mark's right-to-left branch out (question 26's B), add: "**Right-to-left languages.** The current-page mark's right-to-left branch goes. Your dock takes its direction from each user's language, so please set `dir="ltr"` on `nav.shell-nav` in `shell_dock.ts`'s render, one line."*

Hi,

Several changes in the dock redesign touch the Home Assistant dock, a few of your lines can go, and one thing you asked for isn't in it. It's part of glass 12.0.0.

- **Your dock's shape.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Yours asks for it (`shell_dock.ts:303` on `design/real-card`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The current tab** carries a thin edge at 3:1 beside its fill, so it reads without relying on colour; a hover has none, and the edge and a hover each fade over 120 ms. `--dock-active-shadow: none` on `.shell-dock` takes the edge off.
- **The selected fill around a short word.** The fill now takes the tab's exact width rather than whole pixels. In my last test, read by the boxes of the icon and the word, it sat within half a pixel on every tab (Rooms and Media included, where the last build left 1.1 and 0.6 px), also with the dock scaled, with the current tab held pressed and with the dock blooming in, in both browsers I test. Read on the ink, the rest is the space inside your icon's drawing and the word's spacing.
- **Icons and words.** Your worded tabs keep the 4 px between icon and word. A tab sizes its direct `svg` at one and a half times the word; your kit's unlayered icon base in `tiles/css/marks.css` still wins unless `.shell-dock .dock-tab-button > .glyph` takes `1.5em`.
- **The icon buttons.** Your rules in `tiles/css/tabs.css` read `--dock-icon-glyph`, nine tenths of the button in the redesign, so those icons grow from 20 px to about 36 in a 40 px button. `--dock-icon-glyph-ratio: 0.5` on `.shell-dock` keeps today's size.
- **The capsule** with your faces and gear parts from the dock as it opens and merges back as it folds, hidden while folded. It moves as two plates with nothing scaled, and each plate now draws its own shadow instead of one shadow around the whole dock: in my last test, inside a shadow root like yours, no pale strip showed beside the glass at any phone width. If you draw a shadow on `.glass-dock` yourself, please move it to `--shadow-dock-override` on the dock. On a tablet, a tap on a capsule button just after a long press opened the dock lands on that button, as it has since 11.2.1; the last build lost that, and in my last test it held again in both browsers I test. People holding the fold while its sheet is open keeps working.
- **Inside your shadow root**, focus on a capsule button goes to the folded face as the dock folds, and a press on a dock button inside the shadow root folds nothing.
- **On a phone** your row needs nothing: under 600 px the five page tabs stand whole (`shell_dock.ts:14-17`). If a row of tabs of one size ever scrolls, it shows whole tabs only, an odd number, the current one in the middle, flush at either end. In my last test, on a copy of your dock, the dock's box at 390 px matched 11.2.2's, and at 1000 px and wider it was its tabs and 8 px ends, 9 to 53 px narrower than 11.2.2's, which widens the current tab; `dock_fit.ts` should need no change.
- **Your worded row from 1104 to 1216 px** keeps scrolling as today, with the word at its edge cut. Your glyph dock below 1232 px stays the way out.
- **Tab height.** On a desktop, worded tabs grow to the button height, 40 px, where they measure 38 today.
- **Lines that can go:** `--dock-open-pitches` and `--dock-open-seat` in `tiles/css/tabs.css`, the trigger rule in `styles/scale.css`, `--dock-search-field-gap` in the same file (`:155`; only the dock's deleted search read it), and the `data-dock-glyph` attribute in `tiles/dock_parts.ts`.
- **Your `@source` list.** The redesign removes or renames some of the dock's dist chunks; I'll send the list from the release's own build against the one you pin.
- **Folding.** Your dock keeps a hold on glass's fold for as long as it's mounted and folds itself (`tiles/dock_fold.ts`), so glass's new waits don't reach it. Your `IDLE = 6000` (`dock_fold.ts:76-79`) copies glass's old single wait; glass now waits 2.4 s after a hover and 6 s otherwise, if you'd like the house to match. Folding only on scroll and idle isn't in this release.
- **Still to come:** an avatar stack for the faces, the overflow menu, and one base size in px, which I plan for 12.0.0 as well.

In dark the glass is firmer, so the dock stands off a busy page more and still shows it through, and it blurs 11.2 px against 16. In dark the current tab takes a hovered tab's fill, so its word reads at AA's 4.5 to 1, and its thin edge tells the two apart.

Thanks,
Mike

#### speedtest

Hi,

Not much changes for speedtest in the dock redesign, part of glass 12.0.0, but a few things are worth a look in both themes.

- **From 11.0.1.** Moving also brings the docks of 11.0.2 to 11.4. Yours never fold, so the main change is that in dark a hovered, pressed or selected button is drawn lighter than the glass.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your app dock asks for it (`Dock.vue:259`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The fills.** Hovered, current and pressed fills are steps of the dock's text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1), and the current button also carries a thin edge at 3:1; your settings button gets none while its menu is open. Hovers fade in over 120 ms. Inside a dock glass no longer reads `--dock-control-safe-inset`, so `design/tokens.css:996` and `SurveyResultDock.vue:244` can go.
- **Icons.** Back, Stop and Retake fill nine tenths of their button, nearly twice today's size. `--dock-icon-glyph-ratio: 0.5` on `.dock-signature .glass-dock` keeps today's sizes. A tab sizes its direct `svg` at one and a half times the word, so your `.dock-glyph` rule can go from the tabs.
- **The plate.** `design/register.css` sets the glass's veil itself, so yours keeps `--material-bg-dock`; I'll read whether the dark blur's drop to 11.2 px reaches it on your composition.
- **The theme toggle** in your settings panel gets a warm sun and a cool crescent; `--toggle-tone` on an ancestor sets one colour for both.

`--dock-scale` keeps working. `DockBackgroundToggle` is deleted, which you'd already dropped.

Thanks,
Mike

#### gregg

Hi,

A few deletions open up in gregg with the dock redesign, part of glass 12.0.0, and three things you asked for didn't make it.

- **Reduce Motion.** Under Reduce Motion the dock's glass now eases to its new width on the dock's own short clock while the two faces cross-fade in place, which is what your reduce branch in `dockFold.ts` does. With both running, in my last test the title beside the dock held still, but the glass itself went the wrong way and jumped back: 98 px and then 120 in single frames at desktop width, and 36 and 42 px at 390. Your comment at `dockFold.ts:32-37` says to delete the branch once glass keeps the fade and the ease, so please delete `onFlip`'s reduce half (`dockFold.ts:334-420`) in the commit that takes the release. If it stays, 12.0.0 will look worse there than 11.3.1 does.
- **A dock in its row.** Please keep the room your grid holds for the open dock (`--dock-seat` in `Figure.vue`, measured by `readSeat`). A dock beside other things still takes its open width in the row, and that room is what keeps your title still as it opens. In my last test, with your reduce branch out, the title moved 0 px at 1440 and at 390 and the glass eased the whole way, in both browsers I test.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your three docks ask for it (`PageDock.vue:540`, `Figure.vue:1297`, `HeroPlate.vue:1217`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The gliding mark stays**, painted in the dock's current fill, and the current button carries a thin edge at 3:1 beside it. Hovers fade in over 120 ms.
- **The fills.** You set `--dock-fg-on-aurora` on `.glass-dock`, so hovered, current and pressed fills follow your ink: 6.5 % on hover in light and 5 % in dark, and the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1, with its edge telling it from a hover. Your own current fill (`style.css:513-523`, 9 % in light and 24 % in dark) still wins over glass's while it's there, so that dark step doesn't reach your docks yet. Its comment says to delete it once the library's active fill steps off the plate in both schemes, which it now does, so it can go with the bump. Words in a dock stay at full ink whether or not their button is current; that's my answer to your note about the muted labels.
- **The touch reset.** Could you remove the `(hover: none)` rule in `style.css` that clears a hovered dock button's background? Under a finger a pressed button also counts as hovered, so while it stays gregg's buttons show no press on touch.
- **PageDock's row.** A `role="group"` child of the row is a frame whose buttons are the snap targets, so your `scroll-snap-align` rules can go, and `--dock-open-seat: max-content` no longer does anything.
- **Tabs** grow to the button height, 40 px on desktop and 44 on touch, and a worded tab with an icon is 4 px wider.
- **Icons.** An unsized icon fills nine tenths of its button, including the theme's sun and moon through `.page-dock__glyph`.
- **The ends.** With your 4 px block and 6 px inline padding, the ends rest at 6 px. Set the inline padding to 4 px if you want the ends to match the sides.
- **The folded face** is as wide as its words and never narrower than it is tall, so in `style.css:1097-1108` the `aspect-ratio` and `inline-size` lines can go.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened keeps 6 s.
- **Not built:** a compact density option (`--dock-padding-block: 0.25rem` on a dock gives it), trailing always-shown buttons that give way on a narrow screen, and a dock that doesn't fold on a press outside it.

Thanks,
Mike

#### value.js

Hi,

Nine notes for value.js on the dock redesign, part of glass 12.0.0: colour, corners, the width jumps from your four-site study, folding, the crossfade in your top dock, the glass, the overflow menu, tooltips and bytes.

- **Colour.** Inside a dock, hovered, current and pressed fills follow your `--dock-fg-on-aurora`: 6.5 % on hover in light and 5 % in dark, the current one a little stronger in light and a hover's fill in dark so its words read at AA's 4.5 to 1, 2 % for a press and a stronger step under Reduce Motion. The current button also carries a thin edge at 3:1, which in dark is what tells it from a hovered one, and a hover and the edge each fade over 120 ms. A `DockControl` outside any dock keeps today's fills.
- **Corners.** A dock now rests on the card's corner, and `shape="pill"` is gone in 12.0.0. Its buttons follow that corner as rounded squares; your view select (`DockViewSelect`) becomes a rounded rectangle on the same corner. Docks with the default padding get 8 px shorter along their row.
- **The width jumps.** When a dock's buttons change, its glass glides to the new width at all four sites. A dock that floats over the page changes nothing in the layout while it glides. Your top dock, centred alone in its band, keeps growing on both sides: in my last test a copy of it folded 78 px a side with nothing beside it moving. A dock that sits beside other things in a row still pushes them as it opens; to keep them still, position the dock absolutely in a holder the size of its folded box, against the edge it grows from.
- **Folding.** Your top dock mounts open on a desk (`Dock.vue:303`) and keeps 6 s after mount, as now; a dock a hover opened folds 2.4 s after the pointer leaves.
- **The crossfade in your top dock.** Inside a dock, `DockCrossfade` no longer reserves or measures. The `reserve="inline"` and `:key="kept"` in `ActionBarLayer.vue` can both go.
- **The glass in dark** is firmer, about 43 % card colour where 11.1.0's is 18 %, and blurs 11.2 px against 16. `--glass-level-dock: 0.1` beside the `--glass-level: 0.1` in your more-contrast block keeps your docks there.
- **The overflow menu** isn't in this release, so the priority measure in `ActionBarLayer.vue` stays.
- **Tooltips.** The tooltip work comes later, so fourier's workaround and keyframes' `useDockTip` stay.
- **First-load size.** In my last test our page of the dock parts you use and their menus loaded 113,325 bytes compressed: 9,028 more than on 11.1.0, and 5,208 fewer than on 11.4.0. A packed build of that test is ready (`glass-ui-dock15.tgz`) if you'd like to run it on daraksha's heaviest page, each route against its cap (125 KB, and 130 for Scripture) and the total against 490 KB; I'll send the release build's figure when it ships.

Thanks,
Mike

#### daraksha (through value.js)

*If the owner takes question 26's crossfade row (RU-424), add to the `DockOutlet` bullet: "Keep any `DockCrossfade` or `DockLayerGroup` in the dock itself rather than in an outlet: through `DockOutlet` it would swap its faces in one frame."*

Hi,

Could you pass these along to daraksha?

- **From 11.1.4.** The dock redesign is part of glass 12.0.0. Moving to it also brings the docks of 11.2 to 11.4, whose notes cover them; the redesign keeps the gliding mark, the progress rim and the folded face of always-shown buttons.
- **Corners.** A dock now rests on the card's corner by default, open and folded. daraksha's site dock asks for no shape, so its round ends become the 10 px corner 11.4.0 brought, and its buttons follow as rounded squares. The round option is gone in 12.0.0; `--radius-dock: 999px` on the dock keeps round ends.
- **The theme button, and question 6 of my earlier letter.** There's now a third route beside your own split and the corner dock: `#capsule`, a slot whose buttons part from the dock's end as it opens and merge back as it folds. A capsule is hidden while the dock is folded, where daraksha's theme button shows at rest. If that suits you, `#capsule` could replace your own button, the neck and `follow()` now; if not, keep your split for now. I plan a joined button of glass's own for 12.0.0 too, and I'll write once it's in.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your `.pages` ring (`SiteDock.vue:520-530`) sets the same token, so it replaces glass's edge on the pages; keep it, or drop it for glass's 1 px edge. `HeadDock.vue:199` keeps the reader's dock bare. A dock a hover opened folds 2.4 s after the pointer leaves.
- **Width and frames.** When the site dock's buttons change, its glass glides (298 to 348 px today), and an insertion elsewhere on the page no longer restyles the dock.
- **The ends.** Your site dock's sides are 6 px, so on a desk its ends go from 12 to 6 px; `--dock-padding-inline: 0.75rem` on the desk dock keeps today's ends if the Portraits' wide control needs the room.
- **Glyphs.** Your icons sit in `.seat`, so `--site-glyph-fill` still sizes them. Until the controls dock moves to the preset, `.seat-glyph` reads `--dock-icon-glyph`, nine tenths of the button where 11.1.4's is half.
- The two `--glass-veil-dock: var(--glass-veil-base)` lines in `SiteDock.vue` and `ControlsSeat.vue` equal the default and can go. Adding `--glass-level: var(--glass-level-dock)` beside the neck's `--glass-veil-tier` keeps the neck reading with the two plates in dark.
- The controls dock can become the controls preset (`dockHold.ts` can go), and the reader's Focus, Verses and Page can be one `SegmentedTabs`.
- The `Teleport`s that put page buttons into the site dock (`NameDock.vue:93`, `ColourPage.vue:235`, `MotionPage.vue:154` and `:164`) can become `DockOutlet`. It names the dock by its `id` in `to` and the part in `region`, so the dock's parts need no ids of their own and appear when an outlet asks for them, and it gives its buttons the dock's context, which a `Teleport` doesn't carry.
- On daraksha's near-black ground the firmer glass stands 1.08 to 1 off the page (today's 1.02); in light 1.31 (today's 1.21). On the site dock, in dark, the current button takes a hovered button's fill, so its word reads at AA's 4.5 to 1, and its edge (your ring on the pages) tells the two apart; the reader's dock keeps its own fill (`HeadDock.vue:197`).
- **Size.** On my last test page the dock is 9,028 bytes over 11.1.0's and 5,208 under 11.4.0's. Before the release I'll build daraksha's heaviest page on it with the deletions it allows and read each route against its cap, or tell you if the site has to stay on 11.1.4 for now.

Thanks,
Mike

#### slides

Hi,

There's one visual change for slides in the dock redesign, part of glass 12.0.0, and a few smaller ones. slides is on 10.1, so the move also brings the changes of 11.0 to 11.4, which their notes cover.

In dark the dock's glass is firmer, about 43 % card colour where 11.1.0's is 18 %, and hides more of the slide while still showing it through; it blurs 11.2 px against 16. That includes the deck dock on a dark slide in a light deck. Light takes one more step of ink, which reaches the frosted plate `decks/parkway-lab/theme.css` gives a light deck dock.

The dock now rests on the card's corner rather than round ends, and its buttons follow that corner as rounded squares. Button fills are steps of the dock's own text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark), and the current button carries a thin edge as well, which in dark is what tells it from a hovered one; the settings button gets none while its menu is open. The theme toggle gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour for both. Icons are nine tenths of each button: about 32 px in your 2.25rem buttons on a desktop, and on a phone your 23 px rule in `DeckView.vue` still sets them.

Would you mind opening a deck in dark mode once the release is out? A quick look would settle it.

Thanks,
Mike

#### keyframes

Hi,

Here's what the dock redesign, part of glass 12.0.0, changes for keyframes.

- The dock no longer exposes `graspHeld`. One of your tests reads it (`test/demo/app/dock-context-slot-resolution.test.ts`). Please delete its two assertions, lines 120 and 125, and the clause about `graspHeld` in the comment at 114 to 116. The `isHeld` assertion under each one stays, and `seen.held` above still covers the grasp.
- **Play under the pointer.** In my last test Play moved 0 px as the transport opened and folded. Your transport sits alone in its row, so it keeps growing on both sides as today (97 px a side on my copy), and nothing beside it moves. ChromeDock, centred in its fixed bar, keeps growing on both sides too.
- **On a phone** the transport rests open, since it has nothing in `#collapsed`, so a tap on Play plays.
- The `keepOpen()` and `release()` calls around the scene and channel Selects can go, and MbabbMenu's hold can shrink to the moment between its menu closing and a dialog opening. The RibbonBar stays a `GlassDock` with `:collapse="false"`.
- **Corners.** A dock now rests on the card's corner by default, and its buttons follow it as rounded squares; the scene select becomes a rounded rectangle on the same corner. Your critical CSS sets `--radius-card: 1rem` outside any layer (`scripts/build/vite/critical-css.ts:47`), so your docks keep 16 px, and their buttons 8 px, until that line goes.
- **The look.** In dark the glass is firmer and blurs 11.2 px against 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; the current button carries a thin edge beside its fill, and in dark, where its fill is a hovered button's, the edge tells them apart. The docks are 8 px shorter along their row. The Apply CSS tab grows to 40 px on desktop and 44 on touch.
- **Folding.** ChromeDock, opened by a hover, folds 2.4 s after the pointer leaves; a dock opened by a press or by your `expand()` calls (`ChromeDock.vue:387`, `:403`, `:421`; `TransportDock.vue:311`) keeps 6 s.
- When ChromeDock's buttons change, its glass glides, and a fold or an open ends without a step back.
- **Focus.** A dock you opened by keyboard that folded under a still pointer opens again when the pointer moves inside it.
- ChromeDock's unsized icons and the scene list's icons grow to nearly twice today's size; TransportDock's Play and the RibbonBar's icons keep their size classes.
- The theme toggle in ChromeDock gets a warm sun and a cool crescent, at a step that reads against the dock's glass; nothing to change on your side.
- /cube's open dock at 390 still waits on the button that splits off, which I plan for 12.0.0 too; I'll write once it's in. ChromeDock's row has dividers and a worded trigger, so on a phone it keeps scrolling as today. Please keep `useDockTip` until the tooltip work.

Thanks,
Mike

#### gaggle, the report and site line (`site-r-w6`)

*The search bullet carries the cell's two steps. The cell's glass is inside the clause but for the rows M1 lists, so the ruling on them comes before this one is sent.*

Hi,

A few changes reach gaggle's report and site docks in the dock redesign, part of glass 12.0.0, and a few of your lines can go or need a look. I'm writing about the line on glass 11.2.2; tell me if another line takes the release first.

- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your three docks ask for it (`shell/Dock.vue:127`, `report/page/PageDock.vue:172`, `report/page/dock/DockMain.vue:124`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **Your report docks' own fills.** `report/styles/dock.css:38-40` sets `--dock-control-active-bg: var(--plate-press)` on the dock itself, and `report/page/ViewBar.vue:82` sets `var(--paper)`, so those docks keep your current fills. Glass's fainter dark step for the current button, and its AA reading, don't reach them: keep your lines and check the current word's contrast in dark on your side, or delete them to take glass's step.
- **The crossfade in the report dock.** Inside a dock `DockCrossfade` no longer reserves or measures, so the `reserve="inline"` on your faces (`DockMain.vue:146`) can go.
- **Your capsule** (`DockMain.vue:169`) still parts from the dock as it opens and merges back as it folds. A second press just after the press that opened the dock no longer lands on a capsule button that hasn't appeared yet (none of 24 in my last test, in both browsers I test). A tap on a capsule button just after a long press opened the dock still lands on that button, as since 11.2.1.
- **Your shadow.** Each of the dock's two plates now draws its own shadow. You draw yours on the root (`report/styles/dock.css:101-113`), which would be a second one around the whole pair, and in my last test on another site that form brought a pale strip of page back beside the glass. Please move both values to `--shadow-dock-override` on `.r-dock-seat .r-dock.glass-dock`: `var(--elev)`, and in light the folded dock's ring and deeper shadow. `rw13dock.test.ts:86-87` checks the rule on the root, so it changes too.
- **Your hand-over between the two faces.** The rules that time the faces on `--dock-morph-t` (`report/styles/dock.css:60-87`) do nothing any more, because glass now writes each face's opacity itself, and they can go with the test that reads them (`rw13d.test.ts:33-34`). Please look at one opening: your rule was that no two dates stand at once, and glass's cross-fade is its own.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; where you don't set your own, the current one is a little stronger in light and a hover's fill in dark, with a thin edge beside it that tells the two apart.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- **Folding.** Your site dock mounts open and keeps 6 s after mount, as do the docks your `expand()` calls open; a dock a hover opened folds 2.4 s after the pointer leaves. The hold `shell/Dock.vue` takes while a dock menu is open can go; the top-of-page and Find holds are yours and stay.
- **The theme.** Glass's toggle in the site dock (`shell/Dock.vue:222`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather. The report dock's theme is your own button wearing glass's class (`ThemeButton.vue:17`). The toggle's new colours apply only to glass's own toggle, so your Lucide sun and moon keep their ink, and the class still sizes them as it does today.
- In dark the glass is firmer and blurs 11.2 px.
- **Your search.** The dock's `#search` slot is gone, and your report dock fills it (`report/page/dock/DockMain.vue:159`, fed from `report/page/PageDock.vue:165`), so without a change the search bar would vanish from the dock. This one is a small rewrite, not one line. I've built it on a copy of your dock:
  - `DockSearch.vue` becomes one more face of the `DockCrossfade` your dock already has (`DockMain.vue:146`), and the crossfade carries the change both ways.
  - That crossfade sits inside the wrapper you fade out and make inert while the search is up (`:145`), so `:inert`, `:aria-hidden` and the two `fadeRun` calls (`PageDock.vue:82`, `:92`) come off it, or the bar would be invisible and take no focus. The slot's own `Transition` goes too.
  - Mount the bar before its first opening rather than with the lazy import, or the day's title re-centres in one frame (about 210 px on a desktop and 147 on a phone).
  - Keep the theme button in the capsule while the search is up. When it leaves, the capsule changes length in the middle of the opening.
  - Your capsule button that turns into a close, the page's hold on the dock and Escape stay as they are.
  - Under Reduce Motion the words beside the bar still move about 10 px in one frame as it opens and closes. That one is glass's.
  - The slot's rules (`report/styles/dock.css:306-326`) move to that face, and five test lines change: `rw10dock.test.ts:111`, `:120` and `:123`, and `rw13dock.test.ts:94-95`.

Thanks,
Mike

#### gaggle, the dashboard line (`tranche-c`)

Hi,

If the dashboard line on glass 11.0.0 takes the dock redesign, part of glass 12.0.0, here's what changes for it, and one line can go.

- **From 11.0.0.** Moving also brings the docks of 11.1 to 11.4, whose notes cover them.
- **Corners.** A dock now rests on a 10 px corner by default, and `--radius-dock` is what sets it. Your dashboard dock already sets `--radius-dock: 28px` (`App.vue:172`), so it keeps its 28 px, and its buttons follow it across the dock's padding at 20 px. `--dock-cap-cut: var(--radius-dock)` (`:175`) does nothing any more, since a scrolled end is no longer cut, and can go.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms, and the current one carries a thin edge beside its fill. Your dock sets its own current fill (`App.vue:169`, `var(--dock-active)`), so glass's fainter dark step for it, and its AA reading, don't reach your dock: keep the line and check the current word's contrast in dark on your side, or delete it to take glass's step.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- The theme toggle (`App.vue:152`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather.
- In dark the glass is firmer and blurs 11.2 px.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, mounted open or opened by your own `expand()` keeps 6 s.

Thanks,
Mike

#### the invitation (through its desk)

Hi,

Here's what the dock redesign, part of glass 12.0.0, does for the invitation's dock.

- **Your shape.** Today Home comes first, then a divider and your reel of cards with `run="plain"`, with day and night and the song in `#capsule` and your own folded face (`SiteDock.vue` on `gallery-paper-1219`). That is all four sections I asked for, and the folded dock shows your own card alone.
- **On a phone glass's row can be your carousel, at a cost I'm still deciding.** Glass's row holds buttons of one size with no divider inside it, so it can't take your divider. Home can sit in the row as one more card and the divider goes, or Home and the divider sit in the always-shown part and the folded dock then shows them beside your card. I'm deciding whether the folded dock should show a site's own folded face alone, which would keep both; until then your own reel keeps all four sections. With your buttons all one size and without `run="plain"`, glass shows an odd number of whole cards with the current one in the middle, resting flush at either end. In my last test, with two capsule buttons and 44 px cards, three whole cards showed at 390 to 440 px, two at 360 and one at 320, none cut, and the open dock at least 8 px from the screen's sides.
- **Two things an earlier test showed wrong are fixed.** Each piece of glass now draws its own shadow, so no pale strip of page shows between the glass and the shadow: in my last test the page beyond the shadow matched the page itself at every width from 320 to 440 px, light and dark. And a dock that starts folded shows its current card once it opens, by a hover, a press or the keyboard.
- **Day and night after a long press.** On a phone, a tap on day and night just after a long press opened the dock lands on that button, as 11.2.1 fixed. The last build lost that; in my last test it held again, nine taps of nine, in both browsers I test.
- **Your shadow.** You draw `box-shadow: var(--dock-shade)` on `.glass-dock` (`styles.css:2879` on `gallery-paper-1219`, `:2932` on `notes-1223`). With the dock's shadow on its two plates, yours on the root is a second shadow around the whole pair, and in my last test it brought the pale strip back. Please move it to `--shadow-dock-override: var(--dock-shade)` on the dock with the bump; the plates read it.
- **Its corner.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Yours asks for it (`SiteDock.vue:783`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **Your seats** draw their own corner, fill and transition (`styles.css:2965-2973`) and your own current edge (`.home-seat::before`, `:3096-3104`), so glass's new current edge and its 120 ms hover clock don't reach them; both stay yours. Your card, sky and song glyphs are your own markup inside each button, so glass sizes none of them. Home and your linked cards stay links.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves, and one that starts open or that your code opens keeps 6 s. Your own `IDLE` of 6 s (`SiteDock.vue:344-346`) copies glass's old single wait; your hold at mount and the song's links hold stay yours.
- **The capsule** still parts from the dock as it opens and merges as it folds, hidden while folded, as two plates with nothing scaled. A `border-radius` on `.glass-dock` doesn't reach the plates of a dock with a capsule: in my last test, with your 999px on the root, each plate rested on its shape's corner at 1440 and 390, in both browsers I test.
- **The theme toggle** no longer folds the open dock (from 11.2.2), so the turn's hold can go.
- **Under Reduce Motion** a press shows a stronger fill, and the row eases to its page over about 125 ms.
- **Size.** On my last test page the dock loads about 5.2 KB less than 11.4.0's, compressed. I'll send the figure on your own build against your cap before the release.

Thanks,
Mike

#### the wedding tracker (through its desk)

*If RU-469's cell puts the slot back, the first bullet is rewritten: `useDockSearch` still goes and `#search` stays.*

Hi,

Here's what the dock redesign changes for the tracker, and one thing it takes away that the tracker uses. It's part of glass 12.0.0. Your live site keeps working as it is, since its glass is built in; this matters when you next rebuild on the new release.

- **The dock's search goes.** The redesign deletes `useDockSearch` and the `#search` slot. Your own sweep found the slot's height jumping in one frame, the dock staying open after `disarmSearch()`, and a helper that asks for a `dockState` no app can give. The matcher 11.3.0 sharpened for you stays, exported as `fuzzyMatch(pattern, text)`. A `DockTrigger` that opens a `CommandDialog` beside the dock, fed your 265 things and ranked by `Command`'s matcher or by `fuzzyMatch` with `ignore-filter`, takes the slot's place, and your `grid-template-rows: 0fr` wrapper and the forwarded `expand`, `keepOpen` and `release` can go with it.
- **Words cut at the row's edge.** With words on every button the row still scrolls below about 1100 px and cuts the last word at its edge; your icon buttons below 1120 px stay the way out.
- **Corners and fills.** The dock rests on the card's corner rather than round ends, its buttons follow that corner, and the current page carries a thin edge beside its fill.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves.
- There's no widened current tab any more, so nothing changes width when the current page changes.

Thanks,
Mike

### M8. What was not read, and what goes on

Not read:
- *77 of the earlier passes' plants in WebKit*, each with its tip side, and `s13-region`'s pair. All are read in Chromium. At 20:35 eight other runs stood ahead, and every reading on the size and on S.4 to S.9 was in, so the measure closed. The queue is left ready to go on: its 156 items are in `harness/m15m/q/run1/`, the ones ready-list lines rest on first; take `STOP` away and run `m15m/wkhold15m2.sh m15m/q/run1 40` (about 2 h 20 of the lock). By name: `ru239-settle`, `ru260-arms`, `g8-nohold+ru255-noportal`, `g6-flow`, `g8-trigger`, `ru224-even`, `ru222-nohold`, `ru293-g4all`, `g15-onestep`, `ru214-2pct`, `ru190-snap`, `ru208-nofresh`, `ru209-nohold`, `g1-linger`, `g1-presshold`, `g1-lift`, `g1-afterseat`, `g10-rm`, `g2-lane`, `g3-hold`, `g7-provide`, `g8-hold`, `g8-exempt`, `g9-scope`, `g9-three`, `s3-moresel`, `dark`, `s3-nodark`, `s4-toggle08`, `ru190-platedock`, `ru238-onefr`, `s12-oneframe`, `ru210-nodip`, `ru275-late`, `s6-words`, `s6-nogate`, `g13-tabsvg`, `iconword`, `facerule`, `g13-shown`, `ru198-tab0`, `dwell-half`, `ind-flush`, `g8-nohold`, `g2-clock`, `g4-ghost`, `fill1`, `ru140-out`, `s5-tab38`, `s5-trigrun`, `s5-ctlglyph`, `g15-baked`, `xf-outguard`, `mark`, `g4-openseat`, `ru127-hold`, `g4-snap2`, `g2-touch`, `g2-rim`, `g2-facehalf`, `g2-nocut`, `ru195-contains`, `films-held`, `ru211-floor`, `ru239-stand`, `ru255-noportal`, `ru257-margin`, `ru291-lf14`, `ru293-ru140all`, `ru297-second`, `ru297-capscale`, `s12-coarse`, `s12-noshed`, `s12-heldall`, `s12-regionslate`, `s12-tabclip`, `s12-typeall`.
- *v11.4.1's page weight and names*: no build of it was made.
- *The cancel cell on the switcher* (RU-458): part S found it can't be built.
- *The dashboards' and the tracker's cited lines*: M7.
- *His look in Safari* (RU-465): his, on this build. WebKit's first row on the seat-set route goes on that list.

Readings for whoever rules next. None is ruled here, and nothing was added in answer to one:
1. **gaggle's search under Reduce Motion.** The words and the field are set to their new place in one frame, 10.15 and 8.94 px, while the glass eases. It is the same kind of fault as the one S.9 cured for a fold and an open; the search changes a face, which that cure doesn't cover.
2. **gaggle's capsule icons and the words that ease under 2 px.** The words' rows are clause (d)'s own limit: a thing that eases 1.95 px is counted as one that should hold. The icons are over (b) by 0.1 to 5.4 px on long frames.
3. **atlas's header at 390.** The title's own wrap moves the header 60 px when the Table button leaves, and under Reduce Motion the reader counts it arriving too. v11.4.0 does the same.
4. **`release-11-1-1.spec.ts:86`** needs another point to tap.
5. **The start-up bundle's ceiling** is set at a release; the redesign's share is about 5,800 to 6,800 B.
6. **At 1x the first open does 6 layouts** in its trigger frame, 4 on the fourteenth. The clause is read at 4x, where it holds.
7. **G-10's overlap** reads 1.085 on a few frames: the word tab passes under the still pointer and wears its hover.
8. **`w-drawer`'s mark** stands up to 0.67 px off its rest for its first two frames, from S.4's rounding.

What stays on disk, all untracked: `.m15-tip`, `.m15-1140`, `.m15-13`, `.m15-s15`, `.m15-m15`, `.m15-laid-anim`, `.s13-tree` with its page and plant builds, and the older `.m10-tip`, `.m11-1122`, `.m12-1130`, `.m12-g16tip`, `.m13-1131` and `.v11.0.2`. The session's permission check refuses their removal, so they are listed and left.
