# Dock on iOS Safari: critique

## Round 1

Critic: claude-opus-5-5, 2026-12-01, independent of the build seat. Read in full: `ROOT.md`, `NOTE-tracker.md`, `FROM-TRACKER.md`, `cure.patch`, the build seat's tools and `readings/webkit-source.md`; glass `src/components/dock/` (dockMorphMeasure.ts in full, useDockState.ts's press paths, useDockRun.ts's reach, layers.css, morph sizing); the tracker's `NavDock.vue` (16:05), `index.html`, `package.json`, `shots/dock-frames/README.md`; the consumers' docks on origin/master (fourier AppDock, daraksha ControlsSeat and SiteDock, keyframes, value.js, atlas); Apple's WWDC21 10029 transcript (fetched).

Verdict: **holds after fixes.** The roots of the jitter (glass's resize capture), the first tap (none of it is glass's) and the Reduce Motion face are right, and the readings behind them reproduce. But the cure regresses a release cell that 11.1.2 passes, and the record defers or misattributes two of the brief's items.

### What I ran

On my own `git archive` of `release/11.1.2` (0a1b23b31, log read first), without `docs/`, with `cure.patch` applied (`trees/critic-r1`); `release/11.2.0` (4202b5b64) archived for the apply check. Every browser run went through `guarded`, WebKit with `--exclusive webkit`, one browser per run, a context per cell, all closed in `finally`. Playwright's WebKit is not Safari: it has no toolbar, no minimized-bar tap zone, no safe-area inset and no content-change observer.

- `tools/critic-r1/`: my witness page (the build seat's two placements, plus a vertical rail and a horizontal seat in boxes sized by the dock, as daraksha's ControlsSeat is, and an ancestor `zoom`), `build.sh`, `probe.mjs` (GROW, SHRINK, REST, RM, ZOOM, TOOLBAR, TAP) and `o101.config.ts`, which runs the tree's own `tests-visual/release-10-1-2.spec.ts` against the tree's dev server.
- Readings: `readings/critic-r1-*`.

### Blocking

**B1. The cure turns two 11.1.2 release cells red: O-101a, a host change during the morph, mid-expand.** In `tests-visual/release-10-1-2.spec.ts`, "O-101a · a host change during the morph · mid-expand (1440->390)" and "(390->1440)":

| tree | Chromium | WebKit |
| --- | --- | --- |
| 11.1.2 | 24 of 24 O-101 cells pass | 24 of 24 |
| cure | 22 pass, the two mid-expand cells fail | 22 pass, the same two fail |

The failures read "morphing frames after the change reserving other than the settled 390px (976)" and "... settled 976px (390)". In Chromium at 1440->390 the document also scrolls on the inline axis in 58 frames (max 414 against a client of 390). See `readings/critic-r1-o101-*-{base,cure}.log`.

The cause: 11.1.2's window resize capture ran in the resize step, before the frame's layout. The cure leaves a host change to the observers, and through a morph their capture waits for the next animation frame (no capture inside a delivery, the loop-error rule). So the first frame after a host change paints on the old reservation.

My probe reads the same lag in every host-change cell: the rail and the seat, growing and shrinking, both engines. The cure shows 1 stale morph frame against 0 on base. In Chromium the shrink cells dip for that frame: the rail by 58.8 px against 4.9 px on base, the seat by 84.2 px against 10.2 px. The root's cap acts in that frame's layout while the morph's scale still divides by the old reserve (`readings/critic-r1-{chromium,webkit}.json`, `series`).

A loosening cap (GROW) is caught too, one frame late, but only by the root-style observer (`hostStyle`). It fires because the morph writes the root's inline style every frame, so it is a coupling, not a path.

Three things in the record miss this:
- `ROOT.md` says the visual dock specs "say nothing for or against the cure", but the six specs it ran do not include release-10-1-2.
- The rewritten unit case "follows a host that narrows while the dock is %s" awaits the owed frame (`observersDeliver`), so it cannot see a one-frame lag.
- The new comment "One that moves a host resizes the parent, or the root itself" describes the detection, not when the capture lands.

