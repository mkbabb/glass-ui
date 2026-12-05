# A touch-opened dock trigger keeps its press: critique

## Round 1 (critic: claude-opus-5-5, 2026-12-04 23:44 to 2026-12-05 00:25 by this Mac's clock)

**Verdict: holds after fixes.** The cause, the bisect and the cure hold. In both engines, at both viewports, in light and dark, with and without Reduce Motion, the witness bites on both bases and holds on both cures. Both patches apply, and the dock suite is green over rc.5's current stack. Three items block, and each is a record or prose fix:

- **B1.** The outward rule says a dock holds a pressed control only while the finger or button is down. The code doesn't do that on one path, which I witnessed.
- **B2.** LANDING's stack table is out of date.
- **B3.** Two sentences in SITES state as observed what no one observed.

Five smaller defects and the readings follow.

### What I read and on what

- `release/11.2.0` read `7985347cf` at 23:45, which is where `v11.2.0-rc.4` points (the tag object is `7b5dd3f07`). `release/11.1.2` read `7d760cd54`. Both read with `git -C`, `git log`, `git show` and `git archive` only.
- Trees, each its own git root under `trees/` with `node_modules` a link to the main checkout:
  - `xb20` (`7985347cf`) and `xc20` (the same with `rows/press-1120.patch`);
  - `xb12` (`7d760cd54`) and `xc12` (the same with `rows/press-1112.patch`);
  - `xstk`, rc.5's current stack with the patch;
  - `xv20`, the cure with B1's variant.

  All six were deleted once their readings were taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` (00:23).
- Every file in the record folder; both patches in full; `useDockClickIntegrity.ts`, `GlassDock.vue`'s wiring and `useDockState.ts`'s press model on 11.2.0; the keepalive's commit (`afe622405`); fourier's `AppDock.vue`, `PlotToolsDock.vue` and `StageDock.vue` at `8fa4188`; each consumer's dock source (below).
- My page is the build's `tools/slim` copied to `tools/critic-r1/slim`. The fourier mount and the select mount are unchanged. The keepalive mount gains `?on=up`, where Origin folds the dock in its pointerup, and a mark on the folded face's button. My probe is `tools/critic-r1/probe.mjs`. It opens one browser per run and one context per cell, closes both in a `finally`, and serves the page through `page.route`. It runs Chromium through `guarded` and WebKit through `guarded --exclusive webkit`. No run was refused or stopped. WebKit waited on its lock twice, then ran. A cell is armed when the keepalive class or the press mark is on the dock 1.9 s after the fold lands. The readings are in `readings/critic-r1/`.

### What holds, read again independently

- **Patches.** Both files are byte for byte the same (`5d63e5d2ade882b8d96f1698ba41e7ebbf9b3352e54aa5e42f5ebcbeba41c904`, 4,887 bytes). Each applies cleanly on its head, `git apply --check` included. The source and test blobs are the same on both heads (`3f4779dc30`, `7c9bd63174`). The diff is +18 −2 in the guard and +30 −1 in the test, as LANDING says.
- **Cause.** In Chromium the opening tap's click lands on `div[data-slot=overlay-outside][data-glass-dock-portal][data-dismissable-layer]`, outside the dock. That held in 46 of 46 pick and select cells, on both bases and both cures. In WebKit no opening click is logged in any pick cell, as ROOT says.
- **Bisect.** `cec95c8e5` is first in `v11.1.2` and absent from `v11.1.0` and `v11.1.1`; its parent is `0f76cef5b`. I checked the ancestry only and did not rerun the build's pre and post browser cells.
- **Unit.** The patch's two new cases fail on the 11.2.0 base for the reason ROOT gives (`unit-xb20-testonly.txt`: 2 failed, 3 passed). All five pass on each cure (`unit-xc20.txt`, `unit-xc12.txt`).
- **Witnesses.** Fourier's repro means: tap the seal, tap Sections, tap a section.

  | cells | Chromium base | Chromium cure | WebKit base | WebKit cure |
  | --- | --- | --- | --- | --- |
  | 11.2.0: 5 sections at 390x844 and 844x390, light, full motion | 10 of 10 armed | 0 of 10 | 6 of 6 armed (3 sections) | 0 of 6 |
  | 11.2.0: Equation and Paper, both viewports, dark, Reduce Motion | 4 of 4 armed | 0 of 4 | 2 of 2 armed (Equation) | 0 of 2 |
  | 11.2.0: the keyboard path, dark, Reduce Motion | 0 of 2 | 0 of 2 | 0 of 1 | 0 of 1 |
  | 11.2.0: a touch-opened Select's pick folds the dock | 1 of 1 armed | 0 of 1 | | |
  | 11.1.2: Equation, Paper, Visualize, both viewports, light, full; Equation dark reduced at both | 8 of 8 armed | 0 of 8 | 8 of 8 armed | 0 of 8 |
  | 11.1.2: the keyboard path | 0 of 1 | 0 of 1 | 0 of 1 | 0 of 1 |

  On the base the trigger stands at opacity 1, is hit-tested and is not inert, 84 to 110 px past the folded plate. On the cure it is inert at opacity 0.
- **The keepalive cases the guard exists for.** On the cure, a press that folds the dock in its pointerdown still arms mid-press: by mouse, by touch held 900 ms, and through a pointercancel, which retires it (`midPress.keepalive` true on base, cure and variant). It also survives the press's pointerup and lasts to its click. I wrote that case as a unit, a pointerdown that folds, then the pointerup, then the click; it passes on base and cure (`unit-lift-*.txt`). An ordinary press never arms.
- **A fold made in the seat's pointerup.** The cure arms nothing there, where the base did. I checked whether the tap's late click then reaches the folded face; it does not. In both engines, on base and cure alike, that click lands on the folded face's button inside the fold's morph, and the guard's click judgment swallows it (the press target still differs). Nothing activates and the dock stays folded. By mouse, the click goes to the pressed control on both. So the cure opens no new pass-through.
- **The stack, read now** (B2 has the shas). On `7985347cf` in rc.5's order, every row applies, M-26 included: MB-08, GM-12, M-26, atlas-minor's rows, G-1 and the dwell fold. The patch applies over all of them. No row touches `useDockClickIntegrity.ts` or the keepalive test. The dock suite on that stack with the patch: 39 files, 376 passed, 1 expected fail, 1 skipped (`suite-xstk.dock.txt`). M-26's capsule rules read `:has(.is-press-keepalive)` to lift the run's clip, and with this patch that class appears for fewer presses, which is what those rules want.
- **Semver.** No export, prop, event or type changes; the composable is private to `GlassDock`. A fix in a minor's candidate and in a patch release.
- **The owner's laws.**
  - The cure adds no instant change: on the base the kept trigger cut out at the next press, and on the cure it leaves with the fold's own fade.
  - No fallback: the guard now reads the press's real end.
  - Parsimony: one variable, one listener and one condition.
  - The press target's other reader, the click judgment in the settle window (ROOT's second reading), still reads a stale target. ROOT names that and leaves it, as the brief allows.
- **value.js's two small readings.**
  1. The glyphs in the seal: on `xb20` under Reduce Motion, Home and the section glyph show inside the folded box in 17 of 49 frames, the last at 136 ms (390x844) and 140 ms (844x390). On `xstk` they show in 0 of 49 and 0 of 50. That reading is glass's, and rc.5's reduced-motion fade takes it. `xstk` also carries M-26, so it does not isolate the fade; the build's `g20` did.
  2. The bare route swap: `startViewTransition` (`src/composables/motion/core/useViewTransition.ts:144-149`) returns `runInstant(mutate)` when `prefersReducedMotion()` matches, and fourier's router hands every route change to `routeTransition` (`web/src/router/index.ts:69`). Glass's, as ROOT says.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md and the patch, and in each file I wrote. The added source comment has no ids. The SITES notes are signed and carry no internal ids.
- **Consumers.** I read each one's dock source; the cure only stops arming the keepalive, and I found no regression.
  - **fourier** pins 11.1.0. Sections and the account menu are dropdown `DockTrigger`s in the app dock, which folds. Plot layers is a dropdown in `StageDock`'s folded form (`collapse="closed"`, `expand-on="press"`). The animation, editor and contents docks are `:collapse="false"`.
  - **value.js** pins 11.1.0. Its dock is `collapse="open"` on a desk and never folds on a phone, with a select and three dropdowns.
  - **keyframes.js** pins 11.1.0. The chrome dock is `collapse="closed"`, with a scene select, a dropdown and the @mbabb dropdown. The transport dock is closed on a desk, with a channel select. The ribbon and timeline docks never fold.
  - **daraksha** pins 11.0.2 and seats no menu or select trigger.
  - **gaggle** (`site-r-w6`) seats popover triggers only.
  - **Home Assistant** (`master`) pins 11.1.4; `shell_dock.ts` seats no menu.
  - **The tracker** pins 11.1.3, and all three of its docks are `:collapse="false"`. SITES says two; the conclusion holds.

### Blocking

**B1. The rule the outward text gives is not what the code does.**

- The rc.5 line says: "A dock now holds a pressed control through a fold only while the finger or button is still down; a press that folds the dock under the finger still keeps its control in place until it lifts."
- The 11.1.5 line says the same.
- SITES says: "The dock keeps a pressed control through a fold only while that finger or button is still down."
- ROOT's cure paragraph gets it right: a keepalive armed mid-press "still lasts until its click or cancel".

Where that click never reaches the dock, the control stays held after the lift. The witness (`off`, `off-long`) is a mouse press on the guard's own test dock's Origin, which folds the dock in its pointerdown, so the keepalive arms. The button is dragged 300 px below the dock and released. The pointerup and the click both go to `html`. Read 1.9 s later, and again 11 s later:

- `is-press-keepalive` is still on;
- Origin still carries `data-dock-press-origin`;
- the press's release has reopened the dock, with Other inert (`inertInLayer` 1), until the next press on the dock, which that inert seat loses.

This holds in Chromium (`chromium-main-x20`, `chromium-offlong-x20`, both viewports) and WebKit (`webkit-short-x20`, `webkit-edges-xv20`), on the base and the cure alike, and on 11.1.2 in both engines. It is as old as the keepalive (6.0.0), and it needs a consumer whose press folds the dock mid-press. So it is not this row's regression, but the row's outward text says it can't happen.

There are two fixes; pick one.

- **(a) Say what the code does.** For example, in the CHANGELOG: "A dock now keeps a pressed control drawn through a fold only when the dock folds while that press is still down; that control stays live until its click." SITES's "The fix" bullet should be narrowed the same way.
- **(b) Make the rule hold for a release off the dock** (`readings/critic-r1/variant-offdock.patch.txt`). This is three lines in `onPointerUp`: when the press's pointer lifts and the pointerup's composed path does not hold the root, the guard also retires the keepalive. The click of a release off the dock goes to the page, never to the kept control. On `xv20`:
  - `off` clears in both engines;
  - every other cell reads as the cure: 14 of 14 picks clear, keys clear, the keepalive armed mid-press in `k-fold-mouse`, `k-cancel`, `off` and `hold`, `hold` still activating Origin, and `up` and `up-mouse` unchanged.

  Even with (b), "only while the finger is down" does not cover an engine that sends no click after a held touch, which Playwright's WebKit cannot show. So the prose still needs (a)'s precision.

**B2. LANDING's stack table and its base are out of date.** It reads the stack on `a1f55e7a0` at 22:22. Since then three rows have been re-cut:

| row | LANDING | now |
| --- | --- | --- |
| M-26 | `6af83e433916aaed` | `744e3df20877e883` (it read `8247dc9723e43cfa` at 23:48) |
| G-1 | `9ee81f0e26337db1` | `33a13d4718a21205` (23:45) |
| dwell fold | `76f9cfa8c27afa87` | `88a75ae8c32ff9b0` (23:45) |

LANDING says the capsule slot "applies nowhere as it stands" and leaves it out of both orders. It now applies in rc.5's order on `7985347cf`, and the patch applies over it. The reading is benign (above: all apply, 39 files and 376 tests green), but LANDING must give each row's current sha and say that M-26 lands under or beside this patch. The capsule paragraph should also note that the capsule's clip lift rides the keepalive, and so shares B1's off-dock case if (b) is not taken.

**B3. Two outward sentences state what was not observed.**

- SITES's opening bullet says the click "is never sent (WebKit and Safari)". No Safari was run (the machine law forbids safaridriver, and Playwright's WebKit is not Safari). It should say "Playwright's WebKit", or say Safari is not checked.
- The fourier note says of the plot tools dock: "the trigger stayed drawn the same way". There is no reading of that dock. The source supports the mechanism: Plot layers is a dropdown `DockTrigger` with a hold, in `StageDock`'s press-folding form. So it should say "would stay", or be witnessed.

### Smaller defects

1. **atlas.**
   - SITES says "You're on rc.3". At 23:14 atlas began adopting rc.4 on `u/rc4-atlas` (the driver's pause note; that branch pins `11.2.0-rc.4` exactly), and rc.4 has the fault too, so "rc.3 and rc.4".
   - The conclusion holds, but two reasons are loose.
     - "The figure docks open Options and Download as popovers": the reading figure's dock (`PlateReadingDock.vue`, which folds on a phone) opens Download as a glass `DropdownMenu` on the default `click` action. That is also safe, but it is not a popover.
     - "The plate dials ... live in docks that never fold": the scene dial is `PlateDock`'s `#lead`, which sits in that folding dock's `#persistent` region. That is safe for the other reason SITES gives.
   - The brief's atlas paths don't hold either. `~/Programming/.u-build/lv-atlas` does not exist, and `~/Programming/sci-report`'s `origin/master` is from 2026-09-23, on 7.0.0 with no `DockTrigger`. Atlas's dock source is `~/Programming/atlas` on its `u/` branches. The record should name the ref it read.
