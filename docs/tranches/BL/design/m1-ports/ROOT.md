# The M1 ports: roots, cures and readings

Seat: claude-opus-5-5, BUILD round 3, 2026-12-02 from 20:04. Round 1's seat built the six rows on release/11.1.2 (Nov 29); round 1's critic held them after fixes with five items blocking, and round 2 (Dec 1) rebased them on release/11.2.0 and cured those five. Round 2's critic (Dec 2, after the reboot) held them after fixes with three items blocking, one per row of M-11, M-12 and M-25 (`critique.md`, R2-B1 to R2-B3). This round cures those three and the critic's three should-fix items, on release/11.2.0 at rc.2. The record for each row is below: its cause, its cure, its readings and what was not run. `SITES.md` says what each site sees, and `LANDING.md` lists the patches, their states and their stacks.

## Base and tree (round 3)

- **Base.** release/11.2.0 at `2ffa97b9e` (11.2.0-rc.2), read with `git log` in `~/Programming/.glass-release-1112` at 20:04, equal to `origin/release/11.2.0`: release/11.1.2 through 11.1.3 merged forward, atlas-minor's M-6, M-3, M-1 and M-2, and m1-asks' M-14. It is the head round 2's critic read.
- **Tree.** `trees/r3`: one `git archive` of `2ffa97b9e` without `docs/`, its own git root, `node_modules` linked to the main checkout and kept out of the index. Its top-level tree entries equal `2ffa97b9e`'s less `docs/`. Branches: `base`; one per row (`m8`, `m9`, `m10`, `m11`, `m12`, `m25`), each round 2's patch then, where the row changed, round 3's commit (`harness/r3/seed-r3.sh`); `cure`, the six in landing order with round 3's commits; `cure2`, round 2's six as the critic read them.
- **Applies.** Round 2's patches carry the hashes the critic read (M-8 6d2942b1, M-9.over-dock-frames 306cee2f, M-10.over-dock-frames 3c4c7bb1, M-11 0d7f6460, M-12 25866ded, M-25 30114bdc), and each applied on rc.2 unchanged. Round 3's six, applied in order on `base`, give the `cure` branch's tree exactly (tree `175bdf11`). The stacks are in `LANDING.md` and `readings/r3/apply-r3.txt` (`harness/r3/apply-r3.sh`).

## Round 3: round 2's critic's three items

### R2-B1. M-11: the figure returns on the family's exit, and SITES says so

