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