2. **The unit test does not pin the boundary the cure moves.** The existing case "keeps only the collapse-origin control live through its click" goes pointerdown, then click, with no pointerup between. A later change that retired the keepalive at the lift would pass it. Adding `await origin.trigger("pointerup", { button: 0 })` before the click (one line) pins it. It passes on the cure (`unit-lift-xc20.txt`).
3. **The 11.2.1 promise to value.js.** The note says the route-swap reading was "passed to the reduced-motion work for 11.2.1". The train has that lane (`RELEASE-TRAIN.md`, B11 reduced), but the reading is not logged in it, and ROOT says "after rc.5". Log it there, or match the note to ROOT.
4. **The tracker** has three docks, not two (NavDock's pair and FilterDock), all `:collapse="false"`; the conclusion holds.
5. **The invitation.** I could not find its source under `~/Documents/wedding-venue-scout`, so its claim is unread by me. The build seat should name the path it read.

## Round 2 (critic: claude-opus-5-5, 2026-12-05 01:20 to 01:58 by this Mac's clock)

**Verdict: holds after fixes.** The cure holds: on 11.2.0 (both the head the round began on and the head it moved to), on 11.1.2 and over rc.5's rows, in Chromium and Playwright's WebKit, at 390x844 and 844x390, light and dark, with and without Reduce Motion. Round 1's three blocking items are closed. Two new items block, both record and prose fixes:

- **B1.** The rc.5 CHANGELOG line states as fact a browser behaviour that only Playwright's WebKit showed.
- **B2.** LANDING's base and rc.5 order are out of date.

The code needs no change. Smaller items follow.

### What I read and on what

- `release/11.2.0` read `7985347cf` (rc.4) at 01:20, and **`76414be25` at 01:53**. Between the two, six commits landed: the detented sheet, the dock's reduced-motion fade, the capsule slot, two Dialog commits and the spring's frame step. `release/11.1.2` read `7d760cd54` both times. Both were read with `git -C`, `git log`, `git show`, `git ls-tree` and `git archive` only.
- Trees, each its own git root under `trees/` with `node_modules` a link:
  - `k2b20` and `k2c20` (`7985347cf`, without and with `rows/press-1120.patch`);
  - `k2b12` and `k2c12` (`7d760cd54`, without and with `rows/press-1112.patch`);
  - `k2stk` (rc.5's rows on `7985347cf`, `tools/critic-r2/stack.sh`);
  - `k2h20b` and `k2h20c` (`76414be25`, without and with the patch).

  All seven were deleted once read, each a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (01:52 to 01:57).
- Every file in the record folder; both patches in full; `useDockClickIntegrity.ts` and GlassDock's wiring on both heads; `useDockState.ts`'s press model; `DockTrigger.vue`; `layers.css`'s keepalive rules; `Slider.vue`'s replayed press; every `pointerup` listener in `src` that stops propagation; the train's rc.5 bookings; and the consumers' dock sources (below).
- My page is the build's `tools/slim`, copied to `tools/critic-r2/slim`, with two switches added: `?collapse=open` on fourier's mount, so glass's idle window folds it, and `?orient=vertical` on the keepalive mount. My probe is `tools/critic-r2/probe.mjs`, the build's `probe-r2.mjs` with new cells. It opens one browser per run and one context per cell, closes both in a `finally`, and serves the page through `page.route`. Chromium ran through `guarded` and WebKit through `guarded --exclusive webkit`; WebKit waited about seven minutes for its lock, then ran. No run was refused or stopped. A cell is armed when the keepalive class or the press mark is on the dock 1.9 s after the fold lands. The readings are in `readings/critic-r2/`.

### What holds, read again independently

- **The patches.** Both files are the same bytes (`bb4a4d2bdb597253f71547a6558728be2ac588088725b6e02140713a75027915`, 6,811 bytes). Each applies cleanly on its head: 2 files, 81 lines in and 3 out, +22 −2 in the guard (four comment lines) and +59 −1 in the test, as LANDING says. Both files have the same blob on all three heads (`3f4779dc30`, `7c9bd63174`), so the patch also applies unchanged on `76414be25`.
- **The cause and the bisect.** In Chromium the opening tap's click lands on the menu's `overlay-outside` layer, outside the dock, in every pick and Select cell. `cec95c8e5` is first tagged in `v11.1.2`. The guard last changed at 10.1.5 (`f7b441f7e`).
- **The unit test.** With the cure's test file on the 11.2.0 base, its three new cases fail and the other three pass (`unit-k2b20-testonly.txt`). All six pass on each cure (`unit-k2c20.txt`, `unit-k2c12.txt`).
- **The witnesses.** Fourier's repro: tap the seal, tap Sections, tap a section.

  | cells | Chromium base | Chromium cure | WebKit base | WebKit cure |
  | --- | --- | --- | --- | --- |
  | 11.2.0 (`7985347cf`): Equation and Paper at 390x844 and 844x390, light, full; Equation at both, dark, reduced; Visualize at 390 light reduced and at 844 dark full | 8 of 8 armed | 0 of 8 | 8 of 8 armed | 0 of 8 |
  | 11.2.0: the keyboard path, both viewports, dark, reduced | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 |
  | 11.2.0: a touch-opened Select's pick folds the dock, both viewports | 2 of 2 armed | 0 of 2 | 2 of 2 armed | 0 of 2 |
  | 11.2.0: `off` (mouse, folds mid-press, released 300 px off) and `dragout` | 2 of 2 armed | 0 of 2 | 2 of 2 armed | 0 of 2 |
  | 11.1.2: Equation at both viewports, light; Paper at 390, dark, reduced; keys; Select; `off` | 5 of 6 armed (keys clear) | 0 of 6 | 5 of 6 armed (keys clear) | 0 of 6 |
  | rc.5's rows with the patch (Chromium): the same set | | 0 of 6 | | |
  | `76414be25`, the head as it now stands (Chromium): the same set | 5 of 6 armed (keys clear) | 0 of 6 | | |

  On the base the trigger stands at opacity 1, hit-tested and not inert, 84 to 106 px past the folded dock at 390x844 and 86 to 110 px at 844x390. On the cure it is inert at opacity 0 and leaves with the fold's fade. Every pick ran with `(pointer: coarse)` matching, every dark cell had the dark class, and no cell errored.
- **The CHANGELOG's other folds, read for the first time.** The line names "a pick that folds it, a scroll, its idle wait or a press outside".
  - **A press outside** (`close-press`): tap the seal, tap Sections, then tap the page beside the menu. The menu's layer takes that tap and closes the menu; a second tap on the page folds the dock. Armed on both bases, both engines, both viewports; clear on both cures.
  - **The idle wait** (`idle-open`): a dock mounted open, touch-opened Sections, the menu closed through its layer, then glass's idle window. Armed on both bases in both engines (both viewports, plus dark reduced at 390); clear on both cures.
  - **A scroll**: glass has no scroll fold. Fourier's and Home Assistant's scroll folds call `collapse()`, the same path as the pick, so the pick cells cover them (smaller item 2).
  - A dock resting at its seal and opened by a tap did not fold at all within 15 s after its menu closed through the layer, even with a 300 px page scroll (a smoke whose file the second smoke overwrote). The case needs a press outside, or a dock that idles.
- **A third older mouse case, fixed and unnamed** (`mouse-pdr`). On a desk, press a dock's menu trigger with the mouse, drag onto an item and release there; the pick folds the dock. The pointerup lands on the item in the portal and the click on `body`, so the guard never sees the press end. On every base in both engines the trigger stays at opacity 1, hit-tested, 115 px past the folded dock, with four seats inert. Every cure is clear. With no fold on the pick (fourier's desk path) the dock stays open, so it reaches only a site whose pick folds the dock under a mouse (smaller item 1).
- **The keepalive cases the guard exists for.** Base and cure alike:
  - `k-fold-mouse` arms mid-press (`midPress.keepalive` true) on every tree in both engines; `hold` arms mid-press and Origin activates, in Chromium on every tree;
  - on 11.2.0 in both engines, `k-cancel` arms mid-press and retires at the cancel, `k-ordinary` never arms and Other activates once, and `up` and `up-mouse` match ROOT's table (the mouse's click activates Origin).

  `off` arms mid-press on every tree, stays armed on the base (Other inert) and retires at the lift on the cure.