- **Cause.** The row is right and the note was wrong. M-11's leaving rule (`expandable-container/styles.css`, `[data-origin][data-leaving]`) carries the return on `--spring-dock-exit-duration` over `--exit-curve`: `clamp(0.12s, 0.43s × 0.293, 0.25s)`, 126 ms at tempo 1. That is CLASSIFY row 74's ruling (G-04): atlas's own close path is replaced by 11.1.1's exit. The open rides `--spring-dock` over `--spring-dock-duration`, 430 ms. SITES said the figure "returns to it on the dock's spring", which is the open's clock, not the close's.
- **What atlas's spec asks.** `VizPlate.st-p2.browser.spec.ts` (atlas `u/o45-atlas` 9ccb920), P2A-04: from the second Escape, at least 10 panel sizes, gone in 150 to 450 ms. The comment at the top of the same file says 12 sizes and 200 to 350 ms.
- **Cure: the note, not the row.** SITES now says the figure grows on the dock's spring (about 430 ms) and goes back on the exit every glass overlay has used since 11.1.1 (about 130 ms on the exit curve), quicker than atlas's line; that P2A-04's floors fail on the candidate in both engines, with the readings; and it asks atlas to lower them (about 6 sizes and 100 ms, the 450 ms ceiling kept). A slower return for the figure would reverse row 74, so SITES offers it as a separate change, outside this release, and LANDING names it for the orchestrator. The CHANGELOG line names the return's clock.
- **Readings.** The critic's `close` cell (`harness/critic2/c2-probe.mjs`) on round 3's `cure`, M-11 unchanged: Chromium 15 or 16 sizes, gone in 132 to 134 ms; WebKit 8 sizes, gone in 137 to 144 ms (1440 and 390, light and dark). With the critic's own reading on the same patch (125 to 136 ms) the close takes 125 to 144 ms; P2A-04 reads RED on both floors in WebKit and on its time floor in Chromium, as the critic said. The base's panel leaves on the same exit clock (the critic's base reading: 15 or 16 sizes in 135 to 145 ms, Chromium), so the clock is 11.1.1's, not this row's.

### R2-B2. M-12: the palette's plate is held to the room below its seat

- **Cause.** The plate seats at `top: 18dvh` and was sized by its content: the header (about 89 px with the seam) and the list at its bound, `--overlay-max-block` = `min(24rem, 60dvh)`. On a screen under about 405 px tall that runs past the bottom edge: 3.2 px at 844×390 and 9.8 px at 740×360, by the critic's reading, the base's centred plate fitting both. The plate is a one-column grid whose single row takes its content's height, so nothing bounded the list by the room the plate had. A consumer's own list bound (daraksha's unlayered `min(0.618 × the page's height, 26rem)`) wins over glass's, so a cap on glass's list token alone would not hold it either.
- **Cure** (`command/styles.css`, the `.command-dialog__content` rule). The palette's plate is a flex column held to `max-block-size: calc(100dvh - 18dvh - 1rem)`: the room below its seat, less the 1rem a scrolling dialog keeps from each edge (`max-h-[calc(100dvh-2rem)]` in `DialogContent.vue`). The Command inside it hides its overflow and the list is a scroll container, so each has a flex floor of 0: when the plate cannot hold the list at its bound, the list gives up the difference and scrolls, whatever its bound is, glass's or the consumer's. The seat does not move. On every screen where the plate already fit (1440×900, 1280×600, 1024×480, 390×844) the bound is not reached and nothing changes.
- **Readings** (`harness/r3/r3-probe.mjs` cell `palette`: 40 rows, the list scrolled to its end; glass's list, and a list given daraksha's own unlayered bound; identical in Chromium and WebKit):

  | screen | list | base (centred) | round 2's row | round 3's row |
  | --- | --- | --- | --- | --- |
  | 844×390 | glass's | 52.5 to 337.5, fits | 70.2 to 393.2, 3.2 px past the edge | 70.2 to 374.0: 16 px above the edge, the list 214.8 px (4.9 rows), the last row inside |
  | 844×390 | 0.618 | 49.0 to 341.0, fits | 70.2 to 400.2, 10.2 px past | 70.2 to 374.0, the same |
  | 740×360 | glass's | 46.5 to 313.5, fits | 64.8 to 369.8, 9.8 px past | 64.8 to 344.0: 16 px above the edge, the list 190.2 px (4.3 rows) |
  | 740×360 | 0.618 | 43.3 to 316.8, fits | 64.8 to 376.3, 16.3 px past | 64.8 to 344.0, the same |
  | 1440×900, 1280×600, 1024×480, 390×844 | both | fits, centred | seated at 18dvh, fits | the same boxes as round 2's to the 0.1 px, light and dark |

  The 0.618 rows on round 2's patch read 10.2 and 16.3 px past the edge, the critic's computed 10 and 16. The cell is GREEN where the plate's top is at 18dvh, its foot inside the screen, the last row inside the plate and the list at least two rows tall: on round 3's row in all 14 variants of both engines; on round 2's row it is RED at the two short screens; on the base it is RED everywhere for want of the seat, while its plate fits. The critic's own `palette` cell reads GREEN on round 3's row at all eight of its variants in both engines (RED at 844×390 and 740×360 on round 2's), and round 1's `palette` cell (the seat at 390, with no match and while typing) stays GREEN in all eight variants of both engines.
- **The over-45 cut** is recut with the same rule (`M-12.over-ports-45.patch`, d60670e0); it differs from round 2's by that rule alone. Ports' 146 over-M-12 cut applies over both.

### R2-B3. M-25: the name sits off a vertical rail's line

- **Cause.** `<TooltipContent side="top">` was fixed, and PagerDots takes `orientation="vertical"`. On a vertical named rail the third dot's name (67 × 37) sat above it, over the first two dots (216 and 569 of their 576 px², the critic's reading), and while it stayed open (reka's tip is hoverable) a press on the second dot landed on the tip, so the active dot stayed 0. On the base the same press selects the second dot.
- **Cure** (`PagerDots.vue`). `:side="vertical ? 'left' : 'top'"`: above a row, to the left of a column. The glass Tooltip already sets `avoidCollisions`, so reka puts the name on the other side where that one has no room (a column at the screen's left edge gets it on the right). The comment over the named-dot block says so.
- **Readings** (`r3-probe.mjs` cell `vrail` at 1440, a vertical rail of five named dots at the right edge, light and dark, and at the left edge; the critic's `vrail` cell, right edge, light and dark; identical in Chromium and WebKit):
  - Round 3's row: hovering the third dot puts its name to the left, `data-side="left"`, at (1329, 432) 67 × 37, over no dot and inside the screen; the point at the second dot's centre is the dot, and a press there selects it (active 1). At the left edge reka puts the name on the right, (44, 432), with the same result. GREEN in every variant of both cells.
  - Round 2's row: the name above, (1357, 397), over the first two dots (216 and 569 px²), the press taken by the tip (active 0); at the left edge, (16, 397), the same cover. RED.
  - The base: no name; the press selects the second dot. RED on the cell's name check.
  - Round 1's `pager` cell (a horizontal rail at 1440 and 390, light and dark, with Reduce Motion) and round 2's `pagerkey` cell stay GREEN on round 3's row in both engines.
- **Unit.** None added. Where the name sits is floating-ui's layout, and the unit renderer lays nothing out (the test file's header leaves the hover paths to the browser), so a unit case could only pin the prop.

### The critic's should-fix items

- **M-8's shared law.** The doc comment over `edgeAlpha` (`constellationField.ts`) no longer says the two registers "draw one material". It says they share the falloff and not the ink: the lattice paints its palette on a canvas, the still field the host's ink in SVG.
- **LANDING's "ready to land" sentence** now says which cells guard a base behaviour the row keeps (rmswitch, round 2's expand under Reduce Motion, WebKit's pagerkey) and so read GREEN on both trees.
- **Repin-leave's release cut** does not apply on rc.2 (`DialogContent.vue:19`), before any row, and M-12 changes `DialogContent.vue`'s class string (`:232`). LANDING asks that lane's recut on rc.2 to be read over M-12 if both go into one candidate.

## Round 2: round 1's critic's five items

Round 2's record, kept as it stands: these cures hold on rc.2, and round 2's critic reproduced their witnesses in both engines.

### 1. M-8: the still field inks with the host's colour, as atlas's line does

- **What round 1 painted.** Edges stroked `var(--constellation-edge, var(--constellation-line))`, so a host that sets only `color` (atlas's StoryGround) got glass's near-black hairline ink at the buckets' weights, 1/6, 1/2 and 5/6: the top bucket at 0.833 where the line paints the host's 14 % foreground at 0.833.
- **What atlas's line paints.** Its `StillConstellation.vue` (u/sp-integ-glass, the build lv-atlas installs) strokes edges with `var(--constellation-edge, currentColor)` and nodes with `var(--constellation-node, currentColor)`. glass defines `--constellation-node` at `:root` in both schemes (`tokens/color-radius.css:260`, `dark-arm.css:244`), and lv-atlas loads those tokens (`@mkbabb/glass-ui/styles`) and sets no `--constellation-*` token outside Atmosphere. So on atlas's line StoryGround's nodes already paint glass's node tone at full strength; only the edges take the host's colour. The critic's reading of the nodes ("the line drew them at 14 % foreground") does not hold: the node fallback to `currentColor` never applies there either. Its reading of the edges holds.
- **Cure.** The line's two stroke rules, as written: edges `var(--constellation-edge, currentColor)`, nodes `var(--constellation-node, currentColor)`. The buckets' weights multiply the host's ink and nothing else, as on the line; `--constellation-edge-alpha` is not applied, since the host's colour carries the hairlines' strength. The component's comment and the README say what is painted, and "the two registers draw one material" is gone: the registers share the falloff law, not the ink.
- **Witness** (`probe-r2.mjs` cell `ink`): in three hosts (StoryGround's `color` only, Atmosphere's two tokens, bare), the still field's computed node and edge strokes and its three edge weights, against a reference SVG in the same host drawn with the line's two rules. GREEN is equal on every host.

### 2. M-11: the panel's opacity is `1 − p` on the same `p` as its frame

- **Cause.** The panel is laid out at the layer's size, and the origin frame scales that layout down onto the origin's rect (`scale(0.222, 0.2)` at 1440). Round 1 let the panel travel at opacity 1, so on the open's first frame the reader saw the full-screen layout squashed into the frame, and on the close's last frame that squashed copy gave way in one frame to the content in its frame. The base hides the swap under its fade from 0; the Dialog under its own `1 − p`.
- **Cure.** The Dialog's rule. With an origin, the panel's `opacity` transitions on the same curve and clock as its `transform` (`--spring-dock` over `--spring-dock-duration` in, `--exit-curve` over `--spring-dock-exit-duration` out), so it is `1 − p` on every frame: the transform interpolates each of its functions linearly in the eased progress, and `originFrame` is linear in `p`. The component lays the panel over its origin at `p` = 1 with opacity 0 (`layOver`), resolves that frame with no transition, and lets the stylesheet carry both home. The close writes the same pair, and the leaving rule's opacity is 0. A `moved` hook now holds the panel unseen on its origin, which also cures the critic's should-fix item (a held panel was seen redrawing, squashed, over its frame).
- **Witness** (cell `expand`): per frame, the label's painted box, the panel's opacity (which the label paints at) and its frame's `p`, read from the computed scale and the two boxes (`p = (1 − a)/(1 − w_origin/w_rest)`). GREEN: opacity at most 0.15 on the open's first frame and on the close's last frame in the layer, the largest gap between the opacity and `1 − p` at most 0.05 over every frame with an origin, and the settles `["open", "closed"]`. The same gap is read for a Dialog opened from a button wherever the tree's Dialog travels.

### 3. M-11: the close reads Reduce Motion again

- **Cause.** The origin was decided once, at the open. Switched on while the panel was open, Reduce Motion's stylesheet dropped the transform's transition, so the close put the panel on its origin in one frame, at opacity 1, and held it there.
- **Cure.** When the open turns false, before the render that marks the exit, the component reads Reduce Motion again; when it is on, it sets the origin aside (`grown` false, so `data-origin` goes with the same render that writes `data-leaving`), and the panel takes the reduced rule: it fades in place over 120 ms.
- **Witness** (cell `rmswitch`): open with motion, settle, emulate Reduce Motion, close. GREEN: every frame in the layer keeps the panel's resting box, and its opacity starts at 0.8 or more and never rises. Unit: `origin.test.ts`'s new case holds the close on one running transition and reads the closing render (`data-phase` `closing`, `data-leaving` on, `data-origin` off, no written transform). It is RED on round 1's logic and GREEN on the row.

### 4. M-11 lands without M-4, and its Dialog half lands after M-4

- **Cause.** Round 1 moved M-4's reader and frame into the shared module inside the same patch as the container, so the row could land only after M-4, which is in review (round-8 R8-1) and lands only after dock-frames, the phone and repin-leave are merged forward. Its `_shared/overlay/index.ts` export also missed over the phone's cure, which adds an export beside it.
- **Cure.** The row is split in two.
  - `M-11.patch`: the shared module `_shared/overlay/origin.ts` (`readOrigin`, `originFrame` and their types) and the container, which imports the module by its path. No barrel line, so no hunk meets the phone's `index.ts`. It applies on release/11.2.0 as it stands, needs nothing, and applies under or over the phone, dock-frames, repin-leave and atlas-minor's M-5 and M-4.
  - `M-11-dialog.patch`: the Dialog reads the same module (its local reader and frame arithmetic replaced by the two calls, with the same values; `DialogOrigin = OriginSource`), and `dialog-attrs.test.ts` reads the union there. It applies after M-4, cut as `5-M-4.patch` or as `5-M-4.over-phone.patch`, with or without the phone, and with M-11 before or after M-4.
- **Readings over the phone.** The `phone` tree carries the phone's cure, the stand-in, M-5, M-4's over-phone cut with the round-8 trial, M-11, its Dialog half and the other five rows. It type-checks, and the rows' suites with the dialog, sheet and spring suites pass there except one atlas-minor case that the trial changes and the same tree without this lane fails too (below). The browser cells `expand` and `rmswitch` and round 1's `expand` (which reads the Dialog's first frame from its opener) ran on it in both engines.

### 5. M-25: only a pointer's click is the long press's lift

- **Cause.** `pressNamed` outlived its gesture when the lift sent no click (Safari on iOS after a long press, or a press the browser turned into a context menu), so the next click with no pointerdown before it, Enter or Space on a dot, was swallowed (and, by the critic's reading, an assistive technology's click; that path is unread here).
- **Cure.** `press(i, event)` swallows a click only when the mark is set and `event.detail > 0`, a click a pointer made; a key's click has `detail` 0 and always selects. It clears the mark on every call, so a stale mark never outlives the next click, whatever made it.
- **Witness** (cell `pagerkey`, 390): a long press on the last dot (CDP touch in Chromium; pointer events with no click in WebKit), Enter on the second dot, then a tap on the third. GREEN: the press selects nothing, Enter selects the second dot, the tap selects the third. Unit: the critic's case joins `named.test.ts` ("selects on a key after a long press whose lift sent no click"): RED on round 1's source, GREEN on the row and on the base. The cases that send a tap's click now send `detail: 1`, as a tap does.

### Round 1's critic's should-fix items

- **M-9's text pin** is gone: the third unit case read `run.css` with regexes. The browser cell reads the computed overflow, which is the witness. The README now says that nothing scrolls a cut seat into view when it takes focus.
- **M-12 and ports' 146.** Ports' 146 (22:33) draws the palette row's ring inside the row (`inset: 4px`, the card's radius less 4), and it edits the same lines of `command/styles.css`, so neither M-12 nor its over-45 cut applies over it. With M-12 the inline row is a field on the Select trigger's look, so M-12 now draws the field's ring itself, the trigger's `.focus-ring` outline on the field's own edge round its stadium corner, while the input has focus (`[data-register="field"]:has(.command__input:focus-visible)`). 146's ring then belongs to the palette's header only. LANDING names the order: M-12 lands first and 146 rebases over it, with its rule on `[data-register="palette"]`. Witness: cell `field`, the field's computed outline against the trigger's on a keyboard focus.
- **M-10's README.** It says the wait is how long a pointer stays in the dock, which on this base counts from the enter. m1-asks' `M-13.over-M-10.patch` (3b500563) carries the sentence on what the wait counts from, since M-13 lands after M-10 and changes it; this lane's `M-10.over-M-13.patch` (recut over M-13 02bdc913) writes the same sentence for the other order, and the two orders give the same source tree.
- **The over-cuts.** M-9's over-dock-frames cut is recut over dock-frames' release cut `b4e78f6f`; M-10's (3c4c7bb1) applies over it unchanged; M-12's over-45 cut is recut with the field's ring; M-10's over-M-13 cut is recut over M-13 `02bdc913`.
- **SITES.** Home Assistant (its tile tips use glass's Tooltip, its sheets glass's `DialogContent`) and gaggle (its dashboard mounts Tooltip and Dialog) see the 16 px tooltip gutter and the centring's move into the stylesheet; SITES says so.
- **The CHANGELOG list** names `DockRun`.
- **ROOT's still-field clock reading** guarded the shared falloff law and read the same on the base; it is dropped from M-8's witnesses.

## M-8. StillConstellation

- **Cause.** atlas draws its story grounds and its brand field with a still constellation: `editorial/StoryGround.vue:159` (`:aspect="3" :degree fit="slice"`, inked by `color` only) and `platform/chrome/background/Atmosphere.vue:216` (link, degree, `fit="meet"`, both tokens set at `:285`). It imports `StillConstellation` and the type `StillPoint` from `@mkbabb/glass-ui/constellation`, from atlas's commits `9235d026c` and `f373de108`. 11.2.0's base ships only the live canvas lattice.
- **Cure** (`M-8.patch`, src +222 −2, tests +153).
  - `stillField.ts` holds `StillPoint` and `stillEdges(points, aspect, link, degree = 3)`: pairs within `link` of the field's width, nearest first with index tie-breaks, each node capped at `degree` edges, the edges bucketed into three weights (1/6, 1/2, 5/6) by the falloff law.
  - `StillConstellation.vue` draws one `<svg aria-hidden>` with three edge paths and one node path, all non-scaling strokes, inked by the line's two rules (item 1). No canvas, no frame loop, no listener, no animation.
  - The falloff law is shared: `edgeAlpha(d2, reach2) = 1 − d2/reach2` in `constellationField.ts`, called by the live `buildEdges` and `appendPointerWeb` over squared distances, so the live lattice computes the same bytes as before. The two registers share the falloff, not the ink (round 3's comment).
  - The barrel exports `StillConstellation` and the type `StillPoint`.
- **Ported smaller.** `maxNodes` and `sampleEvenly` are dropped (CLASSIFY row 74; atlas samples its own points). `stillEdges` and `edgeAlpha` stay internal.
- **Readings.** Unit: `still.test.ts`, 9 cases, RED on the base (the import fails) and GREEN on the row. Browser: round 1's `still` cell and round 2's `ink` cell (below).
- **Not run.** The still field over atlas's real points; a pixel comparison with atlas's own page.

## M-9. GlassDock `run="plain"`

- **Cause.** atlas's figure docks change form instead of scrolling (`charts/frame/PlateDock.vue:355`, `PlateReadingDock.vue:70`). The base's run is always a snap scroller with `overflow-x: auto`.
- **Cure** (`M-9.over-dock-frames.patch` on rc.2; `M-9.patch` for a tree without dock-frames; src +42 −6, tests +50). The prop `run?: "scroll" | "plain"` (type `DockRun`) writes `data-run="plain"`; `run.css` gives the plain run `overflow: clip` on both axes and reuses the fitting run's `touch-action: pan-x pan-y`, the cap's off switch and the reduced-motion corner rules' exclusion. Seats wider than the dock are cut at its edge.
- **Readings.** Unit: `GlassDock.run-plain.test.ts`, 2 cases (the text pin is gone): RED 1 and GREEN 1 on the base, the GREEN one the default's guard; both GREEN on the row. Browser: round 1's `run` cell.
- **Not run.** WebKit has no touch, so the swipe was read in Chromium only (the critic's cell, round 1).

## M-10. GlassDock `hoverIntent`

- **Cause.** atlas's figure docks want a longer intent (`PlateDock.vue:354`, 120 ms). The base has one fixed wait, `HOVER_INTENT_MS` (60 ms).
- **Cure** (`M-10.over-dock-frames.patch` on rc.2, round 1's over-cut, 3c4c7bb1; `M-10.patch` for a tree without dock-frames; src +15 −2, tests +92). The prop is passed to `useDockState` and read as each hover starts; with no prop it is `HOVER_INTENT_MS`. Focus and a press stay instant.
- **Readings.** Unit: `GlassDock.hover-intent.test.ts`, 5 cases, RED 3 and GREEN 2 on the base, all GREEN on the row; the dock suites pass on the row, over dock-frames and in the two orders with M-13. Browser: round 1's `intent` cell (1440; a phone has no hover).

## M-11. ExpandableContainer `origin`, `@settle`, `data-phase` and the hold hook

- **Cause.** atlas's figure opens to fill the screen from where it sits and returns there (`charts/frame/ChartFrame.vue:566` to `582`, `:origin="expandEl"`, `@settle`), and its spec reads `data-phase` (`VizPlate.st-p2.browser.spec.ts:177`, `:199`). The base's panel grows in place (opacity 0 and scale 0.78 to 1), emits nothing when the motion ends, and carries only `data-state`. The brief asks that the container share the Dialog's origin module (GL-10, atlas-minor's M-4).
- **Cure** (`M-11.patch`, src +243 −8, tests +226; `M-11-dialog.patch`, src +10 −22, tests +4 −1).
  - The shared module: `OriginSource = Element | DOMRectReadOnly | null`; `readOrigin(source)` (an element while connected, a rect as given, either under a pixel is none); `originFrame(from, rest, p)` (centre and size linear in `p`, about the centre).
  - The container keeps the base's clocks (the open on the dock's spring, 430 ms; the close on the family's exit, 126 ms on `--exit-curve`, as CLASSIFY row 74 rules; R2-B1) and adds `origin` (read before the render that moves the content; the resting box read from offset geometry), the travel with opacity `1 − p` (item 2), the close back to the element where it is then or the open's rect, Reduce Motion read at both edges (item 3), `@settle` once per transition, `data-phase`, and `moved` (the speedtest ask), which holds the panel unseen where its entrance starts until its promise settles and one frame has shown. With no prop and no hook nothing changes.
  - The Dialog half (item 4).
- **Ported smaller.** atlas's spring travel, its bloom and close response and its `inset` prop are not taken (CLASSIFY row 74, G-04).
- **Readings.** Unit: `origin.test.ts`, 12 cases, the import fails on the base; GREEN on the row, on `am11` and on `phone`; the new Reduce Motion case is RED on round 1's logic. Browser: round 1's `expand` cell and round 2's `expand` and `rmswitch` cells, on `cure` and on `phone`.
- **Not run.** atlas's figure and its VizPlate spec; P2A-04 was read through the critic's `close` cell (R2-B1). Reduce Motion switched on during the open's travel itself (the reduced stylesheet drops the transform's transition, so the panel lands on its resting box at the opacity it had reached and fades the rest of the way in). An origin element that moves between the open and the close.

## M-12. The Command field, the palette at 18dvh, the empty row

- **Cause.** atlas's inline finders and palette (`DockSearchPalette.vue:46`) and sci's filter finders (`SciFilter.vue:149`, `EcfSearchSelect.vue:42`) set a Command beside Selects. On the base the inline row is borderless with a seam beside a Select trigger that is a field; the dialog centres on its own height, so the field moves as the results shrink; the empty row is a centred 20 px block.
- **Cure** (`M-12.patch`, src +107 −11, tests +61). `command/register.ts` is a `"field" | "palette"` injection (`CommandDialog` provides `"palette"`). The field composes `control-surface glass-control-edge`, takes `--control-h-md` and the stadium corner, and now the trigger's ring on its own edge (the should-fix item above). In the dialog the row is the plate's header with the seam. The dialog's centring point moves into `dialog/styles.css`, so the palette seats itself at `top: 18dvh`, keeping the rebuff shake, and its plate is held to the room below that seat, the list giving up what the plate cannot hold (R2-B2). Inline, the empty row is a muted caption at the field's text inset.
- **Routed.** G8's held height while open (the plate easing its height as the rows change) rests on a height follower the base does not have (LANDING).
- **Readings.** Unit: `field-register.test.ts`, 2 cases, RED on the base and GREEN on the row. Browser: round 1's `palette` cell, round 2's `field` cell, and round 3's `palette` cell (six screens, glass's list and a 0.618 list).
- **Not run.** atlas's palette and sci's finders on their own pages; a dense `--dropdown-input-height`.

## M-25. PagerDots names each dot

- **Cause.** sci's hero rail passes `slideLabel` (`home/hero/HeroStage.vue:115`), but the base uses it only for the live announcement: every dot reads "Go to slide n" and shows nothing.
- **Cure** (`M-25.patch`, src +140 −36, tests +149). With `slideLabel` each dot is a Tooltip trigger named "<name>, n of N"; reka's provider with `ignoreNonKeyboardFocus` opens the name on hover and on a keyboard focus, never from a tap's focus; a touch or pen press held 500 ms within 10 px shows it while the finger stays down, and the click its lift sends selects nothing (item 5). The name sits above a horizontal rail and to the left of a vertical one, reka flipping it where that side has no room (R2-B3). The glass Tooltip carries the family's `collisionPadding: 16`.
- **Readings.** Unit: `named.test.ts`, 9 cases: RED 2 and GREEN 7 on the base, all GREEN on the row; the key-after-press case is RED on round 1's source. Browser: round 1's `pager` cell, round 2's `pagerkey` cell, and round 3's `vrail` cell (a vertical rail at each edge).
- **Not run.** VoiceOver and TalkBack, so the `detail` an assistive technology's click carries is unread; a pen; a rail inside a GlassDock in the browser.

## Round 3's readings (release/11.2.0 at `2ffa97b9e`)

The trees, each built into its own demo dist by `harness/r3/build-r3.sh` with round 1's page (`?m1=1`), round 2's (`?r2=1`), round 2's critic's (`?c2=1`, read from `harness/critic2/app/`, unchanged) and round 3's (`?r3=1`, `harness/r3/app/`):
- `base`, release/11.2.0 `2ffa97b9e` less `docs/` (tree commit `4e22735`);
- `cure2`, round 2's six patches as the critic read them (`fea60e4`);
- `cure`, round 3's six (`5a68eea`, tree `175bdf11`, equal to the saved patches applied in order).

Each engine ran headless under the guard, one browser per probe run, a new context per cell and variant, each closed in a `finally`, the preview server stopped after each tree (`harness/r3/run-r3.sh`). WebKit (`guarded --exclusive webkit`) ran 20:16:50 to 20:20:55, Chromium 20:22:09 to 20:25:27, after a wait for headroom (load 55). No run was refused or stopped, and no page logged an error. Readings are in `readings/r3/` (`<engine>-<probe>-<tree>.json`); `harness/r3/table-r3.py` prints them.

| cell | variants | base | round 2's rows (`cure2`) | round 3's rows (`cure`) |
| --- | --- | --- | --- | --- |
| r3 `palette` | six screens; glass's list and a 0.618 list; 1440 and 390 dark as well | RED (no seat; the plate fits) | RED at 844×390 and 740×360 with either list; GREEN elsewhere | GREEN, 14 of 14, both engines |
| r3 `vrail` | right edge light and dark, left edge | RED (no name) | RED (the name over two dots, the press taken) | GREEN, both engines |
| c2 `palette` | the critic's eight | GREEN (centred, fits) | RED at 844×390 and 740×360 | GREEN, 8 of 8, both engines |
| c2 `vrail` | the critic's two | RED (no name) | RED | GREEN, both engines |
| c2 `close` | 1440 and 390, light and dark | not run this round (the critic's: RED, 15 or 16 sizes, 135 to 145 ms, Chromium) | not run | RED against atlas's P2A-04, as R2-B1 records: Chromium 15 or 16 sizes, 132 to 134 ms; WebKit 8 sizes, 137 to 144 ms |
| m1 `palette`, `pager` | 1440 and 390, light and dark, with Reduce Motion | not run this round | not run | GREEN, 16 of 16, both engines |
| r2 `pagerkey`, `field` | 390 and 1440, light and dark | not run this round | not run | GREEN, 4 of 4, both engines |

### Units and types (round 3, on `cure`)

- Each row's own file, one guarded light run each (`harness/r3/logs/units-rows-cure.log`): `still.test.ts` 9, `GlassDock.run-plain.test.ts` 2, `GlassDock.hover-intent.test.ts` 5, `origin.test.ts` 12, `field-register.test.ts` 2, `named.test.ts` 9 and `constellationField.test.ts` 41, all passed.
- The rows' suites, two workers (`units-suites-cure.log`): constellation, the live constellation, dock, expandable-container, dialog, command, pager-dots, the tooltip contract and `radius-dialog-bind`: 56 files, 443 passed, 1 expected fail.
- The gates and contracts (`units-gates-cure.log`, `units-surface-cure.log`): `overfit-structure` 15/15, `orphan-css-partial` 9/9, the tooltip contract 7/7, the command contract 8/8, the pager-dots contract 7/7; `public-surface.spec.ts` 100/100 once the library was built in the tree (`logs/lib-build-cure.log`; before the build, its seven built-artifact cases fail for want of `dist/`, as on any archive tree).
- `vue-tsc -p tsconfig.src.json` exits 0 on `cure` (`logs/tsc-src-cure.log`).
- The rows' test files are unchanged from round 2, so their reading on the base is the critic's (each fails there as expected).

### Not run (round 3)

- Firefox, and Safari itself (safaridriver is not used); a touch device.
- atlas's VizPlate spec against a built candidate; P2A-04 is read through the critic's `close` cell. sci's and daraksha's own pages.
- A real landscape phone with its keyboard up: `dvh` follows the browser's bars, not the keyboard, and the cell reads the palette with no keyboard.
- A vertical named rail in RTL, and one inside a GlassDock.
- The full unit suite (round 1 read it on the six rows); this round read the rows' suites, gates and types.
- A cut of M-10 over the hover lane's 11.1.4 cure: rc.3 lands M-10 first and the hover lane cuts the forward merge over it (LANDING).

### Round 3's tree deleted

`trees/r3` (the archive, its nine branches, the three demo dists and the library `dist`) was deleted once its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. It rebuilds from an archive of release/11.2.0 at `2ffa97b9e` less `docs/` with `harness/r3/seed-r3.sh` (round 2's patches at the hashes above) and round 3's patches here; `build-r3.sh` builds the dists, `run-r3.sh` runs the cells, `unit-r3.sh` the units, `apply-r3.sh` the stacks. No server, browser or run marker of this seat's is left.

## Round 2's readings (release/11.2.0 at `27a8330cf`)

The trees, each built into its own demo dist by `harness/r2/build-r2.sh` with round 1's page (`?m1=1`, `harness/app/`) and round 2's (`?r2=1`, `harness/r2/app/`):
- `base`, release/11.2.0 `27a8330cf`;
- `cure`, the six rows on it (tree commit `db625e3`);
- `phone`, the phone's cure, the stand-in, M-5, M-4's over-phone cut with the round-8 trial, M-11 with its Dialog half, and the other five rows (tree commit `bc23d4e`).

The published `M-11.patch` and `M-25.patch` differ from the built `cure` and `phone` trees by comments only: the shared module's header and the docs of the two props (M-11), and two comments on what a key's click carries (M-25). Each engine ran headless, one browser per run, a new context per cell and variant, each closed in a `finally`; the servers stopped after each tree. Chromium ran 12:53 to 12:58. WebKit (`guarded --exclusive webkit`) queued at 12:23 and held the lock from 12:47 to 12:53; the re-read (`harness/r2/run-wk2.sh`) queued at 12:59 and ran at 13:18. No run was refused or stopped. Readings are in `readings/r2/`; `harness/r2/table.py` prints them.

### Round 1's cells on round 2's trees

| cell | variants | base | cure, Chromium | cure, WebKit | phone |
| --- | --- | --- | --- | --- | --- |
| still | 1440 and 390, light and dark | RED, both engines | GREEN | GREEN | not run |
| run | the same | RED | GREEN | GREEN | not run |
| intent | 1440 light and dark (390 has no hover) | RED | GREEN (307 and 65 ms) | GREEN (309 and 67 ms) | not run |
| expand | 1440 and 390, light and dark, each with Reduce Motion | RED | GREEN | GREEN | GREEN, both engines |
| palette | the same | RED | GREEN | GREEN | not run |
| pager | the same | RED | GREEN | GREEN on the re-read (below) | not run |

### Round 2's cells

| cell | variants | base | round 1 (the critic's readings of round 1's patches) | cure | phone |
| --- | --- | --- | --- | --- | --- |
| ink | 1440 light and dark | RED (no component) | edges `rgb(41, 35, 31)` at 0.167, 0.5 and 0.833 in StoryGround's host, where the line strokes the host's `oklab(0.216 … / 0.14)` | GREEN in both engines: in all three hosts the cure's node and edge strokes and weights equal the line's (StoryGround light: nodes `rgb(127, 119, 108)`, edges `oklab(0.216 … / 0.14)`; dark: `rgb(190, 186, 177)`, `oklab(0.926 … / 0.18)`; Atmosphere: the two tokens; bare: the node tone and the text colour) | not run |
| expand | 1440 and 390, light and dark; 1440 light and 390 dark with Reduce Motion | RED (no origin, no settle) | opacity 1.00 on the open's first frame (label at 0.22 to 0.25 of its height) and on the close's last frame (3.4 to 4.9 times) | GREEN in both engines. Chromium: first frame opacity 0 to 0.05, last frame 0.005 to 0.06. WebKit: first 0.016 to 0.02, last 0.011 to 0.101, the base's own last-frame opacities on the same exit curve (0.011 to 0.101). The gap between the opacity and `1 − p` is 0.000 on every frame in both engines. Reduce Motion: the panel keeps its box and fades | GREEN in both engines, gap 0.000 to 0.006; the Dialog from its opener travels with the same gap, 0.000, its first painted frame at opacity 0.001 to 0.011 (Chromium) and 0.025 to 0.039 (WebKit) |
| rmswitch | 1440 light, 390 dark | GREEN (the base fades in place) | the panel on its origin at opacity 1.00 for 14 frames (Chromium) and 7 (WebKit) | GREEN in both engines: every frame at the resting box, opacity 0.88, 0.82, 0.75 … (Chromium) and 0.99, 0.96, 0.82 … (WebKit), as the base | GREEN in both engines |
| pagerkey | 390 light and dark | Chromium RED (the long press selects the end dot); WebKit GREEN (no click, so nothing selects, and Enter selects) | WebKit: Enter selects nothing (active stays 0); Chromium clean | GREEN in both engines: the press selects nothing, Enter selects the second dot, a tap the third | not run |
| field | 1440 light and dark | RED (the row has no ring and no corner) | not read | Chromium GREEN: the field's ring `solid 2px` at the foreground's 0.48, offset 2 px, round its 16 px corner, equal to the trigger's. WebKit GREEN on the re-read, the same numbers | not run |

### The WebKit re-read

- **Round 1's `pager` cell at 390.** Its WebKit long press dispatched the lift's click as `new MouseEvent("click")`, whose `detail` is 0, the mark of a key's click. With item 5's cure that click selects, so the first WebKit run read the cell RED on the cure at 390 (the end dot selected after the press). A pointer's click carries `detail` 1, so the probe now sends that (`harness/probe.mjs`, one line and its comment). Read again: GREEN on the cure in all eight variants, RED on the base (the long press selects the end dot), in WebKit. Chromium's CDP touch sends a real click and read GREEN in the first run.
- **The `field` cell.** The first run reached the trigger with Tab, which WebKit gives only to form fields unless the system asks otherwise, so it compared the field's ring with an unfocused span's. The cell now presses a key and focuses the trigger and the input directly (a focus after a key counts as the keyboard's). Read again in WebKit: GREEN on the cure (the field's `solid 2px` ring at the foreground's 0.48, offset 2 px, round its 16 px corner, equal to the trigger's), RED on the base.

### Units and types

- The rows' suites on `cure` (`readings/r2/units-cure.txt`, two workers): the constellation, dock, expandable-container, dialog, command, pager-dots and tooltip suites, 52 files, 367 passed, 1 expected fail, 1 skipped.
- On `phone` (`units-phone.txt`), with the sheet and spring suites: 65 files, 482 passed, 1 failed, 1 expected fail, 1 skipped. The failure is atlas-minor's own `useSpringMount.test.ts` case "comes in while the open is held, stays where it stood when the hold lets go …", which the round-8 trial changes on purpose (LIVE: "The unit assertion 'stays where it stood' changes to match"). It fails the same way on `am`, atlas-minor's rows with the trial and none of this lane's.
- The six row test files on the base (`units-rows-on-base.txt`): 8 fail and 10 pass; `still.test.ts` and `origin.test.ts` fail at their imports.
- `vue-tsc -p tsconfig.src.json` is clean on `cure` and on `phone`. `-p tsconfig.test.json` on `cure` reports only the base's two errors, the fourier-field smoke test's built-subpath import.
- The six published patches applied in order on the base gave the `cure` branch's tree exactly (`dc64bd51`), before M-25's two comments were reworded; the rewording touches comments only.
- The dock suites pass on `m13-m10` (30 files, 274 tests), and `m13-m10` and `m10-m13` (M-10 then m1-asks' over-cut) have the same source tree.

## Not run (round 2)

- Firefox, and Safari itself (safaridriver is not used).
- atlas's and sci's own pages and specs against these patches.
- The full unit suite: round 1 read it on the six rows (2550 passed, the 39 failures the same as the base's, all needing `dist/` or `docs/`); this round read the rows' suites and the stacks' suites only.
- The dock lane's GlassDock rows, which have no patch yet: round 3 takes them.
- A browser reading over dock-frames. M-10's over-cut is round 1's, which round 1 and the critic read; M-9's is recut with round 2's two changes (the dropped text pin and the README sentence). Over dock-frames' release cut with both over-cuts, the dock suites pass (`units-dock-over-df.txt`: 33 files, 267 passed, 1 expected fail, 1 skipped).

## Round 2's trees deleted

`trees/r2` (41,576 KB: the base, the row and stack branches, and the three dists) was deleted at 13:19 once its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. A round 3 rebuilds it: an archive of release/11.2.0 as it then stands, the patches here at the hashes in `readings/r2/apply-matrix.txt`, the other lanes' patches at the hashes there, `harness/r2/build-r2.sh` for the dists, `run-r2.sh` and `run-wk2.sh` for the probes. No server, browser or run marker of this seat's is left.
