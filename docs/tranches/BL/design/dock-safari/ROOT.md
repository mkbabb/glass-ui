# Dock on iOS Safari: roots and cure

Rooted 2026-12-01 by the build seat (claude-opus-5-5), round 1, and revised in round 2 against the critic's five blocking items (`critique.md`, round 1). For 11.1.3, then 11.2.0.

The owner, 2026-12-01, on his iPhone, relayed by the wedding session:

> When interacting with the dock on mobile, it shifts up and then jitters because the safari tabs activate--and when clicking the darkmode toggle when interacting with the dock for the first time, it does this, and does not trigger the darkmode toggle.

At 14:58, on the tracker (desktop): "the last few frames of the collapse/uncollapse it jerks upwards and shifts a bit". At 15:06: "The dock shfits around on hover/collapse and uncollapse, up an down and blurs", and of the folded pill: "not cnetred".

**Refs read.**

- glass `release/11.1.2` at 0a1b23b31 (tag v11.1.2; its log read first, unmoved since round 1), archived without `docs/` into `trees/r2-cure` (round 2) and `trees/base` (round 1, checked blob for blob against the branch). `release/11.2.0` at 4202b5b64 (11.2.0-rc.1), read with `git log`, `git diff` and `git archive`.
- `src/components/dock/` (round 1 in full; round 2 again `dockMorphMeasure.ts`, `layers.css`, `shape.css`, `run.css`'s room for the reserve, `layer-group.css`'s separator, `shell-regions.css`, `useDockRun.ts`'s reach, `GlassDock.vue`'s exposed API), and `docs/tranches/BL/design/dock-frames/ROOT.md`.
- The tracker: `~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue` as it stands (modified 16:05: eight icon seats on a phone, no More menu, no chevron, the folded face padded 14 / 10 px, `bottom: calc(24px + env(safe-area-inset-bottom, 0px))` under `(pointer: coarse)`, `collapse="closed"`), its `shots/dock-frames/` pass, and the live site (eight seats since that change), headless and read-only.
- WebKit `main` ca5e33a44 (`readings/webkit-source.md`). Apple: WWDC21 session 10029 "Design for Safari 15"; the Human Interface Guidelines' Buttons page; the iPhone User Guide's "Change the layout in Safari on iPhone" (fetched in round 2; its version list runs to iOS 27). WebKit's "Designing Websites for iPhone X" (2017, fetched in round 2).

**Engines.** Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari: it is a macOS build with no toolbar, no minimized-toolbar tap zone, no safe-area inset and no content-change observer. Real Safari cannot be driven on this Mac, so every claim about it below is read from WebKit's source or Apple's documentation, or left to the owner's phone, and says which.

## Round 2: the critic's items

| item | what was wrong | how it is cured |
| --- | --- | --- |
| B1. Two O-101a release cells red on the cure | Round 1 left a host change to the observers, whose capture through a morph waits a frame, so the frame after a host change painted on the old reservation. | The window resize capture is kept, but it reads only through a morph and only when the window's length on the morph axis changed since the morph started (`anchor`). At rest it reads nothing. `holdsReserve` is dropped (below), `constraintOf` is 11.1.2's. O-101: 24 of 24 in Chromium and WebKit (11.1.2: 24 of 24; round 1: 22). The rewritten unit case reads in the resize event with no frame between, and is red on round 1's cure. |
| B2. 4b found glass's and deferred | The deferral rested on an unmeasured frame cost. | The three `will-change: transform` rules are removed in this patch. Frame cost read in both engines, with and without them: no frame dropped either way (section 4b). A second Chromium-only cause of the softening was found and is not cured (section 4b). |
| B3. 4c called the tracker's | The record's own table shows glass's 8 px / 12 px rooms. | Ruled glass's, by design: glass lays the pill out by its spacing rules, symmetric about the separator. No glass change. Whole-pill centring goes to the owner as a design question (section 4c). |
| B4. Safari's tap swallowing stated as fact | No source said a tap on the minimized bar is not delivered; the inset reading 0 had no reading; no iOS version named. | Both marked as the phone's to read. Apple's current guide names three Safari tab layouts (Compact, Bottom, Top); the phone check asks for the iOS version and the layout. |
| B5. The note described the tracker as of 15:31 | NavDock.vue changed at 16:05: eight sections. | Run figures re-read for eight icon seats; the stale comment reference removed; the current seat read: glass does not bring it into view when the dock opens, so Checklist starts hidden at 390 and 430 (section 3). |

## The verdicts