A tested direction, not a patch (`readings/critic-r1-candidate-over-11.1.2.diff`, which is the cure plus this, against 11.1.2): keep a window `resize` listener that captures only while `[data-morphing]` is set, and only when the window's length on the morph axis changed (`innerWidth` for a horizontal dock, `innerHeight` for a vertical one). At rest, or with a phone's toolbar under a horizontal dock, it reads nothing. On it:
- O-101: 24 of 24 in both engines.
- GROW and SHRINK: 0 stale frames, clean handovers.
- TOOLBAR: no measure in any frame of a 50 px height resize at rest folded, at rest open, opening or folding (390 and 430, Reduce Motion on and off, both engines).
- TAP: 8 of 8.
- The dock suites: 263 pass, 1 expected fail, 1 skipped.

See `readings/critic-r1-{o101-*-candidate,*-candidate,unit-dock-candidate}.*`. Its cost: a vertical dock morphing while Safari's bar animates captures on each resize event, since height is its axis. If the build seat takes this direction:
- say whether `holdsReserve` still carries a case the resize capture does not, and drop it if not;
- add a unit case for a resize on the morph axis through a morph.

**B2. 4b is found to be glass's and is not cured.** `ROOT.md` reads a Chromium softening of the counter-scaled regions under the morph's three `will-change: transform` rules. The toggle's glyph reads 5 to 15 % below its rests in most frames, and returns between them with the rules set to `auto`. The record routes it to 11.2.0 because "it costs a repaint on every frame", which it did not measure, and leans on a Chrome blog post "cited from memory and not fetched". The brief routes a root to 11.2.0 only when it needs a new public name; dropping three declarations is a fix. Either:
- cure it here, with a frame-cost reading of the morph in headless Chromium and WebKit with and without the rules (both are measurable on this Mac; the phone then confirms), or
- record the owner's ruling to defer it in the verdict table, and say in the note that it was his call.

**B3. 4c is attributed to the tracker against the record's own reading.** The verdict row says "the tracker's ... None in glass". The record's own centring table finds glass's part: the folded face sits 8 px from the plate's start (glass's pad) and 12 px from the separator (glass's gap and the separator's margin), so glass puts it 2 px left of its region's centre. The tracker cancels that with its own 14 / 10 px padding (NavDock.vue's comment says so), which is a consumer compensating for a glass offset. The other 30.5 to 32.5 px against the whole pill comes from glass's layout, the persistent end inside the folded pill, which the tracker opted into by using the slot. Either:
- cure the 2 px in this patch (equal room either side of the folded face in its region), with the tracker's one-line change (its padding back to symmetric) in the note, or
- rule both parts glass's by design in the verdict and put whole-pill centring to the owner as a design question, rather than "the tracker's".

**B4. Safari's tap swallowing is stated as fact, unsourced.** `ROOT.md` ("a tap near the bottom edge restores the bar and is not delivered to the page; no page script sees it") and the note ("A tap there restores the bar and never reaches the page") give it as fact. Apple's WWDC21 10029 transcript does not mention a tap on the minimized bar: I fetched it, and its other quotes in `ROOT.md` check out. The record marks the band's extent as the phone's but not the swallowing itself. The forum thread for the inset reading 0 with the bar minimized (Apple forums 716552) has no reading in `readings/`. Mark both as the phone's to read, or source them. The record also names no iOS version. Its Safari sources are from iOS 15, while the owner's phone in December 2026 runs a later Safari whose bottom bar Apple redesigned in iOS 26. So the phone check should say which iOS it is for, or ask.

