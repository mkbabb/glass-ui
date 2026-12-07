# glass-ui 11.2.1: the landing, part two

Build seat, `claude-opus-5-5`. Round 1 from 04:38 EST on 2026-12-07, round 2 from 06:42, round 3
from 08:35, by this Mac's clock. Round 2 cured the critic's two blocking items of its round 1 and
took its should-fix items where a cure was in reach. Round 3 cures the critic's round-2 blocking
item (`critique.md`, round 2: a capsule seat that acts on the press itself, a menu or a select,
still acted from the hidden capsule as a hover opened the dock), records its two should-fix items,
and reads the head again.

## The branch

- `release/11.2.1`, in the worktree `/Users/mkbabb/Programming/.glass-release-1121`, from the
  head the first landing left (`ac9de04cd`). Nothing on the branch was amended, moved or dropped.
- 31 new commits on top: round 1's 22 (to `fb4c2e290`), round 2's six (to `c19ea82d7`) and round
  3's three. The head is `63f2dc716`. The worktree is clean (its ignored `dist/` and `dist-demo/`
  are round 3's head reads' builds).
- Nothing is pushed, tagged or published.

How it was put together:
- In the first landing's scratch tree, `../land-1121/trees/stack`: round 1 on branch `land2` from
  `4a9f4a5` (the scratch tree's commit for `ac9de04cd`), round 2 on branch `land2r2` from `land2`
  (`ac39239`, `fb4c2e290`'s tree outside `docs/`), round 3 on branch `land2r3` from `land2r2`
  (`b29c09c`, `c19ea82d7`'s tree outside `docs/`).
- Round 1's capsule rows were cherry-picked from the capsule lane's branch `r2` (fetched as
  `cf/r2`) and the dock lane's from its branch `r4` (`dk/r4`), with three-way merges where the
  dock's rows meet the capsule's. Round 2's rows were made in the scratch tree. Messages are in
  site words with no internal ids (`~/.dev-logs/glass-1121/land2/msg/`,
  `~/.dev-logs/glass-1121/land2r2/msg/`). The author is Mike Babb on every commit.
- Each series went to the release branch by `git format-patch --binary` and `git -C <worktree>
  am` (`~/.dev-logs/glass-1121/land2/patches-final/`, 22 patches;
  `~/.dev-logs/glass-1121/land2r2/patches/`, six; `~/.dev-logs/glass-1121/land2r3/patches/`,
  three). The scratch head (`072e1c7`) and the release head hold the same `src`, `tests`, `demo`,
  `package.json`, `CHANGELOG.md` and `.bundle-ratchet`.

The order: the capsule first (its rows 01 to 06, then its press cure), then the dock lane's rows
in their numbers' order (01 to 10, 12, 13; 11 was withdrawn by the lane), so the dock's rows 01
and 12 are re-cut over the capsule, as its ruling has it. Then the CHANGELOG, the boot graph and
the ratchet. Round 2's rows go on top: the two blocking cures, the press between seats read in
every engine, the CHANGELOG, the ratchet, and a second CHANGELOG commit that drops a corner claim
the base read did not hold (below). Round 3's three go on top of those: the press cure, the
CHANGELOG line it changes, and the ratchet.

## The commits

"Units" means the row's own unit cases, inside the full suite on the head (361 files, 3,156 passed
and 5 expected fails of 3,161). The witnesses are below. Round 2 read every witness again on its
head against round 1's (`r1`, `fb4c2e290`'s tree): every round-1 verdict below stands on the round-2
head unless the row says otherwise. Round 3 read again, on its head, every witness its row can reach
(below); the others stand as round 2 read them.

| # | commit | row | lane | witness | state |
| --- | --- | --- | --- | --- | --- |
| 1 | `1b1cce064` fix(dock): a folded dock's capsule is hidden and inert, and no part of the folded face | 01, with the `data-persistent` comment | capsule | fission `folded`, `room`, `focus`; `GlassDock.capsule.test.ts` | GREEN on its columns in Chromium (six contexts) and WebKit (four), rounds 1 and 2; units pass |
| 2 | `c57f827db` fix(dock): the capsule parts from the dock's trailing end as the dock opens, and merges into it as it folds | 02 | capsule | fission `law`; the paint read | GREEN, rounds 1 and 2 |
| 3 | `44ff7a4c8` fix(dock): under reduced motion the capsule's seats fade in where they land and out where they stood | 03, with the fade's fifth part | capsule | fission `reduce`; `dockMorphMeasure.capsule-fade.test.ts` | GREEN, rounds 1 and 2; units pass |
| 4 | `5705c0066` docs(dock): the capsule's README section and demo story | 04 | capsule | the demo build | built |
| 5 | `b24a46167` fix(dock): what a capsule seat opened closes as the dock folds | 05, `onPressStart` taking the linger | capsule | fission `popover`, `focus`, `dwell`; `GlassDock.capsule.test.ts` | GREEN but `popover` NOFOLD at 1440 (below), rounds 1 and 2; units pass |
| 6 | `fde93e42d` docs(dock): the capsule holds any number of seats, and a run that runs out of room gives way | 06, without its CHANGELOG hunk | capsule | README | landed |
| 7 | `2b48fe471` fix(dock): a capsule seat pressed as the dock folds keeps its click | the press cure (new) | landing | `pressprobe`; `GlassDock.press-keepalive.test.ts` | lands the click 11.2.0 lands while the seat stays under the pointer, Chromium and WebKit (below); the unit case red before, green after |
| 8 | `054a547f6` fix(dock): a capsule dock's plates keep the dock's own corner in every posture, whatever the host sets on .glass-dock | 01, re-cut | dock | the paint read; `cap-*`, `nest`, `paint:cap-*` | the host corner off the plates (0 pixels over 16/255), both engines, 1000, 1440 and 390 wide; the steps that remain are named below |
| 9 | `24c815904` fix(dock): a separator's ends are round | 02 | dock | round-1 `sep` | as the lane's cure, both engines, rounds 1 and 2 |
| 10 | `a2a4599cd` fix(dock): a tab seat's icon stands off its word | 03 | dock | round-1 `tabgap` | as the lane's cure, both engines, rounds 1 and 2 |
| 11 | `57eb4f659` fix(dock): a press between a dock's seats keeps focus where it was | 04, narrowed | dock | `drag4`, `cedit4`, `capgap`, round-1 `ring`; `GlassDock.press-focus.test.ts` | holds in Chromium and WebKit, light and dark, at 1000, 1440 and 390; in Firefox with row 25 (below); units pass |
| 12 | `54c97cd0d` fix(dock): data-reserve passes presses through only on a wrapper that holds a dock | 05 | dock | round-1 `reserve` | as the lane's cure, both engines |
| 13 | `fd937c133` fix(dock): tab seats, layer tabs and a dock-size theme toggle take the 44 px touch floor on a coarse pointer | 06 | dock | round-1 `coarse` | as the lane's cure, both engines |
| 14 | `193740bf3` perf(dock): the dock waits on web fonts only where no ResizeObserver runs | 07 | dock | `GlassDock.fonts-wait.test.ts` | passes in the head's suite |
| 15 | `c80d56b78` fix(dock): a tap into a frame on the page folds an open dock | 08 | dock | round-1 `frame`, `framectrl`; round-2 critic `frametap`, `presstap`, `shadow`; `GlassDock.frame-tap.test.ts` | folds at once in Chromium and in WebKit (round 2's `frametap`, below); units pass |
| 16 | `23b08e18f` fix(pager-dots): the active end dot of a bare rail is whole | 09 | dock | `worm-containment.test.ts` | passes in the head's suite |
| 17 | `575ba7448` fix(dock): a finger resting on an open dock's control holds the dock open | 10 | dock | `GlassDock.finger-rest.test.ts`, one case of `GlassDock.linger.test.ts` | passes in the head's suite |
| 18 | `e97039a35` perf(dock): a capsule dock's plate runs the dock's own cut-cap keyframes | 12, re-cut | dock | `g-dock-lattice.test.ts`; `cap-*`, `end:ovf-*` and the Reduce Motion corners | as row 8; the lattice case passes |
| 19 | `e2fb20a9d` perf(labeled-switch): a LabeledSwitch's Switch takes its label as its aria-label, so it reads no label text after it mounts | 13 | dock | `labeled-switch-mount-read.test.ts` | passes in the head's suite |
| 20 | `e1910edd0` docs(changelog): 11.2.1 names the dock's capsule and the dock fixes | the CHANGELOG | landing | the register lint | clean; two of its capsule lines narrowed by rows 26 and 28 |
| 21 | `c78261ae1` test(boot-graph): the byte ceiling follows the dock's capsule and fixes, 494 -> 495 KiB | the boot graph | landing | the gate on a fresh `dist-demo` | passes on round 2's tree too (506,654 B) |
| 22 | `fb4c2e290` chore(build): bundle-ratchet rebind 3254548 -> 3257679 (...) | the ratchet | landing | `verify:package` | superseded by row 27 |
| 23 | `6414dddec` fix(dock): a capsule seat pressed while the dock opens waits for the dock, as a run seat does | the critic's B1 (new) | landing | `GlassDock.click-integrity.test.ts` (two cases); `expandpress` | the case red before, green after; no hidden capsule seat takes a click on the head, Chromium and WebKit, six contexts (below) |
| 24 | `811cee56e` fix(dock): a folded card or rounded capsule dock's cast takes its plates' corner | the critic's B2 (new) | landing | `restcorner`; the paint read | the folded root on its plates' 16 px in both engines, 1440 and 390, light and dark; the first frame steps less than round 1's in light (below) |
| 25 | `799968bc8` fix(dock): a press between seats reads the text's selectability as it inherits | the critic's S2 (new) | landing | `GlassDock.press-focus.test.ts` (one case); `cedit4`, `drag4`, `capgap` | the case red before, green after; Firefox holds the press between seats on the head and let it through on round 1's; Chromium and WebKit unchanged |
| 26 | `a74e1a7f6` docs(changelog): 11.2.1's capsule lines say what its press and its corners do | the CHANGELOG | landing | the register lint | clean |
| 27 | `3198525fd` chore(build): bundle-ratchet rebind 3257679 -> 3257911 (...) | the ratchet | landing | `verify:package` | superseded by row 31 |
| 28 | `c19ea82d7` docs(changelog): 11.2.1's capsule corner line claims no step it cannot keep | the CHANGELOG | landing | the register lint; `consumer-prose.test.ts` | clean; 6 of 6 |
| 29 | `8ae5c93d2` fix(dock): a press where a hover opened the dock reaches no capsule seat, so a capsule menu or select stays shut | the critic's round-2 B1 (new) | landing | `GlassDock.click-integrity.test.ts` (three cases, a `DockTrigger` capsule seat); `menupress`, `expandpress`, `pressprobe`, fission, `dblpress` | the cases red before, green after; no hidden capsule seat opens a menu, a list or a popover or takes a click on the head, and a press re-aimed onto a seat mid-morph lands, in both engines, six contexts each, light and dark, 1440 and 390, Reduce Motion included (below) |
| 30 | `15bd0d836` docs(changelog): 11.2.1's capsule line says a press where a hover opened the dock reaches no capsule seat | the CHANGELOG | landing | the register lint; `consumer-prose.test.ts` | clean; passes in the head's suite |
| 31 | `63f2dc716` chore(build): bundle-ratchet rebind 3257911 -> 3258155 (...) | the ratchet | landing | `verify:package` | CLEAN, the pack 3,258,155 B unpacked, equal to the ratchet, on the head (`63f2dc716`) |

## Round 3: the critic's round-2 items

### B1, a capsule seat that acts on the press: cured (row 29)

- **Cause.** Row 23 put the capsule under the click guard, which holds only a click. glass's own
  `DockTrigger for="dropdown"` opens its menu on `pointerdown` (`DropdownMenuTrigger
  action="pointerdown"`), and `for="select"` sits on reka's `SelectTrigger`, which opens on a
  mouse's `pointerdown`. So a quick press at a folded dock's trailing end, as a hover opened it,
  still opened a hidden capsule seat's menu or list (the critic's `menupress`, round 2).
- **Cure, at the root: the race's press reaches no capsule seat.** The guard
  (`useDockClickIntegrity.ts`) marks the race on the root. At a flip a press did not cause, with
  the pointer on the dock, it sets `data-press-race`; the pointer's first move more than
  `REAIM_PX` (6 px) from where it stood at the flip lifts it, and so does a fold. capsule.css
  takes the capsule off the pointer under the mark while the dock morphs:
  `.glass-dock[data-capsule][data-morphing][data-press-race] > .dock-controls > .dock-capsule {
  pointer-events: none }`. The press then hits the dock (its root or the capsule's plate), so
  every listener of a press on the dock's background runs, the root's bubble-phase ones and the
  document's included, and no capsule seat hears the `pointerdown`, the `mousedown`, the focus or
  the click; the guard swallows that click as before. The mark is the race as the guard already
  defines it (the re-aim arm), so a press after the pointer moves still lands on the seat under
  it, and a dock a press opened (a press dock, a tap) is unchanged.
- **Why not the critic's two sketches.** The CSS sketch keyed on `[data-morphing].expanded` alone
  also takes every re-aimed press off the capsule until the spring settles. A hold of the race's
  `pointerdown` at the root's capture phase (`stopPropagation`) would stop the root's
  bubble-phase listeners and the document's (a reka layer's outside press) with it, and the
  compatibility `mousedown`, which that hold does not stop, would still reach the hidden seat and
  focus it. Neither was built here; this is read from the code.
- **Units.** Three cases in `GlassDock.click-integrity.test.ts`, on a `DockTrigger for="dropdown"`
  capsule seat: the capsule matches the stylesheet's no-pointer rule while the pointer stays where
  a hover opened the dock, and not once the morph settles; a move of 3.6 px keeps the rule and a
  move past 6 px lifts it; a dock a press opened, and a dock folding, leave the capsule live.
  happy-dom computes no `pointer-events` from a stylesheet, so the cases read capsule.css's rule
  and ask whether the capsule matches it. Without the cure the three fail (`b1-red.log`); with it
  `click-integrity`, `press-keepalive`, `capsule` and `press-focus` pass, 43 of 43
  (`b1-green.log`; `~/.dev-logs/glass-1121/land2r3/units/`).
- **Browser** (`tools/r3/menupress.mjs`, the critic's probe on the critic's page over each tree,
  `place=end`, a press 18 px inside the folded dock's trailing end, released at once;
  `readings/r3/menu-*`). Cells: `sync` 0 and 40 ms after the root first carries `data-morphing`,
  `arrive` 120 and 200 ms after the pointer arrives, and `reaim`, new: 110 ms after
  `data-morphing` the pointer moves 20 px up, then onto `music` where it is drawn, and presses
  there. `music` is a `DockTrigger` for a DropdownMenu (`dropdown`), for a Select (`select`), or a
  PopoverTrigger, which opens on click (`popover`). `r2` is round 2's head, `head` this round's.

Both engines (Chromium 149, WebKit 26.5), both trees, six contexts each: light and dark at 1440 and
390 with full motion, and Reduce Motion at light 1440 and dark 390; 144 cells an engine (`python3
tools/r3/menutable.py` over `menu-chromium.json`, and over `menu-webkit.json` with
`menu-webkit-rest.json` and `menu-webkit-rest2.json`, which read the cells the stopped WebKit run
left; below, "Browser witnesses on the head"). "Acted" is a menu or a list opened, a popover shown,
or a click counted on the capsule seat.

| engine | context | cells r2 / head | a hidden capsule seat acted, r2 | on head | re-aimed press lands, r2 / head |
|---|---|---|---|---|---|
| chromium | light-1440-full | 15 / 15 | dropdown sync 0; select sync 0 | none | dropdown, select, popover / dropdown, select, popover |
| chromium | dark-1440-full | 15 / 15 | dropdown sync 0; select sync 0 | none | dropdown, select, popover / dropdown, select, popover |
| chromium | light-390-full | 15 / 15 | dropdown sync 0; select sync 0; select sync 40; select arrive 120 | none | dropdown, select, popover / dropdown, select, popover |
| chromium | dark-390-full | 15 / 15 | dropdown sync 0; select sync 0; select sync 40; select arrive 120 | none | dropdown, select, popover / dropdown, select, popover |
| chromium | light-1440-reduce | 6 / 6 | none | none | - / - |
| chromium | dark-390-reduce | 6 / 6 | none | none | - / - |
| webkit | light-1440-full | 15 / 15 | dropdown sync 0; select sync 0 | none | dropdown, select, popover / dropdown, select, popover |
| webkit | dark-1440-full | 15 / 15 | dropdown sync 0; select sync 0 | none | dropdown, select, popover / dropdown, select, popover |
| webkit | light-390-full | 15 / 15 | dropdown sync 0; select sync 0; select sync 40 | none | dropdown, select, popover / dropdown, select, popover |
| webkit | dark-390-full | 15 / 15 | dropdown sync 0; dropdown sync 40; select sync 0; select sync 40 | none | dropdown, select, popover / dropdown, select, popover |
| webkit | light-1440-reduce | 6 / 6 | none | none | - / - |
| webkit | dark-390-reduce | 6 / 6 | none | none | - / - |

- Across both engines, 36 of `r2`'s race presses hit a capsule seat at opacity 0.10 or less (`music`
  32, `theme` 4, the latter at 390 in WebKit); the menu and select seats opened in every full-motion
  context, as the critic read. On the head every race press read the mark (`race true`) and hit the
  dock or a run seat (`card2`, `card4`), and no capsule seat acted in any cell. The popover seat,
  which opens on click, acted in no race cell on either tree (row 23's guard drops that click).
- The re-aimed press landed on the seat under it on both trees in every full-motion context, with
  the capsule at opacity 0.74 to 0.84 at the press and the mark lifted (`race false`).
- The head sends to the dock only presses round 2 already lost: each race press that hit a capsule
  seat on `r2` either opened a hidden seat or had its click held, and from `arrive` 200 the capsule
  has left the pointer on both trees. Under Reduce Motion no press hits a capsule seat on either
  tree.

- **What stays, named and routed to the tenth dock pass** with these readings:
  - A run seat that acts on the press still acts under the race's press, as in 11.2.0: the guard
    holds only its click, and this cure takes the capsule alone off the pointer (a run seat comes in
    visible, a capsule seat at nothing). In `expandpress`'s head cells (`readings/r3/expand-*`) the
    press at 1440 from `sync` 40 on (WebKit dark from `sync` 80) lands on a run seat (`card4`),
    whose click the guard holds; a menu trigger there would open on its `pointerdown`. value.js
    (`DockViewSelect`, `MobileMenuDropdown`), keyframes (`ChromeDock`'s scene select and menus) and
    fourier (`UserSlugBar`'s account menu) put a `DockTrigger` for a menu or a select in a dock; the
    CHANGELOG and the letters claim the capsule only, and the run's half is the tenth pass's.
  - On a press dock, a second press 30 ms after the press that opened it, at the same point, opens
    the hidden capsule's menu (`readings/r3/dbl-*`, the critic's `dblpress` on the head): in
    Chromium at 390 dark, as the critic read on round 2's head; in WebKit, read for the first
    time, at 1440 light and 390 dark, and at 390 dark the popover seat's popover too. At +90 and
    +160 ms nothing hidden acts in either engine. The re-aim arm passes every press after a flip
    a press caused, by design, and row 29 leaves a press dock as it was.

### S1 (round 2), the step at the leading end: routed

The critic's reading (`critic/r2/paint-cs-chromium-1440.json`): with the root's corner
counter-scaled by the box scale mid-morph, the leading 48 columns of the first frame and the last
move the same pixels as on the head, so the step that remains at the leading end is not the root's
corner. It goes to the tenth dock pass with the seam line where the capsule parts (the capsule
lane's S5), with that reading, so the pass does not start from the corner. Nothing on the branch
changes for it.

### S2 (round 2), row 23's message

Row 23's message says the press "is held until the dock settles"; the guard swallows that click
and nothing replays it (the CHANGELOG's "dropped" is right). It is on the branch; the owner's to
reword before the tag, with N1 and N2 below.

## Round 2: the critic's items

### B1, a hidden capsule seat taking a press begun as the dock opens: cured (row 23)

- **Cause.** The click guard (`useDockClickIntegrity.ts`, `onClickCapture`) passes a press begun
  mid-morph inside `.dock-persistent`. The capsule keeps that class, and since row 1 it is hidden
  while folded and comes in with the expand. So a quick press at a folded dock's trailing end, as
  a hover opens it, landed on a capsule seat at opacity 0.
- **Cure.** The critic's line: the persistent arm reads `.dock-persistent:not(.dock-capsule)`, with
  the comment saying why. The re-aim arm is unchanged, so a press aimed after the dock opened still
  lands, and a press begun at rest is untouched (row 7's press is begun at rest).
- **Units.** Two cases in `GlassDock.click-integrity.test.ts`: a capsule seat pressed where the
  pointer stood as a hover opened the dock, and a run seat under the same press. Without the cure
  the capsule case fails (1 of 10, `~/.dev-logs/glass-1121/land2r2/b1-red.log`); with it,
  `click-integrity`, `press-keepalive` and `capsule` pass, 34 of 34 (`b1-green.log`).
- **Browser** (`tools/r2/expandpress.mjs`, the critic's probe on the landing's page, `place=end`,
  a press 18 px inside the folded dock's trailing end, released at once; `readings/r2/expand-*`).
  Cells: `sync` 0, 40, 80 ms after the root first carries `data-morphing`, `arrive` 120, 200,
  280 ms after the pointer arrives, and the leading end at `sync` 0.

  | engine | context | round 1's head: capsule clicks taken (the seat's opacity at the press) | round 2's head |
  | --- | --- | --- | --- |
  | Chromium 149 | light 1440 | `sync` 0 (0) | none |
  | | dark 1440 | `sync` 0 (0) | none |
  | | light 390 | `sync` 0, 40, `arrive` 120 (0) | none |
  | | dark 390 | `sync` 0, 40 (0) | none |
  | WebKit 26.5 | light 1440 | `sync` 0 (0) | none |
  | | dark 1440 | `sync` 0 (0) | none |
  | | light 390 | `sync` 0, 40 (0), 80, `arrive` 120 (0.06) | none |
  | | dark 390 | `sync` 0, 40 (0), 80, `arrive` 120 (0.08) | none |

  The run seat under a press at the leading end is held on both heads, in every context. Under
  Reduce Motion (light 1440, dark 390) no `sync` cell reads (the root never carries
  `data-morphing` within 3 s, on both heads), and no `arrive` cell takes a capsule click on either.

### B2, the folded root's corner against its plates': cured (row 24)

- **Cause.** Row 1 takes `data-persistent` off a capsule-only dock, so morph.css's settled-fold
  rule draws the root as `--radius-circle`, while the re-cut put the plates on
  `--_dock-capsule-lead` (16 px). The root carries the folded cast.
- **Cure.** The critic's rule in `capsule.css`: a settled folded capsule dock's root takes
  `--_dock-capsule-lead`, keyed as morph.css's circle rule is (horizontal, not the pill).
- **The rest** (`tools/r2/restcorner.mjs`, `readings/r2/rest-*`): in Chromium and WebKit, at 1440
  and 390, light and dark, a folded card or rounded capsule dock's root reads 50% on round 1's head
  and 16 px on round 2's, its plate 16 px on both. A vertical card or rounded dock and every pill
  read root and plate equal on both heads (16 px vertical, 28 px or 29 px pill), so the rule needs
  no vertical arm. The twin with no capsule rests on 50% on both.
- **The paint read** (`tools/r2/paint.mjs`, round 1's `recut/paint.mjs` with a 390 viewport;
  pixels over 12/255 against the folded rest, the dock's clip plus 24 px; `readings/r2/paint-*`):

  | engine, width | shape, scheme | 11.2.1 before this landing | round 1's head | round 2's head |
  | --- | --- | --- | --- | --- |
  | Chromium, 1440 | card, light | 552 / 544 | 363 / 391 | 357 / 384 |
  | | rounded, light | 462 / 459 | 490 / 406 | 364 / 391 |
  | | card, dark | 454 / 492 | 382 / 382 | 382 / 382 |
  | | rounded, dark | 384 / 423 | 382 / 382 | 383 / 383 |
  | Chromium, 390 | card, light | 506 / 525 | 261 / 261 | 257 / 257 |
  | | rounded, light | 457 / 475 | 365 / 271 | 259 / 259 |
  | | card, dark | 501 / 507 | 237 / 237 | 237 / 237 |
  | | rounded, dark | 466 / 472 | 237 / 237 | 237 / 237 |
  | WebKit, 1440 | card, light | 528 / 528 | 559 / 491 | 471 / 471 |
  | | rounded, light | 420 / 420 | 559 / 491 | 471 / 471 |
  | | card, dark | 451 / 453 | 452 / 452 | 452 / 452 |
  | | rounded, dark | 373 / 373 | 452 / 452 | 452 / 452 |
  | WebKit, 390 | card, light | 466 / 466 | 447 / 383 | 368 / 368 |
  | | rounded, light | 369 / 369 | 447 / 383 | 368 / 368 |
  | | card, dark | 443 / 443 | 373 / 373 | 373 / 373 |
  | | rounded, dark | 375 / 375 | 373 / 373 | 373 / 373 |

  Each cell is the expand's first frame / the fold's last frame. The pill reads the same on both
  heads. In light the root's corner was the larger part of the step at the leading end (Chromium
  1440 rounded: columns 0 to 43 move 127 pixels on round 1's head, 58 on round 2's); in dark the
  cast is fainter than the 12/255 line and the rule changes nothing that counts.
- **What the reading does not hold.** A step remains on every tree: at the leading end 46 to 76
  pixels (Chromium) and 53 to 69 (WebKit) on round 2's head, card and rounded, at both widths,
  and at the trailing end the seam line where the capsule parts (the capsule lane's S5, routed to
  the tenth dock pass). On a rounded dock the trailing 44 columns move more on round 2's head than
  on 11.2.1 before this landing, where its capsule sat in the folded face: at 1440 Chromium light
  54 against 23 and dark 75 against 22, WebKit light 67 against 0 and dark 60 against 0; at 390
  WebKit light 48 against 2 and dark 41 against 4. In WebKit a rounded dock's whole first frame
  moves more than the base's at 1440 (471 against 420 light, 452 against 373 dark) and about the
  same at 390; a card dock's moves less than the base's, or the same, in every cell of both
  engines.
  So the CHANGELOG line that said "no longer steps its corners in one frame" (row 20), and the line
  that replaced it saying the trailing end "steps less" (row 26), both claimed more than the read;
  row 28 keeps what holds everywhere: the host's corner stays off the plates, and the capsule buds
  from the corner the folded dock shows. The invitation's letter says the same.
- **A host's corner on `.glass-dock`.** An unlayered host rule outranks the library's layers, so
  where a site sets `border-radius` on `.glass-dock` (the dock lane's `cap-*-h-999` cells, the
  invitation's 999px) the folded root keeps the host's corner on both heads (`rootR` 999px), as
  the open root does, and its plates keep 16 px. On round 1's head the bare cell's folded root was
  the circle too, which on these square folded boxes paints as 999px does, so `paint:cap-card-h-999`
  and `paint:cap-rounded-h-999` read the folded host cell equal to the bare one (largest channel
  difference 0); on round 2's head the bare root is 16 px and the folded difference is the open
  one's size: at most 12/255 in light and 2 in dark, 0 pixels over 16, in both engines, at 1000,
  1440 and 390. The rule cannot outrank the host; the invitation's letter says to drop the 999px
  on a rounded or card dock.
- **The owner's call.** A folded card or rounded capsule dock now rests on 16 px, root and plates,
  as 11.2.0's did (its capsule counted as persistent); its twin with no capsule rests on the
  circle. Whether a folded capsule dock should rest as the twin does is the owner's; if so, the
  plates' `--_dock-capsule-lead` and this rule move together.
- The critic also read that the round-1 record credited the leading step to the dock lane's routed
  item. The lane routed a scrolled run's step and an overflowing dock with no capsule; this cell's
  seats fit and its run sits at its start. The record above no longer says so.

### S1, the press a fold lands under: narrowed in the CHANGELOG and the letters (rows 26, 28)

The line now reads that a capsule seat pressed as the dock folds keeps its click while it stays
under the pointer, as in 11.2.0, and that a press starting on a capsule seat while a hover is still
opening the dock is dropped, as a run seat's is. The invitation's, Home Assistant's and every
site's letters say the same. Holding the capsule seat under the pointer as the run's leaving pane
is held was not built: it is a change to the fold's geometry, for the tenth dock pass.

### S2, row 4 read `user-select` as two engines compute it: cured (row 25)

`pressStartsDragOrSelection` climbs from the pressed element to the first computed `user-select`
(or `-webkit-user-select`) that is not `auto`, and holds the press when that value is `none`. In
Chromium and WebKit the hit already computes the inherited value, so nothing changes there; in
Firefox the pane computes `auto`, and the climb reaches the dock's `none`. Units: a case in
`GlassDock.press-focus.test.ts` (an `auto` span under the root's `none` is held, an `auto` span
under `user-select: text` is let through) fails without the cure and passes with it, 6 of 6
(`s2-red.log`, `s2-green.log`). Browser: `cedit4` in Playwright's Firefox 151 at 1000 × 800, light
(`readings/r2/dock-firefox-light.json`): a press between seats (`gap`) focused the run on round 1's
head (not prevented) and leaves focus on the field on round 2's (prevented); `drag4` (a drag and a
selection start) and `capgap` read the same as in Chromium and WebKit. Firefox is outside the
brief's engines; it was read once, for this row.

### S3, the frame tap in WebKit: read (row 15)

The dock lane's round-2 critic cells (`tools/r2/frame.mjs` on its page, `c2page`), on both heads, in
both engines: `frametap` (a finger's tap on a seat, then a mouse press into the frame), `presstap`
(a press dock) and `shadow` (the frame in a shadow root) fold the dock within 100 ms in WebKit and
in Chromium (`cccccccccccc` over 1.2 s), focus going into the frame. The lane's critic read the
cure the same way.

### S4, the brief's viewports: read

The dock lane's corner and press cells (`cedit4`, `drag4`, `capgap`, `cap-card-h-999`,
`cap-rounded-h-999`, `cap-pill-h-999`, `cap-card-v-999`, `end:ovf-card-h-none`,
`paint:cap-card-h-999`, `paint:cap-rounded-h-999`) ran at 1440 × 900 and 390 × 844, light and dark,
in both engines, on both heads (`readings/r2/dock-*-1440x900-*`, `dock-*-390x844-*`). The press
cells are identical on the two heads. The corner cells read as at 1000 × 800: rest corners card 24
open and 16 folded, rounded 16, pill 28; the leading corner steps at most 0.7 px a frame in
Chromium and 1.5 px in WebKit where the run sits at its start, and 14 px at the fold's start where
the run is scrolled to its end (routed, as before); the trailing corner up to 1.9 px (Chromium)
and 3.2 px (WebKit) through the bud. `paint:cap-*` reads the 999 host cell against the bare cell at 0
pixels over 16/255, open and folded (the folded cast's faint difference is under B2). The paint read and the rest read above ran at both widths.

### S5, the press table's 390 `card5` row: corrected

Round 2's press probe reads what is under the pointer at the press (`tools/r2/pressprobe.mjs`,
`readings/r2/press-*`). At 390 the open dock with `place=end` spans 0 to 270 px and the run's port
8 to 167.6 px, so `card5`'s centre lies outside the dock: the press lands on the page row, and the
outside press folds the dock 25 to 50 ms after it, in both engines and on both heads. With
`place=centre` at 390, `card5` sits under the capsule and the press lands on `theme`. So no 390
`card5` cell reads a run seat: the round-1 row "the wait, 390 dark, reduced, `card5` +40: lost" was
an outside press folding the dock, not the wait. The table below says so.

### Nits

- N1. Row 16's message carries a hash and a branch from the dock lane ("As 3c24e5b4c on
  inbound/atlas-fixes-on-11.1.0, unchanged."). It is on the branch and the brief forbids amending
  it; it is the owner's to leave or reword before the tag.
- N2. Row 7's message says the dock's wait can fold under a capsule press. On the head the
  resting-finger row (17) holds the wait under any held press, so only a host's `collapse()` can.
  On the branch; the owner's to reword before the tag.
- N3. `ROOT.md` lists the trees this round made and removed.
- N4 (round 3, the critic's S2). Row 23's message says the press "is held until the dock settles";
  the click is dropped. On the branch; the owner's to reword before the tag, with N1 and N2.
- N5 (round 3). Row 30's CHANGELOG line and the letters say a press "after the pointer moves"
  reaches the seat under it. The move that lifts the mark is one of more than 6 px from where the
  pointer stood at the flip; after a smaller one the press still goes to the dock until the morph
  ends (the unit case's 3.6 px move). Left as written; the owner's to sharpen if wanted.

## The rulings, where each went

### The capsule (its ruling at 04:36)

- **Rows 01 to 06 on top of the head.** As above; the version commit is not moved.
- **S1, the dock's rows 01 and 12.** Re-cut (rows 8 and 18). Row 01's bud floor is
  `min(var(--_dock-capsule-lead), var(--_dock-capsule-k))`, the corner the folded card shows at
  T 0, and the capsule's plate counter-scales the lead by g:
  `calc(var(--_dock-capsule-lead) / var(--_dock-capsule-g)) var(--_dock-capsule-lead)` on its
  trailing corners horizontally, transposed vertically. Row 12's single run-clip declaration
  carries `+ var(--_dock-capsule-bud)`. The re-cut was by hand over the capsule's `capsule.css`
  (`tools/recut01.py`, four conflicts; `tools/recut12.py`); every other file of both rows is the
  lane's own lines. Round 2 puts the folded root on the same corner (row 24).
- **S2, the CHANGELOG.** Row 06 (row 6) lands its README part without its CHANGELOG hunk. 11.2.0's
  published section is unchanged. "One to three" is left only in that section (as published).
- **S3, Home Assistant's letter.** In `SITES.md`: the house's own `collapse()` folds the dock under
  its People sheet, so the sheet's focus return finds a hidden, inert seat and drops to the body;
  the letter gives the two ways out.
- **S4, the invitation's letter.** `SITES.md` carries the ruling's figures (the 209.9 KB cap, the
  eight seats on one plate, 11.2.1's wait of 0.4 to 6 s) and asks for them to be read again from
  refine's head at the hour the letter goes.
- **The press a fold lands under.** Read in Chromium on 11.2.0 and on the head before the cure:
  the head lost the click. So the cure is its own row (7), with a unit case red before and green
  after. The capsule's `:inert` reads `pressKeepaliveLayer`, as the run's pane does.
- **The `data-persistent` comment** in `GlassDock.vue` says the capsule does not count, in row 1,
  the row that makes it so.

### The dock lane (its ruling at 03:42)

- **Row 04 lands narrowed** (row 11). `onRootMousedown` holds a main-button press only when it
  can do nothing but move focus: it lets the press through when the climb from the target to the
  pane passes an element whose `draggable` is true, or when the selectability the target inherits
  (row 25) is not `none`. The dock's own shell sets `user-select: none` and gives fields and
  `contenteditable` `text`, so a press on the dock's own background is still held. `drag4` reads
  the drag and the selection starting on the head in Chromium, WebKit and Firefox, light and dark.
- **S1, the press in the capsule's padding.** The CHANGELOG line names it ("A press in the padding
  of a capsule or a persistent region still moves focus to the page, as before."). `capgap` reads
  it in all three engines.
- **S2, rows 01 and 12 whole, re-cut over the capsule.** As above. `g-dock-lattice.test.ts` passes.
- **S3, DOCK-BYTES.** Below.
- **S4, the unbuilt items.** The lane's "Not built" and "Routed" tables are inputs to the tenth dock
  pass (11.3.0). This landing builds none of them.

## Corrections made at landing

- Row 1: the `data-persistent` comment. Row 3: the fade's fifth part, the priority (`const priority
  = el.style.getPropertyPriority("filter")`). Row 5: `onPressStart`'s line takes the linger. Row 6:
  without its CHANGELOG hunk. Row 7: new. Rows 8 and 18: re-cut. Row 11: narrowed.
- Round 2: rows 23 to 25 (the critic's B1, B2 and S2), rows 26 and 28 (the CHANGELOG narrowed),
  row 27 (the ratchet).
- Round 3: row 29 (the critic's round-2 B1), row 30 (the CHANGELOG's press sentence), row 31 (the
  ratchet).

## The press a fold lands under

`tools/pressprobe.mjs` (round 1) and `tools/r2/pressprobe.mjs` (round 2, with the read at the
press) on the landing's capsule page: a mouse press goes down on a seat of an open dock, the dock
folds while it is down, and the press comes up 0, 40 or 900 ms into the fold. Seats: `theme` (a
capsule seat, centre and end placement) and `card5` (a run seat). Folds: the host's `collapse()`
120 ms into the press, and the dock's own wait (a press dock).

| fold | seat | released at | 11.2.0 (round 1) | head before the press cure (round 1) | round 1's and round 2's heads |
| --- | --- | --- | --- | --- | --- |
| `collapse()`, 1440 light | `theme`, centre and end | +0 | lands | lost (the seat inert under the pointer) | lands, both engines |
| `collapse()`, 1440 light | `theme` | +40 | Chromium lost, WebKit lands | lost | Chromium lost; WebKit lands or is lost by the cell (the seat leaves the pointer near 40 ms) |
| `collapse()`, 1440 light | `theme` | +900 | lost | lost | lost |
| `collapse()`, 1440 light | `card5` | +0, +40 | lands | lands | lands |
| the wait, 1440 light | `theme`, `card5` | +40, +900 | folded at 6 s, lost | no fold in 9 s | no fold in 9 s |
| `collapse()`, 390 dark, reduced | every seat | +0, +40, +900 | lost | lost | lost (the fold is one frame) |
| `collapse()`, 390 dark, full | `theme` | +0 | (not read) | (not read) | lands; at +40 by the cell, at +900 lost |
| `collapse()` or the wait, 390, `card5` | `card5` | any | (the press misses `card5`) | | at `place=end` the press lands outside the dock, whose outside press folds it at 25 to 50 ms; at `place=centre` it lands on `theme` (S5) |

- Round 2's heads read the same in every cell but the +40 releases, where the seat leaves the
  pointer within a frame of the release: Chromium dark 390 end `theme` +40 lands on round 1's head
  and not on round 2's; WebKit light 1440 centre +40 the other way and end +40 this way. Neither
  round-2 row touches a press begun at rest.
- On the heads the wait folds no dock under a held mouse press within 9 s, where 11.2.0 folded at
  6 s and lost the click: the resting-finger row (17) holds the wait under any held press.

## The re-cut corners at the morph's ends

Round 1's read (`tools/recut/paint.mjs`, the capsule critic's round-1 `paint` read, 1440):
- On the capsule alone (`fission`, its rows without the dock's), a folded card or rounded capsule
  dock's first frame is a rounded rectangle with a half-disc bud at the trailing end and a seam
  line between. On the landed head the trailing cap keeps the folded dock's corner: Chromium
  trailing cap (columns 96 to 114) 108 / 108 → 36 / 36 (card, light), 154 / 103 → 91 / 40 (rounded,
  light), 76 → 27 and 79 → 29 (dark); WebKit 112 / 78 → 96 / 62 (light), 61 and 56 → 45 (dark).
- What is left at the trailing end is the seam line at the bud's leading edge (the capsule critic's
  S5, routed to the tenth dock pass), which WebKit paints more strongly.
- Round 2's root rule and its read are under B2 above.

## The CHANGELOG

- Row 20 extends 11.2.1's section. The defaults list opens on the capsule ("a folded dock hides its
  `#capsule`, which buds from the dock's trailing end as it opens and merges back as it folds, and a
  dock with a capsule needs a folded face of its own"), then the press between seats, the frame
  tap, the resting finger and the 44px floor. Under Dock, the capsule's posture is the headline,
  then the capsule dock's corners, the press between seats (with the padding exception), the frame
  tap, the resting finger, the 44px floor, `data-reserve`, the separators and tab seats, and the
  font wait; the first landing's entries follow. Under Controls, the bare PagerDots rail's end dot
  and the LabeledSwitch's mount.
- Row 26: the capsule headline's press sentence reads "A capsule seat pressed as the dock folds
  keeps its click while it stays under the pointer, as in 11.2.0, and a press that starts on a
  capsule seat while a hover is still opening the dock is dropped, as one on a run seat is."
- Row 28: the corners entry ends "The capsule buds from the corner the folded dock shows. Its
  stylesheet is smaller too: its plate runs the dock's own cut-cap keyframes." (B2 above.)
- Row 30: the capsule headline's press sentences read "A capsule seat pressed as the dock folds
  keeps its click while it stays under the pointer, as in 11.2.0. While a hover is still opening
  the dock, a press where the pointer rested reaches no capsule seat: its click is dropped, as a
  run seat's is, and a menu or select in the capsule stays shut. A press after the pointer moves
  reaches the seat under it." It claims the capsule only: a run seat's click is dropped, and a
  run seat's menu or select is not claimed (round 3's B1 above). The paragraph's last line is
  rewrapped into it.
- The register lint is clean on the section and on every round-2 and round-3 message. 11.2.0's
  section is unchanged.

## The boot graph

Round 1's `c78261ae1` set the ceiling to 495 KiB (506,880 B) over a graph of 506,580 B. On a fresh
`dist-demo` of round 2's committed tree (`a2d5434` in the scratch tree, the ratchet's commit; rows
26 and 28 change only `CHANGELOG.md`), the demo's eager graph is 57 modulepreloads and one entry,
506,654 B: the round's rows add 74 B (the guard's selector and the selectability climb, in the
script both shell docks mount at boot), under the ceiling by 226 B. `tests/gates/boot-graph.test.ts`
passes on it, 14 of 14 (`~/.dev-logs/glass-1121/land2r2/measure/`). No rebind.

Round 3, on a fresh `dist-demo` of its committed tree (`28bcc5f` in the scratch tree; the ratchet
commit changes only `.bundle-ratchet`): 57 modulepreloads and one entry, 506,758 B. Row 29 adds
104 B (the race mark in the guard, in the script both shell docks mount at boot), under the
ceiling by 122 B. `tests/gates/boot-graph.test.ts` passes on it, 14 of 14
(`~/.dev-logs/glass-1121/land2r3/measure/`). No rebind; the head's own demo build reads the same
(below).

## The ratchet

Row 27: `.bundle-ratchet` 3,257,679 → 3,257,911 (+232 B), `npm pack --dry-run` after the library
build of the committed tree (`~/.dev-logs/glass-1121/land2r2/measure/`): `capsule.css` +131 (row
24's rule and its comment) and `dock.js` +101 (rows 23 and 25). `CHANGELOG.md` is not in the pack,
so rows 26 and 28 move nothing. `verify:package`: CLEAN and equal at `3198525fd` and again at
`c19ea82d7` (`head/verify-c19ea82d7.log`).

Row 31: `.bundle-ratchet` 3,257,911 → 3,258,155 (+244 B), `npm pack --dry-run` after the library
build of the committed tree (`28bcc5f`; `~/.dev-logs/glass-1121/land2r3/measure/`): `dock.js` +131
(the race mark) and `capsule.css` +113 (the rule and its comment). Row 30 is `CHANGELOG.md` only.
`verify:package` on the head: CLEAN, the pack 3,258,155 B unpacked, equal to the ratchet
(`head/verify.log`).

## DOCK-BYTES

The CSS slim lands with these fixes; the script costs go to 11.3.0 (the dock redesign), as the dock
lane's ruling at 08:28 had it. Row 18 is the CSS slim: the capsule's plate runs the dock's own
cut-cap keyframes through three private values, in place of four keyframe sets of its own. Measured
on the library build (`tools/bytes/gz.mjs`, gzip level 9):

| build | `dock.js` raw / gz | the dock's CSS raw / gz |
| --- | --- | --- |
| v11.2.0 | 94,213 / 27,478 | 62,383 / 14,055 |
| release/11.2.1 before this landing | 96,207 / 28,177 | 63,370 / 14,245 |
| with the capsule and its press cure | 96,786 / 28,308 | 65,054 / 14,362 |
| round 1's head | 97,978 / 28,593 | 64,108 / 14,314 |
| round 2's head | 98,079 / 28,618 | 64,239 / 14,329 |
| round 3's head | 98,210 / 28,663 | 64,352 / 14,354 |

Against 11.2.0, 11.2.1's dock script is 1,185 B gzipped larger and its CSS 299 B. The invitation's
letter gives these figures (about 1.2 KB and 0.3 KB; the capsule's part about 0.2 KB of script and
0.15 KB of CSS).

## The head's reads

Round 3: all under `~/.claude/guard/guarded`, on the release worktree at the head, `63f2dc716`,
in this order, each under this seat's lock; logs in `~/.dev-logs/glass-1121/land2r3/head/`
(`tools/r3/heads.sh`):
- `npm run build`: built (57 s).
- `npm run typecheck` (source and tests), after the build: clean.
- `npm run demo:dist:build`: built; its eager graph is 57 modulepreloads and one entry, 506,758 B,
  as the committed-tree measure read (`eager.txt`).
- `vitest run --maxWorkers=2`: 361 files, 3,156 passed and 5 expected fails of 3,161, no failure
  (round 2: 3,153 of 3,158; the three new cases are row 29's). Every landed lane's unit witness
  is in it; no failure for the base to share.
- `npm run test:browser` (Playwright's Chromium): 3 files, 42 of 42 passed, in 45 s; it waited 17
  minutes for the seat lock while the WebKit witnesses ran.
- `npm run verify:package`: CLEAN, the pack 3,258,155 B unpacked, equal to the ratchet; 197
  claims, 470 declarations, 154 CSS files, the roster 292 of 292.

Round 2's reads were the same steps at `3198525fd`, every step rc 0 (3,153 of 3,158, 42 of 42,
CLEAN at 3,257,911; `~/.dev-logs/glass-1121/land2r2/head/`).

## Browser witnesses on the head

Playwright's Chromium headless shell 149.0.7827.55, Playwright's WebKit 26.5 and (row 25 only)
Playwright's Firefox 151, headless, one browser per probe and a fresh context per cell, each
context and browser closed in a `finally`; pages served through `page.route` on a fake host, no
server. The pages are the lanes' own, built over each tree's `src` in the scratch tree's `ref-*`
exports (`tools/build-pages.sh`, `tools/dock/r1page.sh`, `tools/dock/c2page.sh`); the probes are
the lanes' and the critic's, copied under `tools/` and `tools/r2/` with their page folder pointed
at the exports. Trees in round 2: `head` is round 2's code head (`land2r2` at `cc628f9`, whose
`src` and `demo` were round 2's release head's), `r1` round 1's head (`land2`), `base`
release/11.2.1 before this landing (`4a9f4a5`). Trees in round 3 (`tools/r3/pages.sh`): `r2` is
round 2's head (`land2r2` at `b29c09c`, `src` and `demo` as `cc628f9`), `head` this round's
(`land2r3` at `072e1c7`, whose `src`, `demo`, `tests`, `package.json`, `CHANGELOG.md` and
`.bundle-ratchet` are the release head's, `63f2dc716`); the page over each is the critic's
round-2 page (`critic/r2/page`, the landing's capsule page with its `trig` switch), which with
`trig` unset is the landing's own.

Round 3's runs (`tools/r3/witness.sh`, `menu-rest.sh`; logs in `~/.dev-logs/glass-1121/land2r3/`,
its `runs.txt` the timeline):
- Chromium, step by step under the seat lock, 08:50:19 to 09:00:03, rc 0: `menupress` (r2 and
  head), `expandpress`, `pressprobe`, the fission probe and `dblpress` (head; `pressprobe` and
  the fission probe compared with round 2's head readings).
- WebKit through `guarded --exclusive webkit`, queued at 08:50:10, the seat lock held at about
  09:01; `menupress` from 09:02:17. At 09:05 a page load (light 390, head, the re-aimed press on the
  popover seat) timed out, and the next cell's new context hung until the probe was stopped (TERM)
  at 09:13. The step wrote its JSON on the stop: light and dark 1440 and light 390 whole but for
  that one cell, dark 390 and both Reduce Motion contexts unread. The batch went on: `expandpress`
  to 09:15:01, `pressprobe` to 09:16:57, the fission probe to 09:18:48 and `dblpress` to 09:19:16,
  each rc 0 (the batch rc 0 at 09:19:21).
- `menupress.mjs` then took a 60-second watchdog per cell (a wedged cell relaunches the browser and
  reads as an error), and the cells left were read once, in their own WebKit run (`menu-rest.sh`):
  queued at 09:14:28, admitted at 09:32:10 after other sessions' WebKit runs, done at 09:33:46, rc
  0, every cell read (54 and 5, no error).
- No run was refused. The head's `test:browser` waited 17 minutes for the seat lock behind the
  WebKit batch ("The head's reads", above).

Round 2's runs (`tools/r2/witness.sh`, `witness-b2.sh`, `paint-base.sh`; logs in
`~/.dev-logs/glass-1121/land2r2/`, its `runs.txt` the timeline):
- Group A (the round's rows and the critic's should-fix reads): WebKit through `guarded --exclusive
  webkit`, admitted at 06:51:41, 06:51:41 to 07:10:55, rc 0; Chromium step by step under the seat
  lock, 06:51:43 to 07:45:46, rc 0. Each A run's runner script was edited while it ran (the base
  paint steps were added to group B), so after its group each read one stray step (`r1cells`,
  read again in B) and stopped at a syntax error; every A step's reading is whole.
- A first launch at 06:50 was stopped: the Chromium run was killed by the guard as its caller (a
  backgrounded shell that had ended) died, before any cell read, and the queued WebKit run was
  removed before admission. Relaunched as background tasks at 06:51.
- Group B (round 1's witnesses again, r1 against head): WebKit 07:26:53 to 07:38:17, rc 0;
  Chromium step by step under the seat lock, 07:45:51 to 08:00:57, rc 0.
- The base pages' first build waited for the seat lock past its 15-minute guard timeout and was
  killed before it built anything (rc 124); built again 07:35 to 07:40, rc 0. The base paint read:
  Chromium 07:42 to 07:44, rc 0; WebKit, after waiting for the WebKit lock from 07:44, 07:56
  to 07:58, rc 0.
- Firefox (row 25): 07:14 to 07:16, rc 0.
- No run was refused.

### The capsule (`tools/fission/probe.mjs`, `summarize2.mjs`)

Round 1 read `base` against the landed head: `head` GREEN on every column in every context (room 0,
the folded seats hidden, inert, off the Tab order and out of the tree, the open capsule painted and
live, the law within 0.02 px in Chromium and 0.19 px in WebKit, Reduce Motion's fade, a capsule
seat's press, focus on the folded face after a fold, the dwell), `base` RED on the room, the folded
seats, the law and focus. The popover column reads NOFOLD at 1440 on both trees: 11.2.1's wait keeps
the dock open while its own popover is up, so the fold under the popover the cell waits for never
comes; the fold under a popover by `collapse()` is the units'. Round 2 read `r1` against `head`:
every column GREEN on both heads in Chromium (six contexts, the law within 0.02 px) and WebKit (four,
0.19 px), the popover NOFOLD at 1440 on both (`readings/r2/fission-summary.tsv`).

Round 3 read the head alone, against round 2's head readings. The fission probe: in Chromium every
context's verdicts match round 2's head (six contexts, every column GREEN but the popover, NOFOLD at
1440, the law within 0.02 px; `readings/r3/fission-summary-chromium.tsv`), and in WebKit too (four
contexts, the law within 0.18 px; `fission-summary-webkit.tsv`). The fold-under-press cells
(`tools/r2/pressprobe.mjs`): Chromium 33 of 33 the same as round 2's head; WebKit 31 of 33, the two
that differ the `collapse()` +40 ms release on `theme` at centre (light 1440 lost on round 2, lands
on round 3; dark 390 full the other way), the cells "The press a fold lands under" calls by the
cell. Row 29 is not in play there: the probe mounts the dock open, so no hover flip marks the race,
and a fold lifts the mark. `expandpress` on the head (`readings/r3/expand-*`): no capsule click in
any cell, in both engines; the presses that hit `music` on round 2's head while it was hidden (its
click held) now hit the dock; the Reduce Motion `sync` cells read as errors, as on round 2 (no morph
comes for them to wait on).

### The dock (`tools/r2/dock-probe.mjs`, `tools/dock/reduce.mjs`, `tools/r2/r1probe.mjs`)

Round 1's verdicts, at the lane's 1000 × 800, light and dark, `base` against `head`:
- `drag4`: a drag from a draggable element and from an image starts and a text selection drags
  out, as on the base; the round-4 cure as cut held all three.
- `cedit4`: a press between seats is held (focus stays on the field); a middle press is not; a
  press on edited text puts the caret there. Three spans whose `contenteditable` is `"false"`,
  `"inherit"` or has no value behave as on the base (the shell gives every `[contenteditable]`
  `user-select: text`): the narrowing's cost, and the base's own behaviour.
- `capgap`: a press in the capsule's padding leaves focus on the body, on both trees; a press on
  the run between seats keeps focus outside on the head.
- `paint:cap-*`: the host's `border-radius: 999px` no longer reaches the plates (0 pixels over
  16/255), open and folded, card, rounded and pill, horizontal, vertical and right to left; the
  base differed by 136 to 1,355 pixels open.
- `cap-*`, `ovf-*`, `end:ovf-*`, `plain-*`, `nest`: the dock's own corner at rest (card 24 open
  and 16 folded, rounded 16), host corner or not; the leading corner steps at most 0.7 px a frame
  where the run sits at its start; a run scrolled to its end still steps 12 to 14 px at the
  morph's ends, and a plain card dock with no capsule 25 px, as on the base (routed to 11.3.0).
- Reduce Motion: no painted corner steps between frames on either tree.
- The round-1 cells: separators round, the tab gap 4 px, no ring after a press between seats,
  `data-reserve` passing the press, the 44 px floor on a coarse pointer, a tap into a frame folding
  the dock within 100 ms (Chromium; WebKit by S3 above).

Round 2, `r1` against `head`: WebKit's light and dark lists, its Reduce Motion corners and its
round-1 cells read the same on both heads, and so do Chromium's: `cedit4`, `drag4`, `capgap` and
`nest` identical, and the eight round-1 cells identical, in both engines; the rest corners identical
in every cell; the corner steps within 0.5 px of each other, frame timing (the largest leading step
where the run sits at its start 0.99 px on round 2's head in Chromium, 0.71 on round 1's; 1.26 and
1.24 in WebKit); every `paint:cap-*` cell 0 pixels over 16/255 (the folded cast's faint difference
is under B2); Reduce Motion no step on either head, in both engines, light and dark.

Round 3 did not read the dock's lists, corners, paint cells or round-1 cells again. Row 29 changes
two things only: the capsule's `pointer-events` under `[data-morphing][data-press-race]`, a mark
set at a hover flip and lifted by the pointer's move or a fold, and the mark's attribute on the
root. Neither paints or moves anything, and the rule holds only while a dock a hover opened is
morphing with the pointer where it stood; those probes paint, or press on a dock at rest. The
witnesses above read every press it can reach, under Reduce Motion included (`menupress` and
`expandpress`).

## Not yet: rings, the slider's item 70 and the Chip flood

Read again at 09:21 on 2026-12-07, after the head's reads (`tools/r3/applycheck.sh`, which applies
each lane's `cure.patch` to a throwaway index of the scratch tree at `072e1c7`, whose tree outside
`docs/` is the head's but for `.bundle-ratchet`, which none of the three touches;
`~/.dev-logs/glass-1121/land2r3/applycheck-0921.log`). None shares a file with round 3's rows
(`useDockClickIntegrity.ts`, `capsule.css`, `GlassDock.click-integrity.test.ts`, `CHANGELOG.md`,
`.bundle-ratchet`). Each one's CHANGELOG lines join 11.2.1's section as it stands now, its ratchet
measures against 3,258,155, and its boot-graph figure against the 495 KiB ceiling (506,880 B) and
the 506,758 B graph, 122 B under it.
- **The slider's item 70** (`../../design/sci70-1121/`). Its LANDING ends with "The orchestrator's
  ruling at the close (2026-12-07 05:59)", which routes its four rows to the 11.2.1 landing's
  third part, over `fb4c2e290` or later, with five fixes made as they land (S1 to S5 of that
  ruling: R70-2's changelog line, Tooltip and HoverCard taking the Escape hook with the critic's
  tooltip-over-Popover cell as witness, the Slider ring's line following rings, R70-2's parsimony
  re-cut with its browser test read again in both engines, and the record). Those are the third
  part's, so they are not landed here. Its `cure.patch` (sha256 `6a3d937f86543e49…`, 16 files)
  applies over the head alone, over rings', and over rings' and the Chip flood's.
- **rings** (`../../design/rings-1121/`). Its LANDING is now round 5, "the last" (from 08:41; its
  `cure.patch` sha256 `40c12c041b7bba99…`, twelve rows, 48 files, +849 −313, written at 08:56),
  and has no "orchestrator's ruling at the close", so it is not landed. Its own landing order is
  rings, then the Chip flood, then the slider's item 70, in the third part. Its `cure.patch`
  applies over the head. With round 1's rows it shares `dark-mode-toggle.css` (row 13 put the
  toggle at the 44px floor there), `dock/styles/index.css` and `PagerDots.vue` (row 16). It also
  gives the select arm of `DockTrigger.vue` a `pointerdown` listener that records how its list was
  opened; under row 29's mark the capsule takes no pointer, so the race's press reaches that
  listener no more than the seat. Its own note stands: if it lands in 11.2.1, the reduced-motion
  lead's "a Switch's thumb" can become "a Switch's thumb as it slides".
- **The Chip flood** (`../../design/chip-flood-1121/`, Home Assistant's selected-Chip flood). Its
  LANDING is round 3 ("Ready for review", edited up to 09:20), with no ruling at the close either.
  Its `cure.patch` (sha256 `21f804dfdd7e4eeb…`, one row, 2 files) is cut over rings' rows and
  needs rings' 145 and 236 under it: it does not apply over the head alone (`glass-chip.css`,
  `a11y-overrides.css`), and it applies over rings' `cure.patch`. So it rebases over rings, in
  the order rings' LANDING gives.

## Not run

- **Safari and devices.** Playwright's WebKit is an engine build, not Safari; no Safari, iPhone,
  touch laptop or Windows/Linux read was made (the dock lane's device items stay with the owner).
- **The press a fold lands under, by touch.** The probes press with a mouse; a finger's press on a
  capsule seat as the dock folds, and one begun as the dock opens, are read by the unit cases only.
  A tap opens a dock by press, so row 29's mark never comes up under one; that too is read from
  the code and the unit case (a dock a press opened), not on a device.
- **Row 29 by focus or by pen.** No probe opened the dock by keyboard focus with the mouse resting
  on it, or pressed with a pen.
- **Round 3, the dock's lists, corners, paint and round-1 cells.** Not read again (above): row 29
  neither paints nor acts at rest.
- **The wait folding under a held press.** On the heads the wait does not fold under a held mouse
  press within 9 s (row 17), so that half of the press read has no fold to read.
- **Firefox** beyond row 25's three cells.
- **The consumers.** No site was built against the head; the invitation's figures are to be read at
  send time, and the letters ask each site for its own reads.
- **rings, the slider's item 70 and the Chip flood.** Not landed (above, "Not yet").
- **The dock lane's unbuilt items.** Inputs to the tenth dock pass, not built here.

## The orchestrator's ruling at the close (2026-12-07 10:11)

Part 2 closed after three rounds. Round 3 holds after fixes (`critique.md`, Round 3). Rows 29 and 30 hold with full motion where the record read them, and the held-at-edge cells the critic added show the hover race cured in both engines. The two blocking items are in row 29's race mark. The critic's patch cures both, and it was read in Chromium and Playwright WebKit, light and dark, at 1440 and 390, with and without Reduce Motion. The patch is `critic/r3/capsule-race-cure.patch` (sha256 `f85f2307129d…`), with two unit cases.
- **B1 and B2 land first in part 3** (`driver/release/land-1121-3/`), as their own row on top of `63f2dc716`, from the critic's patch. B1: under Reduce Motion, the mark reads the fade (`:is([data-morphing], [data-fading])`). B2: a finger's long press raises no mark. The row's witnesses are the critic's hold and long-press cells and the two unit cases, read again on the head in both engines. Each must be red on `63f2dc716` and green with the row. The row moves the ratchet and the boot graph, and part 3 measures them again with its own rows.
- **N1.** The mark is written only on a dock with a capsule, in the same row, if that is one condition on the write. Otherwise the record says why it stays.
- **The CHANGELOG line** "its click is dropped, as a run seat's is" says what holds: the parity holds with full motion. The line narrows to that. It is a statement of fact, not a choice of look.
- **S1.** The record's tables name the witness page's geometry: its `place=end` cells are centred. The held cells are added with the critic's readings.
- **S2,** a touch laptop's tap during a morph that a resting mouse started, goes to the tenth dock pass. A rule keyed on the mark cannot reach it.
- **Then** rings, the Chip flood and the item-70 fixes, in part 3's order.
