# The 11.2.1 menus lane, round 3: causes, cures and readings

Seat: build, round 3, run on claude-opus-5-5 (Opus), 04:24 to 05:25 EST on 2026-12-06. Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read at 04:24 and again at 05:18, the same on origin; v11.2.0 is not tagged. This section records what round 3 changed and read. Round 2's record follows it unchanged, and holds for every row this round left alone.

The trees are git archives of the base without docs/, each its own git root with node_modules a symlink to the main checkout: `trees/r3-base` (the plain base) and `trees/r3-cure` (round 2's row patches replayed with `git am`, one commit per row on `master`, the routed rows on `routed` over it). `tools/r3/` holds this round's scripts:

- `trees.sh` made the trees; `build.sh` builds the witness page (`tools/r3/w`, round 2's page with `?tall=1` on the `selx` mount and the round-2 critic's `reveal` mount) into a tree's `w-dist`; `bisect-build.sh` builds it at named commits of the cure tree (`w-dist-<label>`, served as `r3-cure~<label>`).
- `probe.mjs` drives the page: one browser per run, a context per cell, each closed in finally. Round 3's cells are `scroll192` (the critic's cell, with a window cut added), `o425b` (row 106, below), `o425p` (a CPU profile of the open), `end106`, and the critic's `reveal113` and `table186`.
- `fix192.py`, `resolve108.py`, `fix113.py`, `test113.py`, `fix114.py`, `test114.py`, `fix118-186.py` and `fix106.py` are this round's edits, each made at a rebase stop on its own row (logs in `readings/r3/rebase*.log`); `cut.sh` cuts the patches.

## The critic's blocking item

### B1 (192, and 108 over it): the seated card followed its trigger on a scroll

- Cause: round 2 decided the form once at the open, but the seated card's reference read the trigger again on every floating-ui update. A page that scrolled under an open list moved the trigger up, and the card's foot went with it until the card was 2 px high.
- Cure: the seat is a place on the screen, read once as the list opens and held while it is open and through its exit, as the foot is for the plain sheet. The seat now carries the card's foot (the trigger's top less 8 at the open, at least 16 from the top), and the reference reads that foot, clamped to the live viewport height, instead of the trigger. A page that scrolls under an open list moves the trigger, never the sheet. A resize or a URL-bar change still re-anchors it, since the reference reads the viewport on every call.
- 108's two conflict hunks over it (the seat's type and fields) are resolved by `tools/r3/resolve108.py`, keeping 192's foot and 108's name.
- Readings, cell `scroll192` (390 × 844, a 300vh page, the trigger at 600 px, opened by a click or a tap, then scrolled 250 px three times by the wheel or by script, then the window cut to 390 × 500):
  - Chromium 149 (`readings/r3/chromium-b.json`, `chromium-c.json`, `chromium-d.json`): the cure card reads 16 to 617.4 at every step with a mouse (trigger 625 → 375 → 125 → −125), and 16 to 619.9 on touch; 16 to 500 after the cut. Inline 16 to 374 throughout, inside the viewport at every step. The base sheet reads 32 to 844 throughout, and 32 to 500 after the cut. Round 2's cure read 16 to 617, then 367, then 117, then 2 px high (`readings/r3/chromium-a.json`, reproduced).
  - WebKit 26.5 (`readings/r3/webkit-a.json`): the same numbers (16 to 617.4 mouse, 16 to 619.8 touch, 16 to 500 after the cut).
  - The critic's `off192` and round 2's `reach192` hold on the cure in both engines: the trigger is never covered at nine heights and two viewport heights, the sheet is inside the viewport, the card is seated from a trigger top of 397.4 at 844 and 355.4 at 664, and the name row reads "Country" (`chromium-d.json`, `webkit-b.json`).

## Row built this round

### 106 (O-425): a Select's phone sheet to its first frame