**B5. NOTE-tracker.md describes the tracker as of 15:31; NavDock.vue changed at 16:05, before the note (16:15).**
- The tracker now has eight sections (Flowers and decor added). The note's run figures (277 px of port for 364 px of seats, five whole at 390, six at 430) are for seven.
- The note's "The comment above the narrow-phone rule still says five seats" matches no comment in the current file.
- The note leaves "glass-ui keeps the current seat in view" to the phone. The source answers it: glass reaches a seat on that seat's activation (`onActivate`, capture on the run) and on arrow keys (`moveTo`), and exposes `reach()`, but it does not bring the `aria-current` seat into view when the dock opens. So a current seat past the port's edge (Checklist at 390) starts hidden, and the tracker's comment is wrong. That belongs in (3)'s costs in `ROOT.md` too.

Re-read the note against the current file.

### Confirmed

- `cure.patch`: sha256 `e9510d627f837634e815ad4944e371e749a1e5656556ad89a4a349679df9aad3`, three files (50/26, 10/0, 79/10). `git apply --check` passes on `release/11.1.2` and `release/11.2.0`. `src/components/dock/` and its tests do not differ between the two branches (empty `git diff --stat`), so the stack carries nothing else. Semver: fixes only, no new public name; `holdsReserve` and `reservedPx` are internal.
- Unit, on my cure tree:
  - The dock suites: 30 files, 263 pass, 1 expected fail, 1 skipped.
  - The five new cases on 11.1.2's source: 5 fail, 28 pass.
  - The full suite: 39 failed in the same 12 files that read `docs/` or `dist/`; 2,521 passed, 5 expected fail, 14 skipped.
  - `vue-tsc -p tsconfig.src.json`: exit 0.
- Fault 1, glass's part (TOOLBAR, 390 and 430, Reduce Motion on and off, both engines). On 11.1.2 every frame of a 50 px height resize runs the measure, 18 of 18, at rest folded, at rest open, opening and folding (54 to 135 calls). On the cure, none does beyond the morph's own arm and settle. No plate step on either tree: Playwright lays out on every `setViewportSize`, so the visible jitter is the phone's to read, as the record says.
- Fault 2 (TAP, 390 and 430, light and dark, Reduce Motion on and off, both engines): a tap on the toggle of a folded dock, as the first touch on a fresh, scrolled page, flips the scheme with the dock still folded, 8 of 8 on both trees. The source agrees. The hover-intent timer returns on the seat's claim (`seatAct`), so WebKit's content-change observer sees no change. `expand-on="press"` returns from `onMouseEnter` at once. The long press needs 500 ms held. The witness cannot be red on 11.1.2 because none of it is glass's, and the record says so.
- Fault 4a under Reduce Motion (RM, tracker placement, touch, both engines): on 11.1.2 the folded face travels 8 px through an open at 390 and 430; on the cure, 0. No seat, face, toggle or plate moves on the block axis through any open or fold on either tree with motion on, and the leaving open pane under Reduce Motion stays put.
- What the owner saw was 11.1.1: npm has 11.1.2 published at 19:33Z (14:33 local), and the tracker's `package.json` moved to it at 15:22, after the 14:58 and 15:06 reports.
- A desktop resize at rest (REST): the tracker's desk dock, open and folded, while the window narrows from 1440 to 700 over 18 frames. No drift, no growth, and the same rest boxes as a fresh page at 700, on both trees and both engines. The measure runs in that resize on both trees (108 calls on base, 54 on the cure), as it should: the parent's box changes.
- An ancestor `zoom: 1.25` (ZOOM): no measure through any morph on the cure, so `holdsReserve` is not tripped by zoom rounding. The 1.4 px handover at zoom 1.25 is the same on base and cure.
- Lint: `ROOT.md`, `NOTE-tracker.md` and the patch's added lines match nothing in `register-lint.pattern`. The added `src` comments carry no internal ids. The note is in Mike's voice, signed "Thanks,\nMike".

### Notes