| fault | whose | root | cure | release |
| --- | --- | --- | --- | --- |
| 1. The dock jumps up | Safari's | Apple (WWDC21, iOS 15): as the bottom tab bar "is minimized and expanded ... everything below it hugs the tab bar". A dock fixed to the viewport's bottom edge rides up with the bar when it expands. What expanded it is fault 2. | None in glass. | the phone |
| 1. The dock jitters while the viewport resizes | glass's part | `dockMorphMeasure.ts` captured on every window `resize`, forcing layout and, at rest folded, laying the dock out in the other posture: 18 of 18 frames of a 50 px resize, at rest, opening and folding, in both engines. WebKit queues a page `resize` for each visible-rect update whose size changed and holds layout until the bar is stable; a read in the handler forces it. | The resize capture reads only through a morph, and only when the window's length on the morph axis changed. A toolbar under a horizontal dock never triggers it. | 11.1.3 |
| 2. The first tap on the toggle does nothing | not glass's; Safari's tap zone is the phone's to read | Nothing in glass stands between a touch and a persistent seat: 48 of 48 first taps toggle the scheme on each engine (24 on 11.1.2, 24 on the cure), the dock still folded. Whether Safari takes a tap near the bottom edge while its bar is minimized is not in Apple's documentation or WebKit's source; the owner's phone reads it. The tracker's dock sits 24 px above the screen's edge on touch, with no `viewport-fit=cover`. | The note: `viewport-fit=cover` and a lift over the inset, checked on the phone. | the tracker, the phone |
| 3. A sideways run of icon seats | holds today | A run wider than its port is a native scroller (`overflow-x: auto`, `scroll-snap-type: x mandatory`); the persistent end stays outside it. Costs: snap to seat starts, the cut cap while seats are hidden, the current seat's width under the tracker's sill, and a current seat past the port's edge starts hidden. | None in this patch. Bringing the current seat into view when the dock opens is a behaviour change, for 11.2.0. | the tracker |
| 4. The last frames jerk and shift | glass 11.1.1's, cured in 11.1.2 | 11.1.1 held the reserved box and the scale 280 to 300 ms past the motion, then stepped (dock-frames item 4). The tracker ran 11.1.1 until about 15:45. On 11.1.2 no open or fold has a fault in its last 12 frames, but one: in WebKit at 1440, on the harness only, the folded face steps 0.65 px left in the frame a fold ends (round 1: 0.61 px), on 11.1.2 and the cure alike. | 11.1.2. The 0.65 px step to 11.2.0's end-of-morph cell. | shipped; 11.2.0 |
| 4a. Up and down through the morph | glass 11.1.1's, cured in 11.1.2; glass 11.1.2's under Reduce Motion | 11.1.1's 0.82 to 1 reveal on every seat and the folded face. On 11.1.2 no box moves on the block axis through any open or fold, in either engine, but under Reduce Motion the folded face an open leaves is drawn 8 px above its rest for its fade. | 11.1.2; this patch for Reduce Motion (`layers.css`). | shipped; 11.1.3 |
| 4b. A blur while it moves | glass 11.1.1's; in Chromium also 11.1.2's, two causes | 11.1.1's scale reveal. On 11.1.2, in Chromium only: (i) the morph's three `will-change: transform` rules keep a raster while the scale changes, and the counter-scaled glyphs read 8 to 14 % below rest; (ii) a run that scrolls (the tracker's eight icon seats at 390) is a composited scroller inside the scaled root, which softens the same glyphs without any `will-change`. WebKit shows neither. | (i) This patch: the three rules removed; frame cost read in both engines. (ii) Not cured: no patch-sized cure; 11.2.0. | 11.1.3; 11.2.0 |
| 4c. The folded face is off centre | glass's, by design | glass lays the folded pill out by its spacing rules: the plate's 8 px pad at each end, and on each side of a separator its 6 px margin plus the 6 px family gap. With the tracker's separator and toggle in the persistent end, the face's box sits 8 px from the start and 12 px from the separator (2 px left of its part's centre), and the toggle 12 px from the separator and 8 px from the end (2 px right of its part's): the pill is symmetric about the separator. The persistent end (65 px at 390, 61 px at 1440) sits inside the pill. | None in glass. The tracker's 14 / 10 px padding centres its icon and name in their part. Whole-pill centring is the owner's design question. | the owner |

## 1. The jump and the jitter

### What Safari does

From Apple's WWDC21 session 10029 (Safari 15, iOS 15) and WebKit's source. The owner's phone in December 2026 runs a later Safari, whose tab bar Apple has redesigned since; Apple's current iPhone User Guide offers three layouts under Settings > Apps > Safari > Tabs: Compact ("compress the tab bar, show it below webpages"), Bottom and Top. Which one his phone uses, and how it moves, is his to read.

- WWDC21: "When a user scrolls the web page, the tab bar minimizes down to just the domain name at the very bottom of the screen ... When they pull the page back down, the expanded tab bar reappears."
- WWDC21: "As the tab bar is minimized and expanded, the value of the environment variable will automatically update, and Safari will automatically re-layout the page with the new value when they do ... everything below it hugs the tab bar." So a dock fixed to the bottom edge moves up by the bar's height when the bar expands: that is the jump.
- WebKit (`WebPage::updateVisibleContentRects`, `WebPageCocoa.mm:4564-4610`) queues a page `resize` for every visible-rect update whose unobscured size changed, except while the bar is dragged by a scroll; on an unstable update it sets the new layout viewport without laying out, and places fixed layers approximately. Layout follows on the stable update. So a page can receive a `resize` on each update of a bar's animation, with WebKit holding layout back on those updates.

Not sourced, and left to the phone: whether a tap on the minimized bar, or near it, expands the bar without reaching the page (Apple's session describes pulling the page down, not a tap), and how far up from the edge that reaches.

### What glass does while the viewport resizes

- **The window resize capture (11.1.2).** `useDockExpandedSize` listens to `resize` with `onResize = () => capture()` (`dockMorphMeasure.ts:549-550`). Each event runs the whole capture: `getSize(root)` and `getSize(layers)` (each a `getComputedStyle` that forces layout) and, at rest folded, `restSize` for the expanded endpoint, which sets four overrides, lays the dock out with the open pane in flow, reads and restores. Through a morph it lays out both endpoints. A horizontal dock's endpoints are inline sizes, so none of this depends on the viewport's height.
- **The observers.** Every other reader of the dock's size is a ResizeObserver on a box (the root, its parent, the layers, the panes, the run's seats, the plate). A bottom dock's boxes do not change when only the viewport's height does, so they deliver nothing through such a resize.
- **The morph's origins.** `first` and `anchor` read boxes on the morph axis only, and the origins are percentages of the root's own box, so a dock carried up or down by the viewport keeps them.

So glass's part of the jitter is the resize capture: forced layouts, and at rest folded a second posture laid out, on each resize event of the bar's animation, the work WebKit holds back until the bar is stable. Whether that is what the owner saw shaking is for his phone: Playwright has no bar and lays out on every `setViewportSize`, so no headless run can show WebKit's approximate fixed-layer placement against a forced layout.

### Why round 1's cure was wrong, and the round-2 design (B1)

Round 1 deleted the resize listener and left host changes to the observers. That holds at rest, where an observer's delivery captures after layout. Through a morph it does not: a capture inside a delivery writes `--dock-expanded-px` after the root and its parent were delivered (the ResizeObserver loop error, O-360a), so a morph delivery owes its capture to the next animation frame. A host the window resizes therefore painted one frame on the old reservation. 11.1.2's listener captured in the resize step, before the frame's layout. The critic read it in the release spec (`tests-visual/release-10-1-2.spec.ts`, O-101a mid-expand 1440->390 and 390->1440, both engines) and in a one-frame dip of 59 to 84 px in Chromium.

Round 2 keeps 11.1.2's listener and gates it:

```ts
const windowLength = () => (axis.value === "vertical" ? window.innerHeight : window.innerWidth);
let windowSeen: number | null = null;
const onResize = () => {
    if (!rootEl.value?.hasAttribute("data-morphing")) return;
    const now = windowLength();
    if (now === windowSeen) return;
    windowSeen = now;
    capture();
};
```

and `anchor` (once per morph start) sets `windowSeen = windowLength()`.

- At rest the listener reads nothing, not even the window's size. The posture's own endpoint is the root's box, which is observed, as is the parent a host the window moves resizes. The other endpoint is read again when the next morph arms: an expand arm reads the expanded box at rest (`rootNow`), a collapse arm reads the collapsed box at rest and keeps the last expanded capture, which every change while expanded refreshes.
- Through a morph it captures in the resize step, as 11.1.2 did, whenever the window's length on the morph axis has changed: a host change lands in the frame it happens in.
- A phone's toolbar under a horizontal dock changes only the height: nothing is captured.
- Cost: a vertical dock morphing while a phone's bar animates captures on each resize event, since height is its axis. 11.1.2 did that for every dock at every resize.

`holdsReserve` (round 1) is dropped. It caught a clamp on the reserved root mid-morph that no other observed box shows. The clamps that arise are covered without it: a viewport-relative max moves only with the window's length on the morph axis, which the resize step now captures; a parent sized by the dock moves with the root and is observed; the root's own `style` or `class` is `hostStyle`'s. What it alone caught, a clamp from container units or an ancestor's font size under a parent not sized by the dock, was not caught on 11.1.2 either, and no consumer has one. `constraintOf` is left as 11.1.2 has it: its window term is the length on the morph axis, the same cause the listener gates on.

### Readings

**RESIZE** (`tools/probe.mjs`): the viewport's height steps down 50 px over 18 frames (one `page.setViewportSize` per frame) under a fixed bottom dock, in the tracker's placement (NavDock.vue at 16:05) and the demo's (`demo/shell/dock-nav.css`), at rest folded, at rest open, opening from a tap at the fourth step and folding from a tap outside at the fourth step, and the open and fold with no resize as the control. Each rendered frame reads the plate's, the toggle's, the folded face's and each seat's box, and counts every layout read made inside a window `resize` listener. 390 and 430, light and dark, Reduce Motion on and off, touch: 8 cells per row.

| | frames whose resize read layout, 11.1.2 / cure | reads, 11.1.2 / cure | reversals | steps over the frame's share, 11.1.2 / cure |
| --- | --- | --- | --- | --- |
| Chromium, rest folded | 144 / 0 | 432 / 0 | 0 | 0 / 0 |
| Chromium, rest open | 144 / 0 | 432 / 0 | 0 | 0 / 0 |
| Chromium, opening | 144 / 0 | 544 (motion), 432 (reduced) / 0 | 0 | 0 (motion), 16 (reduced) / 0 |
| Chromium, folding | 144 / 0 | 992 (motion), 768 (reduced) / 0 | 0 | 0 / 0 |
| WebKit, rest folded | 144 / 0 | 432 / 0 | 0 | 0 / 0 |
| WebKit, rest open | 144 / 0 | 432 / 0 | 0 | 0 / 0 |
| WebKit, opening | 144 / 0 | 540 (motion), 432 (reduced) / 0 | 0 | 0 (motion), 16 (reduced) / 0 |
| WebKit, folding | 144 / 0 | 970 (motion), 792 (reduced) / 0 | 0 | 6 (motion), 0 (reduced) / 0 |

The boxes follow the resize in one motion on the cure: no reversal, no step over the frame's share (2.78 px plus 0.5 px), the largest step 3 px in Chromium and 3.02 px in WebKit. The 16 steps on 11.1.2 under Reduce Motion are fault 4a's 8 px face, in the no-resize control too. The 6 in WebKit folding on 11.1.2 are one cell (the demo's placement, 390, light): the plate, the toggle and the face hop 2.02 px up in a frame where the viewport did not change. The cure has none. The measure's calls outside a resize listener are the morph's own (its arm, and its settle when that lands inside the read window): 3 opening and 2 to 8 folding with motion, 6 and 8 under Reduce Motion, the same counts on both trees (`readings/r2-chromium-phone.*`, `readings/r2-webkit-phone.*`).

**The critic's witnesses on the round-2 cure** (`tools/critic-r1/probe.mjs`, unchanged, against its own page built from `trees/r2-cure`; `readings/r2-critic-probe-*`):

| | Chromium, 11.1.2 / cure | WebKit, 11.1.2 / cure |
| --- | --- | --- |
| GROW, SHRINK (a host change three frames into an open; rail and seat): stale morph frames | 0 / 0 in every cell | 0 / 0 in every cell |
| TOOLBAR (50 px over 18 frames; rest folded, rest open, opening, folding; 390 and 430; Reduce Motion on and off): frames with a measure | 18 of 18 in every cell / 0 | 18 of 18 (17 in one) / 0 beyond the morph's own arm, which lands in one frame of the opening and folding cells (3 and 8 calls, as with no resize) |
| REST (the desk dock while the window narrows 1440 to 700): drift, growth, rest boxes against a fresh page | 0.01, 0, same / same | 0.01, 0, same / same |
| RM (block travel through an open and a fold, 390 and 430) | the face 8 px under Reduce Motion / 0 | 8 px / 0 |
| ZOOM 1.25: measures inside a morph | 0 / 0 | 0 / 0 |
| TAP: first touch toggles, still folded | 8 of 8 / 8 of 8 | 8 of 8 / 8 of 8 |

**The release cells** (`tests-visual/release-10-1-2.spec.ts`, O-101 and O-101a, run by the critic's `tools/critic-r1/o101.config.ts` against `trees/r2-cure`'s own dev server): 24 of 24 in Chromium and 24 of 24 in WebKit (`readings/r2-o101-{chromium,webkit}-cure.*`). The critic read 24 of 24 on 11.1.2 and 22 on round 1's cure in both engines.

### Cure

`dockMorphMeasure.ts`: the resize listener captures only through a morph and only when the window's length on the morph axis changed; `anchor` notes that length when the morph starts; the doc comment says why. `dockMorphMeasure.test.ts`:

- The O-101a case and the "transformed mid-morph root" case resize the window's width (`resizeWindow`) and read the endpoint in the resize event with no frame between.
- A vertical dock follows the window's height while it morphs.
- At rest a host's change is delivered by the observers (the "expanded posture's chrome" case).
- Six cases: a horizontal dock at rest open, at rest folded, opening and folding while the window's height changes, a horizontal dock at rest folded while the width changes, and a vertical dock folding while the width changes. None reads a computed style or writes a property.

On 11.1.2's source the six fail and 29 pass (`readings/r2-unit-measure-on-11.1.2.log`). On round 1's cure the two O-101a cases and the vertical case fail (`readings/r2-unit-measure-on-round1-cure.log`). On the cure all 35 pass.

## 2. The first tap that never acts

### Safari's, read on the phone

Apple documents the minimized bar as "just the domain name at the very bottom of the screen" (WWDC21) and the current layouts by name (iPhone User Guide). Neither says what a tap on or near the minimized bar does, and Safari's UI is not in WebKit's source. That a first tap near the bottom edge restores the bar instead of reaching the page is what the owner describes, and it is his phone's to confirm, with how far up it reaches.

The tracker places the dock at `bottom: calc(14px + env(safe-area-inset-bottom, 0px))`, and at `calc(24px + env(safe-area-inset-bottom, 0px))` under `(pointer: coarse)`. Its viewport meta has no `viewport-fit=cover`. WebKit's 2017 post: with the default `auto` Safari insets the page itself, and `cover` is set "to disable that behavior and cause the page to lay out to the full size of the screen". glass's own demo sets `cover` so that `env(safe-area-inset-*)` carries the insets. What the bottom inset reads on the owner's Safari, with the bar minimized and expanded, with and without `cover`, is the phone's to read: round 1 cited a forum report of it reading 0 with the bar minimized, with no reading on file, and it is not used here.

The note proposes `viewport-fit=cover` and `bottom: max(calc(env(safe-area-inset-bottom, 0px) + 24px), 44px)` under `(pointer: coarse)`. The inset is Safari's own measure of the bar's room (WWDC21); 44 px is one hit region of Apple's Human Interface Guidelines (Buttons: 44 by 44 pt), so the dock's lower edge stays at least a full touch target off the screen's edge whatever the inset reads. Apple publishes no extent for the tap zone, so the phone confirms the number.

### Not glass's

- **The witness** (`tools/probe.mjs` TAP): a fresh page, the dock folded (mounted folded, or the tracker's old open mount left to fold), the page scrolled, and the first touch a tap on the dark-mode toggle. It toggles the scheme with the dock still folded in 24 of 24 cells on each tree in each engine (390 and 430, light and dark, Reduce Motion on and off, three placements and mounts). The critic's TAP reads 8 of 8 on both trees. The witness cannot be red on 11.1.2, since none of it is glass's.
- **A press that opens the dock first.** None: a press on a persistent seat is the seat's (`useDockState.ts`, A PRESS ON A PERSISTENT SEAT IS THE SEAT'S).
- **A seat that needs the dock open.** None: the persistent end is never inert and is the same box in both postures.
- **A hover-intent wait on touch.** Under `expand-on="press"`, which the tracker sets on a coarse pointer, `onMouseEnter` and `onFocusIn` return at once. Under `"hover"` a tap's synthetic `mouseenter` starts a 60 ms timer, which WebKit's content-change observer watches (single-shot timers up to 400 ms, `ContentChangeObserver.cpp:60`, `:399`); on a persistent seat it returns on the seat's claim and shows nothing, so the click goes through. Playwright's WebKit has no content-change observer, so this is read from source.

## 3. The sideways run

Read on the tracker's phone face as it stands (`tools/probe.mjs` RUN): the eight sections as icon seats, no More menu, `--dock-open-pitches: 1` under `data-sill`, the separator and toggle in the persistent end. A touch drag across the run in Chromium; a `scrollBy` in WebKit, whose mobile mode in Playwright has no touch drag. Both engines read the same, on 11.1.2 and the cure.

| | port | span | the pan | toggle | current seat | whole seats |
| --- | --- | --- | --- | --- | --- | --- |
| 390, the tracker's sill | 277 px | 416 px | 0 -> 139 px | still (322 to 366) and takes a tap after | 44 px | 5 of 8, one cut |
| 390, glass's default 3 pitches | 277 px | 520 px | 0 -> 243 px (234 in WebKit) | still | 148 px | 3 of 8, one cut |
| 430, sill | 317 px | 416 px | 0 -> 99 px | still (362 to 406) | 44 px | 6 of 8, one cut |
| 430, 3 pitches | 317 px | 520 px | 0 -> 203 px | still | 148 px | 4 of 8, one cut |
| 390 and 430, sill, Checklist current, opened by a tap | | | | | 44 px at 388 to 432, past the port's end (297 and 337) | not in view |

It holds with no glass change, and the tracker has made it (eight icon seats, no More). What it costs:

- **Snap.** The run snaps to seat starts (`scroll-snap-type: x mandatory`), so a pan rests on a seat edge.
- **The end caps.** The plate's ends take the cut cap while the run hides seats (`data-run-fits` absent), so the run reads as cut where it is.
- **The persistent end** stays outside the run and does not move; the toggle takes its first tap after a pan.
- **The current seat's width.** It is one seat wide only under the tracker's `--dock-open-pitches: 1`; at glass's default it is 148 px wide and three seats show at 390.
- **A current seat past the port's edge starts hidden.** glass brings a seat into view on that seat's activation (`onActivate`, a capture-phase click or focus on the run) and on arrow keys (`moveTo`), through `useDockRun`'s `reach`. Nothing reaches the `aria-current` seat when the dock opens, and `GlassDock` does not expose `reach` (`defineExpose` lists the posture API only). So with Checklist current at 390 or 430 the dock opens with Checklist out of view, and NavDock.vue's comment ("glass-ui scrolls its run sideways and keeps the current seat in view") is wrong. Reaching the current seat on open is a behaviour change for every consumer's run, not a fix to a reported fault, so it is recorded for 11.2.0.

## 4. The end of the morph, the shift, the blur, the centring

**What the owner saw was 11.1.1.** npm has 11.1.2 published at 14:33 local; the tracker's `package.json` moved to it at 15:22 and its live site at deployment e4b49e42, after the 14:58 and 15:06 reports. The tracker's own pass (`shots/dock-frames/README.md`) finds nothing of its own changing in any frame (`nav.hq-dock`'s bottom, padding, transform, filter and backdrop-filter constant), and on 11.1.2 the dock's box monotonic in x and width with y and height fixed. That matches the readings below.

### 4. The last frames

On the live 11.1.1 site (round 1, 15:12): the visible motion ends near 270 ms, then the box and scale are held until the settle frame, which steps the toggle −0.71 px (1440) and −2.29 px (390). That is dock-frames item 4, cured in 11.1.2.

On 11.1.2 and the cure (round 2, the harness rebuilt from NavDock.vue at 16:05): every open and fold in Chromium (390, 430 and 1440, light and dark) and in WebKit (the same) ends with no reversal and no step at the handover in its last 12 frames, but one: in WebKit at 1440 the folded face steps 0.65 px left in the frame a fold ends, light and dark, on both trees. The live site does not show it in round 1's WebKit read. It goes to 11.2.0's end-of-morph cell (`readings/r2-*-desk.*`).

On the live site now (round 2, Chromium, 1440 and 390, light and dark; eight seats): an open or a fold takes 266 to 292 ms, no box moves on the block axis, no seat, face or toggle changes size, and no morph has a fault in its last 12 frames (`readings/r2-live-chromium.*`; round 1's WebKit read of the live site: `readings/live-webkit.*`).

### 4a. Up and down

- **11.1.1**: through an open each seat grew 6 to 6.94 px in height and its top rose 3 to 3.47 px; the folded face grew 3.46 px through a fold. That was the 0.82 to 1 reveal on each direct child of the active pane, deleted in 11.1.2.
- **11.1.2 and the cure**: across the whole open and the whole fold, at 390 and 430 (a tap each way) and 1440 (hover to open, a press on the page to fold), no box moves on the block axis: the plate's top and bottom, the toggle, the folded face and each seat while it shows, 0 px in every cell of both engines.
- **11.1.2 under Reduce Motion** (glass's, cured here): nothing morphs, so the layers carry no transform, and the out-of-flow summary pane, which has a fixed block size and `inset: 0`, takes the root as its containing block and is drawn at the top of the root's padding box, 8 px above where it sat folded, for its fade. The cure centres the out-of-flow summary on the cross axis (`margin-block: auto`), where it sat in flow, under either containing block: 0 px on the cure in both engines (RESIZE control, the critic's RM).

### 4b. The blur (B2)

`tools/blur.mjs` photographs the dark-mode toggle, which sits in the counter-scaled persistent end and is opaque, in every frame of an open and a fold with the spring held on Playwright's paused clock and the text behind the glass hidden. The figure is the glyph's sharpness (the mean squared luminance gradient of the middle half of the toggle's box) against the toggle at rest folded; at rest open it reads 0.92 to 0.93 (light) and 0.99 to 1.01 (dark), and a fractional position alone costs nothing (1.00 to 1.04).

| glyph sharpness through the morph, median of 33 or 34 frames, light / dark | 11.1.2 | cure |
| --- | --- | --- |
| Chromium, 1440 (desk face, the run fits) | 0.865 / 0.920 | 0.934 / 1.000 |
| Chromium, 390 (eight icon seats, the run scrolls) | 0.858 / 0.923 | 0.866 / 0.905 |
| Chromium, 390, the run's `overflow` set to `clip` | 0.876 / 0.924 | 0.969 / 1.006 |
| Chromium, 390, the cure with every animation in the dock off | | 0.856 / 0.905 |
| Chromium, 390, the cure with every `will-change` in the dock `auto` | | 0.876 / 0.897 |
| WebKit, 1440 | 0.969 / 0.993 | 0.981 / 0.994 |
| WebKit, 390 | 0.962 / 1.018 | 0.962 / 1.011 |

Read together (`readings/r2-blur-*`):

- **(i) `will-change: transform`, glass's, cured.** Chromium does not re-raster a layer promoted by `will-change: transform` as its scale changes, and the counter-scaled glyphs read soft while the dock moves. With the three rules gone, the glyph stays between its rests at 1440, and at 390 once the run does not scroll.
- **(ii) A scrolling run inside the scaled root, glass's, not cured.** At 390 the tracker's eight icon seats overflow the port, so the run is a scroller, which Chromium composites; inside the root's morph `scale` that leaves the counter-scaled regions soft whether or not any `will-change` is set (the two experiment rows). With the run clipped, the cure reads sharp; 11.1.2 does not, because (i) still holds there. WebKit shows neither (i) nor (ii). The cures in reach change the run's overflow or compositing while a morph runs, which would lose its scroll position or add a second promotion; neither is a patch-release change, so (ii) goes to 11.2.0 with these readings. On the owner's iPhone the engine is WebKit.

**Frame cost** (`tools/frame-cost.mjs`; real clock; the cure's build with and without the three rules added back by a style tag; the tracker's placement; 6 opens and 6 folds per variant and cell; `readings/r2-frame-cost-*`):

| | frame interval, median / p95 / max ms | frames over 20 ms | main-thread rendering after each frame's callback, median / p95 / max ms | Chromium trace per morph: Paint / raster ms |
| --- | --- | --- | --- | --- |
| Chromium 390, without / with the rules | 8.3 / 9.9 / 10.4, both | 0 of 370 / 0 of 369 | 0.2 / 0.4 / 1.8 against 0.3 / 0.5 / 1.6 | 3.2 / 17.9 against 4.3 / 13.4 |
| Chromium 1440 | 8.3 / 9.9 / 10.4, both | 0 of 382 / 0 of 381 | 0.3 / 0.5 / 1.5 against 0.3 / 0.5 / 1.4 | 4.9 / 44.1 against 5.9 / 44.0 |
| Chromium 390, main thread slowed 4 times | 8.3 / 10.2 / 17.3 against 8.3 / 10.1 / 17.9 | 0 of 386, both | 1.3 / 7.8 / 36.5 against 1.4 / 12.4 / 51.4 | 15.6 / 20.9 against 21.3 / 15.7 |
| WebKit 390 | 10 / 12 / 34 against 10 / 12 / 31 | 6 of 293 / 8 of 289 | 0 / 1 / 8 against 0 / 2 / 9 (1 ms clock) | |
| WebKit 1440 | 10 / 12 / 14 against 10 / 12 / 19 | 0 of 309 / 0 of 306 | 0 / 1 / 3, both | |

Without the rules Chromium spends 4.5 to 5.2 ms more on raster threads per morph at 390 (none at 1440) and 1 to 5.7 ms less on main-thread paint; no frame is dropped in either engine, slowed or not. The headless Chromium shell rasters in software and WebKit's clock is coarse, so these bound the cost rather than predict a phone's; the phone check covers how the morph looks.

The plate's backdrop filter is constant through the morph (the tracker reads `blur(12px) saturate(1.3) brightness(1.14)` in every frame); it is drawn in the plate's own coordinates, which the morph scales on the inline axis (not measured).

### 4c. The folded face's centring (B3)

At rest folded, the tracker's placement, 11.1.2 and the cure alike, both engines (`tools/probe.mjs` CENTRE, the face padded as the tracker pads it, 12 px each side, and not at all):

| | 390 and 430 | 1440 |
| --- | --- | --- |
| the plate's start to the face's box | 8 px (glass's pad) | 8 px |
| the face's box to the separator | 12 px (the family gap 6 + the separator's margin 6) | 12 px |
| the separator to the toggle | 12 px | 12 px |
| the toggle to the plate's end | 8 px | 8 px |
| the persistent end (separator, gaps, toggle) | 65 px | 61 px |
| the icon and name against their part's centre: the tracker's 14 / 10 px, or 12 / 12 and 0 / 0 | 0, or 2 px left | 0, or 2 px left |
| the icon and name against the whole pill's centre: the tracker's padding, or symmetric | 32.5 px left, or 34.5 px | 30.5 px left, or 32.5 px |

**Glass's, by design.** glass sets the room around every item by two rules: the plate's pad at the ends, and a separator's margin plus the family gap on each side of a separator. With the tracker's separator and toggle in the persistent end, the pill reads 8 | face | 12 | separator | 12 | toggle | 8: symmetric about the separator, with the face 2 px left of its part's centre and the toggle 2 px right of its part's. That is the layout glass means. Centring the face in its part would need a rule that knows what follows the face (a separator, a bare seat, nothing), and would move every folded dock with a persistent end by 2 to 4 px in a patch release. No glass change. The tracker's 14 / 10 px padding centres its icon and name in their part (0.0 px on the live site); it is the consumer's choice and can stay.

**Whole-pill centring is the owner's call.** The 30.5 to 34.5 px is the persistent end inside the pill: the toggle is part of the folded pill by the tracker's use of the `#persistent-end` slot, so the folded dock reads as a face and a switch. The options:

1. As it is: the icon and name centred in their part, the switch beside them.
2. The icon and name centred on the whole pill: as much empty room at the face's start as the persistent end takes, 61 to 65 px, a wider pill.
3. The switch folded away with the seats: the folded pill is the face alone, centred. The switch would then need the dock open first, two taps on a phone, which is the toggle-first use the owner reported.

**Folded on load.** `collapse` defaults to `"closed"`, so the dock rests folded on first load with or without the tracker's `collapse="closed"`.

## The cure

`cure.patch`, against `release/11.1.2` (0a1b23b31), sha256 `a327a0f56259f32b049bcbb0d106e15095c960d08398d62b008a21d52139c808`, 4 files, 118 lines added, 15 removed:

| file | change | fault |
| --- | --- | --- |
| `src/components/dock/composables/dockMorphMeasure.ts` | The window resize capture reads only through a morph, and only when the window's length on the morph axis changed since the morph started (`anchor` notes it). | 1 |
| `src/components/dock/styles/layers.css` | The out-of-flow summary pane of a horizontal dock is centred on the cross axis. The root's morph `will-change: transform` is removed. | 4a (Reduce Motion), 4b (i) |
| `src/components/dock/styles/shape.css` | The two counter-scale rules' `will-change: transform` is removed, with a comment saying why. | 4b (i) |
| `tests/components/custom/dock/dockMorphMeasure.test.ts` | The window cases resize on the morph axis and read in the resize event; a vertical case; six cases where a resize reads nothing. | 1 |

Fixes only, no new public name: `windowSeen` and `windowLength` are internal. `git apply --check` passes on `release/11.1.2` (0a1b23b31) and `release/11.2.0` (4202b5b64), each read from the branch with `git archive` (`readings/r2-apply-check.log`). `src/components/dock/` and its tests are the same on both branches (an empty `git diff --stat`).

On the cure tree (`trees/r2-cure`):

- **The dock's unit suites** (`tests/components/custom/dock/`, vitest, `--maxWorkers=2`): 30 files pass, 265 tests pass, 1 expected fail, 1 skipped (`readings/r2-unit-dock-cure.log`).
- **The measure file**: 35 pass; on 11.1.2's source 6 fail (RED), on round 1's cure 3 fail (`readings/r2-unit-measure-on-*.log`).
- **The full unit suite**: 39 failed, 2,523 passed, 5 expected fail, 14 skipped (`readings/r2-unit-full-cure.log`). The 39 are the same tests, in the same 12 files, as on 11.1.2 (`readings/unit-full-base.log`: 39 failed, 2,516 passed; the 7 more passing are the new cases). The 12 files read what an archive tree does not carry: `docs/`, and `dist/`, unbuilt.
- **vue-tsc**: `-p tsconfig.src.json` exit 0, `-p tsconfig.json` (src and demo) exit 0 (`readings/r2-vue-tsc-cure.log`). `-p tsconfig.test.json`: the same two errors as 11.1.2, both in `FourierField.smoke.test.ts`, which imports the package by its own name, unresolved without a build (`readings/r2-vue-tsc-tests-cure.log`, `readings/vue-tsc-tests-base.log`).
- **The release cells** O-101 and O-101a: 24 of 24 in both engines.

## The witnesses

In `tools/`. Every browser run went through `~/.claude/guard/guarded` (WebKit with `--exclusive webkit`; the frame-cost runs with `--cpu-cores 0`), one browser per run, a new context per cell or page, all closed in `finally`, no server process (`serve.mjs` answers each context's requests from the build through page routes) except the release spec's own dev server, which Playwright starts and stops.

- `harness/`: the witness page, rebuilt in round 2 from NavDock.vue at 16:05: a GlassDock placed as the tracker places it (`place=tracker`) or as the demo does (`place=demo`); the phone face (eight icon seats, `data-sill`), the desk face (`desk=1`); `cur=` for the current section, `pad=` for the folded face's padding, `collapse=open` for the tracker's old open mount.
- `build-witness.sh <tree> <work> [<page>] [<out>]`: builds a page against a tree's source into a new folder outside the tree, never replacing an earlier build. The critic's page builds the same way (`tools/critic-r1/harness`).
- `lib.mjs`: the instrument and the analyses. `probe.mjs`: RESIZE, TAP, RUN, END and CENTRE. `live.mjs`: END on the live tracker. `blur.mjs`: BLUR, with a CSS rule for an experiment and `BLUR_WIDTHS`. `frame-cost.mjs`: the morph's frame cost with and without the rules. `summary.mjs`: one line per cell kind from a probe's or blur's JSON. Round 1's `summarize.py`, `blur-frames.mjs` and `diag-face.mjs` read round 1's files.
- The critic's `critic-r1/probe.mjs` and `critic-r1/o101.config.ts`, unchanged.

Round 2 readings: `readings/r2-*`. Round 1's are kept beside them; those on the round-1 cure (`chromium-*`, `webkit-*`, `visual-dock-*`, `unit-*-cure.log`) describe a patch this one replaces.

## On disk

The session's permission check refused every removal and move of a tree in round 2 (as it did in round 1), so nothing under `trees/` was deleted and nothing was logged as deleted, except two scratch test files (logged). Regenerable, to be deleted with a line each in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/base` (28.9 MB) and `trees/cure` (28.9 MB, round 1's archives, `node_modules` a symlink; `cure` holds round 1's patch again), `trees/critic-r1` (27.5 MB), `trees/critic-r1-1120` (9.7 MB), `trees/critic-r1-dist` (2.9 MB, now with `r2-cure`), `trees/critic-r1-pw`, `trees/r2-cure` (27.5 MB, round 2's archive with the cure), `trees/w2-base`, `trees/w2-cure`, `trees/w3-base`, `trees/w3-cure` (0.7 MB each, page builds; the w2 builds predate the `pad=` option, so the centre rows of `readings/r2-chromium-phone.json` all read the tracker's padding), `trees/w3-critic-cure`, `trees/r2-pw`, `trees/r2-apply-11.1.2`, `trees/r2-apply-11.2.0`.

## Left to the owner's phone

- Which iOS his phone runs and which Safari tab layout (Settings > Apps > Safari > Tabs: Compact, Bottom or Top).
- Whether a first tap near the minimized bar goes to Safari, and how far up from the edge.
- `env(safe-area-inset-bottom)` with the bar minimized and expanded, with `viewport-fit=cover`, and so the lift the note proposes.
- Whether the jitter is gone with 11.1.3: the bar's animation and WebKit's approximate fixed-layer placement exist only in Safari.

## Landing for 11.1.3 (the orchestrator, 2026-12-01)

The round-2 critic held the resize root and its gate and blocked only on the blur cure (B6: without the morph's `will-change: transform` the leaving pane steps 12 px on every open's first frame and 8 px on every fold's; B7: the narrow end reads softer than 11.1.2; B8: an unread `overflow-x: hidden` cure for the scrolling run; B9: the note's blur paragraph and a WWDC21 quote read too widely). Under the owner's "release ASAP", 11.1.3 lands `landing-11.1.3.patch` (sha256 a281e27d…): `cure.patch` (a327a0f5) without its three `will-change` removals and their comment in `shape.css`. That is the resize gate in `dockMorphMeasure.ts`, the reduced-motion folded face in `layers.css`, and the unit cases. The morph keeps 11.1.2's promotion, so B6 and B7 do not arise and the softening is as on 11.1.2. Fault 4b, both of its causes, goes to 11.2.0 with B6's onset witness and B8's direction (`position: relative` on the morphing layers, `overflow-x: hidden` on the run through a morph), as the orchestrator's decision, reported to the owner for any other ruling. The note's blur paragraph and the WWDC21 sentence are rewritten.