- **Can the off-dock rule wrongly retire, or fail to?**
  - It retires only at the press pointer's own pointerup, when that event's composed path does not hold the root. For a mouse, the click then goes to a common ancestor outside the dock, never to the kept control, so nothing the base delivered is lost.
  - A touch's pointerup is aimed by implicit capture at the pressed seat, so a touch that slid off the dock and lifted with a pointerup would read as on the dock and stay held. `useDockState.ts` says a swipe the run's `touch-action` refuses ends that way. I read it:
    - a touch on Origin, which folds the dock in its pointerdown, dragged 300 px down off a horizontal dock (both viewports, plus dark reduced);
    - the same dragged across off a vertical dock (`chromium-vert-*`);
    - a touch on fourier's theme seat dragged off, then a fold.

    In every case Chromium sent a pointercancel 82 to 118 ms into the drag, and the guard's cancel capture retired the keepalive, on the base and the cure alike. Playwright's WebKit cannot drive a touch drag, so the case is unread there and in Safari. Not blocking; see smaller item 5.
  - Nothing in `src` stops a `pointerup` before the document's capture phase. The slider stops its own press only below the dock root, after the guard has read it, and its replayed pointerdown carries the real pointer id. Home Assistant draws its cards in open shadow roots, whose insides `composedPath()` includes at the document.