- Consumers. fourier's AppDock (a viewport-wide flex header) and the tracker's `.hq-dock` (`inset-inline: 0`) reach the measure through the parent's box. daraksha's ControlsSeat (fixed, one inline inset) is a parent sized by the dock: the shape of my seat and rail cells, so B1 applies there. daraksha's own comment asks glass to centre a vertical dock's folded face on the cross axis (7.7 px off centre at 390). The cure's `margin-block: auto` is horizontal only, and that ask stays open.
- The candidate in B1 makes `constraintOf`'s dropped window terms moot either way; whether to keep them out is the build seat's call.
- Left on disk: my trees `trees/critic-r1` (27.5 MB, `node_modules` a symlink), `trees/critic-r1-1120` (9.5 MB), `trees/critic-r1-dist` (2.1 MB) and `trees/critic-r1-pw` (72 KB). The session's permission check refused their removal, as it did the build seat's `trees/base` and `trees/cure`. All are regenerable. They are to be deleted with a line each in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## Round 2

Critic: claude-opus-5-5, 2026-12-01, independent of the build seat and of round 1's critic. Read in full: `ROOT.md` (revised in round 2), `NOTE-tracker.md`, `FROM-TRACKER.md`, `cure.patch` (sha256 `a327a0f56259f32b049bcbb0d106e15095c960d08398d62b008a21d52139c808`), round 1's critique, `readings/r2-*` and `readings/webkit-source.md`; `dockMorphMeasure.ts` in full on 11.1.2 and on the cure, `layers.css`, `shape.css`, `morph.css`'s summary rules, `crossfade.css`, `useDockMorph.ts`'s frame write; the tracker's `NavDock.vue` as it stands (modified 19:21, after the record's 16:05 read) and `index.html`; the consumers' docks on origin/master (fourier AppDock, daraksha SiteDock and HeadDock, atlas Dock, keyframes TransportDock); Apple's WWDC21 10029 transcript and WebKit's `WebPageCocoa.mm` at ca5e33a44 (both fetched).

Verdict: **holds after fixes.** The resize root and its gate hold, and round 1's B1 is cured (O-101: 24 of 24 in both engines). But the patch's blur cure ships a new jump: with the three `will-change: transform` rules gone, the leaving face steps 12 px sideways in the first frame of every open, and the leaving seats 8 px in the first frame of every fold, in both engines and every placement. The record's own blur data also contradicts its 4b claim.

### What I ran

On my own `git archive` of `release/11.1.2` (0a1b23b31, log read first) without `docs/`, its own git root with `node_modules` a symlink (`trees/critic-r2`), `cure.patch` applied with `git apply` (check passed). Witness pages built from it by `tools/build-witness.sh`, before and after the patch: the build seat's page (`trees/cr2-wb`, `trees/cr2-wc`) and mine (`trees/cr2-cb`, `trees/cr2-cc`). Every browser run went through `guarded`, WebKit with `--exclusive webkit`, one browser per run, a new context per cell, all closed in `finally`. Playwright's WebKit is not Safari: no toolbar, no minimized-bar tap zone, no safe-area inset, no content-change observer.