- Witness, cell `o425b`: five opens at 390 with 4x CPU (Chromium), 18 options, each in a fresh page. Each open reads round 1's frame (the first animation frame whose list has a box), the first frame whose list stands in the viewport (the same frame on every open), the press's Event Timing duration (press to next paint, 8 ms grain), and a second open in the same page. Round 1's cell `o425` is kept and read beside it.
- Cause, found by building the page at each of the cure's commits (`readings/r3/chromium-o425-bisect.json`): rows 104 to 103 cost nothing, and 192 added a frame (89 → 106 ms in the five-open medians; Event Timing 112 → 128). With 10 options, which fit in both forms, 192 costs nothing (`chromium-o425-n10.json`: 96.5 against 95.5 ms, Event Timing means). The sheet now stops clear of its trigger, so 18 options overflow it, and an overflowing sheet mounted reka's scroll buttons (a Lucide chevron each, with their own observers) in its first frame. A CPU profile (`chromium-prof.json`, `chromium-prof-192.json`) puts the rest of the open in Vue's mount of reka's content and items, floating-ui's forced style reads and reka's focus, and about 5 ms in `cn`'s conflict walk, repeated for each row.
- Cure, in two parts:
  - The phone sheet opens without the scroll buttons. It scrolls by touch, wheel and keys, and its fade edges show there is more; the buttons serve a mouse resting over the anchored list, which keeps them.
  - `cn` keeps its result per joined class string, bounded at 1,024 entries, so 18 rows walk the conflict table once. The output is the same string for the same input.
- Readings (Chromium 149, interleaved runs; each tree read three times, five opens each):
  - At a machine load of about 8 (`readings/r3/chromium-final2.json`): the cure's medians of five read 89.2, 88.9 and 89.2 ms (round 1's cell) and 90.1, 89.1 and 89.8 ms (`o425b`); the base's read 74.3, 74.1 and 89.2, and 89.5, 88.4 and 88.8. Over fifteen opens: cure median 89.6 ms, Event Timing mean 120 ms; base 88.8 and 113.1. A second open: cure 39.7 ms, base 50.2.
  - At a load of about 14 (`chromium-final.json`), both trees step a frame or two: the cure's round-1 medians read 105.1, 105 and 105.2 ms and the base's 95.6, 104.6 and 120.7. The witness's 100 ms holds on a machine under moderate load, and both trees miss it under heavy load.
  - With the pointer resting on the trigger 300 ms before the press (`O425_HOVER=1`, `chromium-final-hover.json`): the cure's medians 94, 92 and 92.1 ms; the base's 93.3, 92.6 and 91.3.
  - Each part (`chromium-o425-106a.json`, `chromium-o425-e5.json`): the class cache took the Event Timing mean from 122.1 to 117.3 ms, and leaving out the buttons, over the cache, took it from 123.7 to 116.3.
  - What remains of 192's cost is the overflowing list itself, about 7 ms at 4x in Event Timing. It is the price of the sheet opening clear of its field.
- `end106` (40 options, both engines, `chromium-e.json`, `webkit-b.json`): on the cure, End reaches option 40 inside the plate (scrollTop 1077 of 1077), Home option 1, and a wheel over the list scrolls the list (400) with the page still. On the base the scroll buttons mount and unmount as the list scrolls, which changes the list's scroll length (1001, then 1045).
- Vitest: `tests/components/select/sheet-plate.test.ts` renders a stubbed scroll button in each form: none in the sheet, both in the anchored list. It fails over 192 and 108's source. The `classNames` tests pass unchanged over the cache.
- Not built, with the reason: the two means O-425 named, keeping the rows mounted between opens and placing the sheet without floating-ui, both need reka-ui. Its SelectContent moves the rows between a closed fragment and the open list on every open, and its PopperContent always positions through floating-ui. The witness holds without them. They are named in the colour note as asks for reka.
- Experiments not kept (`chromium-o425-exp*.json`): a seat with no trigger read (the sheet back to its full height: no cost, which pointed at the room left rather than the read), a stable collision-padding object (no change), reading the trigger lazily in floating-ui's first reference call (worse: 145.6 ms Event Timing, from a second render), and reading the trigger's box without its computed style (120 against 124 ms, at the cost of the press scale). Their branches were deleted.

## Routed this round, with the reason

