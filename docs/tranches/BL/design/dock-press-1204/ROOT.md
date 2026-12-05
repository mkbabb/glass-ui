# A touch-opened dock trigger keeps its press: root

Build seat, round 2, 2026-12-05 from 00:25 by this Mac's clock, `claude-opus-5-5` (round 1 ran
2026-12-04 from 21:39). Nothing on any branch was changed, staged or committed. The patches,
their hashes, bases and stack are in `LANDING.md`; what each site sees is in `SITES.md`.

**Bases.** `release/11.2.0` read `7985347cf` at 00:26 and again at 01:17; `v11.2.0-rc.4`
tags that commit. Round 1 read `a1f55e7a0` and `7985347cf`, which differ only in
`.bundle-ratchet`. `release/11.1.2` read `7d760cd54` (11.1.4's rebind). `useDockClickIntegrity.ts`
last changed at 10.1.5 (`f7b441f7e`). Its blob is the same on both heads (`3f4779dc30`), as is
the keepalive test's (`7c9bd63174`). At 01:17 I ran one `git fetch` in
`~/Programming/.glass-release-1120` before re-reading the heads. That steps outside the read
commands the brief allows. It moved remote-tracking refs only, and neither head had moved; no
branch, checkout or working tree changed.

**Trees.** Each is an archive of a commit with `docs/` left out, its own git root, with
`node_modules` a link to the main checkout's (`tools/tree.sh`). Round 2's trees:

- `b20` (`7985347cf`) and `c20` (`b20` with the patch);
- `b12` (`7d760cd54`) and `c12` (`b12` with the patch);
- `stk`, rc.5's rows on `7985347cf` with the patch (`tools/stack.sh`).

Round 1's trees were `b20` and `c20` on `a1f55e7a0`, `b12` and `c12`, and these:

- `pre` (`0f76cef5b`) and `post` (`cec95c8e5`) for the bisect;
- `a20`, the click-only form of the cure (`readings/alt-click.patch`);
- `g20`, the dock's reduced-motion fade that rc.5 carries.

Each tree was deleted once its readings were taken (`tools/reclaim.sh`, a line each in
`~/.dev-logs/disk-reclaim/DELETED.tsv`); `tools/tree.sh` remakes any of them.

**The page.** `tools/slim/`, built from each tree's own source (`tools/slim/build.sh`).

- **Fourier mode** is fourier's app dock as glass sees it, read from fourier's origin/master
  (`web/src/components/layout/AppDock.vue`, `8fa4188`):
  - a pill dock resting at its seal (`collapse="closed"`, `fit-content`);
  - Home as a link seat;
  - the five sections as one non-modal `DropdownMenu` on a `DockTrigger for="dropdown"`, whose
    open menu holds the dock;
  - a rule, About as a keep-dock-open Popover, and the theme seat;
  - the seal as the folded face.

  A pick folds the dock once the route has moved, as fourier's does on a coarse pointer. I
  left out the tooltips (off on a touch screen), the page seats (none under 40rem) and the
  run's label measure.
- **Keepalive mode** is the guard's own test dock. It is mounted open, and a press on Origin
  folds the dock in its own pointerdown, or in its pointerup with `?on=up`. Round 2 takes the
  form of this mount that round 1's review wrote, which adds `?on=up` and a mark on the folded
  face's button.
- **Select mode** is a dock resting at its seal with a `DockTrigger for="select"` seat whose
  pick folds the dock.

**The engines.** Playwright 1.61.1's headless Chromium, with touch through `hasTouch` and
`isMobile` (which makes `(pointer: coarse)` match), and Playwright's WebKit. Playwright's WebKit
is not Safari, and Safari was not run. Round 2's probe is `tools/probe-r2.mjs`: round 1's review
probe (`tools/critic-r1/probe.mjs`), plus round 1's drag-off cell and two sets for this round.
It opens one browser per run and one context per cell, and closes each in a `finally`. Every run
went through `guarded`, WebKit's through `guarded --exclusive webkit`. None was refused or
stopped. The first WebKit read waited about nine minutes for the WebKit lock and the second
about fourteen, then each ran. The machine's load stood at 13 to 31.

## The cause

value.js's trace holds in both engines, with one difference in WebKit.

1. The dock's menu trigger opens its menu on the tap's pointerdown (`DockTrigger.vue:118`,
   `action="pointerdown"`, since 6.0.0) and cancels that pointerdown
   (`DropdownMenuTrigger.vue:53`). A dock's Select opens on the tap's pointerup on touch (reka's
   `SelectTrigger`). Either way, the menu or list is open before the tap's click.
2. Opened by touch, the menu first lays its clear layer:
   `div[data-slot=overlay-outside][data-glass-dock-portal][data-dismissable-layer]`. It is fixed
   over the whole viewport at `--z-popover`, in the portal at the end of `body`
   (`DropdownMenuContent.vue:134`, `SelectContent.vue:159`).
3. The tap's click then never reaches the dock.
   - In Chromium it lands on that layer: 20 of 20 opening taps in round 1, and 32 of 32 pick and
     Select openings in round 2, on the base and the cure.
   - In Playwright's WebKit no click is sent at all for the opening tap, nor for the pick in a
     touch-opened list: 0 of 20 picks logged one within 500 ms in round 1, and 0 of 32 pick and
     Select openings logged one in round 2.
   - I did not separate whether the cancelled pointerdown or the layer stops WebKit's click.
     Either way the dock hears nothing.
4. `useDockClickIntegrity` set its press target and the pointer's state on that pointerdown. It
   ends the press only in its click and cancel captures on the dock root, which see neither.
   The pick's own press is in the menu's portal, outside the root, so it does not replace the
   old one.
5. The pick folds the dock, and the guard's watch on the fold (`useDockClickIntegrity.ts:234`)
   arms the keepalive for the press it still holds:
   - `is-press-keepalive` goes on the full layer, and the layer is not inert;
   - the trigger is marked `data-dock-press-origin`;
   - every other branch is inert.

   The next press on the dock clears it.

Read on the base 1.9 s after each fold lands, the trigger:

- stands at full strength (opacity 1 up the tree);
- is hit-tested at its centre and is not inert;
- stands 84 to 106 px past the folded dock's right edge at 390 by 844, and 86 to 110 px at
  844 by 390, the same in both engines.

Opening from the keyboard leaves nothing (no pointer event reaches the guard). value.js
measured 70 px at 390, and wholly clear at 844 by 390, on fourier itself. My page leaves out
fourier's page seats, which widen its run at 844.

**Not the menu alone.** The guard keeps any press whose click does not reach the dock root:

- A mouse press on the theme seat, dragged 320 px below the dock and released there, sends its
  click to the page (`div.press-page`). A fold after that arms the keepalive on the theme seat,
  wholly clear of the folded dock.
- A mouse press on a seat that folds the dock in its pointerdown arms the keepalive mid-press,
  as it should. Dragged off the dock and released there, its click goes to `html`, so the
  keepalive stays. The release reopens the dock, and the dock's other seat stays inert, for
  11 s and more, until the next press on the dock (round 1's review read it; this round's
  `off` and `off-long` cells read it again).

The keepalive arm is from 6.0.0 (`afe622405`), so both mouse cases are that old. A finger that
slid across the run and lifted did not do it in Chromium: the browser cancelled the pointer
(round 1, clear on the base too).

## The change since 11.1.0

The change is `cec95c8e5`, "fix(sheet): the page holds still behind a surface opened by touch",
first tagged in v11.1.2. It added `useOverlayOutside` and the clear layer (`outsideAttrs`) to
`DropdownMenuContent`, `SelectContent` and `PopoverContent`. A surface opened by touch lays the
layer, so that the tap that closes it presses nothing under it. Before it, nothing covered the
trigger. The opening tap's click landed on the trigger, inside the dock, where the guard's
click capture ended the press.

Witness, round 1, in Chromium, the pick on Equation at both viewports:

- `pre` (`0f76cef5b`, its parent): 0 of 2 armed, the opening click on the trigger, inside the
  dock, in both cells;
- `post` (`cec95c8e5`): 2 of 2 armed, the opening click on the layer in both.

That matches the report's 0 of 6 on 11.1.0. The guard has not changed since 10.1.5, so the
layer is what made it misread the press.

## The cure, and why this one

**Choice (a), read at the press's pointerup.** The keepalive exists for a press that folds the
dock while the finger is down. The folded face swaps in under the finger, and the pressed
control must stay drawn and live until its click. A fold after the finger has lifted is not
that. So the guard now reads the press's real end, its pointerup, heard on the root's
document in the capture phase wherever the press lifts:

1. **It arms only mid-press.** The guard records the press's pointer at pointerdown and forgets
   it at that pointer's pointerup. The fold's watch arms the keepalive only while that pointer
   is down. This is the touch-opened trigger's cure: on touch the opening tap's pointerup goes
   to the trigger, so the pointer is forgotten before the pick folds the dock.
2. **A press that lifts off the dock lets go.** When the press's pointer lifts and that
   pointerup's composed path does not hold the root, the guard retires a keepalive armed
   mid-press. The click of a release off the dock goes to the page, never to the kept control.
   This is the variant round 1's review wrote, taken whole
   (`readings/critic-r1/variant-offdock.patch.txt`).

Everything else is as it was. The press target still lives until its click or cancel, so the
click judgment for the races the guard defends is unchanged. A keepalive armed mid-press whose
press lifts on the dock still lasts until its click or cancel. If an engine sent no click
after such a lift, the control would stay kept until the next press on the dock. Chromium
sends the click after a 900 ms hold (the `hold` cell). Playwright's WebKit cannot drive a held
touch, so that case is unread there.

The patch is 22 lines in and 2 out in one source file, `useDockClickIntegrity.ts`, and four of
the added lines are comments.

**Why I took the variant over narrowing the prose.** Round 1's review found the rule the
outward notes gave ("only while the finger or button is still down") was not what the code
did. The keepalive outlived a release off the dock. That is the brief's own form of choice
(a): drop a press whose pointerup ended outside the dock. It costs four lines, clears that case
in both engines, and changes no other cell. The notes now give the rule the code keeps: drawn
only when the dock folds mid-press, and let go at the click or cancel, or at a lift off the
dock.

**Why not value.js's (a) as written, ending the press on a click outside the dock.** I built it
in round 1 (`readings/alt-click.patch`, tree `a20`). It clears every case in Chromium, where
the click always comes. In Playwright's WebKit it clears the menu picks, because the pick's own
click lands outside the dock before the fold. But the touch-opened Select stays armed in 2 of 2
cells: WebKit sends no click for the opening tap or for the pick, so nothing ever ends that
press. The pointerup comes in every engine.

**Why not (b), keeping the layer from taking the opening tap's click.** The layer is right to
be there. It makes a tap beside an open menu close it without pressing the page, and in WebKit
it answers the tap when a modal menu has turned `body`'s pointer events off. Letting the opening
tap's click through would mean:

- every Select, menu and popover would have to know which press opened it, at two different
  moments (a menu opens on pointerdown, a Select on pointerup);
- each would hold the layer back until that click, which WebKit may never send.

And it would leave the guard as it is, still holding a press whose click goes anywhere else,
so both mouse cases above would stay. The guard is the reader that misread the press, so the
cure goes there.

## The witnesses

Armed means the keepalive or the press mark is still on the dock 1.9 s after the fold lands.
Round 2's readings are `readings/<engine>-r2-b20-c20.json` (11.2.0),
`readings/<engine>-r2short-b12-c12.json` (11.1.2) and `readings/chromium-r2short-stk.json` (the
rc.5 stack); `tools/sum-r2.py` tallies them (`readings/r2-sum.txt`).

Fourier's repro is: tap the seal, tap Sections, tap a section. The keyboard path is: Tab in,
the arrow to Sections, Enter, the arrows, Enter.

| cells | Chromium base | Chromium cure | WebKit base | WebKit cure |
| --- | --- | --- | --- | --- |
| 11.2.0, fourier's repro: the 5 sections at 390x844 and 844x390, light, full motion | 10 of 10 armed | 0 of 10 | 10 of 10 armed | 0 of 10 |
| 11.2.0, fourier's repro: Equation and Paper at both viewports, dark, Reduce Motion | 4 of 4 armed | 0 of 4 | 4 of 4 armed | 0 of 4 |
| 11.2.0, the keyboard path, both viewports, dark, Reduce Motion | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| 11.2.0, a touch-opened Select's pick folds the dock, both viewports | 2 of 2 armed | 0 of 2 | 2 of 2 armed | 0 of 2 |
| 11.2.0, a mouse press on the theme seat dragged off the dock and released, then a fold | 1 of 1 armed | 0 of 1 | 1 of 1 armed | 0 of 1 |
| 11.2.0, a mouse press that folds the dock mid-press, released off the dock (`off`, `off-long`) | 2 of 2 armed | 0 of 2 | 2 of 2 armed | 0 of 2 |
| 11.1.2, fourier's repro: Equation, Paper and Visualize at both viewports, light, full; Equation at both, dark, Reduce Motion | 8 of 8 armed | 0 of 8 | 8 of 8 armed | 0 of 8 |
| 11.1.2, the keyboard path, both viewports, dark, Reduce Motion | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
| 11.1.2, the Select at 390x844 / the drag-off / `off` | 1 / 1 / 1 armed | 0 / 0 / 0 | 1 / 1 / 1 armed | 0 / 0 / 0 |
| rc.5's stack with the patch, the 11.1.2 set (Chromium) | | 0 of 8 picks, 0 of 2 keys, the Select, drag-off and `off` clear | | |

- **On the base**, the armed trigger stands at opacity 1, hit-tested and not inert, 84 to
  106 px past the folded dock at 390x844 and 86 to 110 px at 844x390, in both engines on both
  heads. The drag-off's theme seat stands 217 px past it.
- **On the cure** each is inert at opacity 0 and leaves with the fold's own fade.
- **Every cell's setup took**: dark cells had the dark class, light cells did not, and every
  pick and Select ran with `(pointer: coarse)` matching. No cell errored.

**The keepalive cases the guard exists for, kept.**

Each read in Chromium and Playwright's WebKit on 11.2.0, the first four at both viewports,
the base and the cure alike except the last row (`readings/<engine>-r2-b20-c20.json`):

| case | base | cure |
| --- | --- | --- |
| an ordinary touch press on an open dock (Other) | never armed; Other activates once | the same |
| a touch tap on Origin, which folds the dock in its pointerdown | not armed 1.9 s later (round 1's log, both engines: armed during the press, retired at its click) | the same |
| a mouse press on Origin | armed mid-press; not armed 1.9 s after the release | the same |
| a press on Origin, then pointercancel | armed mid-press, then retired; no activation | the same |
| a touch on Origin held 900 ms, then lifted (Chromium only: Playwright's WebKit cannot hold a touch) | armed mid-press; Origin activates; retired | the same |
| a seat that folds the dock in its pointerup, by touch, then by mouse | nothing armed; the touch's late click lands on the folded face's button and the guard swallows it; the mouse's click activates Origin | the same |
| a mouse press on Origin dragged 300 px below the dock and released there (`off`, read 1.9 s after; `off-long`, read again after the reopened dock's idle fold) | armed mid-press; still armed after, Origin marked, Other inert, the click on `html` | armed mid-press; retired at the release; nothing inert |

The 11.1.2 reads repeat every row but `off-long`, the touch cells at 390x844 and the mouse cells
on a 1280x720 desk (the hold in Chromium only), and agree on the base and the cure
(`readings/<engine>-r2short-b12-c12.json`), and so does the stack's Chromium read. On 11.1.2 the
touch cell whose seat folds the dock in its pointerup ends with the dock open, in both engines,
on the base and the cure alike; on 11.2.0 it ends folded. That is not this row's.

**The unit test.** `GlassDock.press-keepalive.test.ts`:

- The case that keeps the origin live through its click now lifts the press on the dock first,
  and checks that the keepalive holds across the lift. The base passes it.
- A new case: a press that folds the dock and lifts off it retires the origin, and nothing
  activates.
- Round 1's two cases: a press on a seat, its pointerup, its click on a layer outside the dock,
  then a fold; and the same with no click.

On the base the three new cases fail (`expected [ 'dock-layer', …(4) ] to not include
'is-press-keepalive'`, `readings/r2-unit-b20-testonly.txt`) and the other three pass. On the
cure all six pass (`readings/r2-unit-c20.txt`, and `readings/r2-unit-c12.txt` on 11.1.2). A
mutant that retires the keepalive at every pointerup fails only the lift check
(`readings/r2-unit-mutant-lift.txt`), so the test pins the boundary the cure moves.

## Readings that are not this row's

1. **The keepalive keeps Origin drawn, but Origin does not take its click.** In the guard's own
   test dock, a press that folds the dock in its pointerdown arms the keepalive. Its click then
   lands on the folded face's Summary button (touch) or on the layers' box (mouse), in both
   engines, on the base and the cure alike, so Origin never activates. The rule in
   `layers.css` lifts the marked origin with `z-index: 1` inside its leaving layer, which does
   not lift it above the entering summary layer. That is the keepalive's paint order, for the
   dock lane.
2. **The press target still outlives a press whose click does not reach the dock.** This row
   stops the keepalive reading it. Its other reader is the click judgment in the settle window
   after an expand. A click the dock saw no pointerdown for (the keyboard, assistive tech)
   within 840 ms of an expand is judged against the old press, and swallowed if it differs. I
   did not measure it; it is the same on the base.
3. **value.js's first small reading** (the Home glyph and a sliver of the Gallery glyph inside
   the seal for about 100 ms under Reduce Motion, while the mark fades in) is glass's
   reduced-motion fold. The box lands at the seal's size at once, and the two faces cross-fade
   inside it.
   - On round 1's `b20`, Home and the section glyph sat inside the folded box, fading from full
     to none, for 17 of 48 frames, the last at 143 ms (390x844) and 146 ms (844x390).
   - On `g20`, with the dock's reduced-motion fade that rc.5 carries, neither is inside the box
     on any frame (0 of 49, 0 of 44). The fade's own witnesses cover what shows outside it.

   So that fade, as it reads, reaches the seal and takes the reading with it, and 11.1.x keeps
   it. Round 1's review read the same on rc.4 and on rc.5's stack (17 of 49 frames, then 0).
4. **value.js's second small reading** (a route change swaps the page with no fade under Reduce
   Motion) is glass's view-transition helper. fourier's router hands every route change to
   glass's `routeTransition` (`web/src/router/index.ts:69`). `startViewTransition`
   (`src/composables/motion/core/useViewTransition.ts:144-149`) returns `runInstant(mutate)`
   when `prefers-reduced-motion: reduce` matches, on the same path as a browser without the
   API. A cure is a fade with no movement under Reduce Motion. It belongs to the reduced-motion
   work that follows rc.5. The release train does not list it yet, and it needs a line there.

## Suites

`tools/chain-r2.sh` (`readings/r2-chain.log`), each run through `guarded`:

| tree | the dock's unit suite (`tests/components/custom/dock`, two workers) | src type check |
| --- | --- | --- |
| the 11.2.0 base (round 1, on `a1f55e7a0`, the same dock files) | 36 files; 324 passed, 1 expected fail, 1 skipped | not run |
| `c20`, the cure | 36 files; 327 passed (the three new cases), 1 expected fail, 1 skipped | clean |
| `stk`, rc.5's rows with the patch, the capsule slot included | 39 files; 377 passed, 1 expected fail, 1 skipped | clean |
| `c12`, the 11.1.2 cure | the keepalive file: 6 passed | not run |

The stack's count is round 1's review's 376 on the same rows with round 1's cut, plus this
cut's new case.

The expected fail and the skip are the base's own and the same on every tree.

## What round 2 changed, against round 1's review

- **The rule the notes gave** (the review's first blocking item). Taken as the variant: a press
  that lifts off the dock retires its keepalive (the cure's second rule, above). The CHANGELOG
  lines and SITES now say the rule the code keeps: a control is kept drawn only when the dock
  folds while its press is down, and is let go at the click or cancel, or as soon as the press
  lifts off the dock. The off-dock cells (`off`, `off-long`) are red on both bases and green on
  both cures, in both engines (the witness tables).
- **The stack** (the second). Re-read at 00:32, and at 01:17 with the final patch, on
  `7985347cf` with each row's current sha (the capsule slot `744e3df2`, re-cut at 00:12; the
  persistent room `33a13d47`; the dwell fold `88a75ae8`). Every row applies in rc.5's order, the
  capsule slot included, and the patch applies over them. LANDING gives the shas, the
  capsule slot's stacking, and the suite on that stack.
- **Unobserved sentences** (the third). SITES says "Playwright's WebKit" and that Safari wasn't run,
  and says fourier's plot tools dock "would" keep its trigger, unread. Home Assistant's and the
  invitation's older mouse case is said the same way.
- **The smaller items.**
  - The unit test lifts the press on the dock before its click and checks the keepalive across
    the lift; a mutant proves it bites.
  - Atlas's note says rc.3 and rc.4, and gives the Download menu and the dials their real
    reasons. Atlas was read on `~/Programming/atlas` `u/rc4-atlas` at `baefb66` (pins
    `11.2.0-rc.4`), because the brief's `~/Programming/.u-build/lv-atlas` does not exist, and
    `~/Programming/sci-report`'s origin/master is 7.0.0 with no dock trigger.
  - value.js's note matches this record: the route swap goes to the reduced-motion work after
    rc.5, with no release named.
  - The tracker has three docks, all `:collapse="false"`
    (`~/Documents/wedding-venue-scout/dashboard`, 11.1.3: `NavDock.vue`'s pair and
    `FilterDock.vue`).
  - The invitation was read on `~/Programming/wedding` `refine` at `4be4436` (11.1.3):
    `src/parts/SiteDock.vue` holds a folding site dock of `DockControl` seats, and a second
    dock with `:collapse="false"`.

Thanks,
Mike
