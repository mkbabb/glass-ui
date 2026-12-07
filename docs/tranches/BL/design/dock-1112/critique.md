# The 11.2.1 dock lane: critique

## Round 1

Critic: claude-opus-5-5, 2026-12-06 from 07:32 to 07:57 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read the brief (RELEASE-TRAIN.md B5, sections 2.3 and 8; RELEASE-TRAIN-CHECK.md round 2's B5 items), the resume note, the lane's ROOT, LANDING and SITES, `cure.patch` and the eleven row patches whole, the dwell fold's LANDING, reduced-1121's and controls-1121's LANDING, controls' row 0008, its ROOT item 1 (b) and its CHANGELOG lines.

Base: release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), read at 07:32 and again at 07:57. `v11.2.0` is not tagged.

### Verdict: holds after fixes

Rows 02, 03, 05, 06, 07, 08 and 09 hold. Rows 01, 04, 10 and 11 do not hold as written. The DOCK-BYTES routing is not within the brief's routes. Each is below with its reading.

### How I read it

- **Tree.** `trees/c1`: a `git archive` of `24cb192d1` without `docs/`, its own git root, `node_modules` a link. Tags: `base`; `fold` (the dwell fold `126421447c89…`); `reduced` (reduced-1121 `5e8352d0f97b…`); `stack` (controls-1121 `528fbe8a9b50…`, the patch written at 07:23); `cure` (this lane's `cure.patch` over `stack`).
- **Stacking** (`tools/critic-r1/stack.sh`, `readings/critic-r1/stack.log`).
  - Every row applies alone over `fold`, `reduced` and `stack`; 08 and 10 do not apply over `base` alone, as LANDING says.
  - `cure.patch` applies in the four orders of section 2.3 (fold first, then cure, reduced and controls in any order).
  - The eleven rows in order give `cure.patch`'s tree over the fold.
  - All twelve sha256 sums match LANDING.
- **Unit witnesses** (`tools/critic-r1/unit.sh`, guarded light vitest, `--maxWorkers=2`). Each is read on `cure`, then with `src/` taken back to `stack`'s and the cure's tests kept.
- **Browser witnesses.**
  - Pages: `tools/critic-r1/page`, built over `stack` (RED) and `cure` (GREEN) by `tools/critic-r1/build-page.sh`.
  - Probe: `tools/critic-r1/probe.mjs`, served through `page.route`, one browser per run, a new context per cell and tree, each closed in a `finally`.
  - Engines: Chromium 149.0.7827.55 headless shell and Playwright WebKit 26.5. WebKit ran under `guarded --exclusive webkit`. No run was refused or stopped.
- **Trace.** `tools/critic-r1/trace.mjs`: Chromium `devtools.timeline` with stacks.

### Blocking

**B1. Row 11 cures what controls' 0008 already cures, and its test fails over the controls patch the lane names.**
- Controls-1121 round 2 (`528fbe8a…`, 07:23) carries row 0008, "a tap on a tab of a layer switcher whose list is the drag handle selects that tab". It works in `useDragMorph.ts`, the shared root that holds the pointer: a press under 8 px on a control inside the handle has its captured click sent on to that control. The lane checked that row 11 applies over that patch, but read its witness over controls' round 1 (`ab366c3b…`), which had no 0008.
- Browser, `layers3` (the lane's cell, as built). On `stack`, with no row 11, a mouse click on the third tab selects `c` in Chromium and in WebKit, and so does a tap. On `cure` it is the same. Row 11's witness does not bite on the stack (`readings/critic-r1/chromium-light.json`, `webkit-light.json`).
- Unit:
  - On `stack`, `DockLayerGroup.tab-click.test.ts`'s selecting case passes without row 11.
  - Its second case, "leaves a press that travelled past the slop to the drag", fails on `cure` and on `stack` ("expected 'c' to be 'a'"; `unit-new-cure.log`, `unit-dock-motion-cure.log`). The case moves the press 50 px with no `pointermove`, so 0008 still holds the tab and sends the click on.
- Kept together, the two cures disagree on the slop (8 px in 0008, `DOCK_LONG_PRESS_SLOP_PX` 10 px in row 11). A press that travels 8 to 10 px is a drag to 0008 and a tab click to row 11, so the spring's snap and `selection.select` both write.
- The two CHANGELOG lines also disagree about the base. Controls says a tap did nothing; this lane says a tap reached its tab and only the mouse failed.
- Needs: one cure. 0008 is at the root, so row 11 comes out of `cure.patch` and its CHANGELOG and SITES lines go. If the orchestrator rules 0008 out, row 11 lands alone, with a slop test that sends the travel as `pointermove`s.

**B2. Row 04 removes the only ring a keyboard user has on the expand's fallback, and leaves the same ring on a layered dock.**
- The cure's own comment names the fallback: the run's pane takes focus "or the expand's fallback when no seat can take focus". `focusFirstSeat` in `GlassDock.vue` focuses the pane there, so that a dock whose open face holds no focusable seat is not a keyboard trap.
- `fallback` cell: a press dock whose open face holds two text spans. Tab to the summary, then Enter.

  | engine | `stack` | `cure` |
  | --- | --- | --- |
  | Chromium | focus on `.dock-layer--full`, `:focus-visible` true, outline `auto 1px` | same focus, outline `none` |
  | WebKit | same focus, outline `auto 3px` | same focus, outline `none` |

  On the cure, focus is on the pane with nothing painted.
- `facering` cell: a `DockLayerGroup` dock, a press on the active face between seats, then the key `a`. The press focuses the active `.dock-face`, which carries `tabindex="-1"` (`DockLayer.vue:87`). The key rings the whole face on both trees: `auto 1px` in Chromium, `auto 3px` in WebKit. The rule names `.dock-layer--full` only, so a layered dock keeps the fault the row cures.
- The cause is that a pointer press between seats moves focus to a non-control container. Taking the ring off that container hides the focus it was given. That is a masking cure, and it removes a visible focus the base had.
- Needs: a cure at the press. A pointer press whose target is the pane or a face, and no control in it, leaves focus where it was. The fallback keeps its ring, and both containers are covered. The lattice census line goes with it.

**B3. Row 01 adds a one-frame corner step on a rounded or card capsule dock under a host corner.**
- ROOT names this as not run ("the leading corners still inherit while morphing"). Read here (`caprnd`: `shape="rounded"`, the invitation's unlayered `border-radius: 999px`, folded by an outside press, the plate's corners sampled each frame).

  | engine | `stack` | `cure` |
  | --- | --- | --- |
  | Chromium (`chromium-cap.json`) | the seam paints 0.45 px at rest and through the fold | the seam paints 16 px at rest, then 0.45 px on the fold's first frame |
  | WebKit (`webkit-cap.json`) | same as Chromium | 16 px to 0.45 px in one frame |

  The base is square throughout. The cure makes the seam round at rest, then square in one frame of 15.5 px, and back again at the open's last frame. Nothing changes instantly. By source, `shape-card` takes the same path, since only `.shape-pill[data-morphing]` writes the leading corners mid-morph.
- The pill, the invitation's own case, holds (`cappill`, Chromium light and dark, WebKit):
  - The cure's seam is 28 px at rest and eases down the neck through the fold.
  - The stack's seam is 0.78 px at rest and steps to 28 px on the fold's first frame, so the cure also takes away a 27 px step the base has.
  - Under Reduce Motion the real plate goes from open to folded as the fade starts on both trees, with the cure's rest corner 28 px. The fade's copies were not read.
- Needs: the plate's leading corners leave the root's corner in every capsule posture, the morph included, for every shape. That is the `:is(.expanded, .always-expanded, [data-morphing])` arm, counter-scaled by m as the pill's morph rule is. Then read `caprnd` and a card cell through the fold and the open in both engines.

**B4. Row 10's claim about the lift is not what a phone shows, and its test lifts in a way no engine does.**
- The hold holds. `fingerhold` (Chromium, `isMobile`, 390 wide, `(hover: none)` and `(pointer: coarse)` true; a CDP touch held 7.5 s on a seat of a dock mounted open, `chromium-fingerhold-mobile.json`):
  - On `stack` the dock folds under the finger at about 5.5 s.
  - On `cure` it stays open for the whole hold.
  - The lane did not run this read.
- The lift:
  - The engine sends `pointerup`, `mousedown`, `focusin` and `click`: the tap's own compatibility events.
  - The cure's dock then stays open for at least 10 s, with focus on the seat.
  - The stack is the same after the lift: it reopens on that click and stays open.
  - So after the lift the dock behaves as after any tap on a phone. It does not "fold by its wait after the lift", as ROOT, the CHANGELOG line and SITES ("the dock folds after its usual wait once the finger lifts") say.
- `GlassDock.finger-rest.test.ts` lifts with `pointerup` and `pointercancel` together, which no engine sends. That is why the unit case folds and the browser does not.
- Needs:
  - State what a phone shows after the lift.
  - Make the test's lift the engine's sequence.
  - Name the after-tap hold (no fold by the wait while a tapped seat keeps focus on a phone) to the dwell fold's owner as a reading of the fold, not of this row.

**B5. DOCK-BYTES: nothing was slimmed, and the routing reason is not one of the brief's routes.**
- The ask was to slim each rc.5 dock row at its root, with `npm pack` and the chunk's gzip before and after. The brief's routes are a read only an owner or a device can make, and a public name.
- The lane measured each row's cost and routed GM-12's fade (3.4 KB gz) and the capsule (1.7 KB gz script, 1.1 KB gz CSS) to 11.3.0 as "a new design". Its own ROOT names a slim that is not a new design: the capsule's vertical arm repeats each horizontal rule with the axis swapped, and one rule per pair over an axis property could fold them. It says "Not measured".
- Needs: build and measure that fold, or have the orchestrator rule the routing. This is the lane's item, not a row's: rows 02 to 09 can land without it.

### Rows that hold, with what was read

- **01, the pill.** As above (B3): the invitation's case holds in both engines, light and dark, and removes the base's step. B3 is the rounded and card arm.
- **02.** Holds as computed. On a 1 px bar the stadium resolves to a 0.5 px cap radius, so the painted change is sub-pixel at 1x. The lane read computed style only, with no capture. Not blocking.
- **03.** Holds. It stacks beside reduced's row 06 in `tab-button.css`.
- **05.** Holds. At origin/master, atlas (`bbcbd503`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) and hassio-config (`a820751bb`) were grepped for `data-reserve`. The only code hit is value.js's spec comment, which SITES names. The rest are value.js's audit docs.
- **06.** Holds as the lane measured it. The 360 to 430 read (rows 194 and 98) is open, and SITES asks daraksha to check its phrase tray at 390. Read it on this cure in round 2 before the row lands.
  - The brief's witness for 195 is "every dock target's box 44 px". The DockTrigger's box is 34 px and takes taps over 44 px by its hit slop, which the base chose (`touch-floor.css`). State that reading against the brief, or get the ruling.
- **07.** Holds.
  - `font` cell: two docks whose seats are set in a TTF served 1.5 s late, read from commit. On both trees the open dock mounts at `--dock-expanded-px` 333.5 px and ends at 401.4 px once the font lands, and the folded dock opens to 401.4 px. The observer carries the font in Chromium and WebKit.
  - Trace (`trace-mount.json`, `trace-mount-font.json`, three runs each):
    - With no font pending at mount, both trees have 6 layouts and 10 forced passes.
    - With the font pending, the stack has 10 layouts and 17 forced passes; the cure has 7 and 13.
  - So the saving is real when a web font is still loading. The CHANGELOG line could say "after web fonts land" rather than "at mount".
  - The brief joins 87 to 89 in one seat with a first-paint list. `--dock-expanded-px` and `--dock-collapsed-px` read the same on both trees here. `data-run-fits`, `--dock-run-room-block` and `--dock-plate-cross-px` were not read by the lane or by me.
- **08.** Holds in both engines. LANDING's WebKit line can change:
  - `frametap` cell: a finger's tap on a seat, then a mouse press into the frame, which moves focus into it in Playwright WebKit.
  - The cure folds at once in both engines (`ccccccccccccccc`). The stack folds 300 to 400 ms later by the fold's focus leave (`eeeccc…`), in both engines.
  - iPhone Safari, where a tap gives a button no focus so only the blur path folds, is still the owner's read.
  - Should-fix (not blocking): the blur reads `document.activeElement`, and for an iframe inside a shadow root that is the host. My `shadow` cell reads `DIV` with an inner `IFRAME` in both engines, so the dock does not fold there. The file already has `deepActive()`, which `focusRests` uses.
  - Should-fix: the touch gate leaves out a press dock with a mouse, which keeps its six-second window after a click into a frame. SITES's "A mouse dock still folds when the pointer leaves" is not true of a press dock.
- **09.** Holds; one line.
  - The witness page sets the rail to 40 px, where the cells shrink and the pips overlap, so it shows the cut on a composition that is already broken. The cut a site would meet is more likely the worm's travel to an end pip at the rail's own size, which neither of us read.
  - `worm-containment.test.ts` pins the declaration by a regular expression over the source, a source gate.
  - Not blocking.

### Unit and type checks on the cure

- New tests, cure: 89 passed, 1 failed (row 11's slop case, B1).
- New tests, RED with `src` at `stack`: the fonts-wait, frame-tap, finger-rest and worm-containment cases fail. Row 11's selecting case passes (B1).
- `tests/components/custom/dock`, `tests/composables/motion`, `tests/components/pager-dots` and `tests/components/dark-mode-toggle` on `cure`: 526 passed, 1 failed (the same case), 1 skipped (`unit-dock-motion-cure.log`).
- `vue-tsc --noEmit` on `cure`: exit 0 (`typecheck-cure.log`).
- The register pattern finds nothing in ROOT, LANDING or SITES.

### Semver and consumers

No row adds or removes a name on any package entry. Row 11's constant is internal, and B1 removes it anyway. Consumers were read only for `data-reserve` (row 05) and for frames (row 08: daraksha's `src/embed/EmbedSlice.vue` is the one iframe a site renders at origin/master, and SITES tells daraksha).

### Not run by this critic

- Dark for `fallback` and `facering`: an outline's style is the same in both schemes.
- Reduce Motion for rows other than 01's pill.
- The bundle figures: not rebuilt, the lane's numbers taken as read.
- A site's own build over the cure.
- Every Safari, iPhone and touch-laptop read.

### Trees

- `trees/c1` (31 MB, with `cpage/`, `cpage-dist/` and `cpage-dist-stack/`, 564 KB each built) is kept for round 2's critic, with tags `base`, `fold`, `reduced`, `stack` and `cure`.
- `trees/d1` is the build seat's.
- Nothing was deleted this round.

## Round 2

Critic: claude-opus-5-5, 2026-12-06 from 08:43 to 09:18 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read round 1 above, the lane's ROOT, LANDING and SITES as written at 08:42, `ORCH-RULINGS.md` (08:28), and `cure.patch` and the twelve row patches whole.

Base: release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), read at 08:43 and again at 09:14. `v11.2.0` is not tagged.

### Verdict: holds after fixes

Round 1's five blocking items are cured, withdrawn or ruled. Rows 02, 03 and 05 to 13 (11 withdrawn) hold. Row 04 stops a mouse press from focusing two kinds of editable text in a dock (B1). Row 01's code holds, but its CHANGELOG and SITES lines claim a case the lane did not read, and it does not hold (B2). The DOCK-BYTES text in LANDING, ROOT and SITES predates the 08:28 ruling (S1).

### How I read it

- **Tree.** `trees/c1` again, with two new tags: `stack3` (the fold, reduced-1121 `5e8352d0f97b…` and controls-1121's round 3 `2bf37c692ab2…`, in that order over `base`) and `cure2` (`cure.patch` over `stack3`).
- **Stacking** (`tools/critic-r2/stack.sh`, `readings/critic-r2/stack.log`):
  - Each row applies alone over the base, the fold, reduced and `stack3`, except 08 and 10 over the base alone, and 12 anywhere without 01, as LANDING says. 12 on 01 applies over the base, the fold and `stack3`.
  - `cure.patch` applies in the six orders with the fold first, and does not apply over the base without the fold.
  - The rows in order over `stack3` give `cure2`'s tree, and `cure.patch` reversed on `cure2` gives `stack3`.
  - Every sum matches LANDING. `cure.patch` touches no file of row 11, so round 1's B1 is closed.
- **Unit witnesses** (`tools/critic-r2/unit.sh`, guarded light vitest, `--maxWorkers=2`): each read on `cure2`, then with `src/` taken back to `stack3`'s and the cure's tests kept.
- **Browser witnesses.**
  - Page: `tools/critic-r2/page`, built over `stack3` (RED) and `cure2` (GREEN) by `tools/critic-r2/build-page.sh`. Cells: `cap-<pill|rounded|card>-<h|v>-<999|none>` (a capsule dock whose three seats fit, with or without a host's unlayered `border-radius: 999px`); `ovf-…` (the same with twelve seats in a 300 px box, so the run overflows and the cut cap runs); `plain-…` (an overflowing dock with no capsule); `cedit` (editable text in a dock's run); `frametap`, `presstap` and `shadow` (round 1's frame cells).
  - Probe: `tools/critic-r2/probe.mjs`, served through `page.route`, one browser per run, a new context per cell and tree, each closed in a `finally`. A capsule cell rests open, folds by a press outside, rests folded and opens by hover, with the plates' painted corners (the smaller radius, times the engine's fit factor and the scale) read every frame. A step is the largest change between two frames.
  - Engines: Chromium 149.0.7827.55 headless shell, light (every cell), dark (`cedit`, `cap-card-h-999`, `cap-rounded-v-999`, `ovf-card-h-none`) and Reduce Motion (`cap-pill-h-999`, `cap-rounded-h-999`, `cap-card-h-999`, `ovf-card-h-none`); Playwright WebKit 26.5, light, a subset of each kind, under `guarded --exclusive webkit`. No run was refused or stopped.
  - My first Reduce Motion pass read a fade copy as the plate (the fade puts its copies before the plate). The reading below is the second pass, with `:not([data-copy])`. `tools/critic-r2/reduce-diag.mjs` traces the real plate and every copy frame by frame.

### Blocking

**B1. Row 04: a mouse press no longer focuses a `contenteditable="plaintext-only"` or `contenteditable=""` element in a dock's run.**
- `PRESS_FOCUS` is `FOCUSABLE_SELECTOR` plus `[tabindex]`, frames and media with controls. `FOCUSABLE_SELECTOR` (`src/components/_shared/focus.ts`) names only `[contenteditable="true"]`. A press on any other editing host climbs to `.dock-layer--full`, which has `tabindex`, so the row prevents the `mousedown`. The host gets no focus and no caret. The dock's own `shell.css` gives `.glass-dock :is(input, textarea, [contenteditable])` text selection, so the dock already treats every editing host as a field.
- `cedit` cell: focus on a button outside the dock, then a mouse click on each element in the run.

  | target | `stack3` | `cure2` |
  | --- | --- | --- |
  | `contenteditable="plaintext-only"` | focused | focus stays on the outside button |
  | `contenteditable=""` | focused | focus stays on the outside button |
  | `contenteditable="true"` | focused | focused |
  | `<input type="text">` | focused | focused |

  The same in Chromium light and dark and in WebKit (`chromium-light.json`, `chromium-dark.json`, `webkit-light.json`).
- No site puts an editing host in a dock at origin/master. value.js's picker readouts are `plaintext-only` (`ColorComponentDisplay.vue`), outside any dock, so the form is in use in the constellation.
- Needs: the press test counts every editing host as a control. For example, return early when `hit.isContentEditable`, which also covers a press on a span inside a host and leaves a `contenteditable="false"` island alone. Add a case to `GlassDock.press-focus.test.ts` for `plaintext-only` and the empty value. `FOCUSABLE_SELECTOR` has the same gap for its other callers. That predates this lane and is not this row's.

**B2. Row 01's CHANGELOG and SITES lines say a card capsule dock no longer steps its corners in one frame. When the run overflows, it still steps 8 px at the open.**
- The lane read capsule docks whose seats fit (`cap-…`, ROOT's table). Those cells read here as the lane says, in both engines (below). With the run overflowing (`ovf-card-…`), the plate's leading corners jump 16 px to 24 px in one frame on the open's first morph frame. With and without a host corner, horizontal and vertical:

  | cell | Chromium `stack3` | Chromium `cure2` | WebKit `stack3` | WebKit `cure2` |
  | --- | --- | --- | --- | --- |
  | `ovf-card-h-999` | 22.3 (28 to 5.7) | 8 (16 to 24) | 4 (28 to 24) | 8 (16 to 24) |
  | `ovf-card-h-none` | 20.75 (3.25 to 24) | 8 (16 to 24) | 8 (16 to 24) | 8 (16 to 24) |
  | `ovf-card-v-999` | 25.5 (32 to 6.5) | 8 (16 to 24) | not run | not run |
  | `ovf-card-v-none` | 20.8 (3.2 to 24) | 8 (16 to 24) | 8 (16 to 24) | 8 (16 to 24) |

  The fold eases (0.6 to 1.3 px a frame). The overflowing pill and rounded docks read 0 on the cure.
- So the cure lowers a step the base has but does not remove it. The cause is in `run.css:784`: a card's cut cap rests at `--dock-card-radius` (24 px), while the card's own corner eases from `--radius-pill` on `--dock-expand-t`. That is the expression `--_dock-capsule-lead` already uses (`capsule.css:77`).
- Needs, one of:
  - Narrow the CHANGELOG line and the SITES sentence ("If you set the dock to the rounded or card shape, its corners also no longer jump for a frame…") to docks whose seats fit, and route the overflowing card's open to the dock's frame items.
  - Or rest the card's cut cap at the card's eased corner, and read `ovf-card-…` and `plain-card-…` in both engines.

### Should-fix

- **S1. DOCK-BYTES text.** The orchestrator ruled at 08:28: the script costs go to 11.3.0 with the dock redesign, and the CSS slim lands. LANDING's "DOCK-BYTES: awaiting the orchestrator's ruling" section and its "Routed" row, ROOT's DOCK-BYTES bullets ("No answer had come by 08:42") and table row, and SITES ("I'm settling whether that goes with the dock redesign in 11.3.0") all predate it. LANDING should read "CSS slimmed in 11.2.1; the script costs routed to 11.3.0 (the dock redesign)", as the ruling asks, and SITES should say the script costs go with the redesign.
- **S2.** SITES, "For anyone with a vertical dock": "they're worth knowing" can go.

### Rows that hold, with what was read

- **01 (B3 cured), apart from B2.** In every `cap-…` cell, in both engines:
  - The cure's seam rests round when open: pill 28 px, rounded 16, card 24. Under a host corner the stack's paints 0.5 to 1 px.
  - The leading and trailing corners fold and open with no step over 1.3 px. Rounded under a host corner: the stack's leading corner steps 19.6 px (22.8 vertical), and the cure reads 0. Card under a host corner: the stack steps 19.6 px, and the cure eases 0.6 px a frame in Chromium and 1.1 to 1.25 px in WebKit. Pill: neither tree steps them.
  - Dark reads the same as light.
  - Reduce Motion (Chromium): on both trees the real plate is hidden while the fade's copies cross-fade (frames 10 to 25 of the fold for `cap-card-h-999`, nine copies; `chromium-reduce-diag-card.json`). Every corner change on the real plate falls in those frames: the stack's seam from 0.7 to 28 px, and the cure's card from 24 to 16 px. So neither tree steps a painted corner, and the cure's rest corners hold. ROOT says the same.
  - The seam corner reads one step of its full size where the morph meets the folded posture (0 to 28 px on a pill, 0 to 16 on rounded and card). It is the same on both trees, in every capsule cell and in both engines. That is the frame where the closed neck becomes the folded body's own end. I read the plate, not the pair's outline, so whether it paints is unread here. ROOT's table gives the cure's pill seam a 3.1 px step. The lane should say what that figure measures. This is not row 01's change.
  - Under a host corner, the root keeps the host's corner and the pair's one shadow falls from it. A folded rounded or card dock's glass is 16 px inside a 28 px cast. SITES's "the capsule looks right either way" is said to the invitation and the tracker, whose docks are pills, where the two are equal. Not read for paint.
- **02, 03, 05.** Unchanged from round 1, and they still apply over `stack3`.
- **04, round 1's B2.** The lane's `ring`, `facering` and `fallback` cells (`readings/r2/chromium-cells.json`, `webkit-cells.json`): a press on the pane or a face leaves focus on `BODY` with no ring, and the fallback keeps its ring in both engines. My `cedit` cell agrees: a press between seats while the text field has focus leaves it there. The listener is on `mousedown`, which a tap also fires as its compatibility event, so a tap between seats keeps focus where it was too. An open keyboard stays up. The CHANGELOG line says "mouse press". Not read on a touch engine.
- **06.** The lane read 360 to 430 on this cure in both engines (`readings/r2/*-cells.json`, `phone`). Not re-read here.
- **07.** Unchanged from round 1. The CHANGELOG line now says "after web fonts land".
- **08 (both should-fixes cured).** `frametap`: the stack folds 300 to 400 ms after the press, by focus leaving (`eeeccc…`); the cure folds at once (`cccc…`). `presstap` (a press dock, mouse): the stack stays open (`eeee…`); the cure folds at once. `shadow` (the frame inside a shadow root): the stack folds late; the cure folds at once. All in Chromium and WebKit.
- **09.** Unchanged from round 1.
- **10 (B4 cured).** The CHANGELOG line now says the dock "behaves as after any tap" after the lift. `GlassDock.finger-rest.test.ts` sends the engine's sequence, and the case fails with `src` at `stack3`. The lane's `fingerhold` (Chromium, touch) reads the stack folding under the finger and the cure holding. Not re-read here.
- **12.** It applies only on 01, as LANDING says. Every capsule cell above ran with it. Corners match LANDING's "corners equal". The bytes were not rebuilt.
- **13.** `labeled-switch-mount-read.test.ts` fails on `stack3` and passes on `cure2`. By source, `label` is a required string passed as `aria-label` on the Switch, and attributes still fall through to the field's root.
- **DOCK-BYTES (round 1's B5).** Ruled at 08:28 (S1).

### Pre-existing, for the dock's frame items

- An overflowing dock with no capsule steps its leading corner in one frame at the morph's start, the same on `stack3` and `cure2` (`plain-…`):
  - Card, horizontal: 25 px on the fold and the open in Chromium, 23.5 to 25 px in WebKit.
  - Pill, horizontal: 22.8 px at the open.
  - Card, vertical: 12.9 px.
- Neither LANDING nor CHANGELOG claims this case. It belongs with ROOT's routed frame items (G-C1-1 and the morph frames) or 11.3.0's dock redesign.

### Unit and type checks on the cure

- New tests on `cure2`: 8 files, 95 passed, 1 expected fail (the base's own `it.fails` in `g-dock-lattice.test.ts`) (`unit-new-cure2.log`).
- The same tests with `src` at `stack3`: 10 failures in 7 files (press-focus 2, frame-tap 3, fonts-wait 1, finger-rest 1, worm-containment 1, the LabeledSwitch mount read 1, and the lattice's cut-cap case 1) (`unit-new-stack3.log`).
- The dock, motion, pager-dots, labeled-field, switch, dark-mode-toggle and styles suites on `cure2`: 111 files, 1,038 passed, 2 failed, 3 expected fail, 14 skipped (`suites-cure2.log`). The two failures (`dissolve.test.ts`'s reduced exit and `backdrop-prefix-normalization.test.ts`'s dist bytes) fail the same on `stack3` (`suites-stack3-two.log`).
- `vue-tsc --noEmit` over `src`: clean. Over the tests, the only errors are `FourierField.smoke.test.ts` importing `@mkbabb/glass-ui/fourier-math`, which needs a built `dist`.

### Semver and consumers

No row adds a name to any package entry. Rows 01 and 12 add underscored private properties. The four keyframe names row 12 removes are not referenced at origin/master in atlas (`bbcbd503`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) or hassio-config (`a820751bb`). No site there uses the `#capsule` slot or puts an editing host in a dock. For row 04, those repositories were grepped for `contenteditable`: value.js's picker readouts are the only editing hosts, and they are outside any dock.

### Not run by this critic

- WebKit dark and Reduce Motion, and WebKit for the `cap-…` cells the subset left out. Chromium covers every cell.
- Row 06's phone read, row 10's touch hold and row 12's bytes. I took the lane's readings for these.
- A site's own build over the cure.
- Every Safari, iPhone and touch-laptop read.

### Trees

- I asked to delete the six page directories in `trees/c1`, and the permission check refused, so they stay. They are `cpage/`, `cpage-dist/` and `cpage-dist-stack/` from round 1 (20 KB and 564 KB each built), and `cpage2/`, `cpage2-dist-stack3/` and `cpage2-dist-cure2/` from this round (20 KB and 536 KB each built). `trees/c1` is 32 MB with tags `base`, `fold`, `reduced`, `stack`, `cure`, `stack3` and `cure2`. Its HEAD is on branch `r2` at `cure2`. Delete it once round 3 no longer needs it, or rebuild the pages with `tools/critic-r2/build-page.sh`.
- `trees/d1` is the build seat's.
- Nothing was deleted, so `DELETED.tsv` has no line from this round.

## Round 3

Critic: claude-opus-5-5, 2026-12-06 from 21:29 to 21:53 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read rounds 1 and 2 above, `ORCH-RULINGS.md`, the lane's ROOT, LANDING and SITES as written at 10:09, `cure.patch` and rows 01, 04 and 12 whole, and the LANDING heads of the dwell fold, reduced-1121 and controls-1121.

A first round-3 critic seat ran from 10:11 to 11:19 and wrote no critique. The guard stopped its WebKit run at its 20-minute timeout, during `end:ovf-card-h-none`. Its tools (`tools/critic-r3/`: `stack.sh`, `unit.sh`, `build-page.sh`, `probe.mjs`, `summarize.mjs` and the page) and its tree tags (`cure3`, branch `r3` in `trees/c1`) are reused here. Every reading below is my own, in `readings/critic-r3/` under names that start `b-`. Its unprefixed files there agree with mine wherever both read a cell.

Base: release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), read at 21:29 and again at 21:50. `v11.2.0` is not tagged. The three sibling patches have not moved: the fold `126421447c89…`, reduced-1121 `5e8352d0f97b…`, controls-1121 `2bf37c692ab2…`.

### Verdict: holds after fixes

Rows 02, 03, 05 to 10 and 13 are byte for byte round 2's, and round 2 held them. Row 12's added and removed lines are round 2's. Row 04 cures round 2's B1 and holds in both engines, light and dark, with two should-fix notes. Row 01's code holds in both engines, light and dark, and under Reduce Motion, and round 2's B2 is cured for a run at its start. Its CHANGELOG, SITES and ROOT text claim a scrolled run too. There the leading corner still steps in one frame, as on the base, and on a vertical card the two seam corners part by more during the open than on the base (B1).

### How I read it

- **Tree.** `trees/c1`, tag `cure3` (`cure.patch` `ea84a73773f7…` over `stack3`, branch `r3`). Its `base` tag matches `git ls-tree -r 24cb192d1` outside `docs/`, apart from the `node_modules` link.
- **Stacking** (`tools/critic-r3/stack.sh`, `readings/critic-r3/stack-2.log`). Every claim in LANDING's "How they stack" holds:
  - each row applies alone over the base, the fold, reduced and `stack3`, except 08 and 10 over the base alone and 12 without 01;
  - 12 on 01 applies over the base, the fold and `stack3`;
  - `cure.patch` applies in the six orders with the fold first, and not over the base without the fold;
  - the rows in order over `stack3` give `cure3`'s tree, and `cure.patch` reversed on `cure3` gives `stack3`;
  - every sum matches LANDING, and `cure.patch` is 59,320 bytes, 21 files, +657 −160.
- **Round to round.** Rows 02, 03, 05 to 10 and 13 have the sums round 2's critic read (`readings/critic-r2/stack.log`). Rows 01, 04 and 12 changed. In `trees/d1`, the added and removed lines of round 2's row-12 commit (`ae27974`) and round 3's (`34c7af8`) are the same.
- **Browser witnesses.** The pages are the first seat's builds: `cpage2-dist-stack3` (RED, `stack3`) and `cpage-dist` (GREEN, `cure3`). The GREEN bundle carries the new press selector and `--_dock-capsule-lead`, and the RED one carries neither. `probe.mjs` reads the painted corners of both plates every frame through an outside-press fold and a hover open. Its `end:` cells scroll the overflowing run to its end first. My `tools/critic-r3/reduce.mjs` reads under Reduce Motion every `.dock-plate`, real or a fade copy, by element. It reads each one's painted opacity (its own and its ancestors', filters included), its visibility and its corners. A step counts only between two frames where that element paints.
  - Chromium headless shell 149.0.7827.55: every cell light, a subset dark, and Reduce Motion light and dark (`tools/critic-r3/chromium-b.sh`).
  - Playwright WebKit 26.5: a subset light and dark, and Reduce Motion (`tools/critic-r3/webkit-b.sh`), in one `guarded --exclusive webkit` run with one browser at a time.
  - No run was refused or stopped. Each context and browser was closed in a `finally`.

### Blocking

**B1. Row 01's lines say a rounded or card capsule dock no longer steps its corners "whether its seats fit or its run scrolls". With the run scrolled from its start, the leading corner still steps in one frame at the fold and at the open.**
- Cells `end:ovf-…`: the overflowing cells with the run scrolled to its end (356 px across, 364 down) before the fold. The leading end then shows the cut cap: 4 px on rounded, 10 on card, 16 on a pill.
- The fold's first morph frame takes the cut cap off, and the leading corner jumps to the rest corner. In Chromium `end:ovf-card-h-none` on the cure, it reads 10 px resting open and 24 px on frame 10, the first morph frame, then eases to 16. The open's last morph frame puts the cut back: 16 to 10 px.

  | cell | Chromium `stack3` fold / open | Chromium cure | WebKit `stack3` | WebKit cure |
  | --- | --- | --- | --- | --- |
  | `end:ovf-card-h-none` | 14 / 12.75 | 14 / 6 | 14 / 6 | 14 / 6 |
  | `end:ovf-card-h-999` | 22.3 / 22.31 | 14 / 6 | not run | not run |
  | `end:ovf-card-v-none` | 14 / 12.77 | 14 / 6 | not run | not run |
  | `end:ovf-card-v-999` | 25.52 / 25.54 | 14 / 6 | 25.3 / 22 | 14 / 6 |
  | `end:ovf-rounded-h-none` | 12.74 / 12.75 | 12 / 12 | not run | not run |
  | `end:ovf-rounded-h-999` | 24 / 22.31 | 12 / 12 | 24 / 24 | 12 / 12 |
  | `end:ovf-rounded-v-…` (two) | 12.77 to 28 / 12.77 to 25.54 | 12 / 12 | not run | not run |
  | `end:ovf-pill-…` (four) | 12 or 16, both | the same | not run | not run |

  Dark reads the same: `end:ovf-card-h-none` in both engines and `end:ovf-rounded-v-999` in Chromium (`b-chromium-dark.summary.txt`, `b-webkit-dark.summary.txt`).
- So the step is not a regression. The cure lowers each host-corner cell to the no-host figure and leaves the no-host cells where the base has them. The step belongs to the cut cap: it leaves the plate on the morph's first frame and comes back on its last, on every shape. Under Reduce Motion there is no cut cap, and no painted corner steps (below).
- **One change is this row's.** On a scrolled vertical card, the two plates' seam corners part by more during the open than on the base:
  - `end:ovf-card-v-none` in Chromium: up to 4.45 px (18.79 against 23.24) on the cure, and 1.17 px (22.83 against 24) on `stack3`. `end:ovf-card-v-999` reads 4.46 against 1.17 in both engines.
  - The horizontal cells move by 0.3 px (13.12 against 12.83).
  - The cause: the cut cap's trailing arm on the dock's own plate reads that plate's `--dock-cap-rest` (`run.css`, row 12). Row 01 makes that the card's growing corner, while the capsule's seam keeps the root's 24 px.
  - So ROOT's "the root's `--dock-cap-rest` … and both seams keep the root's rest corner" holds only while the cut cap is off. It is a mismatch held across frames, not a one-frame step, and no site has a card capsule dock.
- The text claims more than holds. CHANGELOG: "no longer steps its corners in one frame as it folds and opens, whether its seats fit or its run scrolls". SITES: "whether its buttons fit or the row scrolls". ROOT's table reads the overflowing run at its start only. A reader takes "the row scrolls" to include a row that has been scrolled.
- Needs, one of:
  - Narrow the CHANGELOG line, the SITES sentence and ROOT to a run at its start, or one that fits. Name the scrolled run's step, and the seam corners that part on a scrolled card, under row 01's "Not claimed". Correct ROOT's "both seams" sentence. Route both in LANDING and ROOT with the plain dock's corner step (the dock's frame items, or 11.3.0's redesign).
  - Or cure them, and read the `end:` cells in both engines.

### Should-fix (not blocking)

- **S1. Row 04 counts an element as editable when it is not.** `[contenteditable]:not([contenteditable="false" i])` also names an element whose value is `inherit`, or not a keyword at all, outside an editing host. Such an element is not editable, and a press on it focuses the run as on the base.
  - The `inh` cell (`contenteditable="inherit"` in the run) gives the run focus on both trees, in both engines. In Chromium, Shift then rings the run (`auto 1px`), the fault this row cures.
  - The comment's "Every editing host counts as a control, whatever its contenteditable value short of "false"" counts elements that are not editing hosts. `hit.isContentEditable` decides editability exactly; the selector is still needed for a `false` island inside a host.
  - No site writes such a value in a dock at origin/master.
- **S2. Row 04's listener prevents a mousedown of every button.** On Windows and Linux, a middle press on a scrollable area starts autoscroll by default, and preventing the mousedown stops it. The run is the pane the listener matches, and it scrolls when it overflows. `event.button === 0` would keep the cure to the press the CHANGELOG names. I read this in source only; headless engines on this Mac have no autoscroll to show.

### Rows that hold, with what was read

- **01, apart from B1** (`b-chromium-light.summary.txt`, `b-webkit-light.summary.txt`, `b-chromium-dark.summary.txt`, `b-webkit-dark.summary.txt`). Rest corners and steps, in px:
  - **Rest, open and folded.** These are as ROOT states, in both engines.
  - **Host corner, every shape, seats that fit.** On `stack3` the seam paints 0.45 to 1.03 px resting open. On the cure it is round: 28 px on a horizontal pill, 32 vertical, 16 rounded, 24 card.
  - **Rounded,** fitting or overflowing at its start: 0 on the cure in Chromium (all eight cells, and dark) and in WebKit (`cap-rounded-v-999`). The stack steps 11.2 to 25.5.
  - **Card,** the eight fitting and overflowing cells at their start. The corners ease 16 to 24 px:
    - 0.55 to 0.74 px a frame in Chromium;
    - 2.06 to 2.18 in WebKit light;
    - 1.12 to 1.22 in WebKit dark.

    The stack steps 11.2 to 25.5 in Chromium. In WebKit it steps 11.1 to 22.8 where the seats fit. Where the run overflows, it steps 12.7 to 22.3 at the fold and 4 to 8 at the open. Round 2's B2, the overflowing card's 8 px open, now reads 0.56 to 0.58 in Chromium and 2.08 to 2.09 in WebKit.
  - **Pill:** 0 on both trees.
  - **The capsule's trailing corner** tracks the dock's own leading corner frame for frame on a card. No fitting capsule cell shows a gap between the two plates' seam corners. The overflowing cells at their start show 12 to 16 px, the run's trailing cut beside the capsule's rest corner, the same on both trees. The scrolled vertical card is in B1.
  - **A dock inside a card capsule dock** (`nest`, both engines). The inner pill capsule dock reads `--_dock-capsule-lead` empty and its plates at 28 px. The outer card's plate takes the growing corner. A dock without a capsule reads the property nowhere: every rule that reads it is keyed on `[data-capsule]` with child combinators.
  - **Reduce Motion** (`b-chromium-reduce.log`, `b-chromium-reduce-dark.log`, `b-webkit-reduce.log`). Cells `cap-card-h-999`, `cap-card-v-none`, `ovf-card-h-none`, `end:ovf-card-h-none`, `cap-rounded-h-999` and `cap-pill-h-999` in both engines, and `ovf-card-v-999` and `end:ovf-rounded-h-999` in Chromium. Every fold and open ran the fade, with nine copies. No painted plate or copy changed a corner between two frames where it paints. That holds on both trees, light in both engines and dark in Chromium (`cap-card-h-999`, `ovf-card-h-none`). The real card plate changes 24 to 16 px only while hidden under the copies, and each copy holds its corner while it fades.
  - **The open item.** Under a host corner, a folded rounded or card capsule dock's glass is 16 px inside the root's stadium cast, where the stack's glass took the host's corner. Round 2 noted it. The CAPSULE-RADIUS item asks for glass's own corner whatever the host sets, and no site sets a corner on a rounded or card dock at origin/master. Not read for paint.
- **04 (round 2's B1 cured)**, `cedit3`: focus on a button outside the dock, then a mouse click on each element and a Shift.

  | target | `stack3`, both engines | cure, both engines |
  | --- | --- | --- |
  | `plaintext-only`, `""` and a bold run inside it, `TRUE`, `true` | the host, caret in it | the same |
  | a `False` island inside a `true` host | the host | the same |
  | a `False` span alone | the run (Chromium rings it on Shift) | the outside button keeps focus |
  | `contenteditable="inherit"` alone | the run | the run (S1) |
  | a text field, a `<summary>` | focused | focused |
  | the run between seats, after a click in the field | the run | the field keeps focus |

  Chromium light and dark, WebKit light and dark (`b-chromium-light.json`, `b-chromium-dark.json`, `b-webkit-light.json`, `b-webkit-dark.json`). Unit: `GlassDock.press-focus.test.ts` passes on the cure. With `src` at round 2's cure, its editing case fails (`b-unit-press-cure2src.log`). With `src` at `stack3`, three of its four cases fail.
- **12.** Its lines are round 2's, it applies only on 01, and every capsule cell above ran with it.
- **02, 03, 05 to 10, 13.** Round 2's bytes and round 2's readings. Their unit witnesses pass on the cure and fail with `src` at `stack3` (below).

### Unit and type checks on the cure

- The cure's eight test files on `cure3`: 96 passed, 1 expected fail (`b-unit-new-cure3.log`). With `src` at `stack3`: 11 failures in 7 files, the lane's count (`b-unit-new-stack3src.log`).
- The dock (both folders), styles, pager-dots and labeled-field suites, and the LabeledSwitch mount test, on `cure3` (guarded, `--maxWorkers=2`): 90 files, 948 passed, 2 failed, 3 expected fail, 14 skipped (`b-suites-cure3.log`). Both failures need what this tree does not have. `backdrop-prefix-normalization.test.ts` reads a built `dist`, and `dissolve.test.ts` reads `docs/`. Both fail the same on `stack3` (`readings/critic-r2/suites-stack3-two.log`). `token-graph.test.ts` passes.
- `vue-tsc --noEmit -p tsconfig.src.json` on `cure3`: exit 0 (`b-typecheck-src.log`).
- The register pattern finds nothing in ROOT, LANDING or SITES, or in the lines rows 01 and 04 add. Neither row's comments carry an internal id.

### Semver and consumers

- No row adds or removes a name on any package entry. Row 01's `--_dock-capsule-lead` is underscored, as the dock's other private properties are.
- At origin/master, these were grepped for `#capsule`, `--dock-cap-rest`, `_dock-capsule`, rules on `.dock-plate`, and docks of `shape="card"` or `"rounded"`: atlas (`bbcbd503`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) and hassio-config (`a820751bb`).
  - No site writes a capsule, a rounded dock or a card dock.
  - daraksha's veil (`src/veil/veil.css:39`, `:47`) sets the plate's opacity and transition, which row 01 does not touch.
  - value.js's `demo/color-session/useContrastSafeColor.ts:223` reads the plate's element, not its corner.
- Row 04 is as round 2 read it: no site puts an editing host in a dock.

### Not run by this critic

- The bundle figures: the library was not rebuilt. Row 01's and row 04's 24 B each are the lane's.
- WebKit for the `cap-pill-h-*`, `cap-rounded-h-*` and the other `end:` cells. Chromium covers every cell, and WebKit read every kind.
- `vue-tsc` over the tests.
- A site's own build over the cure.
- Every Safari, iPhone, touch-laptop and Windows read, the middle press (S2) among them.

### Trees

- `trees/c1` (32 MB) is kept for round 4. Its tags are `base`, `fold`, `reduced`, `stack`, `cure`, `stack3`, `cure2` and `cure3`. HEAD is branch `r3` at `cure3`, and `src` is at `cure3`.
  - Its six page directories from rounds 1 and 2 stay. The first round-3 seat rebuilt `cpage-dist` over `cure3`, so it no longer holds round 1's build.
  - The permission check refuses `rm -rf` on lane trees.
- `trees/d1` is the build seat's.
- No tree was added this round and nothing was deleted, so `DELETED.tsv` has no line from it.

## Round 4

Critic: claude-opus-5-5, 2026-12-07 from 02:56 to 03:40 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. I read the brief (RELEASE-TRAIN.md B5, sections 2.3 and 8; RELEASE-TRAIN-CHECK.md round 2's B5 items), the resume note, rounds 1 to 3 above, `ORCH-RULINGS.md`, the lane's ROOT, LANDING and SITES as written at 02:55, `cure.patch` and rows 01, 04 and 12 whole, and every other row's added and removed lines against round 3's.

Base: release/11.2.1 at `6eff5bca9`, read at 02:56. At 03:40 it stood at `ac9de04cd`: one commit at 03:10 that changes three lines of `CHANGELOG.md`, which no row touches, so every reading below stands on it. `6eff5bca9` is release/11.2.0's `v11.2.0` (`8c931641b`, also release/11.2.0's head) with the dwell fold, reduced-1121 and controls-1121 landed in section 2.3's order (the fold first), so it is the base and stack the resume note names. 11.2.1 is not tagged or published. I also read the rows over `v11.2.0` and over `v11.2.0` with the fold.

### Verdict: holds after fixes

Round 3's B1, S1 and S2 are cured. Rows 02, 03, 05 to 10 and 13 carry round 3's lines byte for byte, apply over the new base, and their unit witnesses fail on the base and pass on the cure. Row 01 holds in both engines, light and dark, in RTL and under Reduce Motion. A paint read closes the host-corner item rounds 2 and 3 left unread. Row 12 holds with it. Row 04 cures what it names, but its held press also stops a drag and a text selection that start between seats (B1).

### How I read it

- **Tree.** `trees/c1`, reused. `tools/critic-r4/import.sh` builds three commits from the main repository's refs by `git archive` without `docs/`: `c4-v1120` (`v11.2.0`), `c4-fold` (`5481c4655`, `v11.2.0` with the fold as landed) and `c4-h1121` (`6eff5bca9`). Each tree equals the build seat's tag of the same ref in `trees/d1` (`e15ad908…`, `715ba657…`, `fa991103…`). `c4-cure` is `cure.patch` over `c4-h1121` (branch `r4c`). Its tree, `aae18cb4…`, is the build seat's `r4-d`.
- **Stacking** (`tools/critic-r4/stack.sh`, `readings/critic-r4/stack.log`). Every line of LANDING's "How they stack" holds:
  - each row applies alone over the base and over `v11.2.0` with the fold, except 12 without 01; over `v11.2.0` alone, 08, 10 and 12 do not;
  - 12 on 01 applies over all three;
  - `cure.patch` applies over the base and over `v11.2.0` with the fold, and not over `v11.2.0` alone;
  - the rows in order give `c4-cure`'s tree, and `cure.patch` reversed gives the base's;
  - rings-1121's `cure.patch` (`0bf3dc68427a…`) applies before and after the cure;
  - capsule-fission's `cure-over-1121.patch` (`388f38e08c9a…`) and the cure do not apply together in either order. Every row but 01 and 12 applies over capsule-fission, and so does the cure less `capsule.css` (but see S2);
  - every sum matches LANDING. `cure.patch` is 61,042 bytes, 21 files.
- **Round to round.** Per file, the added and removed lines of `c4-h1121..c4-cure` equal those of round 3's `stack3..cure3` in every file but `GlassDock.vue`, `capsule.css`, `run.css`, `GlassDock.press-focus.test.ts` and `g-dock-lattice.test.ts`, which are rows 01, 04 and 12.
- **The base against round 3's.** `c4-h1121` holds `stack3`'s dock, pager-dots, labeled-field, dark-mode-toggle and switch files, apart from two READMEs and the fold's added Escape cases in `GlassDock.linger.test.ts`. The other files that moved are outside the dock's corners and presses: `useDragMorph.ts`, `useLiquidPress.ts`, `useElementMorph.ts`, `useViewTransition.ts`, `useRouteTransition.ts`, and one comment in `radius.css`. So round 3's readings of the unchanged rows still describe this base.
- **Unit witnesses** (`tools/critic-r4/unit.sh`, guarded light vitest, `--maxWorkers=2`): each read on `c4-cure`, then with `src/` at `c4-h1121`'s and the cure's tests kept.
- **Browser witnesses.**
  - Page: `tools/critic-r4/page`, the lane's round-4 page with two additions: a `dir` query that sets the document's direction before mount, and a `drag4` cell (below). Built by `tools/critic-r4/build-page.sh` into round 1 and 2's directories: `cpage2-dist-stack3` over `c4-h1121` (RED) and `cpage-dist` over `c4-cure` (GREEN). The GREEN bundle carries `--_dock-capsule-lead`, `--_dock-cap-lead` and `isContentEditable`, and no `gl-dock-capsule-cap`; the RED one is the reverse.
  - Probe: `tools/critic-r4/probe.mjs`, the lane's round-4 probe with these cells added:
    - `rtl:<cell>`: a capsule cell in a right-to-left document. A scrolled run scrolls to its end in that direction.
    - `drag4`: an open dock whose run holds, between two seats, a `draggable="true"` span, an image, and a readout a site marks `user-select: text`. Each gets a fresh context, focus on a button outside, then a mouse drag from it.
    - `capgap`: a press in the capsule's own padding beside its seat, and one on the run between seats, after focus on a button outside.
    - `paint:<cell>`: the dock's painted box at rest open and folded, at device scale 2, compared pixel for pixel with the same cell without the host corner (`-999` against `-none`) on the same tree. The PNGs are in `readings/critic-r4/shots/`.
    - `castread`: the root's computed fill, cast and corner.
  - `tools/critic-r4/reduce.mjs`: the lane's Reduce Motion probe, pointed at these builds.
  - Engines:
    - Chromium headless shell 149.0.7827.55, in one guarded run from 03:10 to 03:20 (`tools/critic-r4/chromium.sh`): 72 cells light, 8 dark, and 6 under Reduce Motion light. The Reduce Motion dark pass was stopped at 03:20, when my seat's tool call timed out and took the run with it (not a guard refusal). Its two cells read nothing, and I did not run it again.
    - Playwright WebKit 26.5, in one `guarded --exclusive webkit` run (`tools/critic-r4/webkit.sh`). It waited for the lock from 03:20 to 03:35, behind other sessions' runs, and ended at 03:40 with exit 0: 14 cells light, 5 dark and 3 under Reduce Motion light. I stopped an earlier queue for it at 03:10, before it took the lock, so that it and the Chromium run would not overlap.
  - One browser per run, and a new context per cell and tree, each closed in a `finally`.

### Blocking

**B1. Row 04 stops a drag and a text selection that start between a dock's seats.**
- The listener prevents a main-button `mousedown` whenever the nearest focusable element above the target is the run's pane or a layer's face. Preventing a `mousedown` cancels every default of that press, not only the focus move. Two of those defaults are a native drag from a `draggable` element or an image, and a drag-selection in text a site lets the reader select (`user-select: text` over the dock's `none`, which controls' row `5dc0a0a45` sets and opens again for fields).
- `drag4`. In each case focus is on a button outside the dock, then a mouse drag runs 90 px from the target (or across the readout):

  | target | base | cure |
  | --- | --- | --- |
  | `<span draggable="true">` | `dragstart` fires | no `dragstart`; `mousedown` prevented |
  | an `<img>` | `dragstart` fires | no `dragstart`; `mousedown` prevented |
  | `user-select: text` readout | selects "value 0.4271 copy" | selects nothing |

  The same in Chromium light and dark (`chromium-light.json`, `chromium-dark.json`). WebKit: the same, light and dark (`webkit-light.json`, `webkit-dark.json`).
- The CHANGELOG line and SITES say only that focus stays where it was. LANDING's "Only the main button's press is held" makes the main button the whole scope of the hold, so the drag and the selection, both main-button presses, are held too.
- At origin/master, no site has a native drag or a selectable readout in a dock. I grepped atlas, value.js, keyframes.js, fourier, daraksha, gaggle and hassio-config for `draggable=` and drag handlers. The hits are outside any dock, or `draggable="false"`. So nothing breaks today, but a patch release takes away two browser defaults it does not name.
- Needs: hold only a press that can do nothing but move focus. For example, the climb from the target to the pane lets the press through when it passes an element whose `draggable` is true (true by default on images and links), or when the target's computed `user-select` is not `none`. Then read `drag4`'s three cases in both engines; happy-dom has no drag and no computed `user-select`. If the lane holds instead that a press in a dock's run should never start a drag or a selection, the CHANGELOG line and SITES must say so, with the orchestrator's ruling.

### Should-fix (not blocking)

- **S1. Row 04's lines claim more than the row covers.** The CHANGELOG says "A mouse press between a dock's seats leaves focus where it was", and SITES says "Clicking between dock buttons". The hold covers only the run's pane and a layer's face. In `capgap`, a press in the capsule's own padding beside its seat moves focus from the outside button to the body, on both trees. A press on the run between seats keeps it on the button on the cure. A persistent region (`#persistent`, `#persistent-end`) climbs past both containers the same way. Narrow the lines to the run and a layer's face, or extend the hold to the dock's other regions.
- **S2. LANDING's capsule-fission note.** "`cure.patch` without `capsule.css`, over capsule-fission's patch: applies" is true, but that tree fails row 12's own lattice case: "the shell's corner is static and the cut cap is the band's only animated radius" (`readings/critic-r4/unit-lattice-cfnocap.log`, tag `c4-cfnocap`). capsule-fission keeps the capsule's four `gl-dock-capsule-cap-*` keyframes, and row 12's test expects them gone. So rows 01 and 12 cannot land over capsule-fission by leaving their `capsule.css` hunks out. LANDING should say that whichever lane lands second carries rows 01 and 12 whole, test included, re-cut and read again.
- **S3. DOCK-BYTES names two of the four rows INBOUND asks about.** LANDING and ROOT give GM-12's fade and the capsule's script. Round 1's `readings/r1/bytes.tsv` has the other two, in `dock.js` minified and gzipped and in the dock's CSS gzipped: the touch press +27 B and 0, and the run mark +13 B and +16 B. Neither leaves anything to slim. One line in LANDING's DOCK-BYTES closes the ask.
- **S4. For the orchestrator: the unbuilt items' routes.** LANDING's "Not built" table sends about twenty brief items (168 with 96; 88 to 90; 35, 183, 99, 211 and 198 with dock-safari's list; G-C1-1 and 98; 201; the rest-measured wait; ports' key; row 09 at the rail's size; 193's centre; atlas's notes) to "the next 11.2.x" or to 11.3.0. Those reasons are neither of the brief's two routes: a read only an owner or a device can make, or a public name. Round 4 was the brief's last build round, so each item needs the orchestrator's booking, as DOCK-BYTES got at 08:28. This is the lane's item, not a row's: no row waits on it.

### Rows that hold, with what was read

- **01 (round 3's B1 cured).** `chromium-light.summary.txt`, `chromium-dark.summary.txt`; `webkit-light.summary.txt`, `webkit-dark.summary.txt`. The cells are as round 3's critic named them.
  - **The seam on a scrolled run**: the largest gap between the two plates' seam corners where both paint, base against cure.

    | cell | Chromium light | Chromium dark | WebKit light |
    | --- | --- | --- | --- |
    | `end:ovf-card-v-none` | 1.17 / 1.17 | 1.17 / 1.17 | 1.17 / 1.17 |
    | `end:ovf-card-v-999` | 1.17 / 1.17 | not run | 1.17 / 1.17 |
    | `end:ovf-card-h-none` | 12.83 / 12.83 | 12.83 / 12.83 | 12.83 / 12.83 |
    | `end:ovf-card-h-999` | 12.83 / 12.83 | not run | not run |

    Round 3's cure read 4.45 on the vertical card. Pill and rounded read 1 to 1.33 vertically and 11 horizontally on both trees.
  - **Seats that fit, and a run at its start.**
    - Card: the leading and capsule corners ease 16 to 24 px at 0.55 to 0.7 px a frame, folding and opening, with and without the host corner, horizontal and vertical. The base steps 11.2 to 25.5.
    - In WebKit (`cap-card-h-999` light and dark, `ovf-card-h-999`, `rtl:cap-card-h-999`), the card's corners ease at 1.05 to 1.17 px a frame, because WebKit's frames fall farther apart. The base steps 19.5 to 22.3 there.
    - Rounded: 0 on the cure in both engines. The base steps 11.2 to 22.8.
    - Pill: 0 on both.
  - **Host corner.** The seam rests round on the cure: 16 px rounded and 24 card, both axes, and 28 on a horizontal pill (its RTL cell). The base paints 0.45 to 0.78.
  - **RTL** (`rtl:` cells, Chromium light): `cap-card-h-999`, `cap-rounded-h-999`, `cap-pill-h-999`, `ovf-card-h-none`, and the scrolled `card-h-none`, `card-h-999`, `rounded-h-none` and `pill-h-none`. Each reads as its left-to-right cell within 0.1 px, on both trees, where both ran, and WebKit's two RTL cells read as its left-to-right ones. `rtl:cap-pill-h-999`, which has no left-to-right cell in this run, rests with its seam at 28 px on the cure and 0.78 on the base, and steps nothing on the cure.
  - **Paint under a host corner (new).** On the cure, the dock with a 999px host corner and the dock with none paint at most 12 of 255 apart in any channel, with no pixel over 16, open and folded. That holds for pill, rounded and card, horizontal and vertical, in light, dark and RTL. The base differs on 136 to 1,355 pixels over 16 open, and on 0 to 642 folded. The 12 is the root's cast: `castread` reads the root's `box-shadow` (one 20 px blur) on its own corner, which keeps the host's 999px, over the plates' corners. This closes the item rounds 2 and 3 left unread (the folded rounded or card glass inside the host's stadium cast). WebKit: the same for card, rounded and pill, horizontal, light: the base differs on 276 to 1,324 pixels over 16, and the cure on none, at most 12 apart. On the card in dark, the base is at most 16 apart and the cure at most 3.
  - **Not claimed, confirmed.** A scrolled run's leading corner steps at the morph's two ends on both trees: card 14 at the fold and 6 at the open on the cure; rounded 12 and 12; pill 12 and 16. The base's steps are the same or larger: 22.3 to 28 under a host corner. The plain dock's steps (`plain-…`) are equal on the two trees, to the hundredth.
  - **Reduce Motion** (`chromium-reduce.log`, light): `cap-card-h-999`, `cap-card-v-none`, `end:ovf-card-h-none`, `end:ovf-card-v-none`, `cap-rounded-h-999` and `cap-pill-h-999`. Every fold and open ran the fade with nine copies, and no plate or copy changed a corner between two frames where it paints, on either tree. WebKit: `cap-card-h-999`, `end:ovf-card-v-none` and `cap-rounded-h-999`, light, read the same: nine copies, and no painted step on either tree (`webkit-reduce.log`).
  - **A dock inside a card capsule dock** (`nest`). The outer card's `--_dock-capsule-lead` reads `calc(1rem + (1.5rem - 1rem) * 1)` open. The inner pill and a capsule dock alone declare their own and paint 28 px. The outer plate's `--dock-cap-rest` is the root's 1.5rem.
- **12.** It applies only on 01, and every capsule cell above ran with it. On a dock with no capsule, row 12's shared keyframes change nothing measured: every `plain-…` rest corner and step equals the base's.
- **04, apart from B1** (`cedit4`, Chromium light and dark; WebKit light and dark, the same on every row. A middle press there is not prevented on either tree and leaves focus for the page, as the lane read):
  - the editing forms keep their press and take the caret: `plaintext-only`, `""` with a bold run inside it, `TRUE`, `true`, and an island or an `inherit` span inside a host;
  - a `False` span, an `inherit` span and a `contenteditable="yes"` span alone keep focus on the outside button, where the base gave the run focus;
  - a press on the run between seats, after a click in the field, leaves focus in the field;
  - a middle press is not prevented (`down.button` 1), on either tree.
  So S1 and S2 of round 3 hold.
- **02, 03, 05 to 10, 13.** Round 3's lines, held by rounds 2 and 3, over a base whose files under them are `stack3`'s. Their unit witnesses fail with `src` at the base and pass on the cure (below).
- **DOCK-BYTES.** As ruled at 08:28 (`ORCH-RULINGS.md`). The bytes were not rebuilt here. LANDING's base figure, 3,254,548 unpacked, is release/11.2.1's `.bundle-ratchet` to the byte. S3 is the one gap.

### Unit and type checks on the cure

- The cure's eight test files: 98 passed and 1 expected fail (`unit-new-cure.log`). With `src` at `c4-h1121`: 11 failures in 7 files (`unit-new-h1121src.log`): press-focus 3, frame-tap 3, fonts-wait 1, finger-rest 1, worm-containment 1, the LabeledSwitch mount read 1, and the lattice's cut-cap case 1.
- The dock, styles, pager-dots and labeled-field suites, with the LabeledSwitch mount test, on `c4-cure` (`suites-cure.log`): 91 files, 956 passed, 3 expected fail, 14 skipped and 2 failed. The two failures are the ones rounds 2 and 3 read the same on their bases. `backdrop-prefix-normalization.test.ts` reads a built `dist`, and `dissolve.test.ts` reads `docs/`; this tree has neither.
- `vue-tsc --noEmit -p tsconfig.src.json` on `c4-cure`, guarded light: exit 0, no output (`typecheck-src.log`).
- The register pattern finds nothing in ROOT, LANDING or SITES, or in the source lines `cure.patch` adds. No added comment names an internal id.

### Semver and consumers

- No row adds or removes a name on any package entry. Rows 01 and 12 add underscored private properties and remove four private keyframe names. Row 04 adds a listener.
- Consumers were read at the origin/master refs rounds 2 and 3 read, which have not moved (not fetched): atlas `bbcbd503`, value.js `b447e4304`, keyframes.js `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, hassio-config `a820751bb`. Round 3's greps for `#capsule`, `--dock-cap-rest`, rules on `.dock-plate` and rounded or card docks stand. B1's grep is above.

### Not run by this critic

- Chromium under Reduce Motion in dark (stopped, above).
- The bundle figures; the library was not rebuilt.
- `vue-tsc` over the tests.
- A site's own build over the cure.
- Every Safari, iPhone, touch-laptop, Windows and Firefox read, the middle press's autoscroll among them.
- WebKit for the cells not named above: `capgap`, `castread`, the rounded and pill `end:` cells, RTL beyond `cap-card-h-999` and the scrolled `card-h-none`, the vertical paint cells, and Reduce Motion in dark.

### Trees

- `trees/c1` (35 MB) is kept. Its HEAD moved from branch `r3` at `cure3` to branch `r4c` at `c4-cure`. New tags: `c4-v1120`, `c4-fold`, `c4-h1121`, `c4-cure` and `c4-cfnocap` (S2's tree).
  - The checkout to `r4c` dropped the `node_modules` link that round 1's `base` commit tracks, so I linked it again, untracked, to the main checkout's.
  - `cpage2-dist-stack3` now holds the build over `c4-h1121`, and `cpage-dist` the build over `c4-cure`. The other page directories from rounds 1 and 2 stay.
- `trees/d1` is the build seat's.
- No tree was added and nothing was deleted, so `DELETED.tsv` has no line from this round.