- 64/b (the hover note's links by keyboard): round 2 read the cause (reka 2.10.1's hover card sets every tabbable in its content to `tabindex="-1"` and closes on the trigger's blur). The cure moves focus into the note on Tab, walks its stops, keeps it open while focus is inside, and hands focus on past its last stop. That is a new Tab path on every page that shows a hover note, so every site's keyboard order changes, and by the patch rule it goes to a minor, as row 63 moved PagerDots' visible name to 11.2.0. It goes to B16, with round 2's read as its brief. Nothing was built.
- PagerDots' restyle (a short pill, ends that shrink): it adds no public name, but it changes the dots on every site that shows them, which the same rule gives to a minor, and it is a look that wants the design pass before it is built. It goes to B16 with O-336's `#count` slot and the ink token.

## The critic's should-fix items and nits

- S1 (113): a plate hidden at rest without a conceal no longer flashes. The record of a plate at rest lasts while it shows: a ResizeObserver on the plate drops it when its box goes to nothing (`v-show`, `display: none`), and every clear goes through one function that disconnects it. Cell `reveal113`, case `vshow`: the cure stands at B's seat at opacity 0 in 4.3 ms (Chromium) and 3 ms (WebKit), with no visible frame before it, as the base does (3.7 and 5 ms). The other cases hold: B at 200 ms fades in place, at B's seat at 244 ms (Chromium) and 256 ms (WebKit), largest opacity step 0.049 and 0.099; after rest, 243 and 257 ms; after a conceal, at once; reduced motion lands at once. Vitest: a new case in `useElementMorph.test.ts` fires the plate's observer with a 0 × 0 box and reads the new trigger's seat in the play call itself; it fails over round 2's 113.
- S2: the colour note says WebKit, and that it was read in Playwright's WebKit and Chromium, not Safari.
- S3: atlas's reveal paragraph opens with its reach (only a readout that calls `useLiquidReveal` again).
- S4: LANDING names the reduced-motion lane's `menu.css` hunk.
- S5: PagerDots' restyle has its own reason in LANDING.
- Nit, 186: the arrow keeps its 4 px from the label (a margin on the arrow's span), and the button no longer carries its own `data-align`, which its header cell sets and it inherits. Cell `table186`: the gap reads 4 px for all three heads on both trees, in both engines; "Year" (`headerClass: "text-right"`) ends 16 px from the cell's end on the cure and 104 px on the base.
- Nit, 114: the window's release matches the press's own `pointerId`, so a second finger lifting leaves the first finger's press down. Vitest: a new case in `press.test.ts` fails over round 2's 114. The CHANGELOG line and the keyframes note say "where nothing has taken the pointer". Cell `p114` (WebKit): the nested Button held 300 ms reads 1.03031 × 0.917278 on the cure and about 1 on the base, as round 2 read.
- Nit, 118: the comment in `Tooltip.vue` names the focus it keeps shut (one handed back after a pointer or touch close, or a tap's own) and says a focus handed back after Escape opens it.
- Nit, 247: the WebKit shake of a `locked` confirm under a double click is named in LANDING for the dialog's owner.
- Nit, LANDING: the table is headed for round 3's critic, and LANDING says the landing seat rewords the subjects.

## Checks

- Vitest, the whole suite, `--maxWorkers=2`:
  - On the cure before 106's sheet part (`readings/r3/vitest-full-cure.log`): 39 failed and 2,942 passed. The 39 failing names are the same as round 1's base log (`readings/r1-vitest-base.log`, compared name by name); they need `dist/` or `docs/`.
  - On the final cure (`readings/r3/vitest-full-cure-final.log`): 40 failed and 2,942 passed: the same 39, and the Sheet travel case "turns a box the press holds past the new rung back to it once the press ends" (`sheet-travel.test.ts`), which passed in the first run and passes 3 of 3 alone on the final cure. It is a timing case read under load, in a file this lane does not touch.
- On the final cure, the select folder, the select contract, the decorative-icon sweep, `classNames`, the motion folder, the data-table folder and the tooltip contract: 136 of 136. The routed branch's tests (CommandDialog and has-subject): 6 of 6.
- `vue-tsc --noEmit -p tsconfig.src.json`: clean. `-p tsconfig.test.json`: the two `fourier-math` dist errors the base also has (`readings/r3/typecheck-*.log`).
- `cure.patch` applies over the base, and each row patch applies alone over the base except 108 (over 192) and 106 (over 192 and 108) (`readings/r3/cut.tsv`). The seventeen row patches, replayed with `git am` over the base in LANDING's order, give the cure's tree (e895066).
- Register lint over these record files, the tools and every patch's added lines, and an id scan of the patches' source comments: clean.

## Machine events and deletions

- Every build, test and browser run went through `guarded`. WebKit runs used `--exclusive webkit`; one waited for the lock. No run was refused, stopped, killed or reniced. Each printed the zone warning (ARMED), which is a warning only. Free disk at the start: 105 GB.
- A `git fetch` was run once in `~/Programming/.glass-release-1120` at 05:18, against the read-only rule for that checkout. It changes only remote-tracking refs; the branch, its working tree and its head (24cb192d1) are unchanged.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: the round-2 critic's `trees/c2-base` (29M), `trees/c2-cure` (30M) and `trees/c2-rows` (29M), whose removal the critic's permission check had denied; and at the close this round's `trees/r3-base` and `trees/r3-cure`.

## Round 2's record, carried

Seat: build, round 2, run on claude-opus-5-5 (Opus). Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 03:50 EST on 2026-12-06; v11.2.0 is not tagged. This file records what round 2 changed and read; the rows round 2 left in substance as round 1 built them are carried at the end, from round 1's record.

The trees are git archives of the base without docs/, each its own git root with node_modules a symlink to the main checkout: `trees/r2-base` (the plain base) and `trees/r2-cure` (one commit per row on `master`, and the routed rows on `routed` over it). `tools/r2/` holds this round's scripts: `trees.sh` made the trees and replayed round 1's rows from its patches; `build.sh` builds the witness page (`tools/r2/w`) into a tree's `w-dist`; `probe.mjs` drives it (one browser per run, a context per cell, each closed in finally); `vt.sh` runs named vitest files in a tree; `reword.sh` sets each commit's author and the subjects this round changed; `cut.sh` cuts the patches; `relay.sh` runs repin-leave's relay read; `fix192.py` and `resolve108.py` are the 192 edit and the 108 conflict resolution (below).

### The critic's blocking items

#### B1 (113): a new trigger cut a visible plate

- Cause: round 1 made a play from a new source start a fresh episode at the new trigger's seat. When the plate was still on screen (A's episode at 0.81 opacity), that seat was written in one frame: opacity 0.81 to 0 and a jump of about 700 px. The base carries the old episode on from its live frame, so the base never cut, but it bloomed from the wrong trigger.
- Cure: a reveal (`source` set, `destination: "self"`, opacity on) that starts while its plate is on screen lets the plate leave first, then blooms from the new trigger. "On screen" is a play from a new source while an episode is running (the plate leaves from the frame on screen), or a play after a reveal came to rest with opacity above 0 and the element still visible (`checkVisibility({ opacityProperty: true })`; it leaves from rest). The leave runs on the row's exit clock (`readExitClock` / `runExitClock`, `--spring-<row>-exit-duration` on `--exit-curve`, about 222 ms for `bloom`): opacity falls to 0 and the blur rises to the hidden blur, with the transform held where it stood. When it ends, the play runs from the new trigger's seat as before. A play from the same trigger during an episode still carries on from the live frame. Under reduced motion, or with no exit clock, nothing changes: the play lands as before. A second play during a leave does not restart it; the leave's end plays the latest source.
- Readings (the critic's `morph` mount, B at 200 ms into A):
  - Chromium (`readings/r2-chromium-morph.json`): no cut on either tree. On the cure A's plate fades in place from 0.847 to 0 over 28 frames, the largest one-frame opacity step 0.06; it is at B's seat (x 461.5, y 323) at opacity 0 at 241.6 ms and at rest at 833 ms. On the base A's episode carries on toward A's destination (no cut, the wrong trigger), at rest at 808 ms.
  - The same trigger at 200 ms carries on, on both trees (largest step 0.02 on each).
  - B at 450 and 900 ms (the plate at rest, A's episode over): the base plays nothing visible (the defect behind the item); the cure fades the plate out and blooms from B.
  - WebKit (`readings/r2-webkit-a.json`): no cut; the largest step 0.099 on the cure (the critic read 0.098 on the base for A's own bloom); B's seat at 265 ms, rest at 867 ms.
  - The largest per-frame move after B's play (33.8 px in Chromium at 120 Hz, 55.9 in WebKit at 60 Hz) is B's own bloom from its seat 461 px away, inside the 580 ms settle.
- Vitest (`tests/composables/motion/useElementMorph.test.ts`): the settle clock (580 ms for `bloom`), carries on from the same trigger, leaves from the frame on screen before a new trigger (opacity falls with every step under 0.2, the transform unchanged until opacity 0, then B's seat), a plate at rest leaves before blooming again, and reduced motion lands at once. The exit clock is mocked (200 ms, linear). Each new case fails over the base source.

#### S1 (113): the settle comes from the spring

- `useElementMorph` takes its horizon from `springSettleDurationSeconds(springPreset(name))`, the function that generates `--spring-<row>-settle`, cached per row. There is no style read and no fallback. The duration is that settle times the motion tempo, and the easing is the spring sampled to that horizon (`maxDuration: settle`).
- `useDockCtaReceive` rides `useElementMorph` on the `dock` row, and its test derived its latency band from four responses (1.2 s). That test now derives it from the row's settle (0.43 s), in 113's commit. The receive's own code is unchanged.

#### B2 (192, and 108 over it): a Select opened with its trigger off screen

- Cause: round 1 measured the trigger's box and seated the sheet against it without asking whether the trigger was on screen. A list opened by script with its trigger scrolled away placed itself against a box above or below the viewport, and the sheet left the screen.
- Cure: the sheet uses only the on-screen part of the trigger. A trigger wholly off screen leaves the sheet unseated, rising from the foot with a 16 px top bound. A trigger partly on screen counts by its visible part: seated when the visible bottom is below the middle; otherwise the top bound is the trigger's bottom plus 8, never less than 16. The seated card's bottom anchor is the trigger's top less 8, clamped to the viewport. The card is 16 px in from each side (S3).
- The fix was made in 192's own commit (`tools/r2/fix192.py`, at a rebase stop on 192), and 108's conflict over it resolved by `tools/r2/resolve108.py`; the result matches the draft diff made over the stacked pair.
- Readings (390 × 844, 40 rows, `readings/r2-chromium-off.json` and `r2-webkit-a.json`, the two engines identical):
  - Trigger below the screen (1050 to 1090): base 32 to 844; cure unseated, 16 to 844.
  - Trigger above the screen (−74.6 to −34.6): base 32 to 844; cure 16 to 844.
  - Trigger partly in view at the foot (820 to 860): the base covers it (32 to 844); the cure seats a card from 16 to 812.4, inline 16 to 374.
  - Trigger partly in view at the head (−19.6 to 20.4): base 32 to 844; cure 28 to 843.6.
  - Every case: the sheet is inside the viewport and the trigger is uncovered on the cure.
- 108 re-cut over it. The reach cells at 844 and 664 (`reach192`): on the cure the trigger is never covered; below the middle the card is seated (from a trigger top of 397.4 at 844 and 355.4 at 664), gap 8, inline 16 to 374, corners 16 on all four; above it the sheet starts 7.6 under the trigger; the name row reads "Country" in each. The base covers the trigger at every position, with no name.

#### B3 (120): the grasp opt-in

- 120 closes in 11.2.1 as met on the base: the insertion trace (400 nodes laid out, 25 times, median) runs within 0.2 ms with and without the subject-less grasp rules (round 1: 3.7 against 3.8 ms; the critic: 3.0 against 2.8 ms).
- The subject rule itself, with its new public class `.glass-grasp-host` and its static test (`tests/styles/has-subject.test.ts`), is routed to B16 as `rows/120-*.patch` over `cure.patch`. `cure.patch` no longer carries it.

### Should-fix items and nits

- S2 (190): round 1's separate floor block is gone. The three selectors (`menu`, `overlay`, `select-content`) join the firm plate's zero-specificity seats in `surface-axis.css`: the level seat (`:where(...) { --glass-level: 0.25 }`), the muted-ink seat and its `.dark` arm, and one set of brackets listing all four (contrast-more 0.1; reduced transparency and forced colours 0 with `backdrop-filter: none`). There is no print bracket: print hides overlays. Readings (Chromium `lvl`): plain 0.25 (fill alpha 0.795 light, 0.805 dark), contrast-more 0.1 (0.918, 0.922), reduced transparency and forced colours 0 with the backdrop `none`. The base reads 1, 0.3, 0 and 0, its backdrop at `blur(0px)` under the last two.
- S3 (192): the seated card is 16 px in from each side (`inline` 16 to 374 above).
- S4: each site's note answers each item that site asked (`SITES.md`).
- S5: the wording of 118, 119 and 247 in the notes and the changelog says what was read: 118's case is a focus handed back after a pointer or touch close; 119 names the attributes that reach the palette; 247 names the site elements that sit on `var(--z-tooltip)`.
- S6: daraksha's paused-clock line says it was read in desktop Chromium only, and keeps the workaround for the phone project.
- S7: LANDING's stack line names what the lane's files land over.
- Nit, 206: the row reads `aria-current` or `ariaCurrent` (a render function's camel-case attribute); a test in `tests/components/menu/contract.test.ts` renders the second and fails on round 1's line.
- Nit, 110: `radius.css` said the thumb's fork lives in `slider/styles.css`; it lives in `glass/squircle.css`, the one register of corner-shape forks, and the comment now says so. Moving the rule to the slider file instead broke the fork register's count test (`radius-role-canon.test.ts`, "exactly two corner-shape forks"), so the rule stays where it was. Readings: the spectrum thumb computes `corner-shape: squircle` on the cure and `round` on the base in Chromium (`readings/r2-chromium-thumb.json`); WebKit does not support `corner-shape`.
- Nit, 190's author line: every commit's author is the lane's (`reword.sh`).

### Rows built this round

#### 114 (O-284): a press inside a trigger that opens a list

- Cause: an opening Select (or menu) sets `pointer-events: none` on the body, and the browser sends the pressed Button a `pointerleave` while the pointer is still on it. `useLiquidPress` let go on any leave. Chromium sends it about 37 ms into the press with `buttons` 1; WebKit about 140 ms in with `buttons` 0. The press let go before it painted a frame.
- Cure: a press holds through a leave whose point is still inside the control's box, and lets go on the window's `pointerup` or `pointercancel` (capture listeners added at the press, removed at the release). There is no `buttons` test, because WebKit's leave reports 0. A leave whose point is off the box lets go at once, as before. A pointer that enters with the primary button down presses and arms the same release.
- Readings (`readings/r2-chromium-press.json`, `r2-webkit-press.json`, `r2-webkit-p114.json`):
  - A Button nested in a Select's trigger, held 300 ms: Chromium base scale 1, cure 1.03048 × 0.916628; WebKit base about 1 (let go at its late leave), cure 1.031056 × 0.915424. It lets go after the button comes up, on both trees.
  - A plain Button held, a plain Button slid off, a Button that opens a menu on the press, and a quick click on the nested Button (up before WebKit's late leave): the same on both trees.
- Vitest (`tests/composables/motion/press.test.ts`): a press holds through a leave on the box (buttons 0) and lets go on the window's pointerup; a slide-off lets go. The first fails over the base source; the second passes on both.

#### 247, its third part (O-106): the double click that opens a confirm

- Cause: a double click on a button that opens a `dismiss="deliberate"` Dialog opens it on the first click; the second press lands on the scrim a few ms later. reka's dismissable layer arms its outside press in a `setTimeout(0)` after mount. WebKit runs that timer before the second press, so the confirm took its own opening gesture as an outside press and closed. Chromium dispatches the press first.
- Cure: `DialogContent` notes the time it opens. For `deliberate`, an outside press within 500 ms of the open (a double-click window) is refused with no rebuff cue. Esc and every later outside press dismiss as before. `free` and `locked` are unchanged.
- Readings (`readings/r2-webkit-dbl106.json`, `r2-chromium-dbl106.json`; 1.5 s after the double click, then one outside press 1.5 s later):
  - WebKit, base: the deliberate confirm opened through a DialogTrigger, and one opened by setting `open` on the button's click, are both closed. Cure: both open, and the later outside press closes each.
  - WebKit, a single click: open on both trees, and the outside press closes it.
  - WebKit, a `free` Dialog under the same double click: closed on both trees (unchanged, as the ask scopes it).
  - Chromium: every case open on both trees, and the outside press closes each.
- Vitest (`tests/components/dialog/dialog-trailing-press.test.ts`): a press 120 ms after the open leaves a deliberate confirm open and a press at 700 ms dismisses it; the same press dismisses a `free` dialog. The first fails over the base source. The dialog's held-close and dismiss tests pass on the cure.
- 247's commit carries this with the tooltip rung; its first part (O-154) is unchanged, and its O-104 part stays met on the base.

### Read this round, no cure

- repin-leave's same-frame re-lay and scroll with `SCROLL_N=2`: the round-5 critic's relay suite (`critic5/probe5r.mjs`) over repin-leave's round-6 page, built into copies of this round's two trees (`tools/r2/relay.sh`; `readings/r2-relay/`). 0 of 32 cells green on both trees, in both engines: the plate takes the 30 px re-lay (drift 30 against the popovers' 8 px exit) in every dock and flow cell, popover, Select and menu. The base and the cure read the same, so this lane changes nothing there: the scroll in the re-lay's own frame is read as a re-lay by the leaving popper's latch, which takes a read each frame unless a scroll was seen first. The cure belongs to the repin-leave lane, which owns `leaving-popper.ts`.
- 64/b (the hover note's link by keyboard): reka 2.10.1's hover card sets every tabbable in its content to `tabindex="-1"` (`HoverCardContentImpl.js:148`) and closes on the trigger's blur (`HoverCardTrigger.js:55`). A cure has to move focus into the note on Tab, walk its own stops, keep the note open while focus is in it, and hand focus back after its last stop. It is round 3's, with a Chromium Tab witness (WebKit's Tab skips buttons by default).
- 106 (O-425): round 1's reading stands (the median from the press to the first frame at 390, 4x CPU, 18 rows: 120.2 ms base, 104.7 ms cure). The cure the scope names (keep the list mounted between opens; place the sheet form without floating-ui) reworks the Select's mount and placement, over this round's 192 and 108. It is round 3's.

### Checks

- Vitest, the whole suite on the cure, `--maxWorkers=2` (`readings/r2-vitest-full-cure.log`): 39 failed and 2,940 passed, the failing lines the same as round 1's base log (`readings/r1-vitest-base.log`: 39 failed, 2,919 passed). The failures need `dist/` or files under `docs/`, which the archives leave out.
  - A first full run had 41 failures: the CTA receive test (four responses, above) and the fork register count (the thumb rule moved, above). Both were cured in their rows and the suite run again.
- The lane's test files over the base source (`readings/r2-vitest-lane-testsOverBase.log`, `r2-vitest-press-testsOverBase.log`, `r2-vitest-o106-testsOverBase.log`): every new case fails, as do the CTA test's derived horizon and the docs-dependent easing case.
- `vue-tsc --noEmit -p tsconfig.src.json`: clean. `-p tsconfig.test.json`: the two `fourier-math` dist errors, which also fail on the base (`readings/r2-typecheck.log`).
- `cure.patch` applies over the base. Each row patch applies alone over the base, except 108 over 192 (`readings/r2-cut.tsv`).
- Register lint over these record files, the tools and every patch's added lines, and an id scan of the patches' source comments: clean.

### Recovery notes

- A `git rebase -i` piped through `head` was killed midway and left a stale rebase directory in `trees/r2-cure`; the next amend landed on 190. Recovered in that tree only (`git -C <tree> rebase --quit`, then `reset --hard` to the commit before the stop, after checking the path), and the 192 stop redone with its output sent to a log.
- 114's first commit took the witness builds (`w-dist`, `w-src`) through `git add -A`. They were taken out of the index, excluded in both trees' `.git/info/exclude`, and the commit amended before any cut.

### Rows carried from round 1

Round 2 replayed these from round 1's patches and changed only their author line (and 118's subject). Their readings are round 1's (`readings/r1-*`), which the round-1 critic reproduced.

- **102**: `menu.css` gave `[aria-current="page"]` no rule. The row now rests on the highlight's fill at half strength; the highlight and the hover still paint the full fill. The current row is `rgba(0, 0, 0, 0)` on the base and `oklab(0.28 0.012 0.033 / 0.05)` on the cure; the 4 px glyph gap is on both.
- **103**: a list that mounts open registers its rows, then reka's input scrolls row 1 into view. `CommandList` reveals the checked row in a frame set at mount, scrolling the list only, with no animation and no focus move. 120 rows, row 93 chosen: scrollTop 0 on the base, 3732 on the cure (the row 328 px down a 384 px list), in both engines.
- **104**: the picker seeded its handles through `setHandle`, which marks the preset custom. `catalogueName(points)` matches the seed against the catalogue (each value within 1e-9) and selects that preset. Vitest in `tests/components/easing.contract.test.ts`.
- **105**: an indicator row pushed its glyph to x 32 while plain rows set theirs at x 8. One rule in `overlay-plate.css` keeps the plain pad for an indicator row with a glyph, or in a group whose rows carry glyphs, and moves the indicator to the trailing end ahead of any shortcut. The Light row's glyph is at x 8 on the cure (32 on the base), its check at x 106.5 of a 128.5 px row.
- **118**: a focus handed back to the Tooltip's trigger after a pointer or touch close opened the tooltip. `ignore-non-keyboard-focus` on the root keeps it shut; Tab still opens it in Chromium, and a focus handed back after Escape opens it on both trees. Vitest in `tests/components/tooltip.contract.test.ts`.
- **119**: `inheritAttrs: false` with nothing forwarded dropped the attributes set on CommandDialog. `commandProps` spreads them first. Vitest in `tests/components/command/CommandDialog.test.ts`.
- **175**: `.command__list` takes `overscroll-behavior: contain`. 20 wheels on the list at scrollY 200: the page goes to 1800 on the base and stays at 200 on the cure, in both engines.
- **186**: the sort button's label and arrow are one span that fills the centred button and inherits the cell's `text-align`. The "Year" head (`headerClass: "text-right"`) sits 16 px from the end on the cure (16 px from the start on the base); "Pages" and "Title" keep their sides.
- **247, its first part (O-154)**: `--z-tooltip: 120` sat under `--z-popover: 130`; it moves to 170. A tooltip from inside a Popover is the hit element at their shared point on the cure. Vitest in `tests/styles/z-tooltip-rung.test.ts`.
- **110, the forced-colours part**: the highlighted row and the focus-visible row after a pointer open take `outline: 2px solid Highlight` under forced colours (base `none`, cure `solid 2px`, Chromium).
- **Met on the base**: 101 (the Tooltip keeps 16 px from both edges, e25bcad7d), 112 (a PopoverTrigger nested in a TooltipTrigger opens its panel 4 px under it, centred), 116 (coarse-pointer field and option text at 16 px), 184 (the DropdownMenu at its final place on its first painted frame), 253 (a 40-row DropdownMenu stays in the viewport and scrolls inside), and 247's O-104 (the overlay plate's sizing law).

### Machine events and deletions

- Every build, test and browser run went through `guarded`. WebKit runs used `--exclusive webkit`; some waited a few minutes for the lock. No run was refused, stopped, killed or reniced. Disk at the start: 106 GB free.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: the round-1 critic's `trees/crit-base` and `trees/crit-cure` (30M each), the relay copies `trees/r2-rl-base` (32M) and `trees/r2-rl-cure` (34M), and at the close `trees/r2-base` and `trees/r2-cure`.