- `tools/critic-r2/harness/`: round 1's critic page with the tracker's eight sections, its 14 / 10 px face padding and its 24 px lift under `(pointer: coarse)` (NavDock.vue at 19:21).
- `tools/critic-r2/probe.mjs`: ONSET (new: the first frame of an open and of a fold, each element's inline step), RESTX (new: a resize at rest, then the other posture, in boxes sized by the dock), RMV (new: a vertical dock under Reduce Motion), KEEP (a scrolled run through a fold and an open), and round 1's TOOLBAR (now also the demo's placement, and a count of the host check's reads) and TAP. `ONSET_CSS` and `KEEP_CSS` add a rule for an experiment.
- `tools/blur.mjs` (the build seat's), unchanged, against my page builds.
- Readings: `readings/critic-r2-*`.

### Blocking

**B6. The `will-change` removal moves the leaving pane in the first frame of every open and every fold.** ONSET, the inline step from the rest frame into the first morph frame:

| | 11.1.2 | cure |
| --- | --- | --- |
| the folded face, leaving through an open (opacity 0.99 or more in that frame) | 0 px in every cell (WebKit at 1440: −0.65 to −0.53) | +12 px in every cell |
| the seats, leaving through a fold (opacity 0.997 or more) | 0 px in every cell | +8 px in every cell |
| the plate's edge and the toggle in that frame | 0 to 0.4 px (WebKit 1440: up to 4.2, the open's own first step) | the same |

Cells: the tracker's placement at 390, 390 with the run scrolled, and 430 (touch); the demo's at 390; the tracker's and the demo's desk faces at 1440. The same numbers in Chromium and in Playwright's WebKit (`readings/critic-r2-{chromium,webkit}-onset*.log`). The step holds for the whole fade, so the face jumps right as an open starts and every seat jumps right as a fold starts: a change in one frame, on every hover on the tracker's desktop and every tap on the phone. KEEP reads it three times out of three on a scrolled run (`readings/critic-r2-chromium-keep.json`, `foldHead`).

The cause, isolated by two experiments:
- The cure plus `will-change: transform` on `.glass-dock[data-morphing]:not(.vertical) > .dock-controls > .dock-layers` alone: 0 px in every cell.
- 11.1.2 with the three rules set to `auto`: +12 / +8 px in every cell.

`anchorPanes` reads the laid boxes with `scale: none` forced on the root, the regions and the layers. Through the morph the layers' `scale` makes them the containing block of the out-of-flow leaving pane. In that read, `will-change: transform` kept them so; without it the root's padding box is the containing block, the leaving pane's laid start reads 8 to 12 px early, and `--dock-pane-shift` carries the difference into every frame. So the rule had a layout role as well as a paint one. None of the record's witnesses reads the leaving pane's inline position at a morph's start. RM and 4a read the block axis, END reads the last 12 frames, and RESIZE reads the plate's bottom.

A tested direction, not a patch: keep the containing block without the promotion. With `.glass-dock[data-morphing] > .dock-controls > .dock-layers { position: relative; }` added to the cure, ONSET reads 0 px in all six Chromium cells (`readings/critic-r2-chromium-onset-cure-layers-relative.log`). The 1440 blur medians stay where the cure has them (0.931 / 1.003, `readings/critic-r2-blur-chromium-cure-layers-relative.log`). An untested alternative at the root of the read: `anchorPanes` forcing the identity `scale: 1` in place of `none`, which keeps the containing block. Whichever is taken, the record needs an ONSET witness that is red on the patch as it stands, read in both engines.

**B7. 4b (i)'s claim is contradicted by the record's own readings.** `ROOT.md` says that with the rules gone "the glyph stays between its rests at 1440". Its own `readings/r2-blur-chromium.json` reads lower minima on the cure than on 11.1.2 at 1440:

| 1440, glyph sharpness | 11.1.2 | cure |
| --- | --- | --- |
| lowest frame, light | 0.788 (mid-morph) | 0.734 |
| lowest frame, dark | 0.856 | 0.701 |
| where the soft frames fall on the cure | | the first frames of the open (t 0 to 0.04) and the last of the fold (t 0.94 to 1.00) |

Both are below either rest (rest open 0.92 to 0.93 light, 0.99 to 1.01 dark). My replication on my own builds reads the same (11.1.2: 0.708 / 0.823; cure: 0.749 / 0.701, the same frames; `readings/critic-r2-blur-chromium.*`), and so does the `position: relative` variant (0.723 / 0.728). The median improves, but the softest frames move to the narrow end of the morph, beside the folded rest. Without the promotion, Chromium paints the regions through a counter-scale of five or more there. Either:
- find a 4b cure that also holds at the narrow end, or
- keep 11.1.2's rules (with B6 that removes the jump too), and record the owner's ruling to route 4b to 11.2.0 in the verdict table and in the note.

**B8. 4b (ii)'s "no patch-sized cure" is not read.** The record routes it to 11.2.0 because changing the run's overflow during a morph "would lose its scroll position". That holds for `clip`, but `hidden` is still a scroll container. With `.glass-dock[data-morphing] > .dock-controls > .dock-layers > .dock-run { overflow-x: hidden; }` on the cure, at 390 in Chromium:
- the glyph's median through the morph is 0.975 light and 1.014 dark (cure: 0.902 / 0.912; 11.1.2: 0.876 / 0.923);
- the run's offset holds at 78 px through a fold, and the next open comes back to 78 (`readings/critic-r2-{blur-chromium-390-run-hidden,chromium-keep-run-hidden}.*`).

The brief routes a root to 11.2.0 only when it needs a new public name. Either read this candidate in WebKit (a `mandatory` snap re-snapping on an overflow change) and take it, or say why it is not a fix.

**B9. `NOTE-tracker.md` would ship B6 and repeat B7.**
- "11.1.3 removes the cause at desktop width, where it reads back to its resting sharpness" is B7's claim.
- "nothing changes on your side; move to it when it's out" would bring the 12 px and 8 px steps to the tracker.
- The quote "everything below it hugs the tab bar" describes the layout of Apple's demo page in that session, not a fixed element in general. Say the session shows a page's bottom content riding the bar, and leave the rest to the phone.

Rewrite the blur paragraph, and the line on moving to 11.1.3, once B6 and B7 are settled.

### Confirmed

- `cure.patch`: sha256 as above, four files (118 added, 15 removed). `git apply --check` passes on my 11.1.2 archive and on the four files archived from `release/11.2.0` at 4202b5b64. The dock's source and tests do not differ between the branches (`readings/critic-r2-apply-check.log`). Semver: fixes only; `windowSeen` and `windowLength` are internal.
- Unit, on my cure tree:
  - The dock suites: 30 files, 265 pass, 1 expected fail, 1 skipped.
  - The patch's measure tests alone on 11.1.2's source: the six "reads nothing" cases fail, 29 pass.
  - `vue-tsc -p tsconfig.src.json`: exit 0.
  - The full suite: 42 failed in 13 files. 39 are the same tests, in the same 12 files that read `docs/` or `dist/`. The other 3 are `comment-ratio.test.ts`, whose census lists files with `git ls-tree HEAD` / `git ls-files`, and my tree has no commit. The build seat's committed tree, with the same diff (checked line for line), passes them.
- B1 cured: O-101 and O-101a, 24 of 24 in Chromium and in WebKit (`readings/critic-r2-o101-*-cure.log`).
- Fault 1, glass's part. TOOLBAR, in the tracker's placement (eight seats, the 24 px lift) and the demo's, at 390 and 430, Reduce Motion on and off, both engines:
  - On 11.1.2, every one of the 18 resize frames runs the measure in every cell (17 in one WebKit cell).
  - On the cure, none at rest. Through a morph only the arm's own read, which lands in one resize frame in WebKit.
  - No reversal on either tree. No step over the frame's share, except on 11.1.2 in WebKit (the demo's placement, 390, Reduce Motion, folding: 3 px).
