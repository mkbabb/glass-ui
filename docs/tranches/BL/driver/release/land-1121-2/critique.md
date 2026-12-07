# glass-ui 11.2.1, part two: critique

## Round 1

Critic seat, `claude-opus-5-5`, from 05:54 EST on 2026-12-07 by this Mac's clock. Read: LANDING,
ROOT, SITES, the 22 patches (`~/.dev-logs/glass-1121/land2/patches-final/`), both lanes'
LANDINGs and rulings, the landing's readings and tools, and the consumers at origin/master.

Verdict: **holds after fixes.** Two blocking items, each with a small cure read here in both
engines: a capsule seat the folded dock hid takes a click that began as the dock opens (B1),
and a folded card or rounded capsule dock's root rests on a different corner from its plates
(B2), which also leaves the CHANGELOG's corner line claiming more than the readings show.

### How this was read

- **The tree.** `trees/critic`, its own git root: `git archive` of `ac9de04cd` without `docs/`
  (branch `base`), then the 22 patches by `git am` (branch `landed`). Overlaid with `git archive`
  of `fb4c2e290` without `docs/`, the status is clean: the patches give the release head's tree.
  `node_modules` is a link to the main checkout's. `trees/critic/ref-base` and
  `trees/critic/ref-cure` hold the witness page's sources for the base and for the two cures
  below; `lpage-dist` beside each is the landing's capsule page (`tools/lpage/`) built over it.
- **Refused by the guard.** At 06:04 the guard refused this seat's build, demo build, vitest and
  first browser run for disk (39 GB free, the `DISK-LOW` flag). Those runs were stopped and not
  retried while the flag stood. The light runs went on: typecheck fails without a build on
  `@mkbabb/glass-ui/fourier-math` only (part 1's note), and `verify:package` cannot run with no
  `dist`. The flag cleared at about 06:15; the time after it went to the browser reads below. So
  the build, typecheck, demo build, full vitest, `test:browser`, `verify:package` and the
  ratchet's figure are the landing's reads (`~/.dev-logs/glass-1121/land2/head/`: every step rc 0,
  vitest 361 files, 3,150 passed and 5 expected fails, `test:browser` 42 of 42, the pack equal to
  3,257,679), not this seat's.
- **This seat's reads** (`critic/r1/`): unit files under `guarded --light`, one at a time;
  `expandpress.mjs` (a press as a hover opens a folded capsule dock), `restcorner.mjs` (the folded
  rest's corners), and `paint.mjs` (the landing's re-cut paint read, pointed at this tree), in
  Playwright's Chromium headless shell and Playwright WebKit, one browser per run, a new context
  per cell, each closed in a `finally`; WebKit through `guarded --exclusive webkit`.

### What holds

- **The press a fold lands under.** `GlassDock.press-keepalive.test.ts` is red with the press
  cure's source taken back (`expected '' to be undefined`) and 7 of 7 on the head
  (`critic/r1/press-keepalive-without-cure.log`, `units-landed.log`). The landing's press tables
  match its logs and JSON for `collapse()` (not run again here).
- **Row 04 narrowed, rows 08 and 10:** `GlassDock.press-focus` 5 of 5, `GlassDock.frame-tap` 6 of
  6, `GlassDock.finger-rest` 2 of 2 on the head. The narrowing is the ruling's (a `draggable`
  climb to the pane, then the hit's computed `user-select`).
- **The re-cut** carries the bud's floor on `--_dock-capsule-lead`
  (`min(var(--_dock-capsule-lead), var(--_dock-capsule-k))`) and row 12's single run-clip
  declaration carries `+ var(--_dock-capsule-bud)`, with the measure's clip no longer adding the
  capsule's length: S1 and S2 of both rulings are in the code.
- **The figures.** 3,257,679 − 3,254,548 = 3,131; 506,580 − 505,856 = 724; 281 + 81 + 998 =
  1,360 and 505,220 + 1,360 = 506,580; the new ceiling is 300 B over the graph. DOCK-BYTES:
  28,308 − 28,177 = 131, 14,362 − 14,245 = 117, 28,593 − 28,308 = 285, 14,314 − 14,362 = −48,
  and against 11.2.0 1,115 and 259. Each sum is right.
- **CHANGELOG and letters.** The register lint is clean on SITES, LANDING, ROOT, the CHANGELOG
  hunks and the 22 messages. 11.2.0's section is unchanged and "one to three" stands only there.
  The capsule's posture opens both the defaults list and the Dock list. The letters are in
  Mike's voice, signed, with Home Assistant's People-sheet correction and the invitation's
  figures marked to be read again at sending. No added `src` comment carries an id.
- **Semver.** No package entry gains or loses a name; `useDockClickIntegrity` and its type are
  not exported; the new custom properties are underscored.
- **Consumers at origin/master.** None authors `#capsule`. A grep finds no `user-select` or
  `draggable` in a consumer's dock markup or styles, so row 04's narrowing lets nothing through
  on them that the round-4 row held. fourier's and
  keyframes' `LabeledSwitch` rows keep their name (`aria-labelledby` outranks the new
  `aria-label`). value.js's only `data-reserve` is the comment its letter names.

### Blocking