- **The stack.**
  - On `7985347cf`, rc.5's rows as the train lists them since 00:54 apply in order and the patch over them, and the press-first order gives the same tree (`953520a6`). The rows: the sheet row `5d200f87f8275a43`, the dock's reduced-motion fade `d9774934a93c6046`, the capsule slot `744e3df20877e883`, atlas-minor's rows `20a8344d45f72f46` and the dwell fold `88a75ae8c32ff9b0`.
  - The dock suite there passes: 39 files, 376 passed, 1 expected fail, 1 skipped (`suite-k2stk.dock.txt`). The src type check is clean (0 errors).
  - On `76414be25` with the patch: 39 files, 361 passed, 1 expected fail, 1 skipped (`suite-k2h20c.dock.txt`); the dwell fold's tests have not landed.
  - The capsule's clip lift reads `:has(.is-press-keepalive)` and now follows the narrower rule; no stack row touches the guard or its test.
- **Semver.** No export, prop, event or type changes; the composable is private to `GlassDock`. A fix in a minor's candidate and in a patch release, as LANDING says.
- **The owner's laws.**
  - **Nothing changes instantly.** The base's kept trigger cut out at the next press. On the cure it leaves with the fold's fade. The new off-dock retire drops the leaving layer's held opacity at once, which is the same retire the keepalive has always made at its click or cancel (`layers.css`'s keepalive rules), moved to the lift. It is not a new kind of cut.
  - **No masking fallback.** The guard reads the press's real end.
  - **Root and parsimony.** One variable, one listener and one condition, in the reader that misread the press.
