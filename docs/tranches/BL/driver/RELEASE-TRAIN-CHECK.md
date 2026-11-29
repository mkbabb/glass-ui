# The release train's checks

## Round 1 (checker, claude-opus-5-5, 2026-11-29 from 00:35)

Read: `RELEASE-TRAIN.md` whole; the scope (`glass-11.1.1-scope.md`) whole; `glass-11.1.1-exits-scope.md`; the queue and `LIVE-2026-11-29.md`; CLASSIFY whole; INBOUND rows O-292a to O-443 where the train or the scope cites them; atlas-minor DESIGN §1, §7 to §9 and critique-sci round 4; BM.md §2 and §4 to §10, FINAL whole, BM-0 and BM-13, the four answers; ORCH-LINES-9 whole, RULINGS-9's tenth-pass order, owner questions and step-10 messages; OWNER-READ's ninth-build section; each lane's ROOT and latest critique (phone-scroll, carousel, dock-frames, specular, atlas-minor, atlas-rows); the drivers `bl-repin-leave.js`, `bl-repin-ink.js`, `bl-dock-frames-r3.js`; the `+++` lines of every lane patch and of the 17 commits; `release.yml`, `ci.yml`, `dist-tag.mjs` and `release.sh` on release/11.1.2; the guard's zone log. Nothing was built, run or staged. CI run 46227033283 was not read (no `gh` under this seat's law).

### Verdict: holds after fixes

The order, the numbers' logic, the counts, the seat sums and the release mechanics hold. The 11.1.2 row list leaves out a large set of scope rows still owed; one running state is false; four semver breaks that the lanes' own records show go unflagged; the shared-file table misses three live three-way overlaps; the schedule runs lanes beside the lanes their briefs stack over; and the close length, the one figure the week's dates rest on, is not the records'.

### What holds (rows checked against their records)

- **Closed, 1 and 3 to 18.** The four commits on release/11.1.2 (head `5269259a0`) are as listed. `9cbb5a314` carries the ten named rows in 17 files; row 12 holds by `design/atlas-rows-1112/ROOT.md:53`; `45843612b` gives the run `touch-action: pan-x pan-y` (row 14) and the overlay plate its inline cap (row 15); `5269259a0` is ci.yml and the menu test.
- **Running, 19 to 34 and 36 to 40** (35 fails, below). Phone round 4 carries the scrim, G-2, G-4 and one listening layer (ROOT round 3 and 4 items). The carousel's seventh critic holds after fixes with B-1 and B-2, and fix-8 runs. Repin-leave's and repin-ink's briefs carry rows 25 to 28 and 29 to 32 item for item. The dock-frames r3 brief carries R1 with the exit clocks, the squeezed run's ring and LF-56 (`composedPath` 4 times in the patch, `data-summary` 16 times).
- **Driver written, 41 to 43.** Specular build-1, partial, no critique yet.
- **Ports, 44 to 64.** The 14 commits on `inbound/atlas-fixes-on-11.1.0` match by subject, `b1bd7d088` left out as CLASSIFY rules; 58 to 64 are CLASSIFY §2's list.
- **Row 128.** `[data-reserve]` is the documented opt-in at `dock.css:250-261` on v11.1.1.
- **11.2.0.** M-1 to M-7 match critique-sci round 4 (R4-1 to R4-3); M-8 to M-12 match CLASSIFY's M1 list.
- **11.3.0.** `bl/dock/wi8` is `254b3f501`; T-2's 5,155 and 377 to 414 are RULINGS-9:725; T-17's renumbering is in the headers of `audit/hassio-r13/PLACED.md` and `audit/triage-1119/PLACED.md`.
- **11.4.0.** F-6: `@mkbabb/fourier` 0.2.0 is on npm (`689fa22b9`).
- **Counts.** 17, 22, 3 and 85 make 127; 30, 24, 18, 15 and 14 hold. Each seat sums to 168 h; demand sums to 1,008; 700, 1,227, 39 and −21 are right.
- **Mechanics.** release.yml checks the tag, runs typecheck, build, verify:package, demo:dist:build and npm test, installs npm ^11.5.1 and publishes with `--provenance` under the tag `dist-tag.mjs` picks; release.sh runs the battery, the two floors, the flood plant and gate:exits, then `git tag -a`.

### Blocking

**K1. 11.1.2 leaves out scope rows that 11.1.1 did not build and no record moved.** The 38 src commits in `v11.1.0..v11.1.1` and the exits scope's rows were checked first; the scope's header says everything outside the exits rows "follows as 11.1.2". Missing:
- O-353 (INBOUND: "11.1.1, seat order"): a detented sheet never changes detent on a tap or focus inside it (8); the dock-focus row (2 to 5), which triage-1119's study G16 joins in 11.1.2; the Slider-drag veil (9); the Dialog blur layer's repaint (10); view transitions on one clock (16); the gleam and focus-veil tokens (17); InfiniteScroll's first load (6).
- O-354: LT-2 and LT-3 (the tabs drag), LT-14 (the Command list contains its scroll), LT-18 (the Carousel dots at the coarse minimum), LT-19 to LT-21, and LT-16's side Sheet.
- O-356: a level-0 surface computes `backdrop-filter: none` (fourier's playback 60 % to 4 % of frames over 33 ms).
- O-361 L3, L5 and L6. triage-1119's study G2 adds the dock's fold as L3's second 11.1.2 cell.
- O-363 (4) and (5): a resting Card transitions nothing, and the sort button honours `headerClass`. Also (1) and (2), unless `e45c97fe8` is read to cover them.
- O-292a rows 8, 10, 13, 15, 17 and 18. The scope's 2026-11-19 section names 13 and 17 as rows "already booked here", as do triage-1119's atlas G10 and study G7.
- O-349 (1), (2), (3) (DockTrigger and the toggle at the coarse minimum, which triage-1119's study G4 names as 11.1.2) and (7) (the animated number keeps its box).
- O-337: the Timeline disc's hover and the 4 px seat shift. O-337a: the dock tab's glyph size and gap, and CardDescription's light ink at 4.5:1.
- O-298's `#search` field drawing under the pill at 1440 (its own scope bullet).
- LF-16's last two defect parts: a touch leaves no hover lit, and a refused fling springs back.
- O-339's Slider loupe. O-347's ruled Card inner radius and the inert `aria-current` row. O-348's tall-sheet overshoot bound.
- O-359's thumb centre at a track press, and the parked blob's `resume`. O-360's released-press thumb ring and its forced-colours ring.
- O-342's clipped label fragments mid-fold, and the Tools wordmark read. 11.0.2 critique 4's two reads. O-308 (6)'s 300 ms sheen.
- O-334 (e), (g) and (h) are "to be placed at formation": list them as unspecified.

Each needs a row and a state: built (with its commit), in a lane's brief (B4, B5, B6, B10 or a new lane), or moved with its reason. Then recount 11.1.2's demand.

**K2. Row 35 is not running.** `design/dock-frames/ROOT.md:623` and `:865` say daraksha's ring room (O-437 (3)) "is not in this seat's list and was not built"; `critique.md:387` lists it as "in no patch"; `bl-dock-frames-r3.js` does not carry it, and the patch has no `--dock-active-shadow`. State: specified, no lane. Give it to B5 or to a dock-frames round-5 brief.

**K3. Semver: four breaks the records show.**
- (a) **The dock-redesign minor deletes public names.** RULINGS-9:790 says "The dock's search helper and its `#search` slot are deleted in the dock release". RULINGS-9:864 says "`DockBackgroundToggle` is deleted in the dock release". Both are exports of `src/components/dock/index.ts` on v11.1.1 (`:36`, `:105`). OWNER-READ question 12 counts 17 names deleted. So the Numbers table's "no removed name" for 11.3.0 is false. Either the deletions move to 12.0.0 (a Z row and a B24 census line, the names untouched until then, as BM-9 does for `:draggable`), or the release is a major.
- (b) **11.1.2's phone cure changes a published function's signature.** `scrimDetentOpacity(t)` becomes `scrimDetentOpacity(t, ladder)`, with `ladder` required (`audit/phone-scroll/cure.patch:522-528`). It is exported at `src/components/sheet/index.ts:5` and published on `./sheet` (`subpath-policy.mjs`: `sheet: "PUBLISH"`). A one-argument caller throws on `ladder.filter`. Add it to rows 128 to 136, and send B1 a default (or an unchanged public function).
- (c) **The patch rule contradicts rows the train keeps in 11.1.2.** The Numbers table says a patch has "no changed default look". The train keeps rows 41 to 43 (the specular removal on every control and card), 52 and 59 (the selected chip goes from 12 % to a 20 % fill with a 55 % rim), and `14739bca9`'s new value for the `--ease-cartoon-punch` token. Only O-393 is flagged. State the rule the scope applies (a cure to a stated floor or law is a fix) and test every row against it. Specular also deletes `--glass-specular-capsule-hover` and adds `--glass-capsule-rest` and a registered `--control-surface-fill` (specular ROOT, "Public names"). Rule whether any of them is public; the token manifest, `src/styles/tokens/manifest.ts`, lists none.
- (d) **Row 136 is wrong.** `--radius-ctx` and `--radius-inset` already ship on v11.1.1 (`SheetContent.vue:351-352`, `Configurator.vue:334-335`). `hassio-r13/PLACED.md` places LF-10 as an 11.1.2 defect: Dialog "publishes the room corner and its pad through the relay, as SheetContent does". So no name is added; drop M-22, and row 67 takes the corner whole.

**K4. Placements no record supports.**
- (a) **`detents.patch` is not 12.0.0's.** The record holds it out of 11.1.2 only until atlas's (d) is rooted (`ROOT.md:29`, `:851`, `:1382`; `VERIFY.md:350`). It is the detents hand-off fix, so it rides the first patch or minor after its cause is read. No BM file names it.
- (b) **The carousel's "11.3.0" predates the renumbering.** Near-snap, §1.2's commit at the lift, §4 and the CR-06 autoplay were placed on 2026-11-23, before the renumbering, when that number named the minor after the dock redesign. By the train's own D10 they map to 11.4.0 or ride "by their work". §1.2 and CR-06 are also missing from every release.

**K5. Shared files the patches show that table 2.2 and the briefs miss.**
- (a) **repin-ink's patch (00:31) makes three overlaps.**
  - `btn.css`'s `transition-disclosure` block: specular at `@@ -64`, repin-ink at `@@ -79,14`, and `14739bca9` at `@@ -66,21`.
  - `SelectTrigger.vue`'s chevron: repin-ink swaps `ChevronDown` for `DisclosureChevron` on the element that `ef3f0ff3d` rescopes; `c50bbb47a` and `14739bca9` edit the same file.
  - `DockTrigger.vue`: specular at `@@ -91`, `-108` and `-119`, and repin-ink at `@@ -100`.

  In 6.1's order repin-ink lands 8th and ports 11th. So B3 must say that `ef3f0ff3d` is rewritten over `DisclosureChevron`, and that `14739bca9`'s btn.css hunk is rewritten over both lanes.
- (b) **dock-frames r3's ruling M2 widens its footprint.** It moves "every line of glass's own that reads a spring's clock for something that is not that spring" (the disclosure chevron, the grasp and slider fades, the dialog's rebuff flash, the overlay's fade and blur) onto fixed lengths. That reaches btn.css, `slider/styles.css` and the reveal and overlay sheets; the "(brief)" entries list only `exitClock.ts` and `useSpringMount.ts`.
- (c) **B23 must stack over `14739bca9`.** B23 (BM-3 step 1) rewrites the `--ease-cartoon-punch` readers (BM.md §9: btn.css's `transition-disclosure`, `glass-chip.css`, `glass-atom.css`, `liquid-enter.css`), which `14739bca9` repoints in 11.1.2.
- (d) **wi8 and dock-frames share 15 files.** That is the `src` diff of `bl/dock/wi8` from its merge base against the dock-frames patch's `+++` lines. Section 2.1 names only `dockMorphMeasure.ts`. The tenth pass's M0 merges all 15; count them in B19's 66 h.
- (e) **One halo, two lanes.** Row 28 (repin-leave: the halo at the plate's painted opacity) and row 78 (surfaces, K4: "the same fade, clock and fill on ... glass-graded-halo") build the same halo. Name one owner.

**K6. The seat plan runs lanes beside the lanes their briefs stack over.**
- **B15** (asks, Dec 1 06:00 to Dec 2 18:00) stacks over controls (Dec 2 18:00 to Dec 4 06:00, "rides 11.2.1"), rings (to Dec 3 00:00) and dock-rows (to Dec 1 12:00). M-15's 44 px box stands on row 152's cross-axis floor ("the axis rule beneath it", the scope's overflow call 3) and on row 149's `pan-y`, both controls rows. As scheduled, 11.2.0 ships M-15 without its base.
- **B4** (surfaces, from Nov 29 18:00) stacks over repin-leave, which closes Nov 30 00:00, and over ports' `adab94c91`, though ports closes Dec 1 12:00, after surfaces does (Dec 1 06:00).
- **B5 and B6** stack over ports commits while ports runs beside them until Dec 1 12:00.
- **B10** (controls, from Dec 2 18:00) stacks over rings, which runs to Dec 3 00:00.
- **B14** (from Dec 1 00:00) stacks over `2d263a48c`, which lands at Dec 1 12:00. **B16** stacks over B14, and both close Dec 3 00:00.
- **B3** (from Nov 30 00:00) stacks over specular, which closes Nov 30 03:00.

Order these lanes, or count one rebase round (6 to 12 h) for each lane whose base lands late.

**K7. The week's dates rest on a close length the records refute.**
- (a) **The close.** The plan gives each close 36 seat-hours and 1 or 2 integration critics. The records:

  | close | critiques | span |
  | --- | --- | --- |
  | 11.0.1 | 3 | 11-11 19:48 to 11-12 06:30 |
  | 11.0.2 | 6 | 11-12 to 11-15 |
  | 11.1.0 | 11 | 11-09 to 11-15 |
  | 11.1.1 | 14, then a third close | 11-16 to 11-28 |

  11.1.2 brings about fifteen lane patches over 127 rows. At 11.0.2's pace (about 70 h), 11.1.2 tags about Dec 4 16:00 and 11.2.0 about Dec 7 16:00. The reboots add about 9 h, which leaves no margin before atlas's Dec 8 build. At 11.1.0's pace, 11.2.0 misses Dec 9. Restate 3.4 to 3.7 with these lengths. Rework D5: folding saves one close of 3 to 6 days, not one day. Give the shortest atlas-only 11.2.0 as an alternative: M-1 to M-15, with M-16 to M-23 moved.
- (b) **The heavy-run cap and the WebKit lock.** The guard admits five heavy runs machine-wide (CLAUDE.md; BM.md §5: "At most five seats at once across every live run"), and one Playwright WebKit run machine-wide, shared with other sessions. Carousel critic 7 (`critique-r3.md`, round 7) stopped with no WebKit film: other sessions held the lock throughout, with about eight runs waiting. Every 11.1.2 witness reads WebKit. State the WebKit hours per round and the sixth seat's waits, or the rounds per day the lock allows.
- (c) **The weekly limit.** It stopped every seat twice in eight days: 11-20 13:01 for 26 h, and 11-28 11:05, "resets 2026-12-03 19:00" (`62e8f81bd`). Give the figure for one more 26 h stop: −156 seat-hours, so 738 to 798 available against the 700 that 11.1.2 and 11.2.0 need at the median.

**K8. BM-0 is missing.** BM.md §5: "BM-0 (with the second fold's patch) before every wave". BM-0's status is "complete, unjudged", and `fold-part3b-precepts.patch` is not committed. B20, B21, B22 and B23 start this week without it. Add it as their gate, with its owner (the orchestrator applies the patch and has it judged) and its time.

**K9. Gates, questions and promises the records name that the train omits.**
- **Gates.** The train omits three:
  - FINAL §4 and BM.md §10: daraksha's occasion-mode spec (`e2e/veil-webkit.spec.ts`, which daraksha runs) on the dock-redesign and parts candidates.
  - atlas's "no box moves" bound, beside /sci.
  - FINAL §3's theme-crossfade readings for BM-1.
- **Q-6 is stale.** The orchestrator's R1 ruling (`bl-dock-frames-r3.js`; the scope's O-442 section "The exit clocks") sets the cap at max(1000/60 ms, the shortest of the last three intervals), from one shared helper, and moves the atlas minor's detent cap onto it. M-5's "one 60 Hz frame" and Q-6's "as built" must say which rule `useSpring` follows.
- **Owner items.** Missing are DESIGN §9's guard against `document.body` as an origin, and specular's real-Safari read of the dark Button rule (specular ROOT, "Not run").
- **Promises D1 breaks.** Three records promise sites rows that D1 moves:
  - CLASSIFY §3 tells atlas "from 11.1.2 the focused end rings too" and that marks take `--hm-ink` "from 11.1.2".
  - Home Assistant's answer (`BM/answers/home-assistant-2026-11-27.md:7`) builds on 11.1.2's Slider.
  - BM.md §6 lists LF-57 under 11.1.2.

  6.1's notes must carry each correction. Section 2.1's "11.1.2's LF-57 (row 149)" now names a remainder row.

### Not blocking

- **Row 18.** The scope asks the same sweep to cure "the suite's other fixed waits"; `5269259a0` changes `contract.test.ts` alone. Say whether the sweep found none.
- **Zone model.** The log is not linear. It stayed under 0.32M from 11-24 12:00 to 11-27 18:00, then grew 10.8M from 11-28 09:25 to 21:56. "First refusal about Nov 29 17:00 to 19:00" is one reading. At 00:33 the count was 3,021.
- **Row 2's table.** Row 2 sits in the "Closed" table while its state is "specified, no lane".
- **M-16** is "specified, no lane": `hassio-r14/PLACED.md:7` specifies LF-55 in full, and B17 builds it "as PLACED specifies it".
- **Unnamed waves.** W-R.1's "paint half of O-221 ships in 11.2.0" (`waves/INDEX.md`, the old number, so the dock-redesign minor) and W-J.2 (12.0.0, inside W-R.1) are not named.
- **13.0.0.** The blob run (PLAN.md:415) is 13.0.0, past the owner's list; one line would say so.
- **Q-11.** RULINGS-9's question 23 carries a release blocker: dials's selected 5Y and Lin read 4.48 and 4.36 to 1. Q-11's default does not mention it.
- **Round counts.** The carousel has run seven critics without closing, and the phone four, yet the plan gives each one more round. The records' rounds take about 6 to 8 h (carousel rounds 5 to 7 all on 11-28), shorter than the 12 h median. But the lanes that did close took 4 rounds (atlas rows) and 7 (overflow), more than 3.
- **M-6** changes DataTable's card markup and roles: `.data-table-card-header` and `dl`, `dt` and `dd` go, and `listbox` becomes `table` or `grid`. These are not documented names on v11.1.1, but the CHANGELOG must name them, as DESIGN §1 says.
- **Briefs.** B2 states no RED reading on v11.1.1 for the `cont` cell. B5 misses specular's `controls.css` and `DockControl.vue` (rows 91 and 100). B6 misses the phone cure's `DropdownMenu.vue` and `DropdownMenuContent.vue` (rows 102 and 111).

## Round 2 (checker, claude-opus-5-5, 2026-11-29 from 01:20)

Read: `RELEASE-TRAIN.md` whole (round 2, saved 01:18) and round 1's check above; the scope (`glass-11.1.1-scope.md`) whole; the queue and `LIVE-2026-11-29.md`; CLASSIFY §2; atlas-minor DESIGN §9; BM.md and FINAL whole, BM-0 and BM-13; ORCH-LINES-9, and RULINGS-9's owner questions and orchestrator lines; INBOUND rows O-292a, O-297a, O-314, O-317, O-318, O-324, O-325, O-329, O-332, O-334, O-335, O-337, O-349, O-351a, O-377, O-377a, O-380, O-428 and O-443; `audit/hassio-r13/PLACED.md` and `audit/triage-1119/PLACED.md` whole; the carousel's ROOT (the eighth fold, saved 00:46) and critique-r3's round 7; the phone lane's VERIFY round 4 and `bl-phone-overlay-r5.js`; dock-frames' ROOT round 3 (saved 01:19) and `bl-dock-frames-r3.js`; `bl-repin-leave.js`, `bl-specular-1112.js` and `bl-1112-carousel-r7.js`; the `+++` lines of the phone, scrim, detents, dock-frames, specular, repin-ink, carousel, near-snap and atlas-minor patches, of the four commits on release/11.1.2 and of O-372's fourteen; both patches' `exitClock.ts` hunks; `git log` of the precepts repo and of glass's `docs/precepts`; bl/dock/wi8's diff of `dock/index.ts` and its GlassDock.vue; the 11.1.1 CHANGELOG; `dist-tag.mjs` on the branch; the zone log and the guard log's WebKit starts since 00:00. Nothing was built, run or staged.

### Verdict: holds after fixes

These hold: the order of the releases, their numbers, the counts (151, 51, 8 and 9 rows; 523, 246 and 1,008 seat-hours, each seat at 168), the dist-tag logic and the release steps. Ten items block. Two of them rest on records that had already changed when the train read them: BM-0 landed on 11-27, and the carousel's eighth fold refuted the cure the train names for B-1. The other eight:
- three running lanes rewrite the exit clock at once and land in the same hour;
- the default for the dock release's 17 names cannot be built as written;
- the reduced-motion rule is built twice, after a promise the train drops;
- scope rows are still missing;
- the close length is below the records' median;
- the three releases that miss the week get no alternatives;
- five briefs have stacking gaps;
- one row's witness is in no driver.

### Rows checked against their records

- **Hold.**
  - Row 20 and row 220: the scrim sits in `cure.patch`'s `motion.ts` hunk, and `cure.patch:522-528` is the signature change, as cited.
  - Rows 19, 21, 22, 75, 76 and 215: the phone's round-4 critic (VERIFY, 00:44) holds after fixes with three blocking. The round-5 brief carries the inset side sheet, the compositor slide (O-441) and the right-to-left pad.
  - Rows 25 to 28: `bl-repin-leave.js` items 1 to 4. At 01:19 the folder has no ROOT and no patch.
  - Rows 29 and 30: repin-ink's 00:31 patch has `surface-axis.css` and the reduced layer's two rules. Row 31's `TooltipContent.vue` is not in the patch yet, and 2.2 marks it "(brief)".
  - Rows 33 (item 13), 34, 36 and 37: the dock-frames patch carries `Aurora.vue` and `useAurora.ts`; `springProjection.ts`, `scheme-spring.css` and `regen-spring-tokens.mjs`; the vertical rail's end pad (the r2 brief's (c), SITES.md:198; the horizontal end stays open at ROOT:622); and `isTeleportedTarget.ts` with `useTouchGate.ts`.
  - Rows 41 to 43: the specular driver names the catch-light in `material.css`.
  - Rows 44 to 57: the files of O-372's fourteen commits match what 2.2 cites for them. The early five touch `Slider.vue`, `detents/use.ts` (two), `sheet/styles.css` and `Command.vue`. `14739bca9` touches six files, among them `scheme-motion.css` (the punch token) and `toggle-group/styles.css` (the chip).
  - Row 63 and M-25: on v11.1.1 PagerDots has no Tooltip, and its dots read "Go to slide n" (`PagerDots.vue:392`). A visible name is new behaviour.
  - Row 67: `hassio-r13/PLACED.md` places LF-10's relay in 11.1.2 as a defect.
  - M-15 stands on rows 149 and 152: the scope's overflow call 3 calls the cross-axis floor "the axis rule beneath it".
  - T-1: `bl/dock/wi8` is `254b3f501`, with merge base `aeb6f3ee7`.
  - Q-12 to Q-20 match RULINGS-9's questions 23 to 30 and question 12.
  - Section 6, step 6: `dist-tag.mjs` prints `latest` above the registry's latest, `release-<major>` otherwise, and `next` for a prerelease.
  - The zone read 3.88M at 01:24, about 1M an hour since 00:33, so the first refusal falls about 13:00 to 14:00, inside 3.1's range.
  - The WebKit lock: the guard logged `waited=0s` for every one of the 26 WebKit starts from 00:00 to 01:32, which agrees with 3.1.
- **Do not hold.**
  - Row 18's sweep (not blocking, below).
  - Row 24 (L2), row 27 and row 40 (L3), Z-15 and D11 (L4), row 162, Q-7 and M-4 (L5), row 127 and B21 (L9 (d)), rows 146 and 210 (L9 (a)), row 182 (L9 (b)), and row 202 (L10).
  - B26 and the BM-0 gates (L1).
  - Row 107 holds as the orchestrator's move, against its placing record (not blocking).

### Blocking

**L1. BM-0 has landed. B26 and the gates it sets rest on a stale status line, and round 1's K8 was wrong.**
- Precepts `2daa6ac` ("the second fold's precept corrections ... two challenges, ready", 11-27 20:53) is precepts `main` and `origin/main`; the reflog shows the fast-forward at 20:55.
- Glass `1d5b5a3d0` ("chore(precepts): BM-0 landed ...", 11-27 20:55) moves the submodule to it, on master and on release/11.1.2. BM.md §5's status line and BM-0.md's header were not updated afterwards.

So B26 goes, and its six seat-hours on S4 (Nov 30 00:00 to 06:00) are free. "BM-0 judged and landed (B26)" is already met in 11.3.0's and 11.4.0's gates and "Missing" lines, so B20 to B23 have no gate. A judge of the landed text would be a new item of the orchestrator's, not a gate. BM.md §5 and BM-0.md are each owed one line.

**L2. The record has refuted the carousel's B-1 cure that D2 and B2 name, so Q-2 blocks row 24.**
- D2 says "Round 7's B-1 cure is `isolation: isolate` on `.carousel-item`", and B2 builds it "if round 8 has not taken it".
- The eighth fold (ROOT §2.10, saved 00:46, before the train's 00:55 state) filmed both of the critic's trials in WebKit. It found "the stacking context is not the cause of the jumps B-1 names" and "Neither trial is in the patch", and concluded: "No cure that keeps the dimming is known."
- The jumps go only when the members' opacity is held at 1. GREEN "reads as the seventh fold in every WebKit cell, and the bar is still not met in WebKit": the reduced press at 390, the wheel back and `cont`.
- So round 9 cannot close B-1 by its brief. What is left is one of two rulings: the carousel's question 5 (the neighbours' dimming under reduced motion, Q-2's last item), or excepting those WebKit cells from the bar.
- Q-2's "blocks: nothing" is false. It blocks row 24, and with it atlas's MB-06.

Restate D2 with both rulings: the fourth rule for B-2, and for B-1 the dimming or the exception. Drop the isolate trial from B2. Give Q-2 the release it blocks and a default. Critic-8 is running now (its WebKit cells `c12-base` at 01:22 and `c12-f6` at 01:29).

**L3. Three running lanes rewrite `runExitClock` from v11.1.1 at once, and 3.5 lands them in the same hour with no rebase round.**
- The phone cure (`exitClock.ts`, `@@ -56` and `@@ -76`) moves `done` to "the frame after the last". It keeps the line "at most one 60 Hz frame per frame ... on steady frames it keeps the clock".
- Repin-leave's item 3 builds the same rule ("on the frame after the content's last painted frame") from v11.1.1, and has no patch yet.
- Dock-frames' round 3 steps `exitClock.ts` by a new module, `composables/motion/core/framePace.ts`. Its brief tells it to "correct every note that says 'on steady frames it runs as before'".
- Each brief proves its patch beside the others' current patches, and none of those carries round 3's helper.
- 3.5 lands dock-frames, phone and repin-leave "about 08:00, in that order". B3, B4, B5, B13 and B25 start the same hour on "the head with the five landed".

Count one rebase round (6 to 12 h) for phone and repin-leave over the helper and over each other, and move the five lanes' start to match. Otherwise name who rewrites the two hunks at landing, and with which witness.

The built rule also differs from R1. Dock-frames' ROOT, round 3: "a frame advances a clock by at most the longest of the three intervals before that frame, held to twice the shortest of them, and never less than a 60 Hz frame". The lane departed from R1 because R1's max(1000/60 ms, the shortest of three) ran a 45 Hz page at about 80 % of the wall clock (375 ms against v11.1.1's 267 to 292).
- Rows 40 and M-5, Q-6 and B13 all still state R1's form. They should name `framePace.ts` and the rule as built, and the orchestrator rules on the departure once the lane's critic has read it.
- Table 2.2 has no line for `framePace.ts`. Row 182 (B4) and M-5 (B13) must both take it.

**L4. D11's default cannot be built as written.** D11 keeps the 17 names "untouched and with no new code until 12.0.0", but `bl/dock/wi8` has already removed them:
- `DockBackgroundToggle.vue` (−75 lines), `useDockSearch.ts` (−306) and `dock/styles/search.css` (−72) are deleted;
- the barrel drops `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY` and the `useDockCtaReceive` re-export;
- wi8's GlassDock.vue renders no `#search` slot, where v11.1.1's does (`GlassDock.vue:600-601`).

Keeping the names means restoring at least 453 deleted lines and building a working `#search` on the redesigned dock, which is new code. Row 201 cures `#search` on the old dock in 11.1.2, so the redesign would have to cure it a second time. The restored lines also go into T-2's count, which already stands 377 to 414 code lines over the bound, so Q-12 (question 26) holds the release harder. Either state D11's cost in lines, G-16 bytes and B19 hours, or make numbering the dock release 12.0.0 the default. The choice is the orchestrator's, and Q-20 is the owner's.

**L5. O-350's unbuilt half is built twice, and the train drops BL's promise to build it in 11.1.2 without a note.**
- **The promise.** BM.md §8, BL's answers of 2026-11-27: "11.1.2 takes it ... If it is not green by 11.1.2's cut, it returns to BM-3's step 3." The train puts it in neither: it is row 162 in 11.2.1 (B11). Repin-ink's patch keeps the zero clock (`transition-duration: 0s` in the `reduced-motion` layer), so no 11.1.2 lane builds it.
- **Built twice.** 3.4 runs B11 (S4, Dec 5 02:00 to Dec 6 00:00) beside B23 (S3, BM-3 steps 1 and 3 from Dec 5 18:00). BM.md §9 gives BM-3's step 3 the same two files: `a11y-overrides.css` and the reduced block of `view-transition.css`. One lane owns the rule. By the record it is BM-3, so drop it from B11. Otherwise B11 keeps it and B23 builds step 1 only.
- **The notes.** 6.1's notes and BM.md §8 must say that it misses 11.1.2.
- **Q-7.** Q-7's default, the Dialog's reduced fade at 150 ms in 11.2.0, cannot ship in 11.2.0. DESIGN §9 holds the fade at the shared 200 ms and says moving it is "O-350's row, not this lane's". Either M-4 moves the hold itself, or Q-7's default reads 200 ms in 11.2.0 and 150 ms from the release that carries the rule.

**L6. Scope rows are still left out (K1 again).** Each of these is placed for 11.1.2 by its own record and has no row in the train:
- O-297a's 11.1.1 rows (the scope, :92):
  - C-28, Input paints one edge;
  - R-02 and R-03, EasingPicker's selected curve in the accent with thicker strokes, which by the patch rule is likely a move;
  - R-01, a read of the Accordion's tall open.
- O-292a row 14's third part: menu row text at the trigger's size.
- LF-15's 11.1.2 half. `hassio-r13/PLACED.md`: "The light phone band is O-390(e)'s dark pool, booked for 11.1.2. The 11.1.2 seat takes the pool from INBOUND O-390(e)". The train puts all of LF-15 in F-15 (11.4.0), and row 141 carries only LF-17's ink.
- O-377a's 11.1.2 placements:
  - LF-2, a Chip past 32 px is not a capsule;
  - LF-7, no token turns off a held scrubber's grasp blur (a token is a minor's);
  - LF-9, a glass Sheet's lens with no fallback for anchor positioning;
  - LF-13, the light menu's dark band, read on the firm plate.
- O-325 (b), the Blob's wrapper clipping its body flat when it leans (`content-visibility`, `Blob.vue:341-342`), and O-324 (d), the fourier drawing freezing as the pointer enters (`useFourierField.ts:111-118`). Row 127 carries only O-325 (a) and O-324 (a) to (c), and 11.1.1 shipped no Blob or canvas change.
- O-434 G-1's two contexts added for 11.1.2, also MB-09's "films it inside a detented Sheet and a Popover": a Select inside a detented bottom Sheet, and one inside a Popover. No phone brief has them.
- CLASSIFY row 39: "the foot-dock seating is read in 11.1.2's phone-overlay round" (O-352). No phone brief has it.
- O-341's three reads: the scroll-progress rim through the morph, the disclosure row's inline padding, and the lattice. Row 66 names none of them.

Give each one a row and a state, with the reason for any move.

**L7. The close length the dates rest on is below the records' median and their size trend.**
- 3.1 calls 70 h, 11.0.2's span, "the median". The four spans are 11, 70, 151 and 305 h, so their median is about 110 h.
- Each span starts at the release's first build seat, not at a cut ("11.0.2 build seat A", `fc8eac7e8`; "11.1.1 build seat A", `12db2d6b7`). Each therefore measures build and close together.
- By size, 11.0.2 carried 25 src commits, 11.1.0 carried 40 and 11.1.1 carried 38. 11.1.2 lands about 120 rows at one commit per row.

At 110 h from the Dec 2 08:00 cut, 11.1.2 tags about Dec 6 22:00, or about Dec 7 09:00 with reboots. Under D12, 11.2.0 tags about 20 h after that, near Dec 8 05:00, the day atlas builds. So D1 holds both dates only at 11.0.2's pace. D1-B (about 52 rows, cut Nov 30 18:00) holds both at 110 h, and holds 11.1.2's at 151 h. Restate 3.4 to 3.6 at about 110 h, and either make D1-B the default or say why not. That is the orchestrator's decision.

**L8. The three releases that miss the week get no alternatives.** The brief asks for the shortest alternatives. For 11.3.0 (Dec 12 to 18), 11.4.0 (Dec 22 to Jan 5) and 12.0.0 (mid-January), 3.6 gives only dates. These alternatives are on the record, each the orchestrator's decision:
- Start the tenth pass's reading steps (H1 to H10) now, on wi8 merged with v11.1.1 or with the 11.1.2 RC, and redo M0's merge on the final tree.
- Cut a minor this week for BM-13 (on 0.2.0, depending on nothing of BM's) and BM-3's step 1 (its tokens rest on nothing).
- Fold the dock-redesign minor with BM's parts minor, or take D11's other choice, so the 17 names and BM-9 leave in one major.
- Publish an rc under `next` for any of the three by Dec 5, so the sites read it this week.

State what each saves in days and what it costs.

**L9. Stacking gaps in five briefs.**
- **(a) B3's row 146 and B25.** Row 146 writes the focused end's ring in `slider/styles.css`, with a forced-colours arm beside the track's (`:454-457`), and adds the `data-range` hook to `Slider.vue` (+9, CLASSIFY "Found here"). B25 edits the same two files from the same hour, Nov 30 08:00, row 210's ring after a press among them. B25 names only `b4a9086be`, and 2.2's slider line leaves ports out.
- **(b) B4's row 182 and B13.** Both change `useSpring.ts` and `useSpringMount.ts` from the same base from Nov 30 08:00. B13 lands first, Dec 1 08:00 on release/11.2.0. Row 182 lands on release/11.1.2 at Dec 2 08:00 and is then merged forward. B4 says it lies "under the atlas minor", which the dates reverse. Name who resolves the forward merge, and with which witness. Rows 167 and 203 meet B13's detent cap in `detents/use.ts` the same way.
- **(c) B5 and ports' commits.** 2.3 and B5 take `a78517012`, `30f28f478` and `5faa23e80` on Dec 1, in round 2. 3.5 and 6.1 land ports' other nine on Dec 2 at about 02:00, six hours before the cut. So B5's rows on `run.css`, `adaptive-legibility.css` and `glass-capsule.css` either rebase in the last six hours or ride 11.2.1.
- **(d) B21.**
  - 2.3 says "FourierField's files are in no 11.1.2 or 11.2.0 lane". Row 127 (B7, 11.1.2) is the canvas lifecycle that the Blob, Aurora and FourierField share (`webgl/visibility.ts`, `createCanvasLifecycle.ts`), and M-21 is FourierField's.
  - B21 leaves out BM-13 §4: `./fourier-math` and the barrel's maths names stay untouched in the minor, since a removal is 12.0.0's.
  - B21's witness, "RED on master", does not match BM-13's proof, which is equality to 1e-9 and no visible change.
- **(e) Two shared files missing from 2.2.**
  - `composables/dark/useGlobalDark.ts`: the dock-frames patch adds `data-glass-scheme-flip` there, BM-1 (B20) rewrites the flip, and row 163 (B11) works on the flip's long task.
  - `tests-visual/release-11-0-2.spec.ts`: the dock-frames patch edits it, and B8's row 213 sweeps it.

**L10. Row 202's witness is in no driver.** The row says "driver written: specular (its witness adds a sheet touched at 390)". The word "sheet" does not occur in `bl-specular-1112.js`, so resuming the run by its id adds nothing. Its state is "specified, no lane". Either put the touched sheet, with its `(hover: hover)` fallback, in B4's brief, or give specular's next round a line for it.

### Round 1's items, as amended

- These hold: K2 (row 35 is in B5); K3 (a) to (d), apart from L4's cost; K4 (a) and (b); K5, with L3 and L9 adding to it; K6 for the new lanes, apart from L9 (b) and (c); and K9's gates and questions.
- K7 is restated in part. L7 says why the 70 h is not the median.
- K8 was wrong (L1).
- K9's promises miss BM.md §8's O-350 line (L5).

### Not blocking

- **Row 18's sweep.** Five more test sites on release/11.1.2 wait a fixed clock for presence or focus. Three are in `command.contract.test.ts` (`:127`, `:133` and `:139`, 30 ms around the dialog's open). Two are 30 ms waits for portalled content: `GlassDock.collapse-closes-overlays.test.ts:40` and `GlassDock.seat-floats-portal.test.ts:45`. Row 213 names two waits; `tests/` holds 39 `setTimeout(r, n)` waits in all.
- **Row 166.** B12 carries the demo rebuild's library rows (O-375 to O-388 and O-390 (d) to (j)) with no witness for any of them, in a 12 h lane of two rounds. List each row with its cell, or split row 166 into named rows with lanes.
- **Row 107.** `triage-1119/PLACED.md` (G12) placed the Select's stamp in 11.1.2 as a patch ("changes no default a consumer chose"), and D4 moves it. The row should say that it reverses its placing record.
- **Row 68.** The home-bar pad doubles any host's own pad until the host drops it. The patch rule passes it as a measured fault (LF-16), so the notes must reach Home Assistant and atlas before they update.
- **6.1's atlas note** names the rows that ride 11.2.1, but not those moved to 11.2.0 or later: MB-18 (M-25), MB-28's arrow (row 117) and GL-10's reduced fade (L5). CLASSIFY told atlas that PagerDots' names were 11.1.2's.
- **D7.** "Named in P5" is a precept edit: a commit to the precepts repo and a submodule bump. No brief owns it.
- **B13 and `detents.patch`.** B13 takes `detents.patch` (D15) over the phone's round-5 compositor slide, which changes the detent path. Neither brief says so.
- **BM.md §5** caps BM's waves at five seats across every live run, and the plan runs B21 to B23 inside a six-seat week. The owner's six governs, and BM.md's line is owed an update.
