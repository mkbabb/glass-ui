# glass-ui's release train, 2026-11-29 to 2026-12-05

The owner, 2026-11-28 23:49: "Continue. Re-deploy all workflows. We should have every version of glass planned, deved, and deployed by this week."

Planner, round 1 (claude-opus-5-5), 2026-11-29 from 00:10. Planner, round 2 (claude-opus-5-5), 2026-11-29 from 00:50: it amends round 1 for the checker's nine blocking items (`RELEASE-TRAIN-CHECK.md`, round 1) and keeps what the checker found holds. Section 7 says how each item was fixed. Both rounds were read-only: git log, show, tag and diff, the records under `docs/tranches/BL` and `docs/tranches/BM`, and the guard's logs. No build, test, probe or browser was run for this plan.

The state it starts from (00:55):
- **v11.1.1** was published 2026-11-28 at 19:25. Its tag is at `82d8691c8`, merged to master as `1483be54e`.
- **release/11.1.2** was cut from v11.1.1 and pushed (worktree `~/Programming/.glass-release-1112`, sparse). Four commits are on it (head `5269259a0`), and CI run 46227033283 is on the branch. The local read was green: the build, the demo, vitest's 2524 tests and the boot-graph gate (`driver/resume/LIVE-2026-11-29.md`).
  - `c282eb821`, the colour-mix fix;
  - `9cbb5a314`, atlas's 11.1.2 rows;
  - `45843612b`, the overflow study v12;
  - `5269259a0`, ci.yml on `release/**`, and the menu contract test waiting on its conditions.
