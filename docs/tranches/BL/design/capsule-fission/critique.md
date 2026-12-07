# The dock's capsule fission: critique

## Round 1

Critic: claude-opus-5-5, from 23:40 on 2026-12-06 to 00:25 on 2026-12-07 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read `LANDING.md`, `ROOT.md` and `SITES.md` as written at 23:39, `cure.patch` and rows 01 to 04 whole, the builder's `tools/` (the page, `probe.mjs`, `summarize.mjs`, `stacked.sh`), the dwell fold's LANDING and patch, and dock-1112's LANDING and round-3 critique.

Base: release/11.2.0 as it stands in `~/Programming/.glass-release-1120`, `8c931641b`. Origin's head is still `24cb192d1` (`v11.2.0-rc.5`), and `v11.2.0` is not on origin. None of the patch's twelve files changed between `24cb192d1` and `8c931641b`.

### Verdict: does not hold

One blocker. A popover opened from a capsule seat outlives the fold, open over a seat the cure has hidden and made inert (B1). It needs a code change and a witness in both engines. Everything else I read holds, in Chromium headless shell and Playwright WebKit 26.5: the folded box, the morph's ends on the pill, the open mount, the reversals, the cross axis, focus, the unit witnesses and the stacking.

### How I read it

- **Tree.** `trees/k1`, a `git archive` of `8c931641b` without `docs/`, made its own git root, with `node_modules` a symlink. Rows 01 to 04 went in with `git am` as commits (tag `r1`). `cure.patch` alone gives the same tree, and reversed on `r1` it gives `base`. The sha256 of `cure.patch` and of each row matches LANDING.
- **Page.** `critic/r1/page`: the builder's page with four switches. `mount=open` mounts the dock open, as the invitation and the demo do. `face=none` drops `#collapsed`. `shape=` sets the dock's shape. `hold=0` drops the page's own `keepOpen` on the popover, which leaves a default Popover. It is built over `base` and `r1` (`critic/r1/build.sh`; `cpage-dist-*`, and `cpage2-dist-*` with `hold`).
- **Probes.** All are in `critic/r1/`.
  - `probe.mjs`: `paint` (pixels at the morph's ends, against the twin), `mountopen`, `reverse`, `bare`, and the popover's fold.
  - `pop.mjs`: the popover's fold, opened by a press and by the keyboard.
  - `film.mjs`: the dock at set values of T, with the spring gated.
  - Chromium headless shell ran under `guarded`, and Playwright WebKit under `guarded --exclusive webkit`. Each run used one browser and a new context per cell, each closed in a `finally`. No run was refused or stopped.
- **Units.** vitest `--maxWorkers=2`, under `guarded --light`.

### Blocking

**B1. A popover opened from a capsule seat stays open after the dock folds, over a seat that is now hidden and inert.**

- **Cause.** `GlassDock.vue` renders `<slot name="capsule" />` outside both `DockFace` providers. `useDockParticipation` closes an overlay on the collapse only when the overlay was authored in the expanded face. `participation.ts` says of the rest: "Outside both faces (a `#persistent` control, whose trigger stays painted and live in both postures) ... it is never called." That was true of rc.5's capsule, which stayed painted and live on the folded face. The cure hides the folded capsule and makes it inert, but leaves its overlays in the persistent class. `dockContext.ts` records the same kind of defect from 11.1.2: keyframes' collapsed seal kept its tooltip open, and the tooltip followed the hidden seal.
- **Readings.** The cells are `critic/r1/chromium-pop.json`, `chromium-pop-idle.json`, `chromium-popfold.json`, and the `pop` cells of `webkit-all.json`. Each popover is opened by a press on the Music seat of the open dock.

  | how the dock folds | rc.5 | cure |
  | --- | --- | --- |
  | `collapse()`, with the page's own hold on the popover | folded; the popover open; Music painted and live | folded; the popover open; Music hidden (`checkVisibility()` false) and inert |
  | the idle window: a default Popover (no `keepDockOpen`, the page's hold off), the pointer gone after the press | the same as above | the same as above: open over a hidden, inert seat |
  | `collapse()` after the popover was opened from the keyboard (Enter on Music) | open on a live seat | open over a hidden, inert seat; focus on the summary |

  Playwright WebKit 26.5 reads the same for `collapse()` and the idle window: on rc.5 the popover stays open on a live seat, and on the cure it stays open over a hidden, inert Music seat, with focus on the summary.
- **Why the record missed it.** The idle-window path is the library's default, since `keepDockOpen` is false by default. The builder's page wires its own `keepOpen` on the popover (`@update:open="hold"`), so its popover witness never met this path, and the record's "holds the dock open (7 s on a fine pointer)" is the page's hold, not the library's.
- **How it stacks.** The dwell fold (11.2.1) holds the dock open while any portal it owns is open (`portalOpen`), so on that stack the idle path no longer folds under the popover. `collapse()`, and any other fold a host or the page drives, still leaves it open. On rc.6 alone, the idle path does too.
- **Needs.**
  - Close the capsule's overlays on the collapse, as the face's close. For example, render the capsule slot inside `<DockFace>`, which is a renderless provide. The face stamp has two readers, `participation.ts` and the fold's hand-off in `GlassDock.vue`, and both then do what the capsule now needs. Correct the two comments that name only the face and `#persistent` (`dockContext.ts`, `participation.ts`), and the README's "a popover anchor survive the split", to say the merge closes them.
  - Witness it, RED on this cure and GREEN after, in Chromium and Playwright WebKit, light and dark, and under Reduce Motion. Open a default Popover on a capsule seat (no page hold), then fold the dock by `collapse()` and by the idle window. The popover closes. Where focus stood in it, focus ends on the folded face. Add a unit case beside the capsule's.
  - Run the builder's popover witness again with the page's hold taken out.

### Should-fix (not blocking)

- **S1. SITES item 6 asks the invitation to "make sure it sits above the seat and the dock stays open under it". Nothing in the site holds the dock for that popover.**
  - The song's popover is the browser's own (`popovertarget="song-links"`, `SiteDock.vue` on `refine` at `6cbd578`). No `keepOpen` follows its `toggle`, and nothing closes it on a fold.
  - Once the song is in `#capsule`, a fine pointer that leaves the dock for the popover lets the idle window fold the dock (6 s on 11.2.0). The popover then stays open over a hidden seat.
  - B1's cure does not reach a browser popover. The same happens on `refine` today, with the song in the run.
  - The note should say what happens to the popover on a fold, and give the site the two ways out: hold the dock while the popover is open (`keepOpen()` on its `toggle` to open, `release()` on its close), or hide the popover when the dock folds.
- **S2. ROOT says the witness page mounts `collapse="open"`. `tools/page/mounts/cells.vue` mounts `collapse="closed"`.**
  - The invitation and the demo mount open, so I read that mount (`mountopen`) in both engines. At 1440 with a fine pointer, the first fold after an open mount settles with a step of 0.05 px; at 390 with a coarse pointer, 0.26 px. The twin's steps are 0.01 and 0.10. In WebKit the steps are 0.41 and 0.31 px, against the twin's 0.14 and 0.
  - The bud ends at 28.02 and 30.11 px against rest corners of 28 and 30 (WebKit: 28.16 and 30.06), and the folded room is 0 in both engines.
  - So the posture holds. ROOT should name the page as it is and cite the open-mount reading.
- **S3. The stale comment in `useDockState.ts` `onPressStart` ("Folded, it is a seat's press like any other").**
  - LANDING leaves it for the dwell fold. If this lane lands first as rc.6, 11.2.0 ships a false comment.
  - With the folded capsule inert, `state.value !== "collapsed"` is always true when a capsule press arrives. So that line and its comment reduce to `!onCapsule(e.target)`, and the fold's re-cut takes the change.
- **S4. Card and rounded shapes: the record's open item, with readings.**
  - In the first frame of an expand and the last of a fold, the cure's card and rounded docks differ from the twin's at the trailing cap, columns 96 to 114 of the clip (`chromium-paint.json`; `shots/d-r1-light-card-dock.png`). On a card the bud is a half-disc against a rounded-rectangle leading end, with a seam line between them.
  - The twin itself, with no capsule, steps from an oval at rest to a rounded rectangle in its own first frame on both trees (`shots/d-r1-light-card-twin.png`). So the card's first-frame step belongs to the dock, and this lane adds a second, different shape at its trailing end.
  - LANDING routes the shapes to dock-1112 row 01's re-cut. These readings are that re-cut's RED.

- **S5. WebKit paints a seam line through the folded face on the first frame of an expand and the last frame of a fold.**
  - In Playwright WebKit, at T 0 the two plates abut at the bud's leading edge, 28 px from the trailing end. Where they meet, the clip's column 87 differs from the folded rest by up to 22/255 over 62 rows (light). Against the twin's first frame, it is 21/255 over 56 rows (light) and 16/255 over 18 rows (dark).
  - The line falls between "Card" and "1" (`shots-wk/d-wk-r1-light-pill-dock.png`). Chromium shows the same mark at 10/255 over 18 rows.
  - It is carried from rc.5. rc.5's own seam, at its capsule's leading edge, reads 23/255 over 58 rows in WebKit (column 107). So it is no regression in size. The cure moves it from the pad between the face and the seats into the folded face itself.
  - The record reads geometry only, so this goes unread there. Name it in ROOT and LANDING. Either cure it (for example, the bud's plate reaching under the dock's own plate while the seam is closed) or route it to the tenth pass with this reading.
- **S6. In WebKit the folded face moves on the expand's first frame.**
  - The face's centre moves 0.69 px (1440, light) and 1.06 px (390, dark) between the folded rest and the first morph frame, where T is 0 in both. rc.5's capsule dock moves 0.48 and 0.75; the twin moves 0 in that frame.
  - Through a reversal the face steps up to 0.99 px against the twin's 0.59. Chromium reads 0 for all of these.
  - The likely cause: the capsule's open pair against its smaller folded face makes the counter-scale larger (E/F), and WebKit's rounding grows with it.
  - Record it beside the vertical first frame in LANDING's open items and the tenth pass's carries.

### Notes

- **A dock whose only extra is its capsule** (no `#collapsed`, no persistent seat) now folds to an empty 16 by 56 px button named by `collapsed-label`. On rc.5 it folded to an 87.77 px face showing the two seats (`bare`).
  - A faceless dock without a capsule reads the same 16 by 56 on both trees, and the README and the CHANGELOG line both say a dock with a capsule needs a face of its own. No site has one.
- **Row 03's `hidden` set** reaches every region `carried()` returns, a host's element in the dock's box included. Under Reduce Motion, a host element that the change shows or hides now fades in place where it cut before. That is the owner's law, and nothing on any site meets it today.
- **The capsule has no press keepalive, where the run has one.** A host that folded the dock on a capsule seat's `pointerdown` would lose the seat's click. No site does: the invitation's `onDockClick` turns the theme and folds nothing.

### What holds (read, not taken on trust)

- **The folded box.** At rest, the capsule dock and its twin are pixel-identical in Chromium: pill, card and rounded, light and dark (`chromium-paint.json`, dock against twin). The same holds in WebKit for every shape, light and dark: no column of the clip differs by more than 12/255 (`shots-wk/`).
- **The morph's ends on the pill.** The first frame of an expand and the last frame of a fold differ from the folded rest in two places:
  - where the twin's own first frame differs, the face's glyph raster: 114 and 135 against the twin's 66 and 75 (light, dark). rc.5's capsule dock shows the same larger change (99 and 117);
  - a mark at the seam of at most 10/255 on 2 rows, against the twin.

  The filmstrip (`shots/film-chromium-light-r1-expand.png`, `-collapse.png`) shows the folded pill at T 0, the neck rounding from T 0.1, and the bud parting by T 0.4, with the fold the same frames back. In WebKit the same comparison shows S5 and S6.
- **Reversals.** Through both reversals (turned at T 0.45 to 0.55), the face and the run's first and last seats move at most 0.01 px a frame, as the twin's do (`reverse`). The silhouette's largest frame step is 9 to 11 px against the twin's 6 to 7, because it has further to go. In WebKit the run's seats move at most 0.06 px a frame, and the face steps up to 1.06 px (S6).
- **Seats on their plate.** The builder's own `seatOff` readings, which its gate does not use, step at most 0.04 px a frame in both engines.
- **The cross axis.** The seats' and the capsule plate's tops are the same through the expand, the fold and both reversals, in both engines (the builder's JSON).
- **Units.**
  - 22 of 22 GREEN on `r1`.
  - 8 of 22 RED with the six source files taken back to the base: the same eight LANDING names.
  - The dock suite: 39 files, 368 passed, 1 expected fail and 1 skipped. The skip is `dock-trigger-subpath`'s `dist` case; my tree has no `dist`.
- **Stacking** (`critic/r1/stack.sh`).
  - The fold then `cure.patch --3way`, and the fold, reduced and controls then `--3way`, each leave one conflict, in `GlassDock.capsule.test.ts`.
  - In the merged `GlassDock.vue`, the capsule's term in the fold's `held` sits inside the fold's `handFocus` call, as it should.
  - Plain applies fail in both orders.
  - dock-1112's patches are as they were at 10:01 (`cure.patch` `ea84a73773f7…`), so the builder's dock-1112 lines stand.
- **Consumers.** `#capsule` is authored only on the invitation's `capsule-rc5` branch. I ran `git grep` on origin/master of sci-report, value.js, keyframes.js, fourier-analysis, daraksha, gaggle, gaggle-site, slides, speedtest and hassio-config, and on the invitation's branches. No consumer keys CSS on `data-persistent`, `.dock-capsule` or `--dock-capsule-*`. The site's hairline is the plate's border, which the seam edge takes at the seam's alpha, 0 at T 0.
- **Semver and writing.** No public name is added; the new custom properties are private (`--_`). The register lint passes on LANDING, ROOT and SITES. No ids appear in the added source comments.

### Not read

- **The bundle.** Not measured again. The method (library build, `npm pack --dry-run`) reads right, and the CSS delta is consistent with the rows' size.
- Safari itself and devices.
- Vertical and right-to-left cells. The builder's `axes` readings are as LANDING states; I did not run them again.

### What remains on disk

- `trees/k1`. `rm -rf` on lane trees is refused here, so it stays for the orchestrator's sweep. Its `node_modules` is a symlink. Its page builds (`cpage`, `cpage-dist-*`, `cpage2-dist-*`, 2.6 MB) were removed at 00:22 with `git -C trees/k1 clean -X -d -f` scoped to those paths, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Its tags: `base`, `r1`, and `k-sib-fold` and `k-sib-stack`, the sibling stacks without this cure.
- `critic/r1/`: the page, the probes, the readings and `shots/` (PNG). `critic/r1/node_modules` is a symlink to the main checkout's.
- No server or browser was left running.

## Round 2

Critic: claude-opus-5-5, from 03:33 to 04:33 on 2026-12-07 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read `ORCH-RULINGS.md`, `LANDING.md` and `ROOT.md` as written at 03:33 and `SITES.md` as written at 01:26, `cure.patch` and rows 01 to 06 whole, `cure-over-1121.patch`'s `CHANGELOG.md` hunk and its merged `dockMorphMeasure.ts`, round 1's critique, the builder's `tools/` (`probe.mjs`, `axes.mjs`, `summarize2.mjs`, the page, `build-pages2.sh`, `webkit2b.sh`, `bytes2.sh`), dock-1112's `LANDING.md` (03:42) and its round-4 critique, and the 11.2.1 landing's `LANDING.md`.

Bases: release/11.2.0 at `8c931641b` (`v11.2.0`), as the builder read it. release/11.2.1 at `ac9de04cd`: `6eff5bca9` and one commit at 03:10 that changes three lines of `CHANGELOG.md`.

### Verdict: holds after fixes

Nothing blocks. Row 05 cures round 1's B1 at its root, and every witness I ran reads as LANDING and ROOT say, on `v11.2.0` and on the 11.2.1 stack the lane lands on:
- the unit witnesses fail on the base and on round 1's `GlassDock.vue`, and pass on the cure;
- the browser witness on the stack, six contexts in Chromium and three in Playwright WebKit;
- cells no one had read: a persistent-end seat beside the capsule, a capsule whose seats change while the page runs, and a reversal under Reduce Motion while the fade still runs;
- the vertical, right-to-left and overflowing cells, which round 1 left to the builder's readings.

The fixes are to the record, with no line of `src` changed:
- LANDING's account of dock-1112 describes a patch dock-1112 has since replaced (S1);
- the CHANGELOG edit reaches into 11.2.0's published section, against the 11.2.1 landing's ask (S2);
- the letter to Home Assistant says its People sheet behaves as it does today, and it won't (S3);
- the letter to the invitation carries three things that have moved (S4).

### Blocking

None.

### Should-fix (the record; no line of `src` changes)

- **S1. LANDING's "Dock-1112's rows over this lane" reads a patch dock-1112 has replaced.**
  - LANDING says dock-1112's patches "are as they were at 10:01 on 2026-12-06 (`cure.patch` `ea84a73773f7…`)". dock-1112's `cure.patch` is `fa3e186831ba…` from 02:11 on 2026-12-07, cut over release/11.2.1. Its LANDING (03:42) and round-4 critique (verdict: holds after fixes) already answer this lane's points (a) to (c).
  - Two of LANDING's statements no longer hold:
    - "row 12 also fails over `land1121` without this lane". Over `land1121` every one of dock-1112's current rows applies, 12 on 01 included, and so does its `cure.patch` (my scratch index in `trees/k1`).
    - (a)'s mechanism. Round 4's row 01 no longer sets the plate's `--dock-cap-rest`. The card's growing corner is `--_dock-capsule-lead`, so this lane's bud floor, `min(var(--dock-cap-rest), K)`, reads the root's rest corner (24 px on a card), not the 16 px the folded card shows at T 0. dock-1112 writes the re-cut's floor on `--_dock-capsule-lead`.
  - What still holds: over `land-cure`, rows 02 to 10 and 13 apply, and 01 fails in `dock/styles/capsule.css`, with 12 riding on 01. So does dock-1112's `cure.patch`.
  - Needs: restate the section against `fa3e1868…`. Name who re-cuts `capsule.css`: both lanes now hold after fixes and land on release/11.2.1 in one landing seat. The re-cut's floor goes on `--_dock-capsule-lead`.
- **S2. Row 06 edits 11.2.0's published CHANGELOG section, and the patch adds no line of its own.**
  - `cure-over-1121.patch` changes the 11.2.0 entry at line 567 ("holds one to three seats" becomes "holds seats"). It adds nothing to the 11.2.1 section, and LANDING's "For the changelog" stays in LANDING.
  - The 11.2.1 landing asks for the reverse: "Landing over 11.2.1 it wants its own line in the section of the release it lands in, with 11.2.0's entry left as published." The orchestrator's 00:06 ruling ("Drop 'one to three' from every text that says it") points the other way for a published section.
  - Needs: the orchestrator's call. My recommendation: leave 11.2.0's entry as published, and put "any number of seats" in this lane's own entry in the section it lands in. The README carries it already.
- **S3. The letter to Home Assistant says "Your People sheet is your own, so it behaves as it does today." Once the faces move into the capsule, it won't.**
  - People is the house's own glass `Dialog`/`SheetContent`, hosted outside the dock. On close it returns focus to the faces seat it was opened from (`people_host.ts`: "focus going back to the faces it was pressed on"; `sheet.ts`).
  - The house folds the dock itself, by `collapse()`, on a scroll down and after its idle. Nothing in `dock_fold.ts` or `shell_dock.ts` waits for an open sheet (`apx/ui-r16` at `db0560d22`), and the idle runs while the pointer and focus are in the sheet, not the dock.
  - Today the faces seat sits in `persistent-end`, live on the folded face, so the return lands. In the capsule it is hidden and inert once the dock folds, so focus drops to the page's body. The dock's own hand-off can't help: focus is in the house's sheet, which carries no dock stamp.
  - Needs: the letter should say so, and give the house two ways out. Its fold rule can wait while one of its sheets is up: it already keeps glass's own hold for good and folds by `collapse()`, so glass's hold is no answer here. Or its sheet can return focus to the folded face when the dock has folded since it opened. The README's line on a browser popover could name a host's own dialog too.
- **S4. Three things in the invitation's letter have moved.**
  - ROOT reads `refine` at `b05b2b8`. It is nine commits on, at `ed2f096` (03:45). `ee0e5a3` (03:39) raises its all-JS cap to 209.9 KB ("all JS 208.5 -> 209.9 KB gzip"), so item 7's "about 207.7 KB against the 208.5 KB cap" is stale.
  - `65a0c74` (03:09) sizes the eight seats of today's one plate from the viewport: `clamp(30px, (100vw - 102px) / 8, 44px)`. Item 3 should tell the site that this rule assumes one plate of eight. With the switch and the song in the capsule, the open pair adds the gap and the capsule's pads.
  - Item 6 says the dock folds "after its idle wait (six seconds on 11.2.0)". On 11.2.1 the wait after the pointer leaves is half the time it spent inside, from 0.4 s to 6 s (`constants.ts`), so a visitor who moves straight to the song's links can see the dock fold under them within a second.
  - Needs: read `refine` again on the day the letter goes, and give 11.2.1's wait.

### How I read it

- **Tree.** `trees/k1`, round 1's critic tree, reused; no new tree.
  - Its tag `base` is `v11.2.0` without `docs/`: its tree, `e15ad908…`, is the builder's `base2`, and its blobs equal `git ls-tree -r 8c931641b` outside `docs/`.
  - Branch `c2`: rows 01 to 06 by `git am` (tag `c2top`). `cure.patch` over `base` gives `c2top`'s tree, `59a41938…`, which is the builder's `r2top`. Reversed on it, `cure.patch` gives `base`.
  - Every sha256 in LANDING matches, and so do both patches' sums. Rows 01 to 03 are round 1's line for line, and row 04 differs only in the lede.
  - `land1121`, `land-cure`, `land-r1` and `r1on2` fetched read-only from `trees/c1`. `land1121..land-cure` is `cure-over-1121.patch` byte for byte.
- **Page.** `critic/r2/page`: the builder's round-2 page with two switches. `pend=1` adds a `#persistent-end` seat (`gear`). `window.__addPerson()` adds a person to a `people=N` capsule while the page runs. It is built over `base`, `c2top`, `land1121` and `land-cure` into `trees/k1/cpage-dist-<tag>` (`critic/r2/build.sh`).
- **Probes,** all in `critic/r2/`:
  - `probe.mjs`: the builder's, pointed at `trees/k1`; verdicts by the builder's `tools/summarize2.mjs`.
  - `addprobe.mjs`: seats that change while the page runs.
  - `rrprobe.mjs`: a reversal under Reduce Motion while the fade runs.
  - `axes.mjs`: the builder's, with the bud's floor taken from the folded plate's rest corner, not from the first bud it is checking.
  - `film.mjs`: round 1's, the dock at set values of T, for the persistent-end cell.
- **Engines.** Chromium headless shell 149.0.7827.55 under `guarded`, and Playwright WebKit 26.5 under `guarded --exclusive webkit`. One run at a time (`runs.sh`, `runs2.sh`), one browser per run, a new context per cell, each closed in a `finally`. I stopped my first WebKit call myself (exit 143, 03:55) while it still waited for the lock, before it started anything, and moved its cells into the second set's one call. That call waited for the lock behind another session's run until about 04:28 and finished at 04:32 (exit 0). No run was refused.
- **Units.** vitest `--maxWorkers=2` under `guarded --light`.

### Notes

- **A press the dock folds under.** The run stays live while a press is down through a fold (`pressKeepaliveLayer`), so the pressed seat's click lands. The capsule has no such hold: `armPressKeepalive` keeps only a control in `.dock-layer--full`, and the capsule's `inert` reads `outerCurrentLayer` alone. A capsule seat's own press never folds the dock (`seatAct` leaves it out), so this needs a fold from elsewhere mid-press: the idle wait, or a host's `collapse()`. On 11.2.0 that click landed, because the capsule never went inert. I read this from the source and did not run it. The template's comment, "The region is inert while the run is", is true except during that hold.
- **The comment on `data-persistent`** (`GlassDock.vue`, at the top of the script) says the root carries it "while a persistent region is rendered". The capsule is a `.dock-persistent` region and the root does not carry it for one (template, `$slots.persistent || $slots['persistent-end']`). That is the right behaviour: the folded face's rule should not count a hidden capsule. The comment could say so.
- **`.collapsed .dock-persistent svg { min-width: 1rem }`** reaches the folded capsule's icons. The capsule is hidden then, so nothing shows.
- **The open length at rest** is still the one read at the last morph: a seat added while folded is read when the next morph arms (`addprobe`: `E` 344 px folded on `c2top`, 508 px at the expand's arm). That is 11.2.0's behaviour; this lane's reading at the arm keeps the end from stepping.
- **The vertical cell's 3 px** at the first frame of an expand is the 58 to 64 px cross step LANDING names, which a vertical dock with no capsule takes on 11.2.0 too.
- **My reversal probe** reads the capsule plate's own strength, not its fade copies, so its `plateStep` is 1 wherever the copies carry the plate, on `base` and the cure alike. I take nothing from that column.

### What holds (read, not taken on trust)

- **Units** (vitest `--maxWorkers=2`).
  - The dock suite on `c2top`: 39 files, 370 passed, 1 expected fail, 1 skipped. The dock suite with the files that import the dock (`critic/r2/dock-files.txt`): 48 files, 400 passed on `c2top` and 451 on `land-cure`.
  - The two capsule files on `base`: 10 of 24 fail. Round 1's `GlassDock.vue` with the rest of the cure, on `c2top` and on `land-cure`: 2 of 17 fail, the popover and the tooltip on `collapse()`, which is round 1's B1.
- **Types.** `vue-tsc` on `c2top`: `src` exits 0. The test project's two errors are in the FourierField smoke test, which imports the package's built `fourier-math` export; the tree has no build.
- **Stacking.** `land1121..land-cure` is `cure-over-1121.patch` byte for byte, and the patch's `CHANGELOG.md` hunk applies over release/11.2.1's head `ac9de04cd` (offset 2 lines). The merged `dockMorphMeasure.ts` takes reduced-1121's fade first, as ROOT says.
- **The stack witness in Chromium** (`stack-chromium.tsv`, six contexts, the builder's `summarize2.mjs`). `land1121` is RED on the folded room, the folded face, the law (or Reduce Motion's fade) and focus in all six. `land-cure` is GREEN on every column. At 1440 px the popover cell reads NOFOLD on both trees: 11.2.1's dwell keeps the dock open while its own portal is up, so the fold under the popover that the cell waits for never comes. The fold under a popover is the units' (`collapse()`), which pass on `land-cure`. At 390 px, on both, the dock stays open under the popover and Escape closes it. The dwell column is GREEN on both.
- **The stack witness in Playwright WebKit** (`stack-webkit.tsv`; light 1440 fine, dark 390 coarse under Reduce Motion, light 1440 fine under Reduce Motion). The same verdicts: `land1121` RED on the room, the folded face, the law or the fade, and focus; `land-cure` GREEN on every column, the law within 0.18 px; NOFOLD at 1440 px on both.
- **A persistent-end seat beside the capsule** (`pend=1`, `pend-chromium.log`). On `c2top` the folded face keeps the seat and the capsule is hidden and inert: the folded room over the twin is the seat's own, 46 px at 1440 and 50 px at 390, against `base`'s 125.76 and 132.4 px with the capsule; the expand's law holds within 0.02 px and Escape lands on the summary. The film (`shots/film-chromium-light-c2top-*-pend.png`) shows the seat holding beside the face while the capsule buds past it, and the fold the same frames back. WebKit reads the same (room 46 px, the law within 0.09 px, Escape to the summary), and its film matches Chromium's frames. Mid-morph the gear crosses the run's last seat, in both engines and on `base` as well: the trailing region rides the plate's end while the run fades in.
- **Seats added while the page runs** (`add-chromium.log`; fresh, latched and open, three contexts). Each scene ends with three seats in the capsule. In full motion the silhouette's end steps at most 0.23 px at the morph's last frame; under Reduce Motion the regions swap and fade as on `base`. WebKit (`c2top`, two contexts): three seats each time; the end steps at most 0.7 px at 1440 and 0.14 px at 390, where its frames are about twice as far apart as Chromium's (29 to 31 px a frame against 15).
- **A reversal under Reduce Motion while the fade runs** (`rr-chromium.log`; reversed at 40 and 90 ms; `base`, `c2top` and `land-cure`). The capsule seat's strength steps at most 0.107 a frame, against 0.108 on `base`. Every reversal leaves no fade copy and no seat filter, and the capsule ends hidden and inert when folded and shown when open. WebKit (`c2top`, dark 390 coarse): the strength steps at most 0.148 a frame, inside the builder's 0.34, with the same clean ends.
- **The vertical, right-to-left and overflowing cells** (`axes-chromium.log`, `base` and `c2top`). On `c2top` the folded room is 0 and the capsule hidden and inert in all three. The bud keeps its law within 0.02 px in right-to-left and overflow, and within 3 px on the vertical expand (Notes); the run never paints past its own plate (`runPast` −8). On `base` the folded capsule is already whole at the first frame, 60 to 74 px over the law. WebKit (`c2top`): the same, within 0.09 px, and 3 px on the vertical expand.
- **Consumers** (read only). On the default branches of sci-report, value.js, keyframes.js, fourier-analysis, daraksha, gaggle, gaggle-site, slides, speedtest, hassio-config and atlas, nothing authors `#capsule` or keys CSS on `.dock-capsule`, `--dock-capsule-*` or `data-persistent`. The invitation authors `#capsule` only on `capsule-rc5` (`fe72529`); `refine` keeps the switch and the song in the run. Home Assistant's `apx/ui-r16` keeps its faces in `persistent-end`. Atlas's letter holds: no atlas dock fills `#capsule`.
- **Semver.** No public name is added, and the new custom properties are private (`--_`). The README now says the capsule takes any number of seats.
- **Writing.** The register lint passes on LANDING, ROOT and SITES. No ids in the added `src` comments.

### Not read

- Safari itself and devices.
- The card and rounded shapes over this lane: dock-1112's rows own them, and dock-1112's critic read them.
- The invitation's and Home Assistant's own pages with the capsule.
- The bundle. I did not rebuild it. `bytes2.sh` reads right and reproduces both ratchets' figures.
- The press-through-a-fold case (Notes), in either engine.

### What remains on disk

- `trees/k1`, round 1's tree, on branch `c2`, with the tags `base`, `c2top`, `land1121`, `land-cure`, `land-r1` and `r1on2`. Its `node_modules` is a symlink. Its page builds (`cpage`, `cpage-dist-base`, `-c2top`, `-land1121`, `-land-cure`) were removed at 04:32 with `git -C trees/k1 clean -X -d -f` scoped to those paths, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `critic/r2/`: the page, the probes, the run scripts, the readings and `shots/` (PNG). `critic/r2/node_modules` is a symlink to the main checkout's.
- No server or browser was left running.