- **value.js's two readings.**
  1. The glyphs in the seal are glass's reduced-motion fold. The fade that takes them landed on release/11.2.0 at `a763218bb`, so "it goes away with rc.5" now stands. I did not re-measure the frames; round 1's critic and the build's `g20` did.
  2. The bare route swap is glass's: `startViewTransition` returns `runInstant(mutate)` under `prefersReducedMotion()` on `76414be25`, and fourier's router hands every route change to `routeTransition` (`web/src/router/index.ts:69`).
- **The consumers**, each read on its live line:
  - **value.js** (`b447e43`, 11.1.0): the dock is `:collapse="isDesktop ? 'open' : false"`.
  - **keyframes.js** (`fae4b7c`, 11.1.0): the chrome dock rests closed, and the transport dock is closed except on a phone.
  - **daraksha** (`2ae018b`, 11.0.2): no menu or list trigger.
  - **gaggle**: popover triggers only (`site-r-w6`; `origin/master` is from May and has no dock).
  - **Home Assistant** (local `master`, `725c243`, 2026-12-04; `origin/master` is from July): the shell dock folds on a scroll and on idle, so its note's "would" case is reachable.
  - **The invitation** (`refine`, `4be4436`, 11.1.3): the site dock seats `DockControl`s only.

  Each note's conclusion holds. The cure only stops arming the keepalive and adds the off-dock retire, and I found no regression on any of them.