- RESTX. A resize at rest, then the other posture: the seat (horizontal, a box sized by the dock, 1440↔600), the rail (vertical, a box sized by the dock, 900↔500) and the tracker's desk dock (1440↔800), folded and open, in Chromium.
  - On both trees: no stale reservation in any morph frame, handovers within the last motion, and every rest equal to a fresh page at the new size.
  - At rest the cure reads 0 (the rail folded) to 54 (observer-driven) measure calls over the resize, against 54 to 108 on 11.1.2.
  - The WebKit run stopped: its page closed during the first RESTX cell's fresh-page read (node exit 1; the guard did not refuse or kill it). It was not retried, so RESTX is Chromium only. The WebKit ONSET, TOOLBAR, TAP and RMV cells ran in separate runs.
- Fault 2, TAP (390 and 430, light and dark, Reduce Motion on and off): the first touch on a fresh, scrolled page toggles the scheme with the dock still folded, 8 of 8 per tree per engine. It cannot be red on 11.1.2, and the record says so.
- 4a under Reduce Motion on a horizontal dock: not re-run by me. The build seat's run of round 1's RM witness on the round-2 cure reads the face's 8 px on 11.1.2 and 0 on the cure (`readings/r2-critic-probe-*.log`). That witness reads block travel only, which is why it does not see B6.
- Safari sources, read and not driven:
  - The WWDC21 quotes in `ROOT.md` match the transcript word for word, and the transcript has no sentence about a tap on the minimized bar, so marking that as the phone's to read is right.
  - The cited `WebPageCocoa.mm` conditions match the source at ca5e33a44 on content (`shouldPerformLayout = m_isInStableState && !isChangingObscuredInsetsInteractively`, the resize size set under `if (!isChangingObscuredInsetsInteractively)`, `SetApproximate` in both branches). I did not check the line numbers.
  - The tracker's viewport meta has no `viewport-fit=cover`, `collapse` defaults to `"closed"` and glass's demo sets `cover`, as the record and the note say.