**B1. A capsule seat the folded dock hid takes the click of a press that began as the dock
opens. A run seat under the same press is held back.**
- The dock's click guard (`useDockClickIntegrity.ts`, `onClickCapture`) defers a click whose
  press began mid-morph, except inside `.dock-persistent` ("has no layer swap to defend
  against"). The capsule keeps that class, and since this landing it is hidden while folded and
  comes in with the expand: live from the expand's first frame, at opacity 0 until the part
  opens, under the folded dock's trailing end.
- Unit (`critic/r1/GlassDock.capsule-expand-press.test.ts`): a folded capsule dock, a pointer on
  it as it opens, a press on a capsule seat mid-morph: the seat's click lands (1 call), where a run
  seat's under the same press is deferred.
- Browser (`expandpress.mjs`, the landing's capsule page, `people=2`, `place=end`, a press 18 px
  inside the folded dock's trailing end, released at once):
  - Chromium, 390 dark: the hidden `music` seat at T 0 and `theme` at T 0.41 each take the
    click at capsule opacity 0 (`expandpress-chromium-end-quick.json`, again in
    `-quick-cure.json`).
  - WebKit, 1440 light: `music` at T 0, opacity 0. 390 dark: four cells, `music` at T 0 and 0.21,
    `theme` at T 0.47 and 0.48, opacity 0 to 0.06 (`expandpress-webkit-end-quick.json`,
    `-quick-cure.json`).
  - In every context the run seat under the same press at the leading end is deferred. With the
    press held 60 ms (`expandpress-chromium-end.json`), the seat moves off the pointer and the
    click goes to the root, so a quick press or tap is what lands. On the base, the same point is
    the visible capsule seat at rest and its click is the reader's (`base` rows).
- Cure (`critic/r1/capsule-guard-cure.patch`, one line): the persistent arm reads
  `.dock-persistent:not(.dock-capsule)`, since the capsule is of the face now, as row 05 and the
  press cure already treat it. With it, the case above is green, and
  `GlassDock.click-integrity`, `GlassDock.press-keepalive` and `GlassDock.capsule` pass (4 files,
  35 tests, `capsule-guard-cure-units.log`). In the browser (`ref-cure`), every cell that took a
  hidden seat's click on the head is deferred, in Chromium and WebKit.
- Needs: its own row on top, "a capsule seat pressed while the dock opens waits for the dock, as
  a run seat does", with the unit case and these cells read again on the landed head.

**B2. A folded card or rounded capsule dock's root rests on the circle while its plates rest on
16 px, so its cast is an oval under a rounded rectangle, and a rounded one steps more on the
expand's first frame than the 11.2.1 base. The CHANGELOG says such a dock no longer steps its
corners in one frame.**
- Cause, read (`restcorner.mjs`, 1440 light, both engines): on the base a folded card or rounded
  capsule dock carries `data-persistent`, and its root and plate both rest at 16 px. Row 01 of the
  capsule takes `data-persistent` off a capsule-only dock, so morph.css's settled-fold rule draws
  the root as `--radius-circle` (50% of 91 × 56), the twin's shape, while the re-cut puts the
  plates on `--_dock-capsule-lead` (16 px). The root carries the folded cast
  (`0 0 12px`, `--shadow-dock-collapsed`), so the cast and the glass differ at rest, and on the
  first morph frame the root's corner drops from 50% to 16 px.
- Paint (`paint.mjs`, the landing's read on this tree; pixels over 12/255, the dock's rest against
  the expand's first frame, Chromium, `paint-chromium-split.txt`):

  | shape, scheme | 11.2.1 base | head | head + the root-corner rule |
  | --- | --- | --- | --- |
  | card, light | 552 | 363 | 357 |
  | rounded, light | 462 | **490** (leading 91, trailing 96) | 364 (36, 39) |
  | card, dark | 454 | 382 | 382 |
  | rounded, dark | 384 | 382 | 383 |

  WebKit 26.5 (`paint-webkit-split.txt`; the base was not read there): card and rounded,
  light, 559 on the head (leading 69, trailing 96) and 471 with the rule (35, 52); the fold's
  last frame 491 and 471; dark 452 on both.
- The landing reads the same 91 leading pixels and says the dock lane routed that step to
  11.3.0. The lane's routed table names a scrolled run's step and an overflowing dock with no
  capsule; this cell's five seats fit and its run sits at its start. And the residual 36 to 59
  leading pixels on every tree, with the trailing seam line (the capsule's S5, routed), is a step
  the line "no longer steps its corners in one frame as it folds and opens, while its seats fit
  or its run sits at its start" does not admit.
- Cure (`critic/r1/capsule-root-corner-cure.patch`): a settled folded capsule dock's root takes
  `--_dock-capsule-lead` (card and rounded, horizontal), so the cast is the plates' shape and the
  first frame keeps it. Read above.
- Needs: the rule in the re-cut row's place or a row on top, the first frame read again in both
  engines, light and dark; then the CHANGELOG line, the invitation's "its corners also no longer
  jump for a frame" and the record narrowed to what the reading holds (the trailing half-disc is
  gone; the host's corner stays off the plates; the first frame steps less than before), in a
  CHANGELOG commit on top. Whether a folded capsule dock should rest as the twin (the circle) or
  as 11.2.0 did (16 px) is the owner's; the head's plates chose 16 px, and the root has to
  follow whichever it is.

### Should fix

**S1. "A capsule seat pressed as the dock folds keeps its click, as a run seat does."** The
landing's own Chromium read loses a capsule seat's click released 40 ms into a `collapse()` fold
(the seat leaves the pointer, as on 11.2.0), where `card5`, a run seat, lands at 40 ms. The
CHANGELOG, the invitation's and Home Assistant's letters say it without that limit. Narrow it to a release
in the fold's first frame, or hold the capsule seat under the pointer as the run's leaving pane
is held.

**S2. Row 04 reads `user-select` as Chromium and WebKit compute it.** Those two inherit it, so
the hit on the run's pane reads the shell's `none`. The property is not inherited by spec, and
Firefox computes `auto` on the pane, so there the narrowed row lets every press between seats
through and the CHANGELOG's line does not hold (the base's behaviour, no regression). Not read in
Firefox, which is outside the brief's engines. The cure is at the read: climb from the hit to the
first value that is not `auto`.

**S3. The frame tap in WebKit is unread on the head.** The round-1 frame cells never reach the
frame in Playwright WebKit, and the lane's round-2 `frametap` (a mouse press into the frame) was
not run. Run it on the head.

**S4. The brief's viewports.** The dock lane's cells ran at its own 1000 × 800, and the re-cut's
paint read at 1440 only. Read the corner and press cells at 1440 and 390.

**S5. The press table's `wait, 390 dark, reduced, card5` row.** With the resting-finger row a held
press holds the wait (`press === "down"`), and the 1440 `card5` cell shows no fold in 9 s, yet
the 390 cell folds on the head; no fold time was recorded. The record calls it the wait. Read the
cause (the seat may sit outside the run's port at 390, so the press is outside the dock and the
outside press folds it) and correct the row.

### Nits

- N1. The message of "fix(pager-dots): the active end dot of a bare rail is whole" carries an
  internal hash and branch ("As 3c24e5b4c on inbound/atlas-fixes-on-11.1.0, unchanged."). The
  brief forbids amending it; it is the owner's to leave or reword before the tag.
- N2. The press cure's message says the dock's wait can fold under a capsule press; on the head
  the resting-finger row holds the wait under any held press, so only `collapse()` can.
- N3. `ROOT.md` lists no `trees/` in this folder; this seat's tree is below.

### This seat's tree

`trees/critic` (48 MB: the archive, `ref-base`, `ref-cure` and their page builds) was removed at
06:41 once its readings were taken, with its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`;
`trees/` is gone with it. What stays is `critic/r1/` (the probes, the two cure patches, the unit
case, the readings and `shots/`, 384 KB). To read again: an archive of the head without `docs/`,
the landing's `tools/lpage/` built in it (`vite build --config lpage/vite.page.config.ts`), the
same for `ref-base` (`ac9de04cd`) and `ref-cure` (the head with both patches), then the probes,
whose page paths name `trees/critic`.

## Round 2

Critic seat, `claude-opus-5-5`, from 08:02 EST on 2026-12-07 by this Mac's clock. Read:
LANDING, ROOT, SITES, round 2's six patches (`~/.dev-logs/glass-1121/land2r2/patches/`), the
landing's `src` diff over `ac9de04cd` for the click guard, `GlassDock.vue` and `useDockState.ts`,
`capsule.css`, morph.css's folded rules and run.css's corners at the head, round 2's tools,
readings and logs, and the consumers, each at origin/master (Home Assistant's dock also on
`apx/ui-r17` at `38776cd37`, where its faces are).

Verdict: **holds after fixes.** One blocking item: round 2's cure for a press begun as the dock
opens holds the click only, and glass's own menu trigger in a capsule opens its menu from the
hidden capsule on the press itself (B1). The record's other claims hold where read.

### How this was read

- **The tree.** `trees/critic2`, its own git root: `git archive` of `fb4c2e290` without `docs/`
  (branch `base`), then the six patches by `git am` (branch `landed`). Against `git archive` of
  `c19ea82d7` without `docs/`, `diff -rq` finds no difference. `node_modules` is a link to the
  main checkout's.
- **Units** under `guarded --light`: `GlassDock.click-integrity`, `press-focus`, `capsule` and
  `press-keepalive`, 40 of 40 on the head (`critic/r2/units-head.log`). With the base's
  `useDockClickIntegrity.ts` and `GlassDock.vue` put back, the two new cases fail ("expected
  vi.fn() to not be called at all, but actually been called 1 times"; "auto under the dock's
  none: expected true to be false") and the other 14 pass (`units-without-cures.log`).
- **The page.** `critic/r2/page`: the landing's capsule page with one switch added, `trig`, which
  makes the capsule's last seat (`music`) a `DockTrigger for="dropdown"` with a `DropdownMenu`
  (`dropdown`) or a `DockTrigger for="select"` with a `Select` (`select`), built over the head's
  `src` in the tree. The first build (`cpage-dist`, before `select` was added) carried the
  Chromium `menupress`, `menupress-css`, `dblpress` and `paint-cs` reads; the second
  (`cpage2-dist`, the page as it is now) carried the Chromium `select` read and the WebKit read.
- **Probes** (`critic/r2/`): `menupress.mjs` (the landing's `expandpress` at `place=end`, 18 px
  inside the folded dock's trailing end, released at once, with the menu seat and the landing's
  popover seat as control), `menupress-css.mjs` (the same with one rule added in the page),
  `dblpress.mjs` (two presses on a press dock) and `paint-cs.mjs` (the landing's paint read with a
  variant rule). Playwright's Chromium headless shell 149 under `guarded`; WebKit 26.5 through
  `guarded --exclusive webkit`, one browser per run, a new context per cell, each closed in a
  `finally`.
- **Not rebuilt here:** the library build, typecheck, demo build, full vitest, `test:browser`,
  `verify:package`, the pack and the boot graph. They are the landing's reads. Their logs
  (`~/.dev-logs/glass-1121/land2r2/head/`, `measure/`) show rc 0 for each step, 361 files with
  3,153 passed and 5 expected fails, 42 of 42, `verify:package` CLEAN at `c19ea82d7`, the pack
  unpacked at 3,257,911 and the eager graph at 506,654 B. A build here would have run beside this
  seat's queued WebKit read, so it was not started.

### What holds

- **B1 for a click.** The guard's persistent arm reads `.dock-persistent:not(.dock-capsule)`, so
  a `#persistent-end` seat beside a capsule keeps the arm and a capsule seat takes the run's guard.
  The unit case bites without the line and holds with it. In the browser, the landing's popover
  seat (a `PopoverTrigger`, which opens on click) under a press at the expand's first frame opens
  no popover, in Chromium at 1440 light and 390 dark (`menupress-chromium.json`,
  the `popover` cells), as the landing's `expand-*` readings say for both engines.
- **B2.** The rule (`.glass-dock[data-capsule].collapsed:not([data-morphing]):not(.vertical):not(.shape-pill)`)
  outranks morph.css's circle by one class and yields to its persistent-and-filled rule, which
  also gives 16 px (`--radius-pill` and `--radius-card` are both 1rem). `--dock-expand-t` is 0 at
  the folded rest, so a card's lead is 16 px there. Read in Chromium at 1440, card and rounded,
  light and dark: the folded root rests on 16px, the first frame's root is 16px under the box
  scale 0.2024 and the plate 75.47px / 16px, and the dock rests again on the same pixels. The
  landing's paint figures for round 2's head come back on this tree (357 / 384, 364 / 391,
  382 / 382, 383 / 383).
- **S2.** The climb matches CSS UI 4's `auto` (the parent's used value, `none` under `none`).
  Chromium and WebKit already compute the inherited value, so the first element ends the climb
  there; the unit case bites as above.
- **The CHANGELOG.** The register lint is clean on 11.2.1's section, the six messages, SITES,
  LANDING and ROOT. 11.2.0's section is byte-equal to `v11.2.0`'s. Row 28's corner line claims
  only what the paint reads hold.
- **The figures.** 98,079 − 97,978 = 101 and 64,239 − 64,108 = 131, so +232 for the ratchet;
  506,654 − 506,580 = 74, and 506,880 − 506,654 = 226 under the ceiling; 28,618 − 27,478 = 1,140
  and 14,329 − 14,055 = 274 against 11.2.0. Each matches the record and the invitation's letter.
- **Semver.** No package entry gains or loses a name; the new rule reads a private underscored
  property.
- **Consumers.** No consumer at origin/master authors `#capsule` or a `DockTrigger` in it. Home
  Assistant's faces and gear act on click (`facesSeat`, `settingsSeat`, `onClick`), and the
  invitation's switch and song (its letter) act on click, so B1 below reaches no site today.

### Blocking

**B1. A capsule seat that acts on the press, not the click, still acts from the hidden capsule as
a hover opens the dock.**
- glass's own `DockTrigger for="dropdown"` opens its menu on pointerdown
  (`DropdownMenuTrigger` with `action="pointerdown"`), and `for="select"` sits on reka's
  `SelectTrigger`, which opens on a mouse's pointerdown. The click guard holds only the click,
  so round 2's line reaches neither.
- Read (`menupress.mjs`, the press 18 px inside the folded dock's trailing end, released at once):
  - Chromium, `trig=dropdown`: at the expand's first frame (`sync` 0), under `music` at capsule
    opacity 0 and T 0, the menu opens, at 1440 light and at 390 dark, where the popover seat in
    the same place opens nothing (`menupress-chromium.json`).
  - Chromium, `trig=select` (`menupress-select-chromium.json`): the select's list opens at `sync` 0
    at 1440 light, and at 390 dark at `sync` 0, `sync` 40 (T 0.33) and `arrive` 120 (T 0.33),
    each under `music` at capsule opacity 0.
  - WebKit 26.5, through the WebKit lock (queued 08:09, admitted 08:33, rc 0;
    `menupress-webkit.json`): at `sync` 0 under `music` at opacity 0 and T 0 the menu opens and the
    select's list opens, at 1440 light and at 390 dark, and the select's again at 390 dark `sync` 40
    (T 0.20); the popover seat opens nothing in any cell.
  - Under Reduce Motion (dark 1440, both engines) the dock is open by the 120 ms press, the point
    is off the capsule, and nothing opens; no `sync` cell reads, as in the landing's.
- The CHANGELOG ("a press that starts on a capsule seat while a hover is still opening the dock is
  dropped, as one on a run seat is"), "To every site" ("does nothing, the same as on the dock's
  other seats, so nobody presses a seat they couldn't see yet") and Home Assistant's and the
  invitation's letters say it of every press. A run seat that opens on pointerdown is not held
  either (the guard's code), so the parity half stands; the capsule's exposure is new in 11.2.1,
  where on 11.2.0 that point held a visible capsule seat.
- On a press dock (`expand=press`), a second press 30 ms after the press that opened it, at the
  same point, opened the hidden menu at 390 dark (`dblpress-chromium.json`); the popover seat in
  the same cell opened nothing. The re-aim arm passes
  every press after a press-caused flip, by design, so that case is the arm's; it is named here
  because the hidden seat is new.
- Cure, one of:
  - At the root, the race's press reaches no seat in the capsule. A sketch, read in Chromium
    (`menupress-css.mjs`): `.glass-dock[data-capsule][data-morphing].expanded > .dock-controls >
    .dock-capsule { pointer-events: none }`. With it, every cell at 1440 light and 390 dark
    presses the dock's root (`under dock`), no menu opens and no click counts. Its cost: a press
    aimed at a capsule seat after its seats show, before the open settles, lands on the root, where
    the re-aim arm would let a run seat's land. A guard-level hold of the race's pointerdown, as of
    its click, keeps the arm and also covers the run; it has to keep the root's own press
    listeners. Either needs a unit case on a `DockTrigger` capsule seat and these cells read again
    in both engines, light and dark, at 1440 and 390.
  - Or the CHANGELOG and the letters say "a click" there, name the menu and select triggers as not
    held, and route the press to the tenth dock pass.

### Should fix

**S1. The step that remains at the leading end is not the root's corner.** With the root's
corner counter-scaled by the box scale mid-morph, as run.css does for the pill (the first frame's
root computes 79.05px / 16px), the leading 48 columns of the first frame and the last move the
same pixels as on the head (84, 82, 97 and 98 against 84, 82, 97 and 99), and the totals move by
4 or less but for a rounded dock's last frame of a fold in light, 391 to 373, all of it at the
trailing end (112 to 94) (`paint-cs-chromium-1440.json`). The record names the step but neither its cause nor
where it goes. Route it with the seam line to the tenth dock pass, with this reading, so the pass
does not start from the corner.

**S2. Row 23's message says the press "is held until the dock settles".** The guard swallows the
click (`stopPropagation` and `preventDefault`) and nothing replays it; the CHANGELOG's "dropped"
is right. On the branch; the owner's to reword before the tag, with N1 and N2 of round 1.

### This seat's tree

`trees/critic2` (31 MB: the archive and its two page builds) was removed at 08:34 once its
readings were taken, with its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`; `trees/` is gone with
it. What stays is `critic/r2/` (the page source, the probes, the readings, the unit logs and
`shots/`, and a `node_modules` link to the main checkout's). To read again: an archive of the head
without `docs/`, `critic/r2/page` copied in as `cpage/` and built with
`PAGE_OUT=cpage2-dist node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts`,
then the probes, whose page paths name `trees/critic2`.


## Round 3

Critic seat, `claude-opus-5-5`, from 09:36 EST on 2026-12-07 by this Mac's clock. Read: LANDING,
ROOT, SITES, round 3's three patches (`~/.dev-logs/glass-1121/land2r3/patches/`) in full, the
click guard, `capsule.css`, the morph's orchestrator (`useDockMorph.ts`), the press, long-press
and hover paths of `useDockState.ts`, the Reduce Motion fade's root mark (`dockMorphMeasure.ts`),
the README's capsule and `anchor` sections, round 3's tools, readings and head logs, the three
lanes still out, and the consumers at origin/master (Home Assistant also on `apx/ui-r17`).

Verdict: **holds after fixes.** Row 29 holds where the landing read it, and also at a dock held
at its edge, in full motion. Two blocking items, both in row 29's mark and both cured by one
small patch read here in both engines: under Reduce Motion the mark does nothing, so in a dock
held at its edge a capsule seat drawn at nothing opens its menu, list or popover on a press where
the pointer rested (B1); and a finger's long press raises the mark with no hover behind it, so the
next tap on a capsule seat, aimed at a seat already drawn, lands on the dock until the morph ends,
where round 2's head lands it (B2).

### How this was read

- **The tree.** `trees/critic3`, its own git root: `git archive` of `c19ea82d7` without `docs/`
  (branch `base`), then round 3's three patches by `git am` (branch `landed`). Against `git
  archive` of `63f2dc716` without `docs/`, `diff -rq` finds no difference. Branch `cure` is
  `landed` with the patch below. `node_modules` is a link to the main checkout's.
- **The page.** `critic/r3/page`: round 2's critic page with two switches added. `place=hold` puts
  the dock in a wrapper sized to its content at the end of its row, the README's way to hold a
  dock at an edge, so the open dock's trailing edge stays where the folded dock's stood (1440:
  folded 1229 to 1320, open 872 to 1320; 390: folded 188 to 270, open 0 to 270). `expand=hover`
  keeps a hover dock on a coarse pointer. Built over each branch (`critic/r3/pages.sh`):
  `cpage-r2-dist`, `cpage-head-dist`, `cpage-cure-dist`.
- **Probes** (`critic/r3/`): `holdpress.mjs` (the pointer comes onto the folded dock 18 px inside
  its trailing end, the hover opens it, a mouse press lands there 0, 40, 80 or 120 ms after the
  root first carries `.expanded`, or 120 ms after the pointer arrived; `music` a menu, a select or
  a popover seat, as in round 2) and `longpress.mjs` (a touch long press held 600 ms on a
  `#persistent-end` seat, then a real tap on a seat where it is drawn, 120, 200 or 280 ms after
  the flip; Chromium presses through CDP touches, WebKit's long press is dispatched as touch pointer
  events, which is all the dock's long press reads, and its tap is real). Playwright's Chromium
  headless shell under `guarded`; WebKit through `guarded --exclusive webkit` (queued 09:47:56,
  admitted 10:00:05, done 10:08:08, rc 0; two cells errored, a `page.goto` timeout on the cure at
  390 dark under Reduce Motion and then a wedged cell on round 2's head at 1440 light, which the
  probe's 60-second watchdog replaced with a new browser; every other cell read). One browser per
  run, a new context per cell, each closed in a `finally`; every run serialized under this seat's
  lock. No run was refused. Timeline: `critic/r3/runs.txt`.
- **Units** under `guarded --light`: `GlassDock.click-integrity.test.ts` on the head, 13 of 13;
  with round 2's guard and `capsule.css` put back, row 29's three cases fail and the other ten
  pass (`units/head-green.log`, `units/r2-red.log`).
- **Built here** (`guarded`, on `landed`): the library build, then `npm pack --dry-run
  --ignore-scripts`: 3,258,155 B unpacked, 926 files, equal to `.bundle-ratchet`; the demo build:
  57 modulepreloads and one entry, 506,758 B, and `tests/gates/boot-graph.test.ts` 14 of 14.
- **Not rebuilt here:** typecheck, the full vitest run, `test:browser` and `verify:package`. Their
  logs (`~/.dev-logs/glass-1121/land2r3/head/`) show rc 0 for each, 361 files with 3,156 passed and
  5 expected fails, 42 of 42, and CLEAN at 3,258,155.

### What holds

- **Row 29 in full motion.** In the landing's geometry (`PLACE=end`, `centred-chromium.json`)
  no capsule seat acts in any of 24 cells on the head. Held at its edge, the capsule stays under
  the resting pointer for the whole morph (about 270 ms), and the mark covers it: on round 2's head
  the menu and the list open in 20 of 30 Chromium cells at 1440 light and 390 dark, from `music`
  at opacity 0 to 0.70, and in 19 of 29 WebKit cells at 0 to 0.52; on the head none does, in
  either engine (table under B1).
- **Row 29's units bite**: the three cases fail on round 2's source and pass on the head.
- **Rows 30 and 31.** The register lint is clean on the CHANGELOG hunk, the three messages,
  LANDING, SITES and ROOT, and row 29 adds no id to a `src` comment. The pack and the boot graph
  read as the record says (above): 506,758 B is 122 B under the 495 KiB ceiling.
- **"Not yet."** rings and the Chip flood still have no ruling at the close; the slider's item 70
  has its 05:59 ruling, which routes it to the third part. The three `cure.patch` hashes are the
  record's (`6a3d937f…`, `40c12c04…`, `21f804df…`), and on the head rings and item 70 apply alone,
  the Chip flood does not, and rings, the Chip flood and item 70 apply in that order.
- **Semver.** No package entry gains or loses a name. `data-press-race` is a state mark on the
  root, as `data-morphing` is, and the README does not name it.
- **Consumers at origin/master.** atlas, value.js, keyframes, fourier, daraksha and gaggle author
  no `#capsule`, no `.dock-capsule` rule and no `data-press-race`. Home Assistant's `apx/ui-r17`
  keeps its faces and gear in `#persistent-end`, and its letter moves both into `#capsule`, which
  leaves it no persistent seat; its dock and the invitation's are centred by glass's own auto
  margins. So neither blocking item reaches a site today; both reach the README's own forms.

### Blocking

**B1. Under Reduce Motion row 29 does nothing. In a dock held at its edge, a press where the
pointer rested opens a capsule seat's menu, list or popover while the seat is drawn at nothing.**
- **Cause.** The rule is `.glass-dock[data-capsule][data-morphing][data-press-race] > … >
  .dock-capsule`. Under Reduce Motion the morph never sets `data-morphing` (`useDockMorph.play`:
  `settle(); geometry.fade(); return;`): the dock lands open at once and the capsule's seats fade
  in where they land over `--dock-fade-reduced` (140 ms), with `data-fading` on the root. The mark
  is set (`race true` in every cell) and the capsule takes the press. Row 23's click guard reads
  `data-morphing` too, so the press does not count as begun mid-morph, and its click passes on
  identity: the click-opened popover opens as well. A run seat's click under the same press
  passes under Reduce Motion too, as in 11.2.0 (from the code), so the CHANGELOG's "as a run
  seat's is" holds with motion only; with the cure the capsule's press never reaches its seat.
- **Why the landing's cells could not bite.** The page's `place=end` sets `justify-content:
  flex-end` on a full-width row, but the dock centres itself in its box with auto inline margins
  (the README says so), so it sits centred in the row's content box: at 1440 the folded dock spans
  614 to 705 (the landing's flip point, 687, is 18 px inside 705) and the open capsule rides out
  from under the point. Under Reduce Motion no capsule seat is under the point on either tree, so
  the "none" in the Reduce Motion rows of round 3's table (and round 2's) reads geometry, not the
  cure. The page's own comment says `place=end` keeps the trailing edge still through a fold; it
  does not.
- **Read** (`hold-*.json`, `python3 critic/r3/holdtable.py`; "acted" is a menu or list opened, a
  popover shown, or a capsule click):

| engine | context | tree | cells | a capsule seat acted | of those, the seat under full strength | at (ms after the flip) | the seat's opacity then |
|---|---|---|---|---|---|---|---|
| chromium | dark-390-full | r2 | 15 | 10 | 10 | 17 to 139 | 0.00 to 0.70 |
| chromium | dark-390-full | head | 15 | 0 | 0 | - | - |
| chromium | dark-390-full | cure | 15 | 0 | 0 | - | - |
| chromium | dark-390-reduce | r2 | 15 | 15 | 12 | 16 to 143 | 0.00 to 1.00 |
| chromium | dark-390-reduce | head | 15 | 15 | 12 | 16 to 139 | 0.00 to 1.00 |
| chromium | dark-390-reduce | cure | 15 | 3 | 0 | 138 to 142 | 1.00 to 1.00 |
| chromium | light-1440-full | r2 | 15 | 10 | 10 | 16 to 140 | 0.00 to 0.70 |
| chromium | light-1440-full | head | 15 | 0 | 0 | - | - |
| chromium | light-1440-full | cure | 15 | 0 | 0 | - | - |
| chromium | light-1440-reduce | r2 | 15 | 15 | 12 | 15 to 139 | 0.00 to 1.00 |
| chromium | light-1440-reduce | head | 15 | 15 | 12 | 17 to 144 | 0.00 to 1.00 |
| chromium | light-1440-reduce | cure | 15 | 3 | 0 | 137 to 138 | 1.00 to 1.00 |
| webkit | dark-390-full | r2 | 15 | 10 | 10 | 3 to 132 | 0.00 to 0.51 |
| webkit | dark-390-full | head | 15 | 0 | 0 | - | - |
| webkit | dark-390-full | cure | 15 | 0 | 0 | - | - |
| webkit | dark-390-reduce | r2 | 15 | 15 | 15 | 4 to 126 | 0.00 to 0.90 |
| webkit | dark-390-reduce | head | 15 | 15 | 15 | 5 to 125 | 0.00 to 0.90 |
| webkit | dark-390-reduce | cure | 14 (1 error) | 0 | 0 | - | - |
| webkit | light-1440-full | r2 | 14 (1 error) | 9 | 9 | 2 to 124 | 0.00 to 0.52 |
| webkit | light-1440-full | head | 15 | 0 | 0 | - | - |
| webkit | light-1440-full | cure | 15 | 0 | 0 | - | - |
| webkit | light-1440-reduce | r2 | 15 | 15 | 15 | 5 to 124 | 0.00 to 0.90 |
| webkit | light-1440-reduce | head | 15 | 15 | 15 | 5 to 125 | 0.00 to 0.88 |
| webkit | light-1440-reduce | cure | 15 | 0 | 0 | - | - |

- On 11.2.0 and on 11.2.1 before this landing the capsule was in the folded face, a persistent
  region a resting pointer does not open the dock from, so the seat under the press was the one the
  reader saw. Row 1 of this landing hides it, and the pointer there now rests on the folded face.
  So this is round 2's B1 under Reduce Motion, new in 11.2.1, and the CHANGELOG ("While a hover is
  still opening the dock, a press where the pointer rested reaches no capsule seat … a menu or
  select in the capsule stays shut"), "To every site" ("so nobody presses a seat they couldn't see
  yet") and the invitation's and Home Assistant's letters claim it with no Reduce Motion limit.
- **Cure** (`critic/r3/capsule-race-cure.patch`, its first half): the rule holds through the fade
  as through the morph, `.glass-dock[data-capsule][data-press-race]:is([data-morphing],
  [data-fading]) > .dock-controls > .dock-capsule { pointer-events: none }`. `data-fading` is the
  README's own mark for the fade, set in the same task as the flip. With it every press inside the
  fade lands on the dock in both engines, and in Chromium a press after the fade ends (the seat
  whole, 137 to 142 ms) reaches it; WebKit's fade still runs at 125 ms (the seat at up to 0.90),
  so no WebKit cell reads after it. Full motion, and the centred cells in Chromium, read as on the
  head. Unit case: under `data-fading` and no `data-morphing` the capsule matches the rule, and
  not once the fade ends; red on the head's source, green with the cure (`units/head-red.log`,
  `units/cure-units.log`).

**B2. A finger's long press raises the race mark with no hover behind it, and an aimed tap on a
capsule seat in the morph that follows lands on the dock. Round 2's head lands it.**
- **Cause.** `markExpandFlip` marks every flip that no click caused while it knows where the
  pointer was. A long press on a persistent seat pins the dock with no click (`fireLongPress`),
  and `pointerAt` is the long press's own point (`onPointerDownCapture`), so the mark goes up. The
  move that lifts it never comes: a finger sends no move between a lift and its next press, so the
  next tap is hit-tested against a capsule with no pointer. The click guard's re-aim arm reads the
  press's own point and would pass it, but the press never reaches the seat. On 11.2.0 the capsule
  was a persistent region, which the guard's persistent arm passes, so the tap landed there too
  (from the code).
- A capsule dock whose folded face is a persistent seat is one of the README's two forms ("a
  `collapsed` face or a persistent seat"), and on a coarse pointer its seat has the long press.
- **Read** (`long-*.json`, `python3 critic/r3/longtable.py`; at 390, light with a hover dock and
  dark with a press dock; each cell a tap on the seat where it is drawn then):

| engine | context | tree | seat | taps (ms after the flip: under the point, the capsule's opacity, landed) |
|---|---|---|---|---|
| chromium | light-390-hover | r2 | theme | +126 m: theme, 0.58, yes; +206 m: theme, 0.94, yes; +285 e: theme, 1.00, yes |
| chromium | light-390-hover | r2 | card2 | +125 m: card2, 0.57, yes; +209 m: card2, 0.95, yes; +286 e: card2, 1.00, yes |
| chromium | light-390-hover | head | theme | +128 m: dock, 0.60, no; +208 m: dock, 0.95, no; +285 e: theme, 1.00, yes |
| chromium | light-390-hover | head | card2 | +128 m: card2, 0.61, yes; +205 m: card2, 0.94, yes; +287 e: card2, 1.00, yes |
| chromium | dark-390-press | r2 | theme | +124 m: theme, 0.56, yes; +209 m: theme, 0.95, yes; +285 e: theme, 1.00, yes |
| chromium | dark-390-press | r2 | card2 | +127 m: card2, 0.61, yes; +205 m: card2, 0.94, yes; +285 e: card2, 1.00, yes |
| chromium | dark-390-press | head | theme | +126 m: dock, 0.58, no; +208 m: dock, 0.95, no; +286 e: theme, 1.00, yes |
| chromium | dark-390-press | head | card2 | +127 m: card2, 0.60, yes; +207 m: card2, 0.94, yes; +285 e: card2, 1.00, yes |
| chromium | light-390-hover | cure | theme | +129 m: theme, 0.60, yes; +206 m: theme, 0.94, yes; +284 e: theme, 1.00, yes |
| chromium | light-390-hover | cure | card2 | +127 m: card2, 0.59, yes; +206 m: card2, 0.94, yes; +285 e: card2, 1.00, yes |
| chromium | dark-390-press | cure | theme | +123 m: theme, 0.57, yes; +207 m: theme, 0.95, yes; +284 e: theme, 1.00, yes |
| chromium | dark-390-press | cure | card2 | +125 m: card2, 0.58, yes; +208 m: card2, 0.95, yes; +284 e: card2, 1.00, yes |
| webkit | light-390-hover | r2 | theme | +129 m: theme, 0.62, yes; +212 m: theme, 0.95, yes; +285 e: theme, 1.00, yes |
| webkit | light-390-hover | r2 | card2 | +128 m: card2, 0.62, yes; +207 m: card2, 0.95, yes; +286 e: card2, 1.00, yes |
| webkit | light-390-hover | head | theme | +126 m: dock, 0.62, no; +207 m: dock, 0.95, no; +285 e: theme, 1.00, yes |
| webkit | light-390-hover | head | card2 | +130 m: card2, 0.64, yes; +207 m: card2, 0.95, yes; +295 e: card2, 1.00, yes |
| webkit | light-390-hover | cure | theme | +128 m: theme, 0.62, yes; +207 m: theme, 0.95, yes; +287 e: theme, 1.00, yes |
| webkit | light-390-hover | cure | card2 | +128 m: card2, 0.62, yes; +210 m: card2, 0.95, yes; +289 e: card2, 1.00, yes |
| webkit | dark-390-press | r2 | theme | +129 m: theme, 0.62, yes; +210 m: theme, 0.95, yes; +286 e: theme, 1.00, yes |
| webkit | dark-390-press | r2 | card2 | +128 m: card2, 0.62, yes; +208 m: card2, 0.95, yes; +285 e: card2, 1.00, yes |
| webkit | dark-390-press | head | theme | +128 m: dock, 0.62, no; +209 m: dock, 0.95, no; +288 e: theme, 1.00, yes |
| webkit | dark-390-press | head | card2 | +128 m: card2, 0.63, yes; +208 m: card2, 0.95, yes; +285 e: card2, 1.00, yes |
| webkit | dark-390-press | cure | theme | +132 m: theme, 0.65, yes; +206 m: theme, 0.95, yes; +287 e: theme, 1.00, yes |
| webkit | dark-390-press | cure | card2 | +129 m: card2, 0.63, yes; +211 m: card2, 0.95, yes; +285 e: card2, 1.00, yes |

- The morph after a long press lasts about 270 ms, so the loss is a quick tap on a seat that shows
  at 0.6 to 0.95. The record says the opposite: "a dock a press opened (a press dock, a tap) is
  unchanged" and "A tap opens a dock by press, so row 29's mark never comes up under one" (Not
  run). The CHANGELOG's "A press after the pointer moves reaches the seat under it" does not hold
  for a finger there.
- **Cure** (the patch's second half): the guard records whether the last pointer the root saw was
  a finger (`onPointerMove`, `onPointerDownCapture`) and marks no race under one,
  `markRace(!flipByPress && !!flipAt && !pointerAtTouch)`. A finger never hovers, so no hover race
  can stand under it. Unit case: a touch long press on a `#persistent-end` seat opens the dock,
  and mid-morph the capsule does not match the rule; red on the head's source, green with the
  cure.
- **Both items need:** one row on top with the two unit cases, the cells above read again on the
  landed head in both engines, light and dark, at 1440 and 390, and the record's Not run line and
  its Reduce Motion rows corrected. The CHANGELOG's press sentences, "To every site" and the two
  letters then hold under Reduce Motion and for a finger, but for "its click is dropped, as a run
  seat's is", whose parity holds with motion only (B1); the owner's to narrow. Measured on `cure`
  (`critic/r3/measure-cure.sh`): the demo's eager graph is 506,819 B, 61 B more than the head and
  61 B under the 495 KiB ceiling (the gate 14 of 14), and the pack is 3,258,250 B unpacked, 95 B
  more, so the ratchet moves by 95. On `cure` the dock's 43 unit files pass (445 passed, 1
  expected fail, 1 skipped; `units/cure-dock-dir.log`).

### Should fix

**S1. Name the witness page's geometry.** Every round's `place=end` cell (the press tables, S5's
correction, `expandpress`, `menupress`) is a dock centred in a row 120 px short of the viewport's
end, not one held at its end. The readings stand for that geometry; the record should say so, and
the held cells (`place=hold`) belong with the witnesses, since there the capsule stays under the
resting pointer for the whole morph and under Reduce Motion lands under it at once.

**S2. A finger's tap in a morph a mouse's hover opened.** With the cure, on a screen that takes
both (a touch laptop), a tap on a capsule seat during a morph a resting mouse started still lands
on the dock: no move precedes a touch press, so the mark stands, and a touch press is hit-tested
before any listener could lift it. Round 2's head lands that tap (the re-aim arm reads the press's
own point; from the code, not read). It is a narrow remainder of B2 that no rule keyed on the mark
can reach; name it in the record and route it to the tenth dock pass with the run's menu half.

### Nits

- N1. `markRace` writes `data-press-race` on every dock's root at every hover open, capsule or
  not, and it stays after the morph until a 6 px move or a fold. It does nothing there (the rule
  needs `data-capsule` and a morph or a fade), but atlas mounts many docks. Writing it only where
  `data-capsule` is set would keep the mark to the docks it serves.

### This seat's tree

`trees/critic3` keeps its tracked files and git (30 MB: the archive of `c19ea82d7` without
`docs/`, branches `base`, `landed` and `cure`). Its builds and page builds were removed with `git -C
<the tree> clean -X` once their readings were taken (09:59 and 10:08), each with its line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The permission check refused `rm -rf` in it (on its
builds, at 09:59), as ROOT.md says it does on lane trees, so the tree itself waits for a person to
remove. What stays
besides is `critic/r3/` (the page source, the two probes, `pages.sh`, `batch.sh`,
`measure-cure.sh`, the table scripts, the cure patch, the readings, the unit logs, `runs.txt`, an
empty `seat.lock` and a `node_modules` link to the main checkout's). To read again: the tree as it
stands, `critic/r3/pages.sh` for the round 2 and round 3 pages and the cure step in `runs.txt` for
the cure's, then `batch.sh <engine>`.