- **Writing law.** `rg -P -i -f register-lint.pattern` finds 0 hits in ROOT.md, LANDING.md, SITES.md, both patches, this section and every file I wrote under `tools/critic-r2/`. The source comment carries no ids, and the site notes are signed and carry no internal ids.
- **Round 1's items.**
  - **B1** is closed by taking the variant; the notes now state the rule the code keeps.
  - **B2** was closed at 01:19, but is open again (B2 below).
  - **B3** is closed in SITES; the CHANGELOG reopens it (B1 below).
  - **Smaller items 1 to 5** are closed.

### Blocking

**B1. The rc.5 CHANGELOG line states a browser behaviour no shipping browser showed.**

The line says: "Since 11.1.2 the tap's click goes to the clear layer a touch-opened menu lays over the page, or is never sent, so the dock never saw the press end."

"Or is never sent" was read only in Playwright's WebKit, which ROOT and SITES both say is not Safari. SITES now says so ("Playwright's WebKit; Safari itself wasn't run"); the CHANGELOG, the most widely read of the three, does not. Two fixes, either of which is enough:

- Drop the clause: "Since 11.1.2 the tap's click goes to the clear layer a touch-opened menu lays over the page, so the dock never saw the press end."
- Qualify it ("or, in some engines, is not sent at all").