- Lint: `ROOT.md`, `NOTE-tracker.md` and the patch's added lines match nothing in `register-lint.pattern`; the added `src` comments carry no internal ids.

### Notes

- A vertical dock under Reduce Motion moves its leaving face sideways through an open on both trees: 12 px in Chromium, 18 px in WebKit (`readings/critic-r2-*-rmv*`, rail). The cure's rule is scoped to horizontal docks. Extended to vertical as `margin-inline: auto`, it reads 3 px under Reduce Motion and 3 px with motion on, where 11.1.2 reads 0 with motion on. So it is not the same one-line cure; a vertical folded face is not centred in flow (daraksha's open ask). Name it in `ROOT.md` and route it.
- Through every morph `hostStyle` runs `constraintOf` (computed-style reads of the root and its parent, and the parent's `clientWidth`) on each frame, because the morph writes `--dock-morph-t` on the root's style each frame. That is 96 reads over 32 frames on 11.1.2 and 68 on the cure, in Chromium. It is driven by the morph, not the resize, and predates the patch, but `ROOT.md`'s count of the measure's calls outside a resize listener ("the morph's own, its arm and its settle") leaves it out. Name it; whether it matters under Safari's bar is the phone's to read.
- Consumers, on origin/master:
  - daraksha's SiteDock reads `--dock-expanded-px` and `--dock-collapsed-px` itself to place its interim fission seat, in a parent sized by the dock. On the cure a window resize at rest folded leaves `--dock-expanded-px` stale until the next arm re-reads it. Its rules use the width scaled by the progress, which is 0 when folded, so only its phone rule's 240 ms `--give` tween could show it, on the first open after a rotation. That code is marked for removal at 11.2.0 and reads a property glass does not document; not blocking.
  - daraksha's HeadDock positions `.dock-layers` itself and hides the summary, and atlas hides the layers when folded on a phone; neither conflicts with the cure's CSS or the `position: relative` direction.
- `NavDock.vue` changed at 19:21, after the record's 16:05 read. Everything the note relies on still holds in it: eight icon seats, the 14 / 10 px padding, the 24 px lift on touch, `collapse="closed"`, `fit-content`, and the comment that glass keeps the current seat in view. Only the record's timestamp is stale.
- Left on disk: my trees `trees/critic-r2` (17 MB, `node_modules` a symlink), `trees/cr2-wb`, `trees/cr2-cb`, `trees/cr2-wc`, `trees/cr2-cc` (0.7 MB each, page builds), `trees/cr2-pw` (72 KB) and `trees/cr2-apply-1120` (196 KB). The session's safety check refused their removal, with and without literal paths, as it did the earlier seats' trees. All are regenerable, and are to be deleted with a line each in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