- **Six seats are running** (the ceiling). Specular waits for the first free one.

  | run | driver | state at 00:55 |
  | --- | --- | --- |
  | wf_5e7a0734-7cc | `bl-1112-carousel-r7.js` | carousel-fix-8, then critic-8, the driver's last round |
  | wf_b3b16144-42a | `bl-phone-overlay-r5.js` | phone-build-5 of rounds 5 and 6 (launched 00:48; MB-07 ruled; the detented sheet's compositor slide added) |
  | wf_05fe45ce-46e | `bl-repin-leave.js` | build-1 of at most 2 rounds; no patch yet |
  | wf_95eaa42f-6a1 | `bl-repin-ink.js` | build-1 of at most 2 rounds; `cure.patch` written at 00:31 |
  | wf_bb15ebdc-89e | `bl-dock-frames-r3.js` | build-3 of rounds 3 and 4 |
  | wf_8e1e5d2c-85f | `bl-release-train.js` | this plan, round 2, then its checker |
  | wf_00c4633c-2a2 | `bl-specular-1112.js` | waiting; stopped in specular-build-1 with partial files |
- **The kernel zone** read 3.02M at 00:33 and 3.42M at 00:55 (`~/.claude/guard/log/zone.log`).

## Numbers

Minors take their numbers in the order they ship (scope, O-429). This plan ships atlas's minor first:

| order | release (the owner's name) | number | semver basis |
| --- | --- | --- | --- |
| 1 | the fixes | **11.1.2** | patch: cures only (the rule below) |
| 2 | the first minor after 11.1.2 (atlas's adoption release) | **11.2.0** | minor: additive API (DataTable, the Dialog's origin, the ports, the three asks) |
| 2a | the 11.1.2 remainder (D1) | **11.2.1** | patch on 11.2.0: cures only |
| 3 | the dock-redesign minor | **11.3.0** | minor: new defaults (the dock, the toggle's face, the plate strengths). Its 17 deletions move to 12.0.0 (D11), so it removes no public name |
| 4 | BM's parts minor (springs, sliders, menus) | **11.4.0** | minor: new defaults (the springs, the thumbless slider, the presentations); no removed name |
| 5 | the major | **12.0.0** | major: the removals (BM-9, the dock release's 17 names, the focus-ring token and its aliases, HandMark, the stylesheet paths), restraint |

If the dock-redesign minor were ready before atlas's, it would take 11.2.0. Nothing on the record makes that likely this week (section 3). Sites are told each number on the day it is cut; atlas asked for exactly that (`BM/answers/atlas-2026-11-27.md`).

**The patch rule** (BM.md §2; `audit/triage-1119/PLACED.md:28`). A patch cures a fault: a look or behaviour that the owner or a site measured as wrong, or one that breaks a published floor or law. The floors and laws: 4.5:1 for words and 3:1 for glyphs and rings, the 44 px coarse target, no part wider than its box, nothing changes in one frame (P0, P0a), no overshoot on a control or an entrance (P2, restraint), the one-height law 11.0.2 published, every framed corner rounded. A new default (a form, a size or a value chosen by design or by the owner's order) goes in a minor, as G1's thumbless default does. A removed or renamed public name, or one whose meaning changes, goes in a major. A public name is an export, a prop, a slot, an event, a documented attribute, a token in `src/styles/tokens/manifest.ts`, a custom property a README documents as a knob, a published function's signature, or a stylesheet path. Section 1.1's table "The patch rule, row by row" applies it.

---

## 1. The releases, their rows and gates

The states a row can be in:
- **closed**: a patch is committed to the release branch.
- **running**: a lane driver is running.
- **driver written**: a driver exists, but its run is waiting.
- **specified, no lane**: the row is specified and a brief in section 5 carries it, but no driver exists.
- **unspecified**: no design or specification exists.
- **moved**: the row leaves this release, with its reason.

Sources are `audit/INBOUND.md` ids, sections of `driver/glass-11.1.1-scope.md` (the 11.1.2 scope, "scope" below), or the record that placed the row. Rows 1 to 166 keep round 1's numbers; rows 167 to 219 are the scope rows round 1 left out (K1).

| release | rows | closed | running | driver written | specified, no lane | unspecified | moved out |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 11.1.2 (in its lanes) | 151 | 17 | 25 | 4 | 105 | 0 | — |
| 11.2.1, the remainder (D1) | 51 | 0 | 0 | 0 | 51 | 0 | — |
| moved to a minor by the patch rule | 8 | — | — | — | 7 | 1 | 8 |
| semver checks (rows 128 to 136, 220 to 224) | 14 | — | — | — | — | — | — |
| 11.2.0 (M-1 to M-15, M-25) | 16 | 0 | 0 | 0 | 16 | 0 | M-16 to M-21, M-23 and M-24 moved; M-22 dropped |
| 11.3.0 (T-1 to T-19) | 19 | 0 | 0 | 0 | 19 | 0 | T-16 to 11.4.0 |
| 11.4.0 (F-1 to F-18) | 18 | 0 | 0 | 0 | 15 | 3 | — |
| 12.0.0 (Z-1 to Z-17) | 17 | 0 | 0 | 0 | 17 | 0 | — |

Rows 1 to 219 make 219: 151 in 11.1.2, 51 in 11.2.1, 8 moved (row 63 to 11.2.0, seven to later minors) and 9 semver checks (128 to 136). The atlas-minor rows (M-1 to M-7) have a patch that holds after fixes at round 4 and no driver for round 5 yet, so they count as "specified, no lane". Several T, F and Z rows bundle more than one booked item; the counts are lines.

**11.1.2's demand, recounted.** 11.1.2 now carries 151 rows in eleven lanes: the four closed commits, the six running lanes, specular, and five lanes to write (ports, surfaces, dock, slider, Blob). In seat-hours that is 167 for the running lanes and specular, 216 for the five new lanes and 140 for the close: 523 (table 3.3). Two lanes are larger than any this tranche has closed in four rounds: surfaces has 33 rows and dock 27, where the atlas-rows lane closed 10 rows in 4 rounds. At that pace each lands about 12 to 15 of its rows by the cut, in its brief's order, and about 30 to 33 of their rows ride 11.2.1 with the 51 above (D1). Every lane lands one commit per row, so a lane can land part of its list.

### 1.1 11.1.2, the fixes (due on npm by 8 December; base v11.1.1)

**Closed (on release/11.1.2).**

| # | row | source | state |
| --- | --- | --- | --- |
| 1 | The Blob's shadow colour is no longer a color-mix() whose two arms are both color-mix(). It aborted Playwright WebKit's page on /substrates. | O-390 (a)(b) | closed, `c282eb821` |
| 3 | GL-6, print: floating chrome is hidden and surfaces are flattened to paper. | O-429 | closed, `9cbb5a314` |
| 4 | GL-7, the dark-mode toggle's fixed name with `aria-pressed`. | O-429 | closed, `9cbb5a314` |
| 5 | GL-8, PopoverTrigger's `aria-controls` names the content only while it is mounted. | O-429 | closed, `9cbb5a314` |
| 6 | GL-11, Dialog and Sheet bodies contain overscroll, and the lock keeps the gutter. | O-429 | closed, `9cbb5a314` (the phone cure adds the lock's share) |
| 7 | GL-12, a Dialog opened over another surface stacks above it. | O-429 | closed, `9cbb5a314` |
| 8 | GL-13, a Sheet at detent [1] fills the height under the safe-area inset. | O-429 | closed, `9cbb5a314` |
| 9 | GL-17 (MB-03), the Select's close moves focus with `preventScroll`. | O-429, O-440 | closed, `9cbb5a314` |
| 10 | GL-18 (MB-04), the selection group reveals in its nearest scroll container on both axes, and a pointer choice scrolls nothing. | O-429, O-440 | closed, `9cbb5a314` |
| 11 | GL-5's sort buttons (MB-28): each is a target at the control height. | O-429, O-440 | closed, `9cbb5a314` |
| 12 | GL-14 and GL-5 (e). Read on v11.1.1, both hold with no change. | O-429 | closed (read, nothing to build) |
| 13 | No glass part runs wider than its box (F2 to F8; value.js items 1 to 4). | overflow v12, O-443 | closed, `45843612b` |
| 14 | GL-16 (MB-22), a dock run that fits lets a vertical swipe through. | O-429, O-440 | closed, `45843612b` |
| 15 | The tooltip's inline cap, min(16rem, 100vw − 2rem) (F3). | overflow v12, CLASSIFY | closed, `45843612b` |
| 16 | No `overflow-x: hidden` on glass's vertical scrollers (call 4). | scope, overflow calls | closed, `45843612b` |
| 17 | ci.yml runs on `release/**` pushes. | scope, "from 11.1.1's publish" | closed, `5269259a0` |
| 18 | The menu contract test waits on its conditions, not a fixed 30 ms. Its sweep of the suite's other fixed waits is not in the commit: `tests/components/select/sheet-plate.test.ts:23` (30 ms) and `tests/components/sheet/sheet-return-focus.test.ts:45` (20 ms) still wait on a clock for focus or presence at `5269259a0`. | scope, "from 11.1.1's publish" | closed for the menu test, `5269259a0`; the two other waits are B8's (row 213) |

**Lane running.**

| # | row | source | state |
| --- | --- | --- | --- |
| 19 | A gesture on any glass plate never moves the page, keyed to touch, with one listening layer, modal or not. | O-419, O-423, MB-07, MB-11, O-347 | running: phone, wf_b3b16144-42a, build-5 |
| 20 | The detented Sheet's scrim ramps in from 0 and out to 0 (`scrim.patch`, inside the phone cure). | 11.1.1 exits addendum 2026-11-24 | running: phone |
| 21 | The frame before the unmount shows 1 % or less on every side and route; the side Sheet at 1440 leaves nothing on screen. | O-434 G-2, O-441 | running: phone |
| 22 | The detent sheet's region child never scrolls sideways. | O-434 G-4 | running: phone |
| 23 | WebKit's outside tap closes a Select. | O-441 | running: phone |
| 75 | The detented sheet opens and closes by a compositor transform at its rung's fixed size; script drives the box only under a finger; the close no longer shrinks the box. | O-441 | running: phone, by the round-5 brief (moved from surfaces) |
| 76 | The side sheet set in from its edge opens whole from past its edge and leaves nothing at full opacity, sliding by the box plus its measured gap. | O-441 | running: phone, by the round-5 brief (moved from surfaces) |
| 215 | O-334 (g): the detented sheet lays out in every frame. It is row 75's defect. | O-334 (g) | running: phone, with row 75 |
| 24 | The carousel: content moves with its slide, `v-model:active` is two-way, and the press rules hold through a wheel and a swipe. | O-327, O-385 (a), MB-06 | running: carousel, wf_5e7a0734-7cc, fix-8 |
| 25 | A leaving Select, menu or modal Popover takes no press on itself, and a modal Popover lifts its outside block on close. | O-442 | running: repin-leave, wf_05fe45ce-46e |
| 26 | A leaving popper holds where it is. | O-442 (fourier S3) | running: repin-leave |
| 27 | `leave-finished` fires on the frame after the last painted frame, on every surface. | O-441, O-442 | running: repin-leave |
| 28 | The detented Sheet's halo fades with its plate. Repin-leave owns the halo; row 78 takes it as landed. | O-442 (keyframes 1) | running: repin-leave |
| 29 | The firm narrow plate holds every ink at 4.5:1. | O-442 (colour 5) | running: repin-ink, wf_95eaa42f-6a1 |
| 30 | Under reduced motion nothing cuts and nothing travels: tw-animate's fades are kept, chevrons cross-fade (`DisclosureChevron`), and a Configurator layer fades. | O-442, BM.md §8 | running: repin-ink |
| 31 | A tooltip's `@starting-style` entrance keys on reka's states. | O-442 | running: repin-ink |
| 32 | daraksha's budget: the Scripture reader's eager JS at or under 126 KB and total JS at or under 480 KB, with no API. | O-442, O-384 | running: repin-ink |
| 33 | The dock's frames: the run's glide, the crossfade clip on `--dock-expand-t`, a fade in place under reduced motion, the words and glyph on the plate's clock, the collapsed face's fade, the Tooltip over a popover trigger and the seat-to-seat grace, and Aurora keeping its context. | O-316, O-430 items 1, 2, 4, 5, 7 to 10, 11 (b)(d), 13 | running: dock-frames, wf_bb15ebdc-89e |
| 34 | The six `--spring-*` curves end without a step, settling within 0.1 % (the generator). | O-311, O-430 (6), keyframes K1 | running: dock-frames |
| 179 | LT-21: the spring tokens reach 1 without a step. It is row 34. | O-354 LT-21 | running: dock-frames, with row 34 |
| 36 | The sidebar rail's seat sits concentric with the rail's round end. | O-428 (1) | running: dock-frames |
| 37 | The dock's press checks pass through shadow roots (`composedPath`). | O-435 LF-56 | running: dock-frames |
| 38 | `data-summary` and `data-persistent`. | O-433 | running: dock-frames |
| 39 | A dock squeezed 1 to 4 px in WebKit keeps its end seat's ring whole. | overflow call 1 | running: dock-frames |
| 40 | The exit clocks (`runExitClock`, `useSpringMount`) take the paint-rate cap, max(1000/60 ms, the shortest of the last three intervals), from one shared helper. | O-442 (R1) | running: dock-frames |

Row 35 left this table (K2): `design/dock-frames/ROOT.md:623` and `:865` say daraksha's ring room "is not in this seat's list and was not built", and `critique.md:387` lists it in no patch. It is in the dock lane below.

**Driver written.**

| # | row | source | state |
| --- | --- | --- | --- |
| 41 | The pointer-following light leaves every control, and the glass Button and icon button get a hover of one fill step. | O-367, O-367a | driver written: specular, wf_00c4633c-2a2, stopped in build-1 |
| 42 | Three hover snaps: the Slider fill, the thumb ring, and the Select trigger and toggle-tile gradient. | O-386 | driver written: specular |
| 43 | The pointer light leaves cards, and the rest light is kept. | O-422 (3), O-427 (4), O-431 | driver written: specular |
| 202 | LF-16 (3): a touch leaves no hover lit on the sheet. The catch-light leaves the plate with row 43. If specular slips past the cut, the surfaces lane gates the rung's hover on `(hover: hover)`. | O-412 LF-16, `hassio-r13/PLACED.md:18` | driver written: specular (its witness adds a sheet touched at 390) |

**Specified, no lane: the ports lane (`bl-1112-ports`, brief B3).**

| # | row | source | state |
| --- | --- | --- | --- |
| 44 | `ef3f0ff3d`: the Select chevron turns on its own trigger. Rewritten over repin-ink's `DisclosureChevron` (K5). | O-372, O-292a/O-297a | specified, no lane |
| 45 | `c50bbb47a`: a 44 px coarse floor on SelectTrigger and CommandInput. | O-372 | specified, no lane |
| 46 | `b4a9086be`: range ends are named after the group. Lands first (the early five). | O-372 | specified, no lane |
| 47 | `ec0898700`: the indicator measures layout pixels (O-246, O-388 (c)). | O-372 | specified, no lane |
| 48 | `0232e664b`: data-armed disclosures (Collapsible animates only on a change). | O-372, O-441 | specified, no lane |
| 49 | `910154b7c`: a slider drag inside a detented sheet. Lands first. | O-372 | specified, no lane |
| 50 | `2d263a48c`: Command keeps the host's term. Lands first. | O-372 | specified, no lane |
| 51 | `a78517012`: cap and run clip only where a scroll timeline exists (O-258, O-308 (6)). | O-372 | specified, no lane |
| 52 | `14739bca9`: no overshoot past the panel spring, and the chip at 20 %. Rewritten over specular, repin-ink and dock-frames (K5). | O-372 | specified, no lane |
| 178 | LT-20: the chevrons' dip and 1.22 peak on `--ease-cartoon-punch`. Row 52 caps the token at panel; B3 re-reads LT-20's timing on the stack. | O-354 LT-20 | specified, no lane (with row 52) |
| 53 | `30f28f478`: a static dock hairline. | O-372 | specified, no lane |
| 54 | `5faa23e80`: the pager is never the run's destination. | O-372 | specified, no lane |
| 55 | `adab94c91`: the sheet close button's whole face. Lands first. | O-372 | specified, no lane |
| 56 | `d7ad3de21`: an option tap inside a detented sheet. Lands first. | O-372 | specified, no lane |
| 57 | `3c24e5b4c`: the ring-off end dot. | O-372 | specified, no lane |
| 58 | ToggleGroupItem's 44 px slop (+21), painting nothing. | O-441, CLASSIFY | specified, no lane |
| 59 | The chip's contrast measured at 4.5:1. | O-441, CLASSIFY | specified, no lane |
| 60 | The compact dock icon's slop (+7 −3). | CLASSIFY | specified, no lane |
| 61 | The aurora's ellipse radii (2 lines). | CLASSIFY | specified, no lane |
| 62 | The paper grid knob (+21). Read first whether it adds a public prop; if it does, it moves to the next minor and nothing is built. | CLASSIFY | specified, no lane |
| 63 | PagerDots names on touch. v11.1.1 names the active dot to assistive tech only (`PagerDots.vue:327`), so a visible name in a Tooltip is new behaviour for every site that passes `slideLabel`: by the patch rule it moves to 11.2.0 (M-25). | CLASSIFY, O-440 MB-18 | moved to 11.2.0 (M-25) |
| 64 | Read first: the dock fold under a resting pointer (G-03 (c)), the hover note's Tab path, a Sheet sampling twice, and the dark pill at 3:1. | CLASSIFY | specified, no lane |
| 146 | A two-value range rings its focused end as well as its track, and the command field draws its keyboard ring inside its row, both on the outline recipe that ships (`.focus-ring:focus-visible`), with a forced-colours arm. Moved from rings so CLASSIFY §3's promise to atlas ("from 11.1.2 the focused end rings too") holds. | CLASSIFY "Found here" | specified, no lane (moved from rings) |
| 176 | LT-18: the Carousel's dots meet the coarse minimum, with the PagerDots rows. The dock's coarse targets are row 195. | O-354 LT-18 | specified, no lane |

Row 63 counts in the moved rows, not in B3's 23.

**Specified, no lane: the surfaces lane (`bl-1112-surfaces`, brief B4).** In the brief's order; the rows unread at the cut ride 11.2.1.

| # | row | source | state |
| --- | --- | --- | --- |
| 85 | Glass inside nested shadow roots (LF-38): with a modal open, only what is outside the modal content is hidden. | O-358, O-412 | specified, no lane |
| 218 | O-358's other two: a live-backdrop GlassDock inside a shadow root walks elements when the canvas path is unavailable (luma not left at 0), and the dark `--shadow-color` uses no named colour. | O-358 | specified, no lane |
| 67 | The Dialog draws the 24 px corner by publishing the room corner and its pad through the relay, as SheetContent does (`--radius-ctx: var(--radius-3xl)`, `--radius-inset: var(--space-family)`, both already shipped). CommandDialog takes it; a nested Card keeps 16. No name is added. | O-412 LF-10, `hassio-r13/PLACED.md:10` | specified, no lane |
| 68 | LF-16's defect parts: each side's anchored corners are square, and the bottom sheet pads for the home bar (the CHANGELOG tells hosts to drop their own pad). | O-412 LF-16 | specified, no lane |
| 203 | LF-16 (4): a fling to 0 that the host refuses springs back to the rung it left, not resting invisible, open and modal. | O-412 LF-16 | specified, no lane |
| 65 | A full-travel Sheet is critically damped (no overshoot past rest). | O-264 | specified, no lane |
| 207 | O-348 (7): a tall Sheet's opening overshoot is bounded by the room above it (its top edge never above the viewport, at 360x740). | O-348 | specified, no lane |
| 180 | The side Sheet's open: its travel runs on the compositor from the same preset and opens inside 350 ms, with no dropped frames at 4x (longest under 33 ms). This is LT-16's side Sheet, O-349 (1) and O-350's sheet travel. | O-354 LT-16, O-349 (1), O-350 | specified, no lane |
| 187 | O-363 (1) and (2): at 390 the leaving sheet stalls as a 100 px stub and animates width. Read first on v11.1.1 and on the phone cure (`e45c97fe8` and row 75 may cover both). | O-363 | specified, no lane (read first) |
| 69 | The Dialog's Close paints above the body and stays in view while the body scrolls. | O-413/414 G13 | specified, no lane |
| 71 | MB-13's cap: a bottom Sheet with neither detents nor its own scroll never grows past the viewport. | O-440 | specified, no lane |
| 72 | MB-14: an open Sheet paints above every glass dock. | O-440 | specified, no lane |
| 73 | MB-15: ExpandableContainer's cut. | O-440 | specified, no lane |
| 74 | MB-16: Accordion and Collapsible tween their height with the head still. Also the disclosure turn moved from 11.1.1. | O-440, scope 2026-11-17 | specified, no lane |
| 181 | O-356: a glass surface at level 0 (`glass-opaque`, Card's opaque tier, the Configurator's detached stage and side cards) computes `backdrop-filter: none`. | O-356 | specified, no lane |
| 84 | The Card's static mode keeps the plate's warmth. | O-338 | specified, no lane |
| 160 | A glass control inside a glass plate drops its own backdrop sampling, keeping fill and rim. One family with rows 181 and 84 (moved from controls). | O-337a | specified, no lane |
| 170 | O-353 (10): the Dialog's blur layer does not repaint through its open (`dialog/ModalOverlay.vue:87`). | O-353 | specified, no lane |
| 182 | O-361 L3: every script spring starts its clock on its first painted frame, never at mount (the Sheet under 4x creeps back 16 px). Study G2's tap-outside dock fold at 390 under 4x is its second cell. It takes dock-frames' shared clock helper as landed. | O-361, `triage-1119` G2 | specified, no lane |
| 167 | O-353 (8): a detented Sheet never changes detent because something inside it was tapped or focused. Read first on v11.1.1 and on the phone cure. The flick halves (a flick up never jumps back; a flick down moves in its first frame) are the detents hand-off and ride `detents.patch` (D15). | O-353 | specified, no lane |
| 185 | O-363 (4): a resting, non-interactive Card runs no box-shadow or border-colour transition when something inside it takes focus or a press. | O-363 | specified, no lane |
| 205 | O-347: a ruled Card's inner rule takes the card's radius. | O-347 | specified, no lane |
| 200 | O-337a: CardDescription's light ink reaches 4.5:1 on a resting plate. | O-337a | specified, no lane |
| 82 | The Card's condensing header glides the title's offset. | O-326 | specified, no lane |
| 83 | CardHeader arms its scroll trigger only when `shrink` is set. | O-425 | specified, no lane |
| 78 | `sheet-animate`'s out leg holds its faded end and carries the frost. The halo is row 28's. | O-416 K4 | specified, no lane |
| 79 | LabeledField's error line enters and leaves on the disclosure tween. | O-379 (a) | specified, no lane |
| 80 | The Toaster anchors bottom positions to the bottom on phones (a). (f) is read with O-369 first. | O-388 (a)(f) | specified, no lane |
| 81 | The Toaster's stack moves on a measured move, and a swipe applies from the press point. | O-320 | specified, no lane |
| 66 | The Sheet rows of value.js's review, without the new prop (M-19). | O-341 | specified, no lane |
| 77 | The side sheet without GPU raster. Read first: name what paints. | O-441 | specified, no lane (read first) |
| 189 | O-292a 10: in light the glass and control fills take the ground's hue. Read the token first. A changed default fill is a new default by the patch rule and moves to 11.3.0 with BM-2's plate strengths. | O-292a | specified, no lane (read; moved if it changes a default) |
| 86 | Card's README: a Card's `::after` is the consumer's (docs only). | O-416, O-417 | specified, no lane |

**Specified, no lane: the dock lane (`bl-1112-dock`, brief B5).** In the brief's order; the rows unread at the cut ride 11.2.1.

| # | row | source | state |
| --- | --- | --- | --- |
| 2 | The dock plate's border mix takes a host's color-mix token as an arm: no glass mix takes two host-settable tokens as both arms. The audit counts specular's dark Button rule (`design/specular/ROOT.md` §5). | O-436 (1) | specified, no lane |
| 217 | LT-1: `/dock/dock-search` throws at mount (`useDockState.ts`'s root watcher calls `addEventListener` on a non-element). 11.1.0's fix was reverted (`4adbb0225`). Read first on v11.1.1. | O-354 LT-1, `docs/release-11.1.0/orchestrator-note-dock-search-throw.md` | specified, no lane (read first) |
| 168 | O-353 (2) to (5), the dock-focus row: Escape inside a dock's Select closes the Select and leaves the dock open with focus on its trigger; a Select's focus return does not dismiss a neighbouring menu; Enter and Space on a DockTrigger open its Select; a Dialog never returns focus to an inert trigger; a DropdownMenu's exit completes before a route change it caused. | O-353 | specified, no lane |
| 96 | Escape folds a press-opened dock, after an open menu has taken its own Escape. With row 168. | O-413/414 G16 | specified, no lane |
| 87 | The `document.fonts.ready` subscription is deleted, with O-247 and the RO loop in one seat. HandMark's `:497` is read too. | O-418 | specified, no lane |
| 88 | A `:collapse="false"` GlassDock runs no pane measurer. | O-247 | specified, no lane |
| 89 | No ResizeObserver callback reads layout in its delivery: the ten observers, the loop in the dock's idle-shut frame, the style watcher's layout per morph frame, and FilterPanel's WebKit error at 1440. | O-391, O-360, O-360b, O-441 | specified, no lane |
| 90 | The morph writes only on a change (G-08, +13 −7). | CLASSIFY | specified, no lane |
| 35 | A selected seat's ring is whole while the dock morphs: the morph clip leaves room on the block axis for the `--dock-active-shadow` spread. | O-437 (3) | specified, no lane (K2; was "running") |
| 195 | Every dock target meets the coarse minimum: DockTrigger (17 px tall today), the dock-size theme toggle, the layer tabs and run buttons (28 px), and the tab seats. | O-349 (3), study G4, LT-18, O-298 | specified, no lane |
| 201 | O-298: the `#search` field and the layers never share the stage (gaggle's field drawn under the pill at 1440); a cell at 1440 that the field's box lies inside the plate. | O-298 | specified, no lane |
| 194 | O-349 (2): the expanded dock at 360 to 430 never clips a control. With row 98. | O-349 | specified, no lane |
| 98 | O-271's remainder, and seat D's vertical dock first frame (2.45 px short of a round end). | O-342, 11.0.2 critique 4 | specified, no lane |
| 183 | O-361 L5: a dock seat's opacity and scale end on one clock. | O-361 | specified, no lane |
| 198 | O-337: dock seats shift 4 px when a popover opens. Read why first. | O-337 | specified, no lane (read first) |
| 211 | O-342 (9): no clipped label fragments under the collapsed seal mid-fold. Read on dock-frames' landed patch first. | O-342 | specified, no lane |
| 177 | LT-19: DockLayerGroup's switcher takes a tap on its third tab. BM-9 removes the switcher in 12.0.0; until then it works. | O-354 LT-19 | specified, no lane |
| 91 | The dock's muted ink is a muted step, and dock control opacity runs on `--duration-fast`. | O-256, O-257 | specified, no lane |
| 92 | The backdrop sampler defers its first sample, and LabeledSwitch's plain-string label becomes its aria-label. | O-293 (b)(c) | specified, no lane |
| 93 | On a coarse pointer the dock folds when the window blurs, and a touched Slider folds with its dock. | O-299 (c), O-288 | specified, no lane |
| 95 | The dock separator's square caps are rounded. | O-389 | specified, no lane |
| 97 | The dock layer paints no outline under programmatic focus, and DataTable's idle sort glyph adds no scroll width. | O-238 | specified, no lane |
| 99 | A dock Select picked at 1440 does not hop 10 px on its first exit frame. | critique-5 gap A | specified, no lane |
| 100 | `DockControl shape="tab"` puts a gap between its icon and its word. | O-376 (c) | specified, no lane |
| 214 | O-308 (6): the dock tabs' 300 ms sheen takes a token. O-353 (17)'s "300 ms gleam" is read here: if it is the pointer gleam, specular's patch deletes it. | O-308, O-353 (17) | specified, no lane |
| 193 | O-292a 18: fourier's /equation play control. Read whose it is; if glass's, 44 px and flat. | O-292a | specified, no lane (read first) |
| 94 | The reserve attribute: the 11.1.2 cure narrows the old selector to wrappers that hold a dock (row 128). | O-395 | specified, no lane |

**Specified, no lane: the slider lane (`bl-1112-slider`, brief B25).** New in round 2. It keeps three promises in 11.1.2 (K9): Home Assistant's rails build on 11.1.2's Slider, BM.md §6 lists LF-57 under 11.1.2, and atlas's 11.2.0 ask M-15 stands on rows 149 and 152 (K6).

| # | row | source | state |
| --- | --- | --- | --- |
| 149 | The Slider's touch intent: `pan-y` on a coarse pointer, no value until 10 px more along the track than across it, a tap sets the value once at its release; MB-38's slop stays inside the box (a Filters body of sliders at 390 adds no scrollable width). | O-435 LF-57, O-440 MB-38, MB-119 | specified, no lane (moved from controls) |
| 152 | A Slider's coarse floor applies on the cross axis only, and a selected Chip keeps its size (selection by fill and border). | overflow calls 2 and 3 | specified, no lane (moved from controls) |
| 148 | The Slider thumb is in place on its first frame. | O-394 | specified, no lane (moved from controls) |
| 208 | O-359 (3): on a track press the thumb's centre lands on the press point (today 7 to 8 px off). | O-359 | specified, no lane |
| 210 | O-360 (3): a released pointer or touch press leaves no focus ring on the thumb; the forced-colours ring is read against color's CSP15 and cured where 11.0.2 missed. | O-360 | specified, no lane |
| 150 | The held Slider fill keeps its end under the finger (87b3d259c's no-press-deform hunk). | O-413/414 G1 (a) | specified, no lane (moved from controls) |
| 151 | The Slider geometry cure, only where it changes no API. | O-280, O-283 | specified, no lane (moved from controls) |
| 219 | O-331's 11.1.1 half of W-B.18: the carriers and the deform removed, and a press on a disabled slider changes no tracked value. | O-331, W-B.18 | specified, no lane |
| 204 | O-339: the Slider's loupe, opt-in since 11.0.2 (`loupe`, default false), renders whole. The prop stays: removing it is a major's (Z-2). | O-339, O-342 | specified, no lane |
| 169 | O-353 (9): no full-page blur layer or per-frame paint during a Slider drag (`focus-veil.css:72`); at 4x on the GPU lane, under 5 % of frames over 33 ms. | O-353 | specified, no lane |
| 172 | O-353 (17): the focus veil's transitions take tokens. | O-353 | specified, no lane |
| 188 | O-292a 8: the Slider's empty track reads at 3:1 on a light warm ground. | O-292a | specified, no lane |

**Specified, no lane: the Blob lane (`bl-1112-blob`, brief B7).** `src/components/blob` has not changed since 11.1.0.

| # | row | source | state |
| --- | --- | --- | --- |
| 121 | The hero Blob's jitter, filmed first on glass's defaults and on color's hero values. BM-15 waits on this reading. | O-438, BM.md §8 | specified, no lane |
| 122 | The idle chroma at hue 150. | O-360, O-373 | specified, no lane |
| 123 | The picker blob's residual frame difference. | O-373 | specified, no lane |
| 124 | The repaint after a context loss. | O-373 (o29) | specified, no lane |
| 125 | WebKit's jump when a drag drives the Blob's colour (60 to 117 px). | O-359 (1) | specified, no lane |
| 209 | O-359 (2): a parked Blob's `resume` forces no layout on a colour change (no forced layout across 30 colour moves). | O-359 | specified, no lane |
| 126 | The renderer and satellites read live config. | O-375 L2 | specified, no lane |
| 127 | The palette moves over the clock already running; the canvas starts at 0 when a reveal is armed, keeps its elapsed time across a park, and ramps its rate down (Blob and FourierField). | O-325, O-324 | specified, no lane |
| 212 | O-342 (10): the Tools wordmark's ink on the light band. Read whose it is; color reports its wordmark race cured on its side (O-360), so it likely closes as the site's. | O-342 | specified, no lane (read first) |

**Specified, no lane: the close (brief B8).**

| # | row | source | state |
| --- | --- | --- | --- |
| 213 | The spec sweep: the rAF samplers in `release-11-0-2.spec.ts` keep `window.__frames` across a WebKit sweep (a guard against a reload); the two fixed waits row 18 left; `plateOf` in WebKit (critique-5 gap I); and a reading of the hairline tokens' relative colours against the build's stated Firefox floor. | 11.0.2 critique 4, scope 2026-11-17 gap I, row 18 | specified, no lane |

**Moved out of 11.1.2 by the patch rule** (D4; each is a new default, not a cure of a measured fault or a published floor).

| # | row | source | to |
| --- | --- | --- | --- |
| 70 | The Dialog leaves on one channel family (today opacity, a 5 % scale and an 11 px drop). Dropping exit legs by P0a rule 3 is BM-6's change in BM's parts minor, and BM-6 already removes 11.1.1's side slide on that rule. | critique-5 gap C | 11.4.0, with BM-6 (F-4) |
| 107 | The Select's plate drops its stepped shadow and matches the menu's. No floor or measured fault; a new default. | O-413/414 G12 | 11.3.0, with W-B.17's plate (T-4) |
| 117 | MB-28's arrow: only the sorted column carries a sort arrow. A new default of DataTable's header. | O-440 | the next minor with DataTable work; B13 takes it only if round 5 has room |
| 164 | The floating Configurator takes the card's radius. The owner's order of a value ("not rounded enough"); the panel is rounded today. | O-428 (3) | the next minor, named by its work |
| 191 | O-292a 15: the primary Button's one neutral shadow and regular weight. O-337 placed the primary Button's intent with W-B.17's plate. | O-292a | 11.3.0, with W-B.17's plate |
| 199 | O-337a: `.dock-tab-button` sizes a direct svg to the dock's glyph token and owns its gap. Every site with an unsized svg sees its tab icons change size; the dock redesign builds the same rule ("a tab now sizes its direct svg at one and a half times the word", RULINGS-9's fourier note). | O-337a | 11.3.0, in the dock redesign (T-1) |
| 216 | O-334 (h): SegmentedTabs ships no panel, so a consumer's panel swaps whole. A panel is new API. Unspecified at formation. | O-334 (h) | a minor, named by its work, design first (unspecified) |

**The patch rule, row by row.** Every 11.1.2 row not listed here changes behaviour, timing, accessibility or cost, and no default look and no public name. The rows that change a default look:

| rows | the change | the fault or floor it cures | verdict |
| --- | --- | --- | --- |
| 13, 15, 16, 152 | boxes stop running wider than their scroller | no part wider than its box | patch |
| 29, 59, 91, 188, 200 | inks and fills to 4.5:1 or 3:1 | the contrast floors | patch |
| 30, 33, 182, 183 | fades and clocks replace cuts | nothing changes in one frame (P0, P0a; P6 under reduced motion) | patch |
| 34 | the six `--spring-*` values (manifest tokens) end without a step; names, rows and clocks unchanged | nothing changes in one frame | patch; the CHANGELOG names it |
| 41, 43, 202 | the pointer-following light leaves every control and surface; the glass Button and icon button gain a one-step hover | the owner named the light a fault (O-339 [47], "a strange circular specular item"); atlas's "radial artifact" and Home Assistant's band (O-422 (3), O-427 (4)); with the light gone a Button's hover equals its rest, so the hover step is the cure's own floor | patch, by the 11-16 and 11-23 rulings; the CHANGELOG names it, and the owner may reverse it |
| 42 | three hover snaps | nothing changes in one frame | patch |
| 52 | `--ease-cartoon-punch` (not a manifest token) becomes `var(--spring-panel)`: no dip and no 1.22 peak | no overshoot on a control (restraint, P2; O-1 closed on that law, BM FINAL §6) | patch; the notes tell each site that reads the token |
| 52, 59 | the selected chip at a 20 % fill with a 55 % rim | 4.5:1, which row 59 measures before the row closes | patch |
| 53, 57, 61 | a static dock's hairline, a whole end dot, the aurora fallback's gradients | each broken today | patch |
| 65, 207 | a full-travel Sheet's overshoot goes | P2 | patch |
| 67, 68, 205, 95 | the Dialog's 24 px corner (the source states 24; a cascade race paints 16); the side sheets' anchored corners square; a ruled Card's inner rule rounded; the separator's round caps | the radius rules and the rounding law | patch. Row 68's home-bar pad doubles a host's own pad, so the CHANGELOG and the Home Assistant and atlas notes say to drop it |
| 69, 74, 78, 80, 84, 97, 100, 211 | the Close above the body; the head still; no flash at the out leg's end; the Toaster's bottom anchor; the warmth kept; no outline under programmatic focus; a gap where there was 0 px; no label fragments | each measured as a fault in its source row | patch |
| 105 (11.2.1) | the check moves to the trailing slot where a menu mixes icons and checks | the icons' misalignment (32 px beside 8 px); the 11-16 ruling's form | patch as ruled; the owner may reverse it |
| 143 (11.2.1) | the light Chip's border, fill and shadow stack (tokens) | restraint's one effect per change, measured as three | patch |
| 63, 70, 107, 117, 164, 191, 199, 216 | see "Moved out" and row 63 | none | moved |

**Semver checks on the 11.1.2 list.**

| # | row | finding | proposal (the orchestrator's decision, D4) |
| --- | --- | --- | --- |
| 128 | O-395, the reserve attribute | `[data-reserve]` is a documented opt-in (`dock.css:250-261` on v11.1.1). A rename with no alias removes a public name. | 11.1.2 narrows the old selector to wrappers that hold a dock. The dock-owned name moves to the next minor (M-23); the old name is removed in 12.0.0 (Z-14). Grep the sites first; if none sets it, the rename is a fix. |
| 129 | O-393, the menu's icon column | a changed look | Kept as ruled (2026-11-16); it is in 11.2.1 with the menus lane. |
| 130 | G2's collision padding as a prop | new API | 11.2.1 fixes the gutter at 16 px; the prop moves to the next minor (M-18). |
| 131 | O-341's screen-reader-only title prop and the Close redesign | a new prop and a new default | Both move to the next minor (M-19). |
| 132 | O-351a's optional prop or event | new API | It moves to 11.2.0 with ExpandableContainer's `origin`, `@settle` and `data-phase` (M-11). |
| 133 | O-381 (a), a scrim prop on the dialog family | new API | It moves to the next minor (M-20). |
| 134 | O-390 (c): FourierField says when it cannot paint | a new attribute and event | It moves to the next minor (M-21). |
| 135 | HandMark reads a host's `--hm-ink` | a public custom property in a patch (CLASSIFY) | It moves to 11.2.0 with "HandMark holds still" (M-14). CLASSIFY §3 told atlas "from 11.1.2"; 6.1's atlas note corrects it. |
| 136 | LF-10's published radius | Wrong in round 1 (K3 (d)): `--radius-ctx` and `--radius-inset` already ship (`SheetContent.vue:351-352`, `Configurator.vue:334-335`), and LF-10 relays them. | No name is added. Row 67 takes the corner whole; M-22 is dropped. |
| 220 | The phone cure changes `scrimDetentOpacity(t)` to `scrimDetentOpacity(t, ladder)` with `ladder` required, and its value at 0 from 0.28 to 0 (`audit/phone-scroll/cure.patch:522-528`). It is exported at `sheet/index.ts:5` and published on `./sheet` (`scripts/lib/subpath-policy.mjs`; `package.json` `"./sheet"`). A one-argument call throws on `ladder.filter`. | a changed signature and meaning | The public function stays as v11.1.1 has it. The ramp becomes a module-private function that SheetContent calls (D3). |
| 221 | Specular deletes `--glass-specular-capsule-hover` and adds `--glass-capsule-rest` and a registered `--control-surface-fill` (specular ROOT, "Public names"). | None is in the manifest or documented as a knob; no consumer sets the deleted one. | Internal: no public name changes. The CHANGELOG does not offer the two added names. `--liquid-fill-strength`'s registration changes no name. |
| 222 | `14739bca9` changes `--ease-cartoon-punch`'s value. | Not in the manifest; five sites read `--spring-panel`, and BM-9 removes the punch token in 12.0.0. | A cure under the patch rule (row 52). Its removal stays 12.0.0's. |
| 223 | O-339's "remove or cure the loupe" | `loupe` is a prop on v11.1.1 (`Slider.vue:30`) | 11.1.2 cures its rendering (row 204). Removal is 12.0.0's (Z-2, with W-B.18's "Deleted" list). |
| 224 | The Card's `shrink`, ToggleGroupItem's slop, the overflow cure's strip markers | no new prop or attribute in the patches as read | none |

**The 11.1.2 remainder: 11.2.1** (D1). These are 11.1.2-scoped cures whose lanes get no seat before the cut (section 3). They ride 11.2.1, a patch on 11.2.0, with the surfaces and dock rows unread at the cut.

| # | row | source | lane |
| --- | --- | --- | --- |
| 101 | The Tooltip keeps a 16 px gutter from the viewport edge, with no new prop. | scope row 1 (G2) | menus (B6) |
| 102 | DropdownMenuItem has a gap between glyph and label, and shows `aria-current="page"`. | scope row 2 (G7) | menus |
| 206 | O-347: the menu row marked `aria-current="page"` is inert by default. With row 102. | O-347 | menus |
| 103 | Command opens with its selected item in view. | scope row 3 (G8) | menus |
| 104 | An EasingPicker's seeded curve keeps its name. | scope row 4 (K2) | menus |
| 105 | A menu's icons share one column, and the check moves to the trailing side. | O-393 | menus |
| 106 | A Select opens within 100 ms to its first frame at 390 with 4x CPU. | O-425 | menus |
| 108 | A Select inside a Sheet on a phone names the field it sets. Its form (a sheet over a sheet, a popover, or the list in place) is G7's owner question and BM-6's decision A, in a minor. | O-399, O-412 LF-40, `triage-1119` G7 | menus (the name); the form moves |
| 109 | A long Select at 390 does not open over the full viewport edge to edge. Read first. | O-379 (d) | menus |
| 192 | O-292a 17: SelectContent bounded at 390 with its trigger in view. | O-292a | menus |
| 190 | O-292a 13: a floor on the Popover and menu plate's opacity, so text behind never reads. | O-292a, C-21 | menus |
| 175 | LT-14: the Command list contains its scroll. | O-354 | menus |
| 184 | O-361 L6: a DropdownMenu plate is at its final place on its first painted frame. | O-361 | menus |
| 186 | O-363 (5): DataTable's sort button honours `headerClass`. | O-363 | menus |
| 110 | A pointer-opened Select's focused row paints under forced colours; `--corner-shape-thumb` is read; the test headers lose their stamps. | O-309 | menus |
| 111 | Name what DropdownMenu's click-open waits on, and cure it if it is a needless timer. | O-336 (c) | menus |
| 112 | A PopoverTrigger nested inside a Tooltip keeps its anchor. | O-234 | menus |
| 113 | A liquid reveal's episode runs on the row's settle clock, and a new trigger starts a fresh episode. | O-237 (b)(c) | menus |
| 114 | A control nested in a select-style trigger takes the press state (read first). | O-284 | menus |
| 115 | MB-10: a panel never grows on a pick. | O-440 | menus |
| 116 | MB-27: options, triggers and field text compute to 16 px on a coarse pointer. | O-440 | menus |
| 118 | The Tooltip ignores non-keyboard focus. | O-350 (9), O-416 K2 | menus |
| 119 | CommandDialog forwards its attributes to its inner Command. | O-381 (b) | menus |
| 120 | Every `:has()` rule carries a subject compound. | O-229 | menus |
| 137 | O-225: every focus ring still painted through `--focus-ring-shadow` moves to the outline recipe, all readers in one commit. The token stays defined. | scope row 5 | rings (B9) |
| 138 | A focus ring follows the control's radius. | O-397 | rings |
| 139 | The scroller and SegmentedTabs take glass's ring at 3:1, and a pointer-opened dock list stops ringing. | O-413/414 G11 | rings |
| 140 | Focus rings on the dock and form controls reach 3:1, read over a tinted card and a dark glass sheet. | O-337, O-412 LF-39 | rings |
| 141 | The light glass Dialog's words read 4.5:1. | O-412 LF-17 | rings |
| 142 | A disabled Switch's thumb plate, shadow and face recede. | O-412 LF-25 | rings |
| 143 | The light-theme Chip's border, fill and shadow stack (tokens only); an icon Chip's glyph is not squeezed; a static Chip takes its tone. | O-287, O-382 (a)(c), O-388 (d) | rings |
| 144 | A quiet Button paints a state for `aria-pressed`, and sort headers get a hover. The dock tab seats' floor is row 195. | O-298 | rings |
| 145 | One step between Badge sm and md; disabled and destructive ink; muted ink on Chip, LabeledField and Slider marks. | O-379 (b)(c)(e) | rings |
| 147 | Under reduced motion a pressed Button's fill step is legible. | critique-5 gap D | rings |
| 153 | The drag-morph release does not jump back. | O-312 | controls (B10) |
| 174 | LT-2 and LT-3: a Tabs drag ended by `pointercancel` returns to its starting tab; a dragged pill stays in its strip with a few px of rubber band and settles once. | O-354 | controls |
| 154 | The sortable drop does not jump a further row. | O-315 | controls |
| 155 | ToggleGroup item's merged transition list. | O-322 | controls |
| 156 | The Button's press has one writer, and its squash is uniform. | O-323, O-285 | controls |
| 157 | O-328's single legs: Timeline, Progress, and the rest of its list. | O-328 | controls |
| 197 | O-337: the Timeline disc's hover tweens (a `scale(1.08)` cut today). | O-337 | controls |
| 158 | SortableHandle's default glyph; InfiniteScroll's end line and Timeline's pane get tweens; Metric at xl; PagerDots on a coarse pointer overflow; a stale comment. O-385 (b) ships with M-6 in 11.2.0. | O-385 (b) to (g) | controls |
| 173 | O-353 (6): InfiniteScroll's first load reserves its rows (layout shift 0.453 today). Read with fourier's grid first. | O-353 | controls |
| 196 | O-349 (7): useAnimatedNumber's element holds its final width (tabular figures, no sibling reflow); with O-334 (e), the number's 11 % start and 540 ms creep, unspecified at formation and placed here. | O-349, O-334 (e) | controls |
| 159 | HandMark measures layout boxes, and a mark out of view runs no settling transform. | O-388 (b), O-230 (3) | controls |
| 161 | No accidental text selection on the dock, Slider, Tabs list or sortable handles. | O-339 | controls |
| 162 | O-350's rest: view-transition's reduced block. If it is not green by its cut, it returns to BM-3 step 3. | BM.md §8, O-350 | reduced (B11) |
| 171 | O-353 (16): view transitions on one clock. | O-353 | reduced |
| 163 | An OS colour-scheme flip finishes in one frame (today one long task of 51 to 68 ms). | O-400 | reduced |
| 165 | The demo serves a real icon set and answers 404 for missing assets; the Substrates tile is rounded. | O-428 (1)(2) | demo (B12) |
| 166 | The demo rebuild's library rows not listed above, each read against INBOUND before it is built. | O-375 to O-388, O-390 (d) to (j) | demo |

**Not in 11.1.2 (moved by the record).**
- O-339a's accent fill goes to 11.4.0.
- S2 (reduced-motion size tweens) waits for the owner's P6 question (Q-5); S7 is read on a device first (O-442).
- `detents.patch` is held until atlas's (d) is rooted, then rides the first release cut after it, as a fix (D15). It is not 12.0.0's: no BM file names it (K4).
- `near-snap.patch`, the commit at the lift (carousel §1.2) and the autoplay (CR-06) go to 11.4.0 by D10 (F-16 to F-18).
- O-353's theme crossfade goes to 11.3.0 (BM-1).
- The scope's "a dock opens on a pointer move, never on a scroll" (G-1 b) is superseded by 11.2.0's hover intent from the first pointer move (M-13).
- O-364's box ease under reduced motion is held on the owner's P6 size question (Q-5).

**Hard gates (11.1.2).**
- Every row has a per-frame witness, read RED on its base and GREEN on the cure, in Chromium and Playwright WebKit, at 390 with real touch and at 1440 (scope, "Gates"). D14 is the orchestrator's alternative for the remainder.
- The standing exits cell: on every surface and route, no exit completes in under two frames, and no frame takes more than a fifth of the travel, with Reduce Motion off and on.
- Frame-rate claims are read on the GPU lane with the renderer recorded (O-362).
- The patch rule above: no public name removed, added or changed in meaning; rows 220 to 223 hold. The release specs of 11.0.x and 11.1.0 stay green.
- G-4's site bounds may not worsen: atlas, nothing new at mount on /sci; daraksha, the reader's eager JS at or under 126 KB and total JS at or under 480 KB; gaggle, its first load within 11,282 B; Home Assistant, its entry within 0.2 kB and every script within 0.8 kB.
- `scripts/release.sh`'s battery: demo:dist:build, prepublishOnly, verify:package and test:browser; the aurora and blob pixel floors (green and planted) and the flood plant; gate:exits.
- The owner's iPhone gate on the candidate (`audit/phone-scroll/ROOT.md`, 15 steps; steps 1 and 5 gate the ship), held as D9 says.

**Sites that read the RC.**
- value.js, for colour, keyframes, fourier and daraksha: an RC tarball as soon as the two repin lanes land (scope, O-442).
- atlas, on its live line `~/Programming/.u-build/lv-atlas`.
- Home Assistant: its build read for what lands in its entry chunk (`BM/answers/home-assistant-2026-11-27.md` item 1), the LF rows and LF-56 and LF-57.
- gaggle: O-298, O-349, O-363, and its vendor build read at the candidate (`BM/answers/gaggle-2026-11-28.md` item 2).
- dns-analysis and slides: notices only, with the 11.1.1 notices they are still owed.

**Missing before it can be built.**
- Drivers: B2, B3, B4, B5, B7, B8 and B25 (B1 only if critic-6 does not read clean).
- The orchestrator's rulings: carousel B-2 (D2), the scrim function (D3), the patch-rule moves (D4), the cut (D1).
- A seat for specular.
- The owner's iPhone gate.

### 1.2 11.2.0, atlas's adoption minor (atlas needs it before 9 December)

By default this release is atlas's only (D13): the rows atlas asked for and the ports its fork drops. Its branch is cut from release/11.1.2 when the atlas minor's patch lands (Dec 1), and release/11.1.2's landings are merged forward the same hour, so its close runs beside 11.1.2's (D12). Master is merged in after v11.1.2 merges, and the last critic and release.sh read that tree.

| # | row | source | state |
| --- | --- | --- | --- |
| M-1 | GL-5 (a): a sticky header and first column inside DataTable's own viewport (`viewportRef`). | O-429 | specified, no lane: the atlas-minor patch holds after fixes at round 4; round 5's driver is owed (B13) |
| M-2 | GL-5 (b): `fit` and `@fold`, a column fold on glass's springs. | O-429, the R2-2 ruling | as M-1; the owner's P5 question is open (Q-4) |
| M-3 | GL-5 (d): the `#caption` slot, a row-header column, and a column width. | O-429 | as M-1 |
| M-4 | GL-10: the Dialog enters from, and returns to, its opener's rect (`origin`). | O-429 | as M-1 |
| M-5 | `useSpringMount`'s preset as a getter. Every `useSpring` and the detent engine take the paint-rate cap from dock-frames' shared helper: max(1000/60 ms, the shortest of the last three intervals), so a page painting steadily at 30 Hz runs at its own clock and a lone long frame still slows a spring (R1; scope O-442, "The exit clocks"). DESIGN §1's "one 60 Hz frame" line changes with it. | atlas-minor DESIGN, R1 | as M-1 |
| M-6 | DataTable owns its viewport, and its cards keep table semantics. The CHANGELOG names the markup that changes: `.data-table-card-header`, `dl`, `dt` and `dd` go, and `listbox` becomes `table` or `grid` (DESIGN §1). | atlas-minor DESIGN | as M-1 |
| M-7 | MB-42 and MB-126: a table that fits passes a vertical swipe to the page, and a wider one pans. | O-440 | as M-1 |
| M-8 | StillConstellation and StillPoint (stillEdges, edgeAlpha, degree). | O-441, CLASSIFY PORT M1 | specified, no lane (B14) |
| M-9 | GlassDock's `run="plain"`: no scroll container, no snap. | O-441, CLASSIFY | specified, no lane (B14) |
| M-10 | GlassDock's `hoverIntent` prop. | O-441, CLASSIFY | specified, no lane (B14) |
| M-11 | ExpandableContainer's `origin`, `@settle` and `data-phase`, designed with GL-10, plus O-351a's prop or event. | O-441, O-351a | specified, no lane (B14) |
| M-12 | The Command field style, the palette at 18dvh, the empty row, the finder at `flex: none`, and CommandDialog's held height. | CLASSIFY PORT M1 | specified, no lane (B14) |
| M-25 | PagerDots names each dot from `slideLabel` in a Tooltip; on a touch screen a name opens on keyboard focus or a long press, never from the hover a tap leaves, and stays inside the screen's edge (moved from row 63). | CLASSIFY, O-440 MB-18 | specified, no lane (B14) |
| M-13 | Hover intent starts on the first pointer move (glass-wide). | O-441, atlas's three asks | specified, no lane (B15) |
| M-14 | HandMark holds still (no scroll ink lag, no re-ink), and reads a host's `--hm-ink`. | O-441, atlas's three asks, row 135 | specified, no lane (B15) |
| M-15 | A Slider meets the 44 px floor on a coarse pointer: its box is 44 px tall, and each end of a range takes a 44 px target inside it. It stands on rows 149 and 152 (the slider lane). | O-441, atlas's three asks | specified, no lane (B15) |
| M-26 | The owner's ask, 2026-12-03 23:44, of the invitation's dock: "darkmode and now playing should fission out of the dock on expand". This is one slot on GlassDock. Its seats sit inside the folded face. When the dock expands they split away into a capsule of the dock's own beside it, and when it folds they merge back. The pair has one toolbar and one name. A press on the capsule is a press inside, so the switch never folds or moves the dock (the tracker's rule, `design/dock-hover/FROM-TRACKER.md` section 6), and 11.1.4's hover rule is carried to the capsule. It also answers the owner's 2026-12-02 17:03 ask of the tracker's dock, "fissioned with search and darkmode" (FROM-TRACKER section 5). It is additive: a dock with the slot unauthored stays byte-identical. It rides 11.2.0 against D13's default because it is the owner's ask for the invitation before 13 December, and 11.3.0 projects 12 to 18 December. If its critic has not held by 11.2.0's final, it rides the next minor. Today's fission facility is definition-absent (`GlassDock.vue:19`, `:812`), so the lane designs the motion fresh. | owner via the wedding desk, 2026-12-03 23:44; FROM-TRACKER sections 5 and 6 | specified, no lane: starts when dock-rail closes (both edit `GlassDock.vue`, `useDockState.ts` and the morph) |

**Moved to the next minor, named by its work (D13).** Each is new API or a new default. Each rides the first minor that has its lane closed when it cuts (by its work, the dock-redesign minor is the likeliest), and the sites are told.

| # | row | source | state |
| --- | --- | --- | --- |
| M-16 | `AvatarStack`, with LF-30's first half: it seats in a DockControl. `hassio-r14/PLACED.md:7` specifies it in full. | O-431 LF-55 | specified, no lane (B17); moved |
| M-17 | A floating Card's room corner. Its name is set by its design seat. | O-437 (1) | specified, no lane (B16); moved |
| M-18 | The Tooltip's collision padding as a prop (default 16). | scope row 1, row 130 | specified, no lane (B16); moved |
| M-19 | A screen-reader-only title prop on Sheet and Dialog, and the Close redesign. | O-341, row 131 | specified, no lane (B16); moved |
| M-20 | A scrim weight on the dialog family. | O-381 (a), row 133 | specified, no lane (B16); moved |
| M-21 | FourierField says when it cannot paint (an attribute and an event). | O-390 (c), row 134 | specified, no lane (B16); moved |
| M-22 | Dropped: the Dialog's corner rides the existing relay (row 136). | LF-10 | dropped |
| M-23 | The reserve attribute's dock-owned name (the old one stays until 12.0.0). | O-395, row 128 | specified, no lane (B16); moved |
| M-24 | Round 1's remainder rows. They ride 11.2.1 (section 1.3). | section 1.1 | moved |

Two rows booked as "11.2.0" before 2026-11-24 are not here: that number then named the dock-redesign minor, so O-375 L1 and L3 and O-388 (e) are listed with it at T-17.

**Hard gates (11.2.0).**
- Semver: additive only. Every new public name and every changed markup (M-6) is in the CHANGELOG; nothing is renamed.
- G-2: only compositor properties animate. The fold is outside this gate only if the owner names it in P5 (Q-4).
- G-3: counts read from `data-motion-count` where a wave sets one.
- G-4: each site's bound, with atlas's /sci read at mount first, and atlas's "no box moves" bound: atlas runs `npm run check:boxes` and its box-identity suites on the candidate (`BM/answers/atlas-2026-11-27.md` item 6; BM FINAL §4).
- G-5: nothing changes in one frame, with Reduce Motion off and on (the fold's widths under Q-5).
- The 11.1.2 gates above, re-read on the merged tree.
- atlas's three asks, each with a RED and GREEN witness in both engines.

**Sites that read the RC.**
- atlas first: DataTable, the Dialog's origin, the ports, the three asks, its /sci and phone routes, and its box-identity suites.
- value.js's four: the hover intent, the Slider box, and HandMark holding still (value.js mounts HandMark in three files).
- Home Assistant: its entry chunk.
- gaggle: its vendor build.

**Missing before it can be built.**
- B13, B14, B15 and B18.
- The owner's answers on P5 and P6 (Q-4, Q-5). The defaults ship otherwise.

### 1.3 11.2.1, the 11.1.2 remainder (a patch on 11.2.0)

The 51 rows of 1.1's remainder table, plus the surfaces and dock rows unread at 11.1.2's cut. Lanes: menus (B6), rings (B9), controls (B10), reduced (B11), demo (B12), and the surfaces and dock lanes' further rounds. Base: release/11.2.0's head while they build, then v11.2.0. It is cut from v11.2.0 and gets its own close.
- **Hard gates:** 11.1.2's gates; the patch rule.
- **Sites:** as 11.1.2's, plus atlas's box suites.
- **Missing:** a seat. Menus and rings get one this week; their close does not (section 3). Earliest tag about Dec 9 to 11.

### 1.4 11.3.0, the dock-redesign minor

| # | row | source | state |
| --- | --- | --- | --- |
| T-1 | W-I.8, the dock redesign on `bl/dock/wi8` (`254b3f501`, ninth pass). The tenth pass runs H1 to H10, then S M0 and S1 to S8, then M, reading every file line by line on the current tree. M0 merges the 15 files the dock-frames cure also changes, and the dock lane's (K5). | ORCH-LINES-9, RULINGS-9 | specified, no lane (B19) |
| T-2 | Rulings-10, and question 26 with the tenth pass's count. On code lines the release projects about 5,155 against 4,741, so 377 to 414 over; G-16's bound is 104,297 B. Keeping the 17 names to 12.0.0 (D11) keeps their lines too, and the count must say which side of the bound they sit on. | ORCH-LINES-9, RULINGS-9:725 | specified, no lane (B19) |
| T-3 | BM-1: the toggle's new face, and the theme's one crossfade. This includes O-353, O-333 and O-428 (4). | BM-1 | specified, no lane (B20) |
| T-4 | BM-2: the plate's strengths, with W-B.17's plate and O-376 (a)'s dock ink at 4.5:1 for text and 3:1 for glyphs. Rows 107 and 191 join it. | BM-2 | specified, no lane (B20) |
| T-5 | The seat values through `--dock-control-hover-bg` and `--dock-control-active-bg`. `.plate` itself moves in 12.0.0. | BM.md §8, RU-132 | specified, no lane (B19) |
| T-6 | O-430 items 3, 11 (a) and (c), and 12. | O-430 | specified, no lane (B19) |
| T-7 | The DM inputs: the cut cap on the box, two-axis growth, a pill strip in a dock, dwell linger, three states. `run` and `hoverIntent` (11.2.0) are kept. | CLASSIFY | specified, no lane (B19) |
| T-8 | MB-21: a dock in the flow keeps one box (a hard cell, atlas's films as its witness). | O-440, ORCH-LINES-9 line 8 | specified, no lane (B19) |
| T-9 | O-383 (2) and (4), and the snap. | O-383 | specified, no lane (B19) |
| T-10 | The control under the pointer stays put, and the dock has one cross extent in both postures. | O-386 | specified, no lane (B19) |
| T-11 | The stage-dock composition, `keepOpen` on DropdownMenu, fold on release, and a priority-overflow seat. | O-387 | specified, no lane (B19) |
| T-12 | GL-9: overflowing seats fold into a menu (question 27, default no). | O-429, RU-159 | specified, no lane |
| T-13 | The owner's dock words: motion (O-407), padding and glyphs (O-409), contextual controls (O-411). Row 199 joins it. | O-407, O-409, O-411 | specified, no lane (B19) |
| T-14 | A vertical rail of only persistent seats can be opened by a tap. | O-376 (b) | specified, no lane (B19) |
| T-15 | The size gate and the split of the dock's measuring code. | O-384 | specified, no lane (B19) |
| T-16 | Moved to 11.4.0 (F-16): the carousel's near snap predates the renumbering (K4). | carousel ROOT §4 | moved |
| T-17 | Rows booked as "11.2.0" before 2026-11-24: Home Assistant's LF-14, LF-21, LF-29 and LF-33 (O-412); atlas's G8, G9 and G12 and the study's G2, G3, G4 and G14 (O-413/414); O-375 L1 and L3; O-388 (e); O-382 (b) with W-B.19; W-B.16's TextMark. | `hassio-r13/PLACED.md`, `triage-1119/PLACED.md`, INBOUND | specified, no lane (D10) |
| T-18 | O-330's frames for W-I.8, (a) to (d). | O-330 | specified, no lane (B19) |
| T-19 | W-R.1's paint half of O-221, booked "11.2.0" under the old numbering. | `waves/INDEX.md:28` | specified, no lane (D10) |

**The 17 deletions leave this release (D11, K3).** RULINGS-9:790 deletes `useDockSearch` and the `#search` slot "in the dock release", RULINGS-9:864 deletes `DockBackgroundToggle`, and OWNER-READ question 12 counts 17 names deleted. Both are exports of `src/components/dock/index.ts` on v11.1.1 (`:36`, `:105`). A removed name is a major's (BM.md §2), so the default keeps all 17 untouched and with no new code until 12.0.0 (Z-15), as BM-9 keeps `:draggable`. The step-10 messages that say "deleted in the dock release" change to "deleted in 12.0.0". RU-171's "fewer than 80 public names" is then read at 12.0.0. The other choice is to number the dock release 12.0.0, which renumbers BM's parts minor to 12.1.0 and BM's removals to 13.0.0.

**Hard gates (11.3.0)** (ORCH-LINES-9; BM-1 and BM-2; BM FINAL §3 and §4):
- 11.1.2 published and merged; BM-0 judged and landed (B26).
- BM-1 and BM-2 ship in the same release.
- G-16 within 104,297 B, and the code-line bound, or the owner's answer to question 26.
- G-2, G-3 and G-5 in both modes; G-4's reading on the candidate, with atlas's "no box moves" bound.
- FINAL §3's crossfade readings for BM-1: intermediate frames of the ground and body text in each direction, `disable-transitions` on and off, Reduce Motion; a system flip in auto mode, an `isDark` write and a second tap at 100 ms that turns it round; the colour transition where `startViewTransition` is absent; `onFlipSettled` on the transition's finish.
- daraksha's occasion-mode spec, `e2e/veil-webkit.spec.ts`, run by daraksha on the candidate at 390, 430 and 1440, dark and light (FINAL §4, BM.md §10). Until it passes no glass part is called safe in that mode.
- No public name removed (D11).
- The owner's look in Safari, and an iPhone finger on a seat.
- daraksha's budget; every site grepped for every changed name and attribute.

**Sites that read the RC.** Every docking site: value.js's four, atlas, Home Assistant, gaggle and speedtest's strip; daraksha's budget and its occasion spec.

**Missing before it can be built.** The tenth pass and rulings-10; question 26; BM-0 (B26); BM-1's and BM-2's lane; W-B.17's plate; 11.1.2 merged.

### 1.5 11.4.0, BM's parts minor

| # | row | source | state |
| --- | --- | --- | --- |
| F-1 | BM-3: springs on curves Safari's compositor takes. Step 1 is the tokens, step 2 the settle player (it waits on keyframes.js's sampler), step 3 the reduced-motion rule. It rewrites the `--ease-cartoon-punch` readers that 11.1.2's row 52 repoints, so it builds on that, and on row 34's generator. | BM-3 | specified, no lane (B23 for steps 1 and 3) |
| F-2 | BM-4: the one selection mark. It lands with BM-3 step 2. | BM-4 | specified, no lane |
| F-3 | BM-5: the slider while held, with its finger target and the thumbless default (GL-15, O-426, MB-119's thumbless half, CLASSIFY's idle range, O-406). It builds on 11.1.2's LF-57 (row 149) and 11.2.0's 44 px box (M-15). | BM-5 | specified, no lane |
| F-4 | BM-6: presentations (the veil and presence), with O-410's menus opening from their trigger. Row 70 joins it. | BM-6 | specified, no lane |
| F-5 | BM-7: the rim's window, on W-I.8's rim. | BM-7 | specified, no lane |
| F-6 | BM-13: FourierField on `@mkbabb/fourier` 0.2.0 (`689fa22b9`). | BM-13 | specified, no lane (B21) |
| F-7 | BM-14: the discrete slider. Design first; it is shown to the owner before code. | BM-14 | unspecified (B22) |
| F-8 | BM-15: the Blob's body. Design first, after row 121's reading; shown before code. | BM-15 | unspecified (B22) |
| F-9 | BM-5's spectrum thin line, shown before building. | BM FINAL §6 | unspecified |
| F-10 | W-B.18's slider removals (internal only), and R-9's step (O-331). | W-B.18, BM-R1 | specified, no lane |
| F-11 | MB-44: a SegmentedTabs that does not fit becomes a select on a phone. | O-440 | specified, no lane |
| F-12 | O-339a: the Slider's fill takes the accent by default. | scope ruling 2026-11-19 | specified, no lane |
| F-13 | The carousel's reduced press dip, 100 ms out and 100 ms in. | BM.md §8, carousel §13 | specified, no lane |
| F-14 | BM-R1, the candidate. | BM-R1 | specified, no lane |
| F-15 | Rows booked as "11.3.0" before 2026-11-24 (the minor after the dock redesign): Home Assistant's LF-15, LF-16's feature part, LF-18, LF-19, LF-20, LF-22, LF-23 and LF-24, LF-27, LF-28 (an owner question), LF-30's second half, LF-31, LF-35, LF-36, LF-37; atlas's G3, G6, G10 (paper, an owner question), G11, G14, G15; the study's G1 (now BM-5), G6, G7, G8, G9, G10, G17 (a). Each rides the minor it ships in, named by its work. | O-412, O-431, O-413/414 | specified, no lane (D10) |
| F-16 | The carousel's `moving` signal for heavy live members (`near-snap.patch`, +30 B), on `CarouselContext` and each slide's slot. New API. | carousel ROOT §4, K4 | specified, no lane (D10) |
| F-17 | The carousel commits the slide the finger lifts over (law 3): `scrollsnapchanging` or the nearest member read at `touchend`, a midpoint crossing for a wheel or a flick. Not prototyped. | carousel ROOT §1.2, K4 | specified, no lane (D10) |
| F-18 | The one-pass autoplay with a pause control (CR-06), from atlas's `9235d026c` after review against CR-06's clauses. atlas withdrew its own need (GL-2, O-441), so it is built only if a site asks. | carousel ROOT §7, K4 | specified, no lane (D10) |

**Hard gates (11.4.0)** (BM-R1, BM FINAL §3 and §4): BM-0 judged and landed (B26); G-1: the spring tokens are single cubic-beziers; G-2, G-3 and G-5 in both modes on the candidate; G-4 on every site's built entry, with atlas's box bound; daraksha's occasion-mode spec on the candidate; W-B.18's removals internal only.

**Sites that read the RC.** value.js's four (sliders, the fourier field, colour's Blob); keyframes, for the sampler; atlas and Home Assistant; daraksha's occasion spec.

**Missing before it can be built.** 11.3.0 published; keyframes.js's sampler export (a keyframes minor after its site lanes) for BM-3 step 2 and BM-4; BM-14's and BM-15's designs, converged and shown; drivers for each wave; BM-0 (B26).

### 1.6 12.0.0

| # | row | source | state |
| --- | --- | --- | --- |
| Z-1 | BM-8, the capsule window, built inside BM-11. | BM-8 | specified, no lane |
| Z-2 | BM-9, the removals, each with its census and MIGRATION row. The Slider's `loupe` prop joins its list if W-B.18's "Deleted" list names it (row 223). | BM-9 | specified, no lane (B24 reads the census) |
| Z-3 | BM-10: sheets as native scroll, with MB-13's detents. | BM-10 | specified, no lane |
| Z-4 | BM-11: the fold, on the capsule window. | BM-11 | specified, no lane |
| Z-5 | BM-12: the goo. G-6 comes first; if it fails, no goo ships. | BM-12 | specified, no lane |
| Z-6 | BM-R2, the candidate. | BM-R2 | specified, no lane |
| Z-7 | W-R.1, restraint: OQ-1 to OQ-14; the disclosure engine replaced (§2.7); the press spring deleted (O-323, W-B.17 R-11). | W-R.1 | specified, no lane |
| Z-8 | W-G.7: CSS per subpath (stylesheet paths move). | W-G.7 | specified, no lane |
| Z-9 | W-J.1, the tile (its design D4 has converged). | W-J.1 | specified, no lane |
| Z-10 | `--focus-ring-shadow`, `--dock-ring` and `--shadow-focus-ring` are deleted. | scope row 5 | specified, no lane |
| Z-11 | HandMark is removed (W-B.16). TextMark is additive and rides an earlier minor. | W-B.16 | specified, no lane |
| Z-12 | W-I.8's 12.0.0 row: the `beside` slot (R-6), and `.plate` moves. | W-I.8, BM.md §8 | specified, no lane |
| Z-13 | The low-blur register (O-260; W-R.1 OQ-2). | CLASSIFY, W-R.1 | specified, no lane |
| Z-14 | The old `[data-reserve]` name is removed, if row 128's proposal is taken. | row 128 | specified, no lane |
| Z-15 | The dock release's 17 deletions: `useDockSearch` and its types, the `#search` slot, `DockBackgroundToggle`, and the rest of OWNER-READ question 12's list, each with its census and MIGRATION row (D11). | RULINGS-9:790, :864; OWNER-READ q12 | specified, no lane |
| Z-16 | `--ease-cartoon-punch` leaves (BM-9), after BM-3 reads it nowhere. | BM-9, row 222 | specified, no lane |
| Z-17 | W-J.2, the engagement register, inside W-R.1 §2.3. | `waves/INDEX.md:101` | specified, no lane |

`data-morphing` stays public through 12.0.0 (atlas's answer, ORCH-LINES-9 line 7).

**Hard gates (12.0.0)** (BM-R2): G-6 (the dock samples nothing; BM-12 ships only if it holds); G-7; G-1, G-2, G-3 and G-5 on the candidate; G-4 on every site's built entry; each removal's census at every site's newest ref, and its MIGRATION row; W-R.1's budget gates.

**Sites that read the RC.** Every site: value.js's four, atlas, Home Assistant, gaggle, dns-analysis, slides and speedtest.

**Missing before it can be built.** 11.4.0 published; W-R.1's §1 budget design pass; OQ-1 to OQ-14 (OQ-2 does not hold the tag); BM-9's census; drivers.

### 1.7 After 12.0.0

The blob run (W-G.1, W-B.9, W-G.5, W-G.5b) is 13.0.0, on a branch cut after v12.0.0 merges (PLAN.md:415-416). It is past the owner's list and not planned here.

---

## 2. Dependencies

### 2.1 Between releases

| later | needs | evidence |
| --- | --- | --- |
| 11.2.0 | Its branch is cut from release/11.1.2 when B13 lands and takes every 11.1.2 landing by a forward merge; master is merged in after v11.1.2 merges (D12). It carries `5269259a0`'s ci.yml trigger from the start. | D12; scope "The order of minors" |
| 11.2.0 | 11.1.2's phone cure, dock-frames' clock helper, repin-leave's `leave-finished`, atlas's rows, ports' `2d263a48c`, and the slider lane's rows 149 and 152 (M-15's base). | atlas-minor ROOT §7; dock-frames r3 brief; scope's overflow call 3 |
| 11.2.1 | v11.2.0. | D1 |
| 11.3.0 | 11.1.2 published and merged before the tag; BM-0 landed. | ORCH-LINES-9; BM.md §5 |
| 11.3.0 | Keeps 11.2.0's `run` and `hoverIntent`. | CLASSIFY "DM keeps or renames" |
| 11.3.0 | The dock lane's edits to `dockMorphMeasure.ts` meet wi8's deletion of the file (keep the deletion); M0 merges the 15 files wi8 and the dock-frames cure share. | scope O-418 "Merge"; K5 (d) |
| 11.4.0 | 11.3.0 shipped (BM-R1); BM-0 landed. | BM-R1, BM.md §2, §5 |
| 11.4.0 | 11.1.2's generator cure (row 34) and row 52's token cap for BM-3. | BM-3 "depends on"; BM.md §9 |
| 11.4.0 | 11.1.2's LF-57 (row 149, the slider lane) and 11.2.0's coarse box (M-15) for BM-5. | BM-5 |
| 11.4.0 | 11.1.2's GL-11, GL-12, phone cure and LF-56, and 11.2.0's GL-10, for BM-6. | BM-6 |
| 11.4.0 | W-I.8's rim (11.3.0) for BM-7. | BM-7 |
| 11.4.0 | 11.1.2's Blob reading (row 121) for BM-15. | BM-15 |
| 11.4.0 | keyframes.js's sampler for BM-3 step 2 and BM-4. | BM-3, BM-4 |
| 12.0.0 | 11.4.0 shipped. | BM-R2 |
| 12.0.0 | BM-9 after BM-3, BM-4, BM-6 and BM-13. | BM-9 |
| 12.0.0 | BM-10 on the phone cure, the scrim, GL-11 and GL-13. | BM-10 |
| 12.0.0 | BM-11 on W-I.8 and BM-3 step 2; BM-12 on BM-11, W-I.8's `beside` slot and W-R.1's zero rung. | BM-11, BM-12 |

### 2.2 Between lanes: shared files

From the `+++ b/src/` lines of each patch as it stands at 00:55: the phone cure (`audit/phone-scroll/cure.patch`, with the scrim), `detents.patch`, the carousel cure and `near-snap.patch`, `design/dock-frames/cure-11.1.2.patch`, `design/specular/cure.patch`, `design/repin-ink/cure.patch` (00:31), `design/atlas-minor/cure.patch`, the commits on release/11.1.2, and O-372's commits on `inbound/atlas-fixes-on-11.1.0`. Repin-leave has no patch yet, and the lanes to write are entered from their briefs, marked "(brief)". "(r3 brief)" marks dock-frames' third-round brief, whose M2 ruling moves every reader of a spring's clock for something that is not that spring onto a fixed length.

| file under `src/` | lanes |
| --- | --- |
| `styles/utilities/btn.css`, the `transition-disclosure` block | specular (`@@ -64`), repin-ink (`@@ -79,14`), `14739bca9` (`@@ -66,21`), dock-frames (r3 brief: the chevron's clock to a fixed length); later B23 (BM-3) rewrites the punch readers |
| `components/select/SelectTrigger.vue` | repin-ink (`ChevronDown` to `DisclosureChevron`, keyed on its Select root's `open`), `ef3f0ff3d` (the rotate rescoped to the trigger), `c50bbb47a`, `14739bca9`; menus (brief, 11.2.1) |
| `components/dock/DockTrigger.vue` | specular (`@@ -91`, `-108`, `-119`), repin-ink (`@@ -100`); dock (brief: Enter and Space, the coarse floor) |
| `components/dock/DockControl.vue`, `dock/styles/controls.css` | specular; dock (brief: rows 91, 100, 195) |
| `components/configurator/ConfiguratorLayer.vue` | overflow (landed), repin-ink (the layer's fade), `14739bca9` |
| `components/_shared/disclosure/disclosure.css` | repin-ink (`@@ -172`), `0232e664b`; surfaces (brief: MB-16) |
| `styles/utilities/a11y-overrides.css` | repin-ink; reduced (brief, 11.2.1); B23 (BM-3 step 3) |
| `components/slider/styles.css`, `Slider.vue` | specular, `b4a9086be` (Slider.vue), dock-frames (r3 brief: the grasp and slider fades), slider (brief), rings (brief, 11.2.1: O-225 at `:237`, `:292`), 11.2.0 asks (brief: the 44 px box) |
| `styles/tokens/sizing.css` | specular; 11.2.0 asks (brief) |
| `components/sheet/styles.css` | atlas rows and overflow (landed), phone, `adab94c91`, repin-leave (brief: the halo), surfaces (brief) |
| `components/sheet/SheetContent.vue` | atlas rows (landed), phone (scrim, the compositor slide), `detents.patch` (held), repin-leave (brief), surfaces (brief) |
| `components/sheet/motion.ts` | phone (the scrim function, row 220) |
| `components/sheet/detents/use.ts` | phone (round 5's slide), atlas minor (the cap), `detents.patch` (held), `910154b7c`, `d7ad3de21`, surfaces (brief: rows 167, 203) |
| `components/dialog/DialogContent.vue` | atlas rows (landed), phone, atlas minor, repin-leave (brief), surfaces (brief: Close, the corner relay) |
| `components/dialog/ModalOverlay.vue`, dialog styles | atlas rows and overflow (landed), dock-frames (r3 brief: the rebuff flash), surfaces (brief: row 170) |
| `styles/glass/reveal.css` and the overlay sheets | dock-frames (r3 brief: the overlay's fade and blur onto fixed lengths); later BM-6 |
| `composables/motion/spring/exitClock.ts` | phone, atlas minor, dock-frames (r3 brief: the shared cap), repin-leave (brief: `leave-finished`) |
| `composables/motion/spring/useSpringMount.ts`, `useSpring.ts` | atlas minor, dock-frames (r3 brief), surfaces (brief: row 182) |
| `components/select/SelectContent.vue` | atlas rows (landed), phone, repin-leave (brief); menus (brief, 11.2.1) |
| `components/menu/DropdownMenu.vue`, `DropdownMenuContent.vue` | phone; menus (brief, 11.2.1: rows 102, 111, 184) |
| `components/popover/PopoverContent.vue` | phone, dock-frames, repin-leave (brief) |
| `components/tooltip/TooltipContent.vue` | dock-frames, repin-ink (brief: the entrance); menus (brief: G2) |
| `components/dock/styles/run.css` | overflow (landed), dock-frames, `a78517012`; dock (brief) |
| `components/dock/composables/dockMorphMeasure.ts` | overflow (landed), dock-frames, dock (brief: O-418, G-08); wi8 deletes it |
| `components/dock/composables/useDockState.ts`, `GlassDock.vue` | dock-frames; dock (brief: rows 168, 217, 93); 11.2.0 ports (brief: `hoverIntent`, `run`) and asks (brief: M-13); wi8 |
| `components/dock/styles/crossfade.css` | dock-frames; dock (brief: row 35's room) |
| `styles/glass/material.css`, `glass-capsule.css`, `control-surfaces.css` | specular, `5faa23e80` (`glass-capsule.css`); surfaces (brief: row 181) |
| `styles/glass/liquid-enter.css`, `styles/tokens/scheme-motion.css` | `14739bca9`; later B23 |
| `components/toggle-group/styles.css` | overflow (landed), `14739bca9`; controls (brief, 11.2.1: O-322) |
| `components/pager-dots/PagerDots.vue` | `5faa23e80`, `3c24e5b4c`; ports (brief: row 176); 11.2.0 ports (brief: M-25) |
| `composables/motion/morph/useSelectionIndicator.ts` | `ec0898700` |
| `components/data-table/styles.css` | atlas rows (landed), atlas minor (hunk 4, DESIGN §7) |
| `components/carousel/*`, `deck/composables/useDeckSnap.ts` | carousel; `near-snap.patch` (11.4.0) stacks on the cure |
| the 15 files `bl/dock/wi8` (from merge base `aeb6f3ee7`) shares with dock-frames: `_shared/overlay/participation.ts`, `dock/GlassDock.vue`, `dock/composables/{dockContext, dockMorphMeasure, useDockMorph, useDockRun, useDockState}.ts`, `dock/styles/{crossfade, density, index, layers, morph, run, shape, shell}.css` | dock-frames, wi8 (11.3.0's M0); dock (brief) on several |

**One halo, one owner (K5 (e)).** Row 28 (repin-leave) builds the graded halo at the plate's painted opacity; row 78 (surfaces) only gives `sheet-animate`'s out leg its fill and frost and takes the halo as landed.

### 2.3 Stack order and waits

**Landing order** (section 6.1 has the steps). A lane lands when its critic closes it, after `git apply --check` on the head; a lane that lands after another it shares a file with rebases onto it in its next round, and each brief counts that round (6 to 12 h).

| lane | base when it starts | waits for (landed before it starts) | lands later into its base (one rebase round, counted) |
| --- | --- | --- | --- |
| B2 carousel r9 | v11.1.1, proved over the branch head | — | — |
| B7 Blob | the branch head (with the carousel) | — | dock-frames' Aurora change (row 33) lands Nov 30 08:00: round 2 proves the patch beside it |
| B26 BM-0's judge | precepts `bm/precepts-wip` at `d58c980`, with `fold-part3b-precepts.patch` applied | — | — |
| B3 ports | the head with repin-ink, specular, dock-frames, phone and repin-leave landed (Nov 30 08:00) | all five | — |
| B25 slider | the head as B3's | specular, dock-frames | ports' `b4a9086be` (about Nov 30 20:00) |
| B4 surfaces | the head as B3's | phone, repin-leave, dock-frames, specular | ports' `adab94c91`, `910154b7c`, `d7ad3de21` (about Nov 30 20:00) |
| B5 dock | the head as B3's | dock-frames, specular, repin-ink | ports' `a78517012`, `30f28f478`, `5faa23e80` (Dec 1) |
| B13 atlas minor r5 | the head as B3's | phone, dock-frames, repin-leave | ports' `910154b7c`, `d7ad3de21` (round 6) |
| B14 M1 ports | release/11.2.0 with B13's patch (Dec 1 08:00) | B13; ports' `2d263a48c` (the early five) | B5's GlassDock rows at the cut (Dec 2 08:00) |
| B15 asks | release/11.2.0's head (Dec 1 10:00) | B13 | B25 (Dec 2 02:00, for M-15) and B5 (Dec 2 08:00, for M-13); M-13 and M-14 build first |
| B6 menus (11.2.1) | release/11.2.0's head (Dec 2 02:00) | phone, repin-leave, repin-ink, ports, dock-frames | — |
| B10 controls (11.2.1) | release/11.2.0's head (Dec 2 02:00) | slider (its Slider rows moved there) | — |
| B9 rings (11.2.1) | release/11.2.0's head (Dec 3 14:00) | ports, slider, specular, menus' Tooltip rows | controls' Button press commit (`button/styles.css`), if it lands after |
| B11 reduced (11.2.1) | release/11.2.0's head | repin-ink | — |
| B21 BM-13 | master | — (FourierField's files are in no 11.1.2 or 11.2.0 lane) | master after 11.1.2's merge |
| B23 BM-3 steps 1 and 3 | master after 11.1.2's merge | BM-0 (B26), row 52, row 34, dock-frames' M2 lengths | — |

**The early five.** B3 lands `b4a9086be`, `910154b7c`, `adab94c91`, `d7ad3de21` and `2d263a48c` first, each as its own commit with its witness, because the slider, surfaces, atlas-minor and M1-ports lanes stack on them. The other nine follow in O-372's order.

**Three rewrites B3 must make (K5 (a)).** By the landing order, repin-ink, specular and dock-frames land before ports, so:
- `ef3f0ff3d` is rewritten over `DisclosureChevron`: the rotation keys on the chevron's own `data-turned`, which repin-ink sets from the trigger's own Select root, and no `in-data-[state=open]` variant is left on it. The witness stays O-372's: a closed Select inside an open Popover and an open Sheet keeps its chevron down.
- `14739bca9`'s `btn.css` hunk is rewritten over specular's `@@ -64`, repin-ink's `@@ -79` and dock-frames' fixed length on the chevron's clock; its `ConfiguratorLayer.vue` hunk over repin-ink's layer fade and overflow's floor.
- `c50bbb47a` is rewritten over repin-ink's `SelectTrigger.vue`.

**Other waits.**
- The phone patch goes before repin-leave, surfaces, the atlas minor and menus: they share SelectContent, PopoverContent, DialogContent, SheetContent, `sheet/styles.css` and `exitClock.ts`.
- dock-frames' clock helper goes before repin-leave's `leave-finished` timing, the atlas minor's round 5 (its detent cap moves onto it) and surfaces' row 182.
- O-425's Select row (106) waits for the phone and repin-leave patches (scope); it is in 11.2.1.
- The atlas minor over atlas rows: every hunk applies except `data-table/styles.css` hunk 4, which round 5 rebuilds on the head.

---

## 3. The week's schedule

### 3.1 Inputs, from this tranche's records

- **Seats.** Six across every live run. A lane driver holds one seat at a time.
- **A round.** A build or critic seat takes 3 to 9 h, so a round takes 6 to 18 h. The carousel's rounds 5 to 7 took 6 to 8 h each on 11-28; with lock waits and reboots this plan uses 12 h as the median.
- **A lane.** Lanes that closed took 4 rounds (atlas rows) and 7 (overflow, v12); the carousel has run 8 and the phone 6. A new lane is planned at 3 rounds and a rebase round (about 42 h), a lane of 25 to 33 rows at 4 rounds (48 h).
- **A close.** The records refute round 1's 36 h:

  | close | critique files on the tag | first and last close commit | span |
  | --- | --- | --- | --- |
  | 11.0.1 | 4 | 11-11 19:48 to 11-12 06:30 | 11 h |
  | 11.0.2 | 6 | 11-12 08:23 to 11-15 06:36 | 70 h |
  | 11.1.0 | 11 | 11-09 12:36 to 11-15 19:13 | 151 h |
  | 11.1.1 | 17 (with a third close) | 11-15 21:29 to 11-28 14:01 | 305 h, two weekly-limit stops inside |

  11.1.2 brings about 15 lane patches over 151 rows, so this plan uses 11.0.2's 70 h as the median, two seats (a critic and a fix seat), 140 seat-hours, and 11.1.0's 151 h as the high. 11.2.0, atlas-only, brings three lanes and is planned at 70 h too.
- **The kernel zone.** After the 23:40 reboot it read 3.02M at 00:33 and 3.42M at 00:55, about 1.1M an hour. On 11-28 it grew 10.8M from 09:25 to 21:56 (0.87M an hour); from 11-24 12:00 to 11-27 18:00 it stayed under 0.32M. The log is not linear. At 0.9 to 1.1M an hour the 16M refusal comes 11 to 14 h after a reboot under full load: the first about Nov 29 12:00 to 15:00, and about 9 to 12 in the week. Each reboot stops every seat for about an hour (resume by run id). The two refusals at night on record waited 2.4 h and 6.4 h for the owner.
- **The WebKit lock** (one Playwright WebKit run machine-wide, shared with other sessions). Between 00:00 and 00:56 the guard log shows 15 WebKit runs, about 11 of them glass's, each 1 to 4 min; the lock was held about 25 of those 56 minutes. A round's WebKit cells are about 8 to 20 such runs, so 0.5 to 1.5 lock-hours. At this share the lock has room for more than the six seats' 12 rounds a day: it costs waits of minutes to tens of minutes per round, not rounds. It costs rounds when a long batch holds it: carousel critic 7's run waited 17 min behind about eight runs and was stopped unrun at the zone limit (`critique-r3.md`, round 7). A release battery's test:browser WebKit project holds the lock for its whole run, so the two closes read their batteries at different hours.
- **The heavy-run cap.** The guard admits five heavy runs and six browser runs machine-wide (BM.md §5), shared with atlas's, gaggle's, Home Assistant's and value.js's sessions. A glass seat's build or browser run waits for a slot; the 12 h round includes it.
- **The weekly usage limit.** It stopped every seat on 11-20 at 13:01 for 26 h, and again on 11-28 (redeployed at 11:05; the window "resets 2026-12-03 19:00", `62e8f81bd`). A third stop before Dec 3 19:00 would hold every seat to the reset. One 26 h stop costs 156 seat-hours and moves every later date by 26 h.

### 3.2 Supply

| item | seat-hours |
| --- | --- |
| 6 seats × 168 h (Nov 29 00:00 to Dec 6 00:00) | 1,008 |
| 9 to 12 reboots, about 1 h × 6 seats each | −54 to −72 |
| **available, reboots only** | **936 to 954** |
| two night refusals, each waiting about 5 h × 6 seats | −60 |
| **available, with two night waits** | **876 to 894** |
| a third weekly-limit stop, 26 h × 6 seats | −156 |
| **available, with a weekly-limit stop too** | **720 to 738** |

### 3.3 Demand (the seat plan's median; each seat sums to 168 h)

| group | lanes (seat-hours) | total |
| --- | --- | --- |
| 11.1.2, running lanes and specular | carousel 22, phone 32, repin-leave 32, repin-ink 24, dock-frames 32, specular 25 | 167 |
| 11.1.2, lanes to write | Blob 36, ports 42, slider 42, surfaces 48, dock 48 | 216 |
| 11.1.2 close | two seats × 70 h | 140 |
| **11.1.2 total** | | **523** |
| 11.2.0 lanes | atlas minor r5 and r6 24, M1 ports 36, asks 42 | 102 |
| 11.2.0 close | 68 + 76 (its first critic starts before the last lane lands) | 144 |
| **11.2.0 total** | | **246** |
| 11.2.1 lanes inside the week (no close) | menus 36, rings 36, controls 48, reduced 22, demo 12 | 154 |
| later releases' gating work | BM-0's judge 6, BM-13 36, the 12.0.0 census 6, the BM-14 and BM-15 designs 18 (of 66), BM-3 steps 6 (of 36) | 72 |
| this train | | 5 |
| idle while a lane's base lands, and slack | | 8 |
| **sum** | | **1,008** |

11.1.2, 11.2.0 and this train need 774 seat-hours. That fits under 876 to 954, leaving 102 to 180 for the remainder lanes and the gating work, which take what is left (226 here). With a third weekly-limit stop (720 to 738) they need 36 to 54 more than the week has, and the remainder lanes and gating work give way first. At 11.1.0's close pace (151 h a close, two seats) the two releases need 1,098, more than any line of the supply.

### 3.4 Seat plan (median times, before reboots)

Each reboot moves every later time on every seat by about an hour, about 9 h by Dec 5; a night refusal moves it by its wait, and a weekly-limit stop by 26 h.

| seat | Nov 29 | Nov 30 | Dec 1 | Dec 2 | Dec 3 | Dec 4 | Dec 5 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | carousel critic-8 → 10:00; B2 round 9 10:00 → 22:00; **Blob** 22:00 → Dec 1 10:00 | Blob | Blob closes 10:00; **11.2.0 asks** 10:00 → Dec 3 04:00 | asks | asks close 04:00; **11.2.0 close, fix seat** 04:00 → Dec 6 00:00 | 11.2.0 close | 11.2.0 close |
| S2 | phone build-5 → 08:00, critic-5 → 16:00, build-6 → 24:00 | critic-6 → 08:00; **atlas minor r5, r6** 08:00 → Dec 1 08:00 | atlas minor lands 08:00 (release/11.2.0 cut); **M1 ports** 08:00 → Dec 2 20:00 | M1 ports; **11.2.0 close, critic** from 20:00 | 11.2.0 close | 11.2.0 close | 11.2.0 close; merged-tree read after v11.1.2 merges |
| S3 | repin-leave build-1 → 08:00, critic-1 → 16:00, build-2 → 24:00 | critic-2 → 08:00; **surfaces** 08:00 → Dec 2 08:00 | surfaces | surfaces lands its clean rows 08:00; **11.1.2 close, fix seat** 08:00 → Dec 5 06:00 | 11.1.2 close | 11.1.2 close | tag v11.1.2 about 06:00; demo 06:00 → 18:00; BM-3 steps 18:00 → |
| S4 | repin-ink build-1, critic-1, build-2, critic-2 → 24:00 | **BM-0's judge** 00:00 → 06:00; idle 2; **slider** 08:00 → Dec 2 02:00 | slider | slider lands 02:00; **menus** (11.2.1) 02:00 → Dec 3 14:00 | menus; **rings** (11.2.1) 14:00 → Dec 5 02:00 | rings | reduced (11.2.1) 02:00 → Dec 6 00:00 |
| S5 | dock-frames build-3 → 08:00, critic-3 → 16:00, build-4 → 24:00 | critic-4 → 08:00; **dock** 08:00 → Dec 2 08:00 | dock | dock lands its clean rows 08:00; **11.1.2 close, critic** 08:00 → Dec 5 06:00 | 11.1.2 close | 11.1.2 close | BM-14 and BM-15 designs 06:00 → |
| S6 | train → 05:00; **specular** resumes 05:00 → Nov 30 06:00 | idle 2; **ports** 08:00 → Dec 2 02:00 (the early five land about 20:00) | ports | ports closes 02:00; **controls** (11.2.1) 02:00 → Dec 4 02:00 | controls | **BM-13** 02:00 → Dec 5 14:00 | census 14:00 → 20:00; slack 4 |

Seat sums: S1 10 + 12 + 36 + 42 + 68; S2 32 + 24 + 36 + 76; S3 32 + 48 + 70 + 12 + 6; S4 24 + 6 + 2 + 42 + 36 + 36 + 22; S5 32 + 48 + 70 + 18; S6 5 + 25 + 2 + 42 + 48 + 36 + 6 + 4. Each is 168. The dock tenth pass (B19) gets no seat this week: its base is master after 11.1.2 merges (Dec 5), and every earlier seat is on 11.1.2 or 11.2.0.

### 3.5 Critical path, day by day

The path is: the six running lanes → the 11.1.2 lanes that stack on them → 11.1.2's close → 11.2.0's merged-tree read. 11.2.0's own lanes run beside it and are shorter.

- **Sun Nov 29.**
  - The train frees its seat about 05:00, and specular resumes by id.
  - The carousel's critic-8 reads about 10:00. The orchestrator rules B-2 (D2) and launches round 9 (B2); it closes about 22:00 and lands. If critic-8 reads clean, the Blob lane takes the seat at 10:00 instead.
  - The orchestrator writes B3, B4, B5, B7, B13, B25 and B26 today, and B14 and B15 by Nov 30 evening.
  - The first zone refusal comes about 12:00 to 15:00. Reboot, resume each run by id.
  - The Blob lane starts about 22:00.
- **Mon Nov 30.**
  - repin-ink lands about 00:00. BM-0's judge runs 00:00 to 06:00 in its seat (B26), and the orchestrator lands the precepts if it reads clean.
  - Specular lands about 06:00; dock-frames, the phone cure and repin-leave land about 08:00, in that order (the shared clock helper first).
  - The RC tarball with the two repin lanes goes to value.js about 09:00 (`npm pack` on the branch, through the guard).
  - Ports, slider, surfaces, dock and the atlas minor's round 5 start about 08:00.
  - Ports' early five land about 20:00; the slider, surfaces and atlas-minor lanes take them in their next round.
- **Tue Dec 1.**
  - The atlas minor closes about 08:00. release/11.2.0 is cut from release/11.1.2 and the patch lands there (D12). M1 ports start.
  - The Blob lane closes about 10:00 and lands. The asks start (M-13 and M-14 first).
- **Wed Dec 2.**
  - Ports and the slider close about 02:00 and land; menus and controls (11.2.1) start.
  - **The 11.1.2 cut is 08:00.** Surfaces and dock land the rows their critic has read clean; the rest ride 11.2.1. The 11.1.2 close starts on the stacked branch.
  - M1 ports close about 20:00; the 11.2.0 close's first critic reads the stack of the atlas minor and the ports.
- **Thu Dec 3.**
  - The asks close about 04:00: **the 11.2.0 cut.** Its close takes them.
  - The 11.1.2 close's integration critics continue (about the second and third). The weekly-limit window resets at 19:00.
- **Fri Dec 4.**
  - The 11.1.2 candidate goes on a preview URL for the owner's iPhone gate by about 06:00 (D9).
  - BM-13 starts.
- **Sat Dec 5.**
  - release.sh's battery, then the tag v11.1.2 about 06:00, release.yml with provenance (latest), the demo deploy, the notes, the merge to master, and the worktree removed (section 6). With 9 reboots of about an hour, about 15:00.
  - Master is merged into release/11.2.0; its last critic reads the merged tree; release.sh's battery.
- **Sun Dec 6 (past the week).** The tag v11.2.0 about 02:00, about 11:00 with the reboots; release.yml, the deploy, the notes, the merge, and the worktree removed.

### 3.6 What fits

- **At the median, one of the five releases publishes inside the week, and a second the day after.** 11.1.2 publishes Dec 5 about 15:00, three days before its Dec 8 date. 11.2.0 publishes Dec 6 about 11:00, two days before atlas's Dec 8 build.
- **11.1.2 carries about 120 of its 151 rows** at the cut: every running, closed and driver-written row, ports, slider and Blob in full, and about 12 to 15 rows each of surfaces and dock. About 80 rows ride 11.2.1 (the 51 of the remainder table and about 30 of surfaces' and dock's).
- **The risks, in dates:**
  - two night refusals (about 10 h): 11.1.2 Dec 6 01:00, 11.2.0 Dec 6 21:00;
  - a weekly-limit stop as well (26 h): 11.1.2 Dec 7 03:00, 11.2.0 Dec 7 23:00, which leaves atlas no margin;
  - 11.1.0's close pace (151 h): 11.1.2 Dec 8 23:00, past its date, and 11.2.0 Dec 9, past atlas's build. Only D1-B below holds 11.1.2's date at that pace.
- **11.3.0, 11.4.0 and 12.0.0 do not fit,** at these lengths:
  - 11.3.0: the tenth pass (72 to 84 h with M0's merge) can start on master only after Dec 5; then BM-1 and BM-2 (36 to 48 h) and a close (70 to 151 h). About Dec 12 to 18, if the tenth pass reads the dock within its bound; otherwise it waits on question 26.
  - 11.4.0: after 11.3.0, with BM-4 and BM-3 step 2 on keyframes.js's sampler and BM-14 and BM-15 designed and shown first. About Dec 22 to Jan 5.
  - 12.0.0: after both, about mid-January.
  - Inside the week they get BM-0's judge, BM-13, part of the BM-14 and BM-15 designs, the start of BM-3's steps and the 12.0.0 census.

### 3.7 The shortest alternatives (each the orchestrator's decision)

- **D1, the cut (recommended): 11.1.2 cuts Dec 2 08:00.** It carries every closed, running and driver-written row, the ports, slider and Blob lanes, and the surfaces and dock rows their critics have read clean by then; one commit per row. Everything else rides 11.2.1. 11.1.2 publishes about Dec 5.
- **D1-B, an early freeze: 11.1.2 cuts Nov 30 18:00** with the closed commits, the six running lanes, specular and ports' early five (about 52 rows, a patch count like 11.0.2's). Its close at 70 h tags Dec 3 16:00, about Dec 4 00:00 with reboots, and even at 11.1.0's pace it tags Dec 7. The slider lane and the rest of ports then ride 11.2.0 as fixes inside the minor (M-15 and M-12 stand on them), and surfaces, dock and Blob ride 11.2.1. It moves about 100 rows out of 11.1.2 and does not move 11.2.0's date, whose own lanes are its path. Take it if the running lanes need a further round past Nov 30.
- **D2, the carousel's B-2.** The default is the fourth rule: a waiting press drops once the strip passes the member pressed for, in the reader's direction. Round 7's B-1 cure is `isolation: isolate` on `.carousel-item`. The carousel has run eight rounds; if round 9 does not hold by Dec 1 18:00, the carousel rides 11.2.0 and atlas's MB-06 waits with it.
- **D3, the scrim function (row 220).** The phone patch lands with `scrimDetentOpacity(t)` as v11.1.1 has it, and the ladder-aware ramp in a module-private function SheetContent calls, with a unit test that a one-argument call returns v11.1.1's value. A message to the live phone seat would start a second copy of it (`feedback_sendmessage_resumes_copy`), so the change goes in by round 6's build if critic-5 names it, otherwise as the orchestrator's landing edit, read by the close's first critic. MB-07 was ruled at 00:45 (a non-modal sheet's strip stays live).
- **D4, the patch rule.** Take section 1.1's verdicts: rows 63, 70, 107, 117, 164, 191, 199 and 216 move; rows 41 to 43, 52 and 59 stay, each with its line in the CHANGELOG; rows 128 to 135 and 220 to 224 as proposed.
- **D5, folding 11.1.2 into 11.2.0 (not recommended).** It saves one close, 140 seat-hours and 3 to 6 days of close time, but not the date: one close would start when the asks land (Dec 3 04:00) and tag about Dec 6 02:00 at 70 h, Dec 9 at 151 h, the same as 11.2.0 under D12 and later than 11.1.2. Its costs: value.js's four sites and daraksha take a minor to get the repin fixes; one integration of about 18 patches holds both; the train the owner named loses its patch.
- **D6, AvatarStack and the other new API.** They leave 11.2.0 (D13). If AvatarStack's design converges and its build closes before the dock-redesign minor cuts, it rides that, named by its work. It is Home Assistant's ask, not atlas's.
- **D7, `fit` in 11.2.0.** If the owner has not answered P5 by Dec 3, the fold ships named in P5 with DESIGN §9's text, which is the build as it stands. If he refuses it, it changes to the FLIP delivery.
- **D8, the reboot windows.** Ask the owner to reboot about 09:00 and 21:00 each day while six seats run. That keeps the zone under about 13M and avoids night refusals, worth about 60 seat-hours and 10 h of every date. The default from the records: reboot when the guard refuses.
- **D9, the iPhone gate.** Hold the 11.1.2 tag for it until Dec 5 12:00. After that, tag on the engine witnesses, and tell atlas the phone steps are unread. The record has no default.
- **D10, the rows booked under the old numbers.** Before 2026-11-24, "11.2.0" named the dock-redesign minor and "11.3.0" the minor after it (the headers of `hassio-r13/PLACED.md` and `triage-1119/PLACED.md`). Those rows keep their releases: T-17 and T-19 in 11.3.0; F-15 to F-18 in 11.4.0, the carousel's near snap, its commit at the lift and the autoplay among them (written 2026-11-23, `design/carousel/ROOT.md:29`). Rows that touch no dock part may ride whichever minor has their lane ready, named by its work.
- **D11, the dock release's 17 deletions.** Default: they move to 12.0.0 (Z-15), untouched until then, so 11.3.0 removes no public name; the step-10 messages change "the dock release" to "12.0.0". The other choice numbers the dock release 12.0.0 (section 1.4).
- **D12, 11.2.0's branch beside 11.1.2's (recommended; required for atlas's date).** release/11.2.0 is cut from release/11.1.2 when the atlas minor lands (Dec 1 08:00), and every 11.1.2 landing and every fix the 11.1.2 close makes is merged forward the same hour (never the reverse). Its close runs beside 11.1.2's. After v11.1.2 merges, master is merged into release/11.2.0 and the last critic and release.sh read that tree. Without it, 11.2.0's close starts after 11.1.2's merge (Dec 5) and tags about Dec 8 13:00, after atlas's build has started.
- **D13, an atlas-only 11.2.0 (recommended).** M-1 to M-15 and M-25. M-16 to M-21 and M-23 move to the next minor; M-22 is dropped; round 1's M-24 is 11.2.1. That keeps 11.2.0 to three lanes and its close near 11.0.2's. It changes BM.md §2's table, which put AvatarStack and the Card's room corner in this minor; Home Assistant and daraksha are told.
- **D14, fewer cells for the remainder.** For 11.2.1's lanes, take the 11.1.1 scope's witness rule: static where the claim is the built CSS or vitest, one Chromium cell where paint or geometry is the claim, and a WebKit cell only where the row says the engines can differ. It cuts a round's lock-hours by about half. It does not apply to rows whose fault is WebKit's (the phone cure, the carousel, row 2, the RO loop).
- **D15, `detents.patch`.** It is held until atlas's (d) is rooted (`audit/phone-scroll/ROOT.md:29`, `:851`, `:1382`; `VERIFY.md:350`). It then rides the first release cut after, as a fix: the atlas minor's round 6 if rooted by Dec 1 08:00 (it shares `sheet/detents/use.ts`), otherwise 11.2.1. O-353 (8)'s flick halves ride with it, and atlas is told the condition the record names (the 0.9 rung or the `90dvh` cap).
- **D16, the asks first.** The asks lane could take the Blob lane's seat on Nov 29 at 22:00 (M-13 and M-14 need no 11.1.2 lane; M-15 and the dock's hover path come by rebase). 11.2.0's cut moves to Dec 2 20:00 and its tag about 8 h earlier, still after 11.1.2's merge; the Blob lane then rides 11.2.1.

---

## 4. The owner's open questions that block a release

| # | question | blocks | default from the records |
| --- | --- | --- | --- |
| Q-1 | The iPhone gate on the 11.1.2 candidate. Steps 1 and 5 gate the ship: a swipe on a Select's options picks nothing, and a swipe that starts on a Select's field in the drawer does not open it. | 11.1.2's tag | none; D9 |
| Q-2 | The carousel's five questions (§10): a trailing picture, press motion, one card per flick, the dots, dimmed neighbours under reduced motion. | nothing | A on each: no trail; the browser's smooth scroll; one card per flick; today's worm; neighbours dim at 0.7 on a 0.15 s fade |
| Q-3 | Specular's four questions: the light-busy hover step, "no frame over a fifth" at 60 Hz, the vertical dock's accent bar, a hovered selected seat dimming. | nothing | no change; read at the sampled cadence; recorded for the dock redesign; as built |
| Q-4 | The table's fold under P5: name it in P5 with DESIGN §9's text, or move it to a FLIP of the cells. | 11.2.0 (M-2) | the build as it stands, named in P5 (D7) |
| Q-5 | P6's size question: the fold's widths under Reduce Motion (ease over 120 ms with the fade, or stop at the end state), O-442's S2 and O-364's box ease. | 11.2.0 (M-2); S2 and O-364 after it | ease over 120 ms, as built (DESIGN §9) |
| Q-6 | The frame clock's bound. R1 answers it (`bl-dock-frames-r3.js`; the scope's O-442 section, "The exit clocks"): max(1000/60 ms, the shortest of the last three intervals) from one shared helper, which every `useSpring`, `runExitClock`, `useSpringMount` and the detent engine take, so a page painting steadily at 30 Hz runs at its own clock and a lone long frame slows a spring. M-5 states it. | nothing; shown with 11.2.0's candidate as his to reverse | R1's rule |
| Q-7 | The Dialog's fade under Reduce Motion: the shared 200 ms hold, or P6's 150 ms. | 11.2.0 (M-4) | 150 ms (P6, ratified and shown with the candidate as his to reverse; BM FINAL §6) |
| Q-8 | The stuck ground: `--card`, or the plate composited over `--background`. | 11.2.0 (M-1) | `--card`, as built |
| Q-9 | The panel row on a room-sized plate: does atlas's plate ride `bloom`? | 11.2.0 (M-4) | `bloom` kept |
| Q-10 | A guard against `document.body` as a Dialog origin (DESIGN §5.1, §9). | 11.2.0 (M-4) | no guard: a guard would hide a host's mistake, and the doc says what an origin is |
| Q-11 | The real-Safari read of specular's dark Button rule (`color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 8%)`; specular ROOT §5, "Not run"). | nothing: it ships on the colour-mix lane's reading (one mixed arm renders in build 2311) | ships; he reads it when he can, and row 2's audit counts the rule |
| Q-12 | Question 26, the dock's size: the code and bytes over 11.1.0's, with the list of behaviours. | 11.3.0 | the release waits (choice 1 A) |
| Q-13 | Question 23, a hovered icon against the current page's, with the reading that blocks the release: dials's selected 5Y and Lin read 4.48 and 4.36 to 1 in dark on the warm page, under 4.5 (OWNER-READ :151, :213; RULINGS-9 :153). | 11.3.0 | hover 6.5 % in light and 5 % in dark, current 10 %, a press 2 % over it; where a selected name cannot reach 4.5 the highlight is the faintest that still reads as selected, and those docks are named (choice 45) |
| Q-14 | Question 24, icons at nine tenths beside words. | 11.3.0 | as ratified, nine tenths |
| Q-15 | Question 25, a dock taller than one row. | 11.3.0 | choice 37's default, as RULINGS-9 restates it |
| Q-16 | Question 27, a dock with more buttons than fit (GL-9). | 11.3.0 | no |
| Q-17 | Question 28, a menu that opens over a live stage. | the menu work (11.4.0) | a menu from a dock stops at half the screen's height |
| Q-18 | Question 29, a dock that pushes its row. | 11.3.0 | A, no change |
| Q-19 | Question 30, Play under the pointer. | 11.3.0 | as ratified, and the release carries what the reading allows |
| Q-20 | Question 12, the 17 names no site uses: delete them in the dock release (a major) or in 12.0.0. | 11.3.0's number (D11) | 12.0.0 |
| Q-21 | Paper on floating surfaces (atlas's G10, CLASSIFY's paper rows). | 11.4.0's F-15 | none in the records; today's surfaces ship until he answers |
| Q-22 | The defaults he sees with their candidate (BM FINAL §6): the theme crossfade with `disableTransitions` on and the toggle answering with its glyph alone (BM-1); P6's fades of 150 ms or less where 11.1.1 cuts (BM-3). | 11.3.0, 11.4.0 | as BM-1 and BM-3 build them |
| Q-23 | BM-14's discrete slider, BM-15's Blob body and BM-5's spectrum line, each shown before code. | 11.4.0's waves (each rides the next minor otherwise) | none; each waits for his word |
| Q-24 | O-2, the toast's vanish. O-1 is closed on the law, and he is told. | nothing | today's form ships |
| Q-25 | W-R.1's OQ-1: a held control moves with the page, or glides. | 12.0.0 | it moves with the page, and the grow is block-only |
| Q-26 | W-R.1's OQ-2: the blur register (u/dp or master's rungs). | nothing | master's rungs stay; atlas carries its register as overrides |

Not open: MB-07 (ruled 2026-11-29 00:45). His to reverse, recorded with the 11.1.2 CHANGELOG: the specular change (rows 41 to 43) and O-393's check (row 105).

---

## 5. Lane briefs, ready to become drivers

Each driver copies `driver/bl-repin-leave.js`: `meta` with phases Build and Critic; GU, BL and DIR; `RES` for resumes; `SID`; `LAW`, with its base sentence replaced by the base named here; `FIX_SCHEMA` and `CRIT_SCHEMA`; a build-then-critic loop that breaks on clean, with at most the rounds named. Each brief below is the driver's `BRIEF`.

The base is a `git archive` of the named ref, excluding `docs/`, in `DIR/trees/` made its own git root, with node_modules as a symlink. "The head" means release/11.1.2 at its head when the round starts, and each round rebases on the head as it then stands. Every witness is read RED on the base and GREEN on the cure, in Chromium and Playwright WebKit (`guarded --exclusive webkit`, queued early and kept short), light and dark, with Reduce Motion off and on where a motion is involved; frame-rate cells on the GPU lane with the renderer recorded. Each lane writes one commit's worth of patch per row (`cure.patch` with a row index, or one patch per row), so it can land part of its list at the cut. The critic appends to `DIR/critique.md`. Outward notes are in Mike's voice, signed "Thanks,\nMike", with no internal ids; every written file is linted with the register pattern.

### 11.1.2

**B1. `bl-phone-overlay-r7.js`** (only if critic-6 does not read clean)
- Folder: `audit/phone-scroll/`. Base: release/11.1.1's head, as rounds 1 to 6 used. Rounds: 7 to 8.
- Builds: critic-6's blocking items, each at its root; and D3 if round 6 has not taken it: `scrimDetentOpacity(t)` keeps v11.1.1's signature and value, and the ladder-aware ramp is a module-private function SheetContent calls.
- Witnesses: round 5's frames lane (one-frame falls of the plate at 1440 and 390), every G-2 reading, and each new item's cell, RED on v11.1.1 and GREEN on the cure; a unit test that a one-argument `scrimDetentOpacity` call returns v11.1.1's value.
- Stacks: applies alone and over the head (colour-mix, atlas rows, overflow), beside dock-frames' and the repin lanes' landed patches; under surfaces and the atlas minor.

**B2. `bl-1112-carousel-r9.js`** (only if critic-8 does not read clean)
- Folder: `design/carousel/`. Base: v11.1.1. Rounds: 9 to 10.
- Builds: the orchestrator's B-2 ruling (D2; default the fourth rule, a few lines in `onScroll`), critic-8's other blocking items, and `isolation: isolate` on `.carousel-item` if round 8 has not taken it, filmed in WebKit as round 7's B-1 asks.
- Witnesses: the `cont` cell at 1440 and 390: on v11.1.1 it is read first and its reading stated (round 7 read the cut on the sixth fold, not on v11.1.1); GREEN is no step back over 54 px and no cut. Every earlier film's cells, both engines.
- Stacks: alone on v11.1.1 and over the head. `near-snap.patch` (11.4.0) must still apply over the cure. Make the owed edits to ROOT §7 and SITES item 1.

**B3. `bl-1112-ports.js`**
- Folder: `design/ports-1112/` (new). Base: the head with repin-ink, specular, dock-frames, phone and repin-leave landed (Nov 30 08:00). Rounds: 1 to 3.
- Builds, in this order, each as its own patch, source and tests only:
  1. The early five, ported to the head: `b4a9086be`, `910154b7c`, `adab94c91`, `d7ad3de21`, `2d263a48c`. Report each as ready to land the moment its witness is GREEN.
  2. The other nine of O-372's commits in O-372's order (`b1bd7d088` not applied), with section 2.3's three rewrites: `ef3f0ff3d` over `DisclosureChevron` (the rotation keyed on its own `data-turned`); `14739bca9`'s `btn.css` and `ConfiguratorLayer.vue` hunks over specular's, repin-ink's, dock-frames' and overflow's; `c50bbb47a` over repin-ink's `SelectTrigger.vue`.
  3. CLASSIFY's 11.1.2 rows 58 to 61, and row 146 (a two-value range rings its focused end; the command field's ring inside its row), on the outline recipe that ships, with forced-colours arms.
  4. Row 176: the Carousel's dots at the coarse minimum (with `5faa23e80` and `3c24e5b4c`).
  5. The reads: row 62 (if the knob is a public prop, record it for the next minor and build nothing); row 64's four (build only what is a fault with no API); row 178 (LT-20's chevron timing re-read on the stack).
- Witnesses: per commit, the cell O-372 names. The detented-sheet tap and the slider drag are read against 11.1.1's sheet exits and the phone cure first. Each is RED on the head and GREEN on its patch, at 390 with touch and at 1440. The 44 px floors as box sizes; the chip's 4.5:1 off painted pixels in both themes; the closed Select's chevron inside an open Popover and Sheet; the range's focused end ring at 3:1 in both themes and under forced colours.
- Stacks: over repin-ink, specular, dock-frames, phone and repin-leave (section 2.2's files); under the slider, surfaces, dock, the atlas minor and M1 ports, which take the early five.

**B4. `bl-1112-surfaces.js`**
- Folder: `design/surfaces-1112/` (new). Base: the head with phone, repin-leave, dock-frames, specular and repin-ink landed. Rounds: 1 to 4, with ports' three sheet commits taken in round 2.
- Builds, in the table's order (section 1.1), one patch per row, each at its root: rows 85, 218, 67, 68, 203, 65, 207, 180, 187 (read), 69, 71 to 74, 181, 84, 160, 170, 182, 167 (read), 185, 205, 200, 82, 83, 78, 79, 80, 81, 66, 77 (read), 189 (read), 86. Rows unread at the cut (Dec 2 08:00) ride 11.2.1. The Close redesign and every new prop stay out (rows 131 and 136). Row 78 takes repin-leave's halo as landed. Row 182 takes dock-frames' shared clock helper as landed. Row 202's `(hover: hover)` gate is built only if specular has not landed.
- Witnesses, per frame:
  - row 85: the open sheet's contents found by role inside two nested shadow roots, the page behind not, both engines, plus Home Assistant's recording test;
  - row 67: the Dialog's computed corner 24 px and CommandDialog's 24, a nested Card 16;
  - rows 68 and 203: each side's anchored corners 0; the bottom sheet's pad under the home-bar inset; a refused fling springs back to its rung;
  - rows 65 and 207: the largest excursion past rest 0 at 390 and 1440; a tall Sheet's top edge never above the viewport at 360x740;
  - row 180: the side Sheet's open within 350 ms, longest frame under 33 ms at 4x on the GPU lane, transform and opacity only;
  - row 69: the Close in view through a scrolling body;
  - rows 71 to 74: MB-13's Sheet stops at the viewport and scrolls inside; MB-14's Sheet above an in-flow dock; MB-15's painted frames between rest and open; MB-16's head still, a turn mid-motion included;
  - rows 181, 84, 160: computed `backdrop-filter: none` on every level-0 rung, the Configurator's detached cards and a Button in a Card; a 4x cell over an animating canvas;
  - row 170: no paint of the Dialog's blur layer through its open (trace);
  - row 182: the Sheet's first painted frame at its start offset under 4x, and the dock's tap-outside fold at 390 under 4x with no step over the spring's own between the first two painted frames;
  - row 167: a tap and a focus inside a detented sheet leave its detent;
  - rows 185, 205, 200: no transition on a resting Card when a child takes focus; the ruled inner rule's radius; CardDescription at 4.5:1;
  - rows 82, 83, 78 to 81: the title's centre on one glide; no scroll listener without `shrink`; plate and halo at 0.02 or less from the fade's end to unmount; LabeledField's error line with no one-frame height drop; the Toaster's bottom anchor at 390; its measured stack move;
  - the standing exits cell.
- Stacks: over phone (`SheetContent.vue`, `sheet/styles.css`, `DialogContent.vue`, `detents/use.ts`), repin-leave (the halo, `DialogContent.vue`), dock-frames (`useSpringMount.ts`, the dialog's flash), specular (`material.css`), repin-ink (`disclosure.css`), ports' sheet commits; under the atlas minor.

**B5. `bl-1112-dock.js`**
- Folder: `design/dock-1112/` (new). Base: the head with dock-frames, specular and repin-ink landed. Rounds: 1 to 4, with ports' `a78517012`, `30f28f478` and `5faa23e80` taken in round 2.
- Builds, in the table's order (section 1.1), one patch per row: rows 2, 217 (read), 168 with 96, 87 to 89 as one seat (`useDockExpandedSize`; first paint must not change: the box, the posture, `--dock-collapsed-px`, `--dock-expanded-px`, `data-run-fits`, `--dock-run-room-block`, `--dock-plate-cross-px`), 90, 35, 195, 201, 194 with 98, 183, 198 (read), 211, 177, 91, 92, 93, 95, 97, 99, 100, 214, 193 (read), 94 (row 128's ruling). Rows unread at the cut ride 11.2.1.
- Witnesses:
  - row 2: daraksha's occasion tokens (two color-mix borders) on the dock abort Playwright WebKit build 2311 on v11.1.1 and render on the cure; the expand and the fold still crossfade the border with no cut; the same in builds 2287 and 2388; the audit's list of every glass mix whose arms are host-documented tokens, specular's dark Button rule among them;
  - row 217: `/dock/dock-search` logs no error at mount and a press on its collapsed dock expands it;
  - row 168: Escape in a dock's Select, focus left on its trigger with the dock open; a neighbouring menu kept; Enter and Space open the Select; no focus return to an inert trigger; a DropdownMenu's exit complete before the route change it caused; row 96's Escape;
  - rows 87 to 90: the O-418 Chromium trace (no forced layout at mount after `document.fonts.ready`); O-247's trace at 4x; no "ResizeObserver loop" message in WebKit at 1440 on FilterPanel's cell and the idle-shut frame; the layout count across a fold; G-08's write count;
  - row 35: a selected seat with a 1.5 px `--dock-active-shadow` ring whole on every frame of the expand and the fold at 1440 and 390;
  - row 195: every dock target's box 44 px on a coarse pointer;
  - row 201: gaggle's composition at 1440, the field's box inside the plate;
  - rows 194, 98: no control clipped at 360 to 430; the vertical dock's first expand frame at a round end;
  - rows 183, 198, 211, 177: one end time for a seat's opacity and scale; the seat's box unchanged when a popover opens; no label fragment on any fold frame; the switcher's third tab selects;
  - rows 91 to 100, 214: as round 1 listed (the muted step, the deferred sample, the fold on blur, the separator's caps, no outline under programmatic focus, the 10 px hop, the tab gap, the sheen's token);
  - row 94: an element outside any dock carrying `data-reserve` takes a click.
- Stacks: over dock-frames (`dockMorphMeasure.ts`, `run.css`, `crossfade.css`, `useDockState.ts`), specular (`DockControl.vue`, `controls.css`, `DockTrigger.vue`), repin-ink (`DockTrigger.vue`), overflow (landed), `c282eb821` (row 2 is the host-token half of its rule), ports' dock commits. Record the modify/delete meeting with wi8's deletion of `dockMorphMeasure.ts` (keep the deletion) and the files it shares with wi8 for 11.3.0's M0.

**B7. `bl-1112-blob.js`**
- Folder: `design/blob-1112/` (new). Base: the head (with the carousel). Rounds: 1 to 3.
- Builds: first the reading for row 121 (film the Blob at rest at 1440 in Chromium on the GPU lane and in WebKit, on glass's defaults and on color's hero values, fission amplitude 0.8 and `morphT` 0.3; name the jitter's source; the reading goes to BM-15); then rows 122 to 127 and 209, each at its root; row 212 as a reading.
- Witnesses: the jitter's frame-to-frame centroid and edge deltas against the orbit the math intends; the idle chroma at hue 150; the picker blob's frame difference; a repaint after `WEBGL_lose_context`; WebKit's drag of the Blob's colour with no jump over its frame; no forced layout across 30 colour moves on a parked Blob; a config change with no remount; the palette change against the idle mean; the first-frame opacity with a reveal armed.
- Stacks: none known. Round 2 proves it beside dock-frames' Aurora change (row 33), since `createCanvasLifecycle.ts` and `visibility.ts` are shared with Aurora's lifecycle.

**B25. `bl-1112-slider.js`** (new)
- Folder: `design/slider-1112/` (new). Base: the head with specular and dock-frames landed. Rounds: 1 to 3, with ports' `b4a9086be` taken in round 2.
- Builds, in this order, one patch per row: rows 149, 152, 148, 208, 210, 150, 151, 219, 204, 169, 172, 188. No API changes; the `loupe` prop stays. Row 148 reads `bl/slider/proto` first and takes its rule if it already places the thumb from one rectangle.
- Witnesses: a vertical swipe at 390 by touch scrolls the page and leaves the value unchanged; a tap sets the value once at release; a Filters body of sliders at 390 adds no scrollable width; the coarse floor's computed size on the cross axis only and a site's `min-w-*` kept; a selected full-width Chip in a padless 300 px scroller reads 300/300 and pans 0; the thumb's left edge on the first painted frame equals its edge at rest (values 0, 50, 100 %); the thumb's centre on the press point; no focus ring after a released press, and the forced-colours ring against CSP15's selector; the fill's far end within 0.5 px of the thumb's far edge on every held frame; a press on a disabled slider changes nothing; the loupe whole when opted in; at 4x on the GPU lane under 5 % of frames over 33 ms during a drag; the veil's transitions on tokens; the empty track at 3:1 on a light warm ground.
- Stacks: over specular (`slider/styles.css`, `Slider.vue`, `sizing.css`), dock-frames' M2 fades, ports' `b4a9086be`; under the 11.2.0 asks (M-15) and rings (11.2.1).

**B8. `glass-11.1.2-close.js`**
- Folder: `docs/release-11.1.2/` on the release branch, as 11.1.1's close used. Base: release/11.1.2 at the cut (Dec 2 08:00). Rounds: integration critics until one reads clean or holds after fixes with nothing blocking (median 6, as 11.0.2's), each followed by a fix seat; then the close.
- Builds: it lands no row. It reads the stacked branch: CI on the branch; vitest (`--maxWorkers=2`); test:browser (`--workers=1`, its WebKit project at an hour the 11.2.0 close is not reading its own); each lane's witness re-read on the stack; the standing exits cell; G-4 on each site's built entry; rows 220 to 224's checks; the register lint over the CHANGELOG. It fixes row 213 (the spec sweep). It writes the CHANGELOG entry in consumer prose (naming the scrim as the exit 11.1.1 left cutting, the specular change as the owner's to reverse, the home-bar pad, the chip, the token values) and the version commit, then runs `scripts/release.sh`. Every fix it lands is merged forward into release/11.2.0 the same hour (D12).
- Witnesses: the release battery; every lane's witness again on the stacked branch, RED on v11.1.1 and GREEN on the stack, in both engines; critique-5 gap I (`plateOf` in WebKit, both trees).
- Stacks: all of section 6.1's order.

### 11.2.1 (the remainder)

**B6. `bl-1121-menus.js`**
- Folder: `design/menus-1121/` (new). Base: release/11.2.0's head (rebased onto v11.2.0 when it tags). Rounds: 1 to 3.
- Builds the menus rows of 1.3 (101 to 106, 108 to 116, 118 to 120, 175, 184, 186, 190, 192, 206) as one patch per row. G2's gutter is 16 px with no prop (row 130). O-393 as ruled (row 129). Row 108 builds the name only.
- Witnesses: G2's cell at 1440 and 390 (the box at least 16 px inside); G7's gap over the built CSS and the current row's paint; G8's selected item in the scrollport; K2's vitest; O-425's first frame in 100 ms or less at 390 with 4x CPU over 18 rows (median of 5); MB-10's panel size before and after a pick; MB-27's computed 16 px; forced colours; the `:has()` insertion trace, no more than 0.2 ms over the rules-removed page; LT-14's page scroll unchanged across a Command list scroll; L6's plate at its place on frame 1; `headerClass` on the sort button; the plate's opacity floor with text behind; SelectContent bounded at 390 with its trigger in view.
- Stacks: over phone and repin-leave (`SelectContent.vue`), phone (`DropdownMenu.vue`, `DropdownMenuContent.vue`), ports (`SelectTrigger.vue`), dock-frames and repin-ink (`TooltipContent.vue`).

**B9. `bl-1121-rings.js`**
- Folder: `design/rings-1121/`. Base: release/11.2.0's head with ports and the slider landed. Rounds: 1 to 3.
- Builds rows 137 to 145 and 147: O-225's readers in one commit, from `git grep -n "var(--focus-ring-shadow" -- src` at the base, comments excluded; where a `box-shadow` lists another layer, that layer stays; the token and its aliases stay defined.
- Witnesses: c12e re-run in both engines (every focusable atom's ring at 3:1 against its ground, following its radius); LF-17's 4.5:1 off painted pixels; LF-25's disabled Switch; the Badge step; the quiet Button's pressed state.
- Stacks: over specular and the slider (`slider/styles.css`), ports' range ring, menus' Tooltip rows, and controls' Button press commit if it lands first.

**B10. `bl-1121-controls.js`**
- Folder: `design/controls-1121/`. Base: release/11.2.0's head. Rounds: 1 to 4.
- Builds rows 153 to 159, 161, 173, 174, 196 and 197.
- Witnesses: the drag-morph release with no second glide; a Tabs drag cancelled returns to its start, and a dragged pill stays in its strip; the sortable drop with no extra row; the toggle item's selection with no one-frame step; the Button press with one writer (scale sampled per frame); O-328's legs per frame and the Timeline disc's hover tween; InfiniteScroll's first load with a layout shift of 0; the animated number's width held and its first frame at its start value; the HandMark marks under an ancestor scale; a drag across each surface selects nothing.
- Stacks: over overflow (`toggle-group/styles.css`) and ports (`14739bca9`'s toggle-group hunk).

**B11. `bl-1121-reduced.js`**
- Folder: `design/reduced-1121/`. Base: release/11.2.0's head with repin-ink landed. Rounds: 1 to 2.
- Builds rows 162, 163 and 171.
- Witnesses: a view transition under Reduce Motion fades within 150 ms and moves nothing; the view transitions' clocks are one; an OS colour-scheme flip on atlas's /usf at 1440 and 390 with no task over one frame (trace).
- Stacks: over repin-ink (`a11y-overrides.css`). If it is not green by its cut, it returns to BM-3 step 3.

**B12. `bl-1121-demo.js`**
- Folder: `design/demo-site/` (exists). Base: release/11.2.0's head. Rounds: 1 to 2.
- Builds rows 165 and 166 (row 164 moved): the demo's icon set (an SVG favicon, a 180 px apple-touch-icon and a manifest), 404s for missing assets, the Substrates tile, and each remaining demo-rebuild row, read against INBOUND first.
- Witnesses: each icon path answers its type; a missing path answers 404; the tile's corners.
- Stacks: over overflow and ports (`ConfiguratorLayer.vue`). It deploys with the next release's demo.

### 11.2.0

**B13. `bl-sci-minor-r5.js`** (from `bl-sci-lanes-r3.js`, the atlas-minor item only)
- Folder: `design/atlas-minor/`. Base: the head with phone, dock-frames and repin-leave landed (Nov 30 08:00); its patch lands on release/11.2.0 when it is cut (Dec 1 08:00, D12). Rounds: 5 to 6, with ports' `910154b7c` and `d7ad3de21` taken in round 6.
- Builds round 4's blocking items:
  - R4-1: drop the `will-change` hint, which blurs the plate in Chromium at DSF 1 and 1.25 and buys nothing on a GPU; cure the software lane's per-frame raster another way, or state its cost.
  - R4-2: read the fold's cost while a column visibly moves, not off the spring's sub-pixel tail; bring WebKit's 13 to 20 ms per frame on the 120-row table under one frame, or state it in DESIGN §9 for the owner.
  - R4-3: the reduced fold ends within its 120 ms clock in WebKit (0.7 to 1.2 s in 6 or 7 steps today).
  - Rebuild `data-table/styles.css` hunk 4 on the head.
  - M-5: every `useSpring` and the detent engine take dock-frames' shared helper as landed (R1's rule), not a copy and not a 60 Hz constant; DESIGN §1 and §9 say so.
  - D15's `detents.patch`, only if atlas's (d) is rooted by the round's start.
- Witnesses: round 4's cells in both engines; the fold's per-frame main-thread time while a column moves; the reduced fold's duration and steps; the plate's sharpness at DSF 1, 1.25 and 2; a spring on a lane painting steadily at 30 Hz lands in its clock; atlas's `check:boxes` at its origin/master, equal to round 4's at rest.
- Stacks: over the head (hunk 4 rebuilt), the phone and repin-leave patches (`DialogContent.vue`, `exitClock.ts`, `detents/use.ts`), dock-frames' helper.

**B14. `bl-m1-ports.js`**
- Folder: `design/m1-ports/`. Base: release/11.2.0 with B13's patch (Dec 1 08:00), with ports' early five on it. Rounds: 1 to 3, with the dock lane's GlassDock rows taken in round 3.
- Builds rows M-8 to M-12 and M-25 from CLASSIFY's PORT M1 commits, ported smaller where CLASSIFY says so. ExpandableContainer's `origin` shares GL-10's origin module, so a Dialog and an ExpandableContainer open from their opener the same way.
- Witnesses: StillConstellation draws nothing that moves; pause and resume keep the clock; `run="plain"` has no scroll container (computed overflow); `hoverIntent` delays the open by its intent; ExpandableContainer's open and return to its origin per frame, `@settle` once per settle, `data-phase` per phase; the palette at 18dvh, the empty row and the held height through the exit; PagerDots' visible name on keyboard focus and a long press, none from a tap's hover, inside the screen's edge.
- Stacks: over the atlas minor (`origin.ts`, `DialogContent.vue`), dock-frames (GlassDock), ports' `2d263a48c` (`Command.vue`) and `5faa23e80`, `3c24e5b4c` (`PagerDots.vue`).

**B15. `bl-m1-asks.js`**
- Folder: `design/m1-asks/`. Base: release/11.2.0's head (Dec 1 10:00). Rounds: 1 to 3: M-13 and M-14 in round 1; M-15 in round 2 over the slider lane (landed Dec 2 02:00); the dock lane's rows (Dec 2 08:00) taken in round 3.
- Builds the three glass-wide asks with no new prop: M-13 (a dock's intent wait counts from the first pointermove inside it); M-14 (HandMark drops the scroll ink lag and the hover, press and focus re-ink; the 200 ms draw fade stays; it reads `--hm-ink`); M-15 (a Slider's own box 44 px tall on a coarse pointer, each end of a range a 44 px target inside it, painting nothing and adding no scrollable width).
- Witnesses: a page scrolled under a still pointer over a collapsed dock leaves it collapsed, and the first pointer move opens it after the intent wait; a HandMark's offset from its word 0 px while the page scrolls, and no re-ink on hover; `--hm-ink` set by a host colours the mark; the Slider's box and each end's hit area on a coarse pointer, the page not scrolled sideways, on atlas's Filters body at 390.
- Stacks: over the slider lane (`slider/styles.css`, `sizing.css`, the axis rule and `pan-y`), dock-frames and the dock lane (`useDockState.ts`'s hover path).

**B18. `glass-11.2.0-close.js`**
- Folder: `docs/release-11.2.0/`. Base: release/11.2.0 (D12). Rounds: as B8; its first critic reads B13 and B14 from Dec 2 20:00 and takes B15 at its cut.
- Builds: the integration of B13 to B15; the CHANGELOG with every new public name and M-6's markup changes; the notes with atlas's adoption lines; after v11.1.2 merges, master merged in and the last critic on that tree, then release.sh.
- Witnesses: as B8, each lane's witness RED on v11.1.1 (v11.1.2 once tagged) and GREEN on the stack in both engines; atlas's /sci at mount, its phone route and its box suites.
- Stacks: section 6.2's order.

**B16 and B17** (the API rows and AvatarStack) move with their rows to the next minor (D13). Their round-1 briefs stand, with base "master after 11.2.0 merges". They are copied here from the round-1 plan (`wf_8e1e5d2c-85f`) on 2026-12-04 with five changes: the base; B17's convergence date, which was Dec 2 12:00 and is now "when the minor cuts"; and three notes added since the plan: "(M-22 is dropped)" and section 9's T-29 to T-33 in B16, and "(M-16)" after LF-55 in B17.

**B16. `bl-m1-api.js`**
- Folder: `design/m1-api/`.
- Base: master after 11.2.0 merges.
- Rounds: 1 to 3.
- Builds rows M-17 to M-23 (M-22 is dropped): the room corner, whose name this seat sets, and each name moved out of 11.1.2. Section 9's placement adds T-29 to T-33.
- Witnesses:
  - each prop, attribute, token and event in vitest, plus one browser cell each where it paints;
  - FourierField without WebGPU sets its attribute and sends its event;
  - the room corner at 24 px on a floating Card over the page.
- Stacks: over surfaces (Dialog, Sheet), menus (Tooltip), dock-rows (the reserve attribute) and B14.

**B17. `bl-m1-avatar-stack.js`**
- Folder: `design/avatar-stack/`.
- Base: master after 11.2.0 merges.
- Rounds: one design loop (a pass, a critique against the laws, a fold, repeated until two critiques in a row find nothing blocking), then build rounds 1 to 3.
- Builds LF-55 (M-16) as `audit/hassio-r14/PLACED.md` specifies it:
  - an overlap and a ring as tokens;
  - `max` with "+N", named "and N more";
  - status marks whole and above;
  - the consumer's group name;
  - it seats in a DockControl at the glyph size without changing the seat's size.
- Witnesses:
  - the stack at each Avatar size;
  - the "+N" name read by the accessibility tree;
  - the seat's box unchanged with the stack in it;
  - the status marks unclipped;
  - a list row.
- Stacks: over dock-frames (the DockControl).
- If the design has not converged when the minor cuts, see D6.

### 11.3.0

**B19. `dock-pass-10.js`, then `dock-rulings-10.js`**
- Folder: `design/dock/wi8/`. Base: `bl/dock/wi8` (`254b3f501`) merged up to master after 11.1.2 and 11.2.0 merge. Rounds: the tenth pass's own order: H1 to H10, then S M0 and S1 to S8, then M.
- Builds: M0's merge of the 15 files the dock-frames cure also changes and the dock lane's files (keep wi8's deletion of `dockMorphMeasure.ts`); every file read line by line on that tree, with the count of code lines and of G-16 bytes against 4,741 lines and 104,297 B, the 17 kept names (D11) counted on their own line.
- Witnesses: the hold cells and each S step's per-frame cells as RULINGS-9 names them, RED on v11.1.2 (or on the ninth pass where the cell reads the redesign's own fault) and GREEN on the tenth pass's tip, in Chromium and Playwright WebKit.
- Stacks: over 11.1.2 and 11.2.0. `run`, `hoverIntent` and `data-morphing` are kept. 72 to 84 h.

**B20. `bl-dm-bm1-bm2.js`**
- Folder: `docs/tranches/BM/build/bm-1-2/` (new). Base: the tenth pass's tip. Gate: BM-0 landed (B26). Rounds: 1 to 3.
- Builds BM-1 and BM-2 as their wave files specify, with W-B.17's plate, and rows 107 and 191.
- Witnesses: each wave's own cells, RED on the tenth pass's tip and GREEN on the cure in both engines; G-2, G-3 and G-5 in both modes; FINAL §3's crossfade readings; G-4 on the candidate.
- Stacks: over B19.

### 11.4.0

**B21. `bm-13-field.js`**
- Folder: `docs/tranches/BM/build/bm-13/`. Base: master. Gate: BM-0 landed (B26). Rounds: 1 to 3.
- Builds BM-13: FourierField on `@mkbabb/fourier` 0.2.0.
- Witnesses: a cell that reads the package's output RED on master (glass's own field) and GREEN on the cure, frame by frame, in Chromium and Playwright WebKit; G-4's bytes.
- Stacks: none known; it rebases onto master after 11.1.2 merges and lands in 11.4.0.

**B22. `bm-design-14-15.js`**
- Folder: `docs/tranches/BM/build/bm-14/` and `bm-15/`. Base: master. Gate: BM-0 landed; row 121's reading (B7). Rounds: design loops only, until two critiques in a row find nothing blocking.
- Builds: BM-14's discrete slider (whether it can run a row's full width with a site's own stop labels, atlas's answer 8) and BM-15's Blob body on row 121's reading. Each goes to the owner and to value.js when it converges.
- Witnesses: no RED or GREEN, since a design loop writes no code: the design's still and film on color's values and on glass's defaults, in Chromium and Playwright WebKit. The build after each design is its own lane, with its witness RED on 11.3.0 and GREEN on the cure.
- Stacks: none.

**B23. `bm-3-steps.js`**
- Folder: `docs/tranches/BM/build/bm-3/`. Base: master after 11.1.2 merges. Gate: BM-0 landed. Rounds: 1 to 3.
- Builds BM-3 step 1 (the tokens as single cubic-beziers, from `study/pass-2/delivery/curves.json`) and step 3 (the reduced-motion rule). Step 2 waits on keyframes' sampler.
- Witnesses: G-1, each `--spring-*` token one cubic-bezier, RED on master (today's `linear()` tokens) and GREEN on the cure; G-2, and G-5 in both modes, in Chromium and Playwright WebKit.
- Stacks: over 11.1.2's generator (row 34), `14739bca9`'s punch cap and its rewritten `btn.css` (K5 (c)), dock-frames' M2 fixed lengths.

### 12.0.0

**B24. `bl-1200-census.js`** (read-only)
- Folder: `docs/tranches/BM/build/census-12/`. Base: master. Rounds: 1.
- Builds nothing. It greps every site at its origin/master for every name 12.0.0 removes or moves: BM-9's list; the dock release's 17 names (Z-15); `--focus-ring-shadow`, `--dock-ring`, `--shadow-focus-ring`; HandMark; `--ease-cartoon-punch`; the stylesheet paths W-G.7 moves; `[data-reserve]`. It writes each name's MIGRATION row.
- Witnesses: no RED or GREEN, since it builds nothing: the grep lines per site and ref.

### Every BM wave

**B26. `bm-0-judge.js`** (K8)
- Folder: `docs/tranches/BM/`. Owner of the act: the orchestrator. Base: the precepts repo's `bm/precepts-wip` at `d58c980`. Rounds: 1 judge, and a fold if it does not read clean.
- Builds: the orchestrator applies `fold-part3b-precepts.patch` on the branch and commits it; one Opus judge reads the amendments against `study/pass-10/precepts.md`, both folds and the critiques; once clean, the orchestrator fast-forwards precepts `main`, pushes both, and bumps the submodule in glass.
- Witnesses: the judge's verdict, and `git -C docs/precepts diff origin/main bm/precepts-wip` matching the two folds' patches line for line.
- Time: Nov 30 00:00 to 06:00 (S4). It gates B20, B21, B22 and B23 (BM.md §5: "BM-0 (with the second fold's patch) before every wave").

---

## 6. Release steps

Each release follows the same steps, in order. Nothing in this list is run by this seat.

1. **Release branch.** `release/<n>`. A patch is cut from its base tag; a minor or major from master after the previous release merges, except 11.2.0 (D12). The worktree is outside the repo, a sparse checkout (everything but `docs/tranches/`, plus the docs files the sparse-checkout gate reads), pushed to origin.
2. **Patches in order.** One commit per row, or per lane where its record lands it whole. Each lands after its critic closes it, with `git apply --check` on the head first. A lane that closes ahead of one listed before it lands at once if it applies on the head and its tests pass there; the later lane rebases.
3. **ci.yml on the branch before the tag.** `push: branches: [master, "release/**"]` is on release/11.1.2 (`5269259a0`), on release/11.2.0 from its cut, and on master after 11.1.2's merge. CI must be green on the branch's last commit.
4. **Version and CHANGELOG commit.** `package.json` at the number; the CHANGELOG entry in consumer prose, with no ids, linted with the register pattern.
5. **Tag** through `scripts/release.sh`: a clean tree; demo:dist:build, prepublishOnly, verify:package and test:browser; the aurora and blob pixel floors (green and planted) and the flood plant; gate:exits; then `git tag -a`. Push the tag.
6. **release.yml with provenance**, on the `v*.*.*` tag: it checks the tag against package.json; runs typecheck, build, verify:package, demo:dist:build and npm test; installs npm ^11.5.1; `scripts/dist-tag.mjs` picks the dist-tag (latest when the version is above the registry's latest, `release-<major>` otherwise, next for a prerelease); `npm publish --provenance --tag <dist-tag>`. Read the run to green, then `npm view @mkbabb/glass-ui@<n> dist-tags`.
7. **Demo deploy.** deploy-demo.yml runs on the release workflow's completion, or by `workflow_dispatch` with the tag. Read the run and the live site.
8. **Notes to each site** that reads the release, in Mike's voice, signed "Thanks,\nMike", with no internal ids, each with the release's number on the day it is cut.
9. **Merge** `release/<n>` into master.
10. **Remove the worktree the same hour** (`git worktree remove`), and log it.

### 6.1 11.1.2

1. **Branch.** `release/11.1.2` exists, cut from v11.1.1 (`82d8691c8`), worktree `~/Programming/.glass-release-1112`.
2. **Patches in the order they are expected to land** (section 3.5):
   1. to 4. On the branch: `c282eb821`, `9cbb5a314`, `45843612b`, `5269259a0`.
   5. carousel, `design/carousel/cure.patch` (Nov 29, about 22:00);
   6. repin-ink (Nov 30, about 00:00);
   7. specular, `design/specular/cure.patch` (about 06:00);
   8. dock-frames, `design/dock-frames/cure-11.1.2.patch` (about 08:00; the shared clock helper);
   9. phone, `audit/phone-scroll/cure.patch` with the scrim inside it and `scrimDetentOpacity(t)` public as v11.1.1 has it (D3); `detents.patch` stays out (D15);
   10. repin-leave. Then `npm pack` on the branch through the guard, and the tarball to value.js.
   11. ports' early five (about 20:00), each its own commit;
   12. Blob (Dec 1, about 10:00);
   13. ports' other nine with section 2.3's rewrites, then CLASSIFY's rows and rows 146 and 176 (Dec 2, about 02:00);
   14. slider (about 02:00);
   15. surfaces' rows read clean (08:00, the cut);
   16. dock's rows read clean (08:00, the cut).
   - After step 10 the branch is merged forward into release/11.2.0 at each landing (D12).
3. **ci.yml.** On the branch; each push runs CI; the tag waits for green on the last commit.
4. **Version.** `11.1.2`, cut on the tag's day.
5. **Tag** `v11.1.2` through `scripts/release.sh`, after the iPhone gate or at D9's hour.
6. **release.yml.** dist-tag latest (11.1.2 > 11.1.1), with provenance.
7. **Demo deploy** from the tag.
8. **Notes,** each with the promises the records made corrected:
   - value.js, for colour, keyframes, fourier and daraksha: the two blockers cured, `leave-finished` at the last painted frame, the reduced-motion rows, daraksha's budget, and the punch token's new value for any line of theirs that reads it;
   - atlas: its rows, the MB rows, O-372's commits now upstream so its fork's copies can go, the focused range end ringing from 11.1.2 (row 146), and two corrections to CLASSIFY §3: HandMark takes `--hm-ink` from 11.2.0, not 11.1.2, with HandMark holding still; and any row of theirs that rides 11.2.1 instead (the home-bar pad, the surfaces rows unread at the cut), by name;
   - Home Assistant: LF-56, LF-57 and the LF rows in the release, the home-bar pad to drop, and the LF rows that ride 11.2.1; AvatarStack moves from the first minor to a later one (D13);
   - gaggle: O-298, O-349 and O-363's rows by name, those that ride 11.2.1, and its vendor build's reading;
   - daraksha (through value.js): the floating Card's room corner moves from the first minor to a later one (D13);
   - dns-analysis and slides: the 11.1.1 notice they are owed, and this one.
   If the slider lane misses the cut, the Home Assistant note and BM.md §6's line say LF-57 comes with 11.2.0 instead.
9. **Merge** release/11.1.2 into master, then master into release/11.2.0.
10. **Remove** `~/Programming/.glass-release-1112` the same hour.

### 6.2 11.2.0

1. **Branch.** `release/11.2.0`, cut from release/11.1.2 when the atlas minor lands (Dec 1, about 08:00; D12). A new sparse worktree, `~/Programming/.glass-release-1120`. Every later 11.1.2 landing and close fix is merged forward the same hour.
2. **Patches in order:** the atlas minor (`design/atlas-minor/cure.patch`, round 5 or 6); the M1 ports (B14); the asks (B15). After v11.1.2 merges: master merged in.
3. **ci.yml** is on the branch from its cut.
4. **Version.** `11.2.0`. The CHANGELOG, cut on top of 11.1.2's, lists every new public name and M-6's markup changes.
5. **Tag** `v11.2.0` through `scripts/release.sh`, on the merged tree, after the last critic.
6. **release.yml.** dist-tag latest, with provenance.
7. **Demo deploy.**
8. **Notes:** atlas (DataTable, the Dialog's origin, `run="plain"`, `hoverIntent`, ExpandableContainer's origin, the Command field, PagerDots' names, its three asks, the frame cap's rule, and the numbers of the later minors once fixed); value.js's four (the hover intent, the Slider box, HandMark holding still); Home Assistant; gaggle; dns-analysis and slides.
9. **Merge** release/11.2.0 into master.
10. **Remove** the worktree the same hour.

### 6.3 11.2.1

Branch `release/11.2.1` from v11.2.0. Patches as their lanes close: menus, rings, controls, reduced, demo, and the surfaces and dock rows unread at 11.1.2's cut, one commit per row. Its own close (B8's form). dist-tag latest. Notes name each row by the site that asked. Earliest tag about Dec 9 to 11.

### 6.4 11.3.0, 11.4.0 and 12.0.0

The same steps.
- **11.3.0.** Branch `release/11.3.0`, cut from master after 11.2.0 merges. Patches: the tenth pass's tip as one merge, then BM-1 and BM-2. Before the tag: daraksha's occasion spec on the candidate, the owner's Safari look and iPhone finger, daraksha's budget, every site grepped. dist-tag latest.
- **11.4.0.** Branch `release/11.4.0`, cut from master after 11.3.0 merges. Patches: BM-3, BM-13, BM-5, BM-6, BM-7, BM-4 with BM-3 step 2 if keyframes' sampler shipped, BM-14 and BM-15 if converged and shown, W-B.18's removals, F-16 to F-18 if built. Then BM-R1's gates, daraksha's occasion spec. dist-tag latest.
- **12.0.0.** Branch `release/12.0.0`, cut from master after 11.4.0 merges. Patches: BM-9 with Z-15 and Z-16, BM-10, BM-11 (with BM-8), BM-12 past its neck's frame count, W-R.1's band, W-G.7, W-J.1, the token deletions and HandMark's removal. Then BM-R2's gates, MIGRATION.md from B24's census, a `12.0.0-rc.N` under the dist-tag next for the sites' reads, then `v12.0.0` under latest.
- For each, the old line keeps its fixes under `release-11` only if a site stays on 11.x.

---

## 7. Round 2: the checker's blocking items, and how each was fixed

- **K1, scope rows 11.1.1 did not build.** Each now has a row and a state in section 1.1: 53 rows, 167 to 219.
  - Built or running: 179 (LT-21) is row 34's, and 215 (O-334 (g)) is row 75's.
  - In a named brief, 11.1.2's lanes:
    - B3: 176, 178.
    - B4: 167, 170, 180, 181, 182, 185, 187, 189, 200, 203, 205, 207, 218.
    - B5: 168, 177, 183, 193, 194, 195, 198, 201, 211, 214, 217.
    - B25: 169, 172, 188, 204, 208, 210, 219.
    - B7: 209, 212.
    - B8: 213.
    - Specular: 202.
  - In 11.2.1's briefs:
    - B6: 175, 184, 186, 190, 192, 206.
    - B10: 173, 174, 196, 197.
    - B11: 171.
  - Moved with their reasons: 191 and 199 (new defaults, to 11.3.0); 216 (new API, unspecified, to a minor).
  - Row 18's sweep was read too. It left two fixed waits, which are row 213's.
  - 11.1.2's demand is recounted above section 1.1: 151 rows, 523 seat-hours. About 120 rows land by the cut, since surfaces and dock cannot close their 60 rows in 4 rounds.
- **K2, row 35.** It is "specified, no lane" and goes to the dock lane (B5), with its witness: a 1.5 px `--dock-active-shadow` ring whole on every frame.
- **K3, semver.**
  - (a) The dock release's 17 deletions move to 12.0.0 (Z-15, D11, Q-20), so 11.3.0 removes no name. Numbering the dock release a major is stated as the other choice.
  - (b) `scrimDetentOpacity` is row 220: the public function stays as v11.1.1 has it (D3), and B1 carries the change if round 6 does not.
  - (c) The patch rule is stated under "Numbers" and applied row by row in section 1.1. Eight rows move (row 63 to 11.2.0 as M-25). Specular, the chip and the punch token stay, each on the fault it cures. Rows 221 and 222 rule specular's three tokens and `--ease-cartoon-punch`, and row 223 rules the loupe.
  - (d) Row 136 is corrected and M-22 is dropped. Row 67 takes the corner through the relay that ships.
- **K4, placements.**
  - (a) `detents.patch` is held until atlas's (d) is rooted, then rides the first release cut after it (D15). It is no longer 12.0.0's.
  - (b) The carousel's near snap, its commit at the lift (§1.2) and the autoplay (CR-06) are F-16 to F-18 in 11.4.0, by D10. T-16 is struck.
- **K5, shared files.** Table 2.2 adds:
  - (a) the `btn.css` block, `SelectTrigger.vue`, `DockTrigger.vue`, `ConfiguratorLayer.vue` and `disclosure.css` from repin-ink's 00:31 patch; section 2.3 names B3's three rewrites over them;
  - (b) dock-frames' M2 sweep (`btn.css`, `slider/styles.css`, the dialog's flash, `reveal.css` and the overlay sheets);
  - (c) B23 stacking over `14739bca9` and the M2 lengths;
  - (d) the 15 files wi8 and dock-frames share, which are in B19's M0 and its 72 to 84 h;
  - (e) the halo, which repin-leave owns.
- **K6, lanes beside their bases.** Table 2.3 gives each lane its base and the lanes it waits for. Each lane whose base lands late counts one rebase round. B15 now builds M-13 and M-14 first and M-15 after the slider lane lands (rows 149 and 152 moved there from controls), so 11.2.0 no longer ships M-15 without its base. B4, B3 and B25 start after the six running lanes land. B14 starts after the atlas minor and ports' early five. B16 and B17 leave 11.2.0.
- **K7, close lengths and limits.**
  - Section 3.1 takes the closes from the tags: 11 h, 70 h, 151 h and 305 h. It plans 70 h on two seats for each close, with 151 h as the high.
  - D12 runs 11.2.0's close beside 11.1.2's, since without it 11.2.0 tags after atlas's Dec 8 build has started. D13 makes 11.2.0 atlas-only.
  - D5 is restated: folding saves one close of 3 to 6 days but not a date.
  - Sections 3.4 to 3.6 are restated: 11.1.2 publishes about Dec 5 and 11.2.0 about Dec 6, and 3.6 gives the dates under each risk.
  - The supply in 3.2 adds the weekly-limit stop (−156 seat-hours). Section 3.1 adds the heavy-run cap and the WebKit lock's readings from the guard log.
- **K8, BM-0.** B26 is its gate for B20 to B23, owned by the orchestrator, Nov 30 00:00 to 06:00. It also gates 11.3.0 and 11.4.0.
- **K9, gates, questions and promises.**
  - The gates: daraksha's occasion spec is a gate of 11.3.0 and 11.4.0; atlas's "no box moves" bound is a gate from 11.2.0 on; FINAL §3's crossfade readings are 11.3.0's.
  - Q-6 is restated on R1's rule, and M-5 says which rule `useSpring` follows.
  - Q-10 (the `document.body` origin) and Q-11 (specular's Safari read) are added.
  - The promises: LF-57 and the range ring stay in 11.1.2 through B25 and B3, which keeps Home Assistant's answer, BM.md §6 and CLASSIFY §3's ring line. 6.1's notes correct `--hm-ink` to 11.2.0, and tell Home Assistant and daraksha that AvatarStack and the room corner move. Section 2.1 no longer names LF-57 as a remainder row.

**The checker's items that did not block.**
- Row 18's sweep is answered under K1.
- The zone model now reads the log as not linear and gives a range.
- Row 2 left the "Closed" table.
- M-16 is "specified" (`hassio-r14/PLACED.md:7`).
- W-R.1's paint half of O-221 is T-19, and W-J.2 is Z-17.
- 13.0.0 has its line in 1.7.
- Q-13 carries dials's 4.48 and 4.36.
- The round counts follow the records (section 3.1).
- M-6's markup changes go in the CHANGELOG.
- B2 states that the `cont` cell's RED is read on v11.1.1 first. B5 names specular's `controls.css` and `DockControl.vue`. B6 names the phone cure's `DropdownMenu.vue` and `DropdownMenuContent.vue`.

---

## 8. The orchestrator's rulings (2026-11-29 01:45, on round 2 and its check)

Binding on every lane below. Where a brief in section 5 and this section differ, this section holds.

- **D1-B, the early freeze, is the default** (the check's L7: the four closes' median is about 110 h, not 70). 11.1.2 freezes **Nov 30 18:00**. It carries the four commits on the branch, ports' early five, and each running lane its critic has closed by then: carousel, phone, repin-leave, repin-ink, dock-frames and specular. Three lanes are required: repin-leave and repin-ink (value.js's two blockers) and the phone cure (the owner's O-419). The freeze waits for them until **Dec 1 18:00**. Any other lane not closed at the freeze rides 11.2.0 as fixes or 11.2.1, by the patch rule.
- **D12, with the cut moved up.** release/11.2.0 is cut from release/11.1.2 at the freeze. Every later 11.1.2 landing and close fix is merged forward the same hour, never the reverse.
- **D13 stands:** 11.2.0 is atlas-only (M-1 to M-15, M-25). **D3, D4, D10, D14 and D15** stand as written. **D5 and D16:** no.
- **D2 waits** for the carousel's critic-8. The check's L2 holds: isolation is refuted by the eighth fold. The ruling, when it comes, chooses between the dimming held at 1 under reduced motion (question 5's B) and excepting the cells.
- **D7:** `fit` ships named in P5 with DESIGN §9's text unless the owner answers otherwise by Dec 3.
- **D8 and D9 go to the owner:** the reboot windows, and the iPhone gate on the 11.1.2 candidate. D9's hold runs to **Dec 4 12:00** under D1-B; after it, the tag goes on the engine witnesses and atlas is told the phone steps are unread.
- **D11 goes to the owner (Q-20), with L4's cost stated:** keeping the 17 names in a minor means restoring at least 453 lines on wi8 and rebuilding `#search` on the redesign. The tenth pass reads that cost in lines and bytes before the dock release takes its number.
- **L1:** B26 is dropped, because BM-0 landed on 11-27 (precepts 2daa6ac, glass 1d5b5a3d0). BM's gates on it are met.
- **L3:** each running lane that rewrites `runExitClock` (phone, repin-leave, dock-frames) lands in that order, and the second and third count a rebase round. The cap that lands is the one dock-frames builds (`composables/motion/core/framePace.ts`), and rows 40 and M-5, Q-6 and B13 name it as built, not as R1 first worded it.
- **L5:** O-350's unbuilt half has one owner, B11 (the reduced-motion lane, 11.2.1). BM-3's step 3 builds on what B11 lands. 11.1.2's notes say O-350's second half is not in it. Q-7 changes: the Dialog's reduced fade keeps the shared hold in 11.2.0 and moves with O-350 in 11.2.1.
- **L6:** the rows left out are placed:
  - O-434 G-1's two contexts and CLASSIFY row 39's foot-dock read go to the phone lane's next round (11.2.1 if it closes without them).
  - O-325 (b) and O-324 (d) go to B7.
  - LF-15's 11.1.2 half with O-390 (e) goes to B4.
  - O-297a's C-28 and R-01 to R-03, O-292a row 14, O-377a's LF-2, LF-7, LF-9 and LF-13, and O-341's three reads go to B4 to read first and place, built where they are faults with no API and routed with a line otherwise.
- **L8, the three later releases.** They cannot publish final inside the week. The tenth dock pass alone is 72 to 84 h and starts on 11.1.2's merged tree, BM-4 waits on keyframes.js's sampler, and 12.0.0 follows both. The fallback:
  - The tenth pass's reading (H1 to H10) starts on `bl/dock/wi8` over release/11.1.2 as soon as a seat frees after 11.2.0's lanes, rather than after the merge.
  - Each later release publishes a release candidate under the `next` dist-tag as its lanes close, and the final after its close.
  - No folding for now. The owner hears the numbers.
- **L9 and L10:** each lane reads section 2.2 and L9 for its own files before its first build. Specular's touched-sheet witness (row 202) goes to B4.

**The order seats are given, as each frees:** B3 (ports; its early five gate the freeze), B13 (the atlas minor's round 5), B15 (the asks), B14 (M1 ports), B25 (the slider), B4 (surfaces), B5 (the dock), B7 (the Blob), then the 11.2.1 lanes and the tenth pass's reading.

**Amended 2026-11-29 07:00, the frame clock (rows 40, M-5, Q-6, B13).** The cap is stateless: each frame advances by its real interval, capped at one 30 Hz frame, from one shared function (dock-frames round 5, `bl-dock-frames-r5.js`). The estimate in round 3's and round 4's `framePace.ts` is cut. B13 and every later lane take the function as dock-frames lands it.

**Amended 2026-11-29 07:40, repin-ink closed (952126cf2 on release/11.1.2).** Its critic's should-fix notes are routed:
- The tooltip's and the Accordion content's reduced fades (183 to 200 ms, over P6's 150 ms) go to B11, the reduced-motion lane (11.2.1).
- A floating or wide menu plate in dark over a light or white page reads its row names at 1.31 to 1.63:1, the same on v11.1.1. B4 (surfaces) reads it first and places it, a fault under the 4.5:1 floor.
- The highlighted row's shortcut in light over colour's light page (3.15) goes to B4 with it.
- `sheet-animate`'s new comment names a 150 ms clock that no reading backs. The 11.1.2 close corrects the comment or reads the clock.

**Amended 2026-11-29 14:10, the phone lane (rows of O-441 and G-2).** The detented sheet's compositor slide leaves 11.1.2. Rounds 5 and 6 each found a new detent-engine edge under it. 11.1.2 takes the phone cure without it; `slide.patch` rides 11.2.0 with round 6's late-host and growth cells as its witness, and atlas and Home Assistant are told. The dock-frames and phone conflict is ruled: `done` runs on the frame after the last painted frame, and dock-frames widens its two frame-cap test bounds by one frame at landing.

**Amended 2026-11-29 15:15, daraksha's budget (O-445).** The owner raised daraksha's caps (490 KB total, 130 KB Scripture). Row 32's gate relaxes: no lane is blocked for growing daraksha's entry, and each close reports daraksha's per-route bytes against the new caps.

**Amended 2026-11-29 16:25, atlas-minor's reduced fold (B13, round 6's R6-5; DESIGN §9).** Under Reduce Motion, M-2 keeps the eased widths. A stopped width moves the other columns 34.5 to 37.8 px in one frame, and nothing changes instantly. P6's 150 ms bound holds in Chromium (125 to 140 ms). WebKit's 173 to 340 ms in three steps is WebKit laying the table out on every frame. NOTE-atlas records it as a reading, not a gate. The owner can rule the other way by Dec 3 12:00 (the same date as D7). With this ruling, M-2 leaves review once round 7's browser readings hold.

**Amended 2026-11-29 19:55, dock-frames' item 6 (round 6's E1).** The 0.1 % spring horizons stay in 11.1.2: they cure the spring's tail, which was cut before it settled. A spring curve played over a length that is not its own spring's clock now runs faster by its row's factor (press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26). Glass's own such lines move, each onto its spring's own clock or onto a non-spring curve at its v11.1.1 length, whichever keeps its look. Every site note names the site's own lines with the factor and both choices. Round 7 builds this (`bl-dock-frames-r7.js`).

**Amended 2026-11-29 21:45, the owner's Dec 2 date (O-446) and keyframes 6.6.0 (O-447).** The owner wants all atlas and SCI work done by Dec 2. 11.1.2 still freezes Nov 30 18:00, and waits until Dec 1 18:00 for repin-leave and the phone. 11.2.0-rc.1 goes under `next` as soon as B13, B14 and B15 close, aimed at Dec 1 and Dec 2 at the latest. It is atlas's route to the dock, rail and exit cures, because atlas's planted line can't take them as ports. The carousel and HandMark's row reach atlas's line as ports. keyframes.js 6.6.0 (the spring sampler BM-4 waits on) is aimed at Dec 1.

**Amended 2026-12-01 11:20, after the owner's pause (Nov 29 22:40 to Dec 1 11:15).** The pause cost about 37 hours. The 11.1.2 freeze moves from Nov 30 18:00 to Dec 2 18:00. The phone cure and repin-leave are required for it; dock-frames rides 11.1.2 if its critic closes it by then, else 11.2.0. release/11.2.0 is cut now from release/11.1.2 at 697e7b750 (D12), and every later 11.1.2 landing is merged forward. 11.2.0-rc.1 goes under `next` as soon as B14, B15 and B3 close, aimed at Dec 2 and Dec 3 at the latest; atlas's Dec 2 date (O-446) rides on it. B13's M-6, M-3 and M-1 land on release/11.2.0 now. M-2, M-4 and M-5 land after dock-frames, the phone and repin-leave are merged forward (LIVE, "Atlas-minor (B13) closes at round 8").

**Amended 2026-12-04 08:05 and 08:15, three rulings: two on the sheet lanes, one on the Blob.**
- **Row 203 against MB-08** (ruled 04:00): row 203's spring back wins. A release the host refuses springs back to its rung, and a host that answers yes later closes the sheet from its rung. No close request that can answer "later" is added. MB-08 drops its hold where the finger left it, along with the two tests for that hold. MB-08 lands only with or after row 203 (sheet-rows round 3's S3: under Reduce Motion, MB-08 alone moves a refused release about 497 px in one frame).
- **`useSheetDetents` called alone** (sheet-rows round 3's S4): it keeps a spring. With no parts to slide, the composable eases its open and close on the scalar as the base does, so nothing lands at once. The standalone form is public on `./sheet`, so removing it would break semver in a minor. No consumer calls it, so the spring is the base's behaviour kept, not a new promise. MB-08's new options and its return member stay off the public surface (ruled 04:00).
- **127a's held frames on a slow device** (Blob round 4's S1, ruled 08:15): as built. A paused Blob's new colour eases on every tier, color's software tier included. The pace rule (land on the next frame on a loop slower than 50 ms) would leave that tier, 127a's main case, landing a pick in one frame. color is given the cost (about 25 long tasks per pick, estimated) and asked whether its budget carries it. The pace rule is the follow-up if it does not.
- **GM-12's hand-off scope** (dock-rail rounds 8 to 10, ruled 09:06): on a change back, the hand-off takes up only the animations glass made, which are the rim's glide and the fade's own. Every other animation in the region is left alone: no pause, play, finish, seek or currentTime write. Each of the three rounds found a new way the hand-off overrode a site's own animation. The cause is the scope, so the cure is the scope. A site animation in a persistent seat may step at the hand-off by what it ran during the 140 ms fade, and that residual is named in SITES.
- **GM-12's running copy** (dock-rail round 11's S1, ruled 10:27): the fade's copy runs a page's running animation from the original's start time on the page's clock, instead of holding it at the fold. This is the root of the residual the 09:06 ruling accepted. The real region's page animations are still never written to.
- **A held slider's press sign** (rc.4's release steps, ruled 11:57): a held slider shows its press in its fill's ink, never in its shape. Rows 150 and 219 removed the squash and the ink shed, so a held slider showed the hand only by its value moving, which the breath-of-life law rules out. Under motion the ink step eases on the press clock; under reduced motion it changes on a zero clock. The exits cell 'still · a Slider holds still under reduced motion' reads the ink instead of the transform. rc.4 is tagged with this row.
- **GM-12's shadow residual** (dock-rail round 14's S1, ruled 17:09): the dock's shadow dropping about 0.05 in one frame at the fade's end, only when a site turns the shadow off during the 140 ms fade, is accepted for 11.2.0 as a named residual; its cure rides 11.2.1's reduced-motion lane. If GM-12 does not hold after round 16, it moves to 11.2.1 and the capsule slot re-cuts over the bare head.
- **B27's and B28's seats** (the booking seat's train file, section 7; ruled 17:24): each takes a seat that T-17's lane or B16 frees, so glass stays at four seats. A row that misses 11.3.0's cut moves to 11.4.0, and the letters say so.

## 9. The 2026-12-04 placement (the totality audit's booking seat; merged 17:24)

The owner's order of 2026-12-04 (pick up the last month's tranches in totality; drop no work) produced `resume/totality/TOTALITY.md`, whose booking seat placed or retired each of its 282 dropped keys (`resume/totality/placement/PLACEMENT.md`, two critic rounds). Its train rows are part of this train, as written in `RELEASE-TRAIN-PLACEMENT.md`:

- 11.2.1: rows 225 to 248, in the eight planned lanes.
- 11.3.0: T-20 to T-50 (T-23 withdrawn), in B19, B20, B16 and T-17's lane, with two new lanes, B27 (DataTable's minor rows) and B28 (the sites' additive asks).
- 11.4.0: F-19 to F-37 (F-11 changed), with lanes B29, B30 and B31.
- 12.0.0: Z-18 to Z-28 (Z-2, Z-10, Z-13 and Z-15 changed), with lanes B32 to B37. BL closes with 12.0.0; its FINAL.md lands beside BM's (Z-28).
- Retired: 23 wave rows in `waves/INDEX.md`, each with its reason.

Where this section and a row above disagree, the placement file's row wins for the rows it names.

## 10. Atlas's 12-04 relay (the triage run's bookings; merged 2026-12-05 00:54)

Atlas's relay of 2026-12-04 (G-1, G-2, its never-sent rows and its question 7) was triaged by `bl-1204-atlas-relay.js`, two rounds; its rows are part of this train as written in `RELEASE-TRAIN-ATLAS-1204.md` (rows 250 to 254 in 11.2.1, M-27, T-51 and F-38, and the changed rows it names). The answer went to atlas from `design/atlas-relay-1204/ATLAS-REPLY.md`.

- **G-2** is MB-08's (rc.5): the whole-sheet slide ends wholly off screen; its cell joins MB-08's witnesses.
- **G-1 (M-27) moves from rc.5 to 11.2.1** (ruled 00:54). It has been in glass since 10.1.5 (`3d811caba`), so it is not a regression of 11.2.0. Both rounds' cuts kept atlas's figure dock still on open, but each brought a fault the critic read: a scrolled seat taking presses inside Enlarge's edge, then a 4 px step and a ResizeObserver loop at the fit edge, keyed on `data-run-fits`. The 11.2.1 cure is one rule that keeps the room off any reading the room changes: `max(gap, reserve + 2px)` beside the leading region, folded and open, with the run's box and clip about 2 px off a persistent seat. Its cost is atlas's figure dock resting at 150 px instead of 148. That width is the owner's call; the default is 150 (the critic's other shape, `calc(gap + reserve)`, rests at 152).