The 11.1.5 line doesn't carry the clause.

**B2. LANDING names a base and an rc.5 order that no longer hold.**

- **The base.** LANDING says `press-1120.patch` applies on "`release/11.2.0` as it stands: `7985347cf`". At 01:53 the head was `76414be25`, with the sheet row, the dock's reduced-motion fade, the capsule slot and atlas-minor's Dialog and spring commits landed. The patch applies there unchanged (both blobs are the same). In Chromium the witness bites on the base and holds on the cure, and the dock suite with the patch is green (above). LANDING should name `76414be25` (or the head at its next read) and say which rows have landed and which are still to come; the dwell fold is still to come.
- **The rc.5 order.** LANDING lists the persistent room (G-1) in rc.5's order, and its stack tree `d9bfaa6d` includes it. The train moved G-1 to 11.2.1 at 00:54, before LANDING was written at 01:19. Drop it from rc.5's order, or move it to an 11.2.1 note. The patch shares no file with it either way.

### Smaller defects

1. **The CHANGELOG undercounts the mouse cases.** It says "Two older mouse cases are fixed with it". The desk press-drag-release pick (above) is a third, red on every base in both engines and green on every cure. Either name it ("a mouse press on a dock's menu trigger, dragged onto an item and released there, before a pick that folds the dock") or say "older mouse cases" without a count.
2. **"A scroll" reads as glass's.** Glass has no scroll fold; the sites' own scroll folds call `collapse()`. "A scroll that folds it" would be exact.
3. **LANDING's "(under Fixes, dock)" and "(Fixes)"** don't match the CHANGELOG, whose entries are a flat list with no subsections (rc.4, 11.1.4).
4. **A `git fetch` outside the allowed commands.** ROOT discloses one `git fetch` in `~/Programming/.glass-release-1120`. That checkout is a worktree of the main repo, so the fetch moved the main repo's shared remote-tracking refs. Its tree is clean and on `release/11.2.0`, so I found no harm. It should not recur.
5. **The off-dock rule and implicit capture.** The rule reads the pointerup's composed path. A touch's pointerup is aimed at the pressed seat wherever the finger lifts, so in an engine that ended a touch dragged off the dock with a pointerup rather than a cancel, the keepalive would stay as on the base. Chromium cancelled in all four directions I read, and Safari is unread. If the outward line "as soon as the press lifts off the dock" is meant for every pointer, a hit test at the lift point would cover touch too: `root.getRootNode().elementFromPoint(x, y)` checked with `root.contains`. Otherwise it is a reading to keep in ROOT. Not blocking.
6. **The keepalive's paint order is not booked.** ROOT's first unrelated reading says a quick press that folds the dock never gets its click on the kept control, in both engines, on base and cure. Only the 900 ms hold activated Origin in my reads, and the vertical dock's quick tap did too. ROOT routes it "for the dock lane", but no train row holds it. It needs a row, or the keepalive does less than its tests say.
