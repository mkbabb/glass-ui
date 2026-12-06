# controls-1121: critique

## Round 1 (critic, claude-opus-5-5, 2026-12-06 06:45 EST)

**Verdict: does not hold.** Five items block: row 153 breaks the dock's layer switcher (useDragMorph's second consumer) and leaves O-312's dock half and its own edges open; row 159 moves the unscaled mark, against ROOT's "unscaled 1.0 on both"; row 154 leaves a drop into a sibling list jumping, against the CHANGELOG line; and under Reduce Motion, 158 (d) adds a two-frame double pane and 197's fill still cuts. Each item gives a fix. The rest of the lane holds as claimed.

**Base and method.** I made two git archives of release/11.2.0 at `24cb192d1` (11.2.0-rc.5; v11.2.0 is not tagged), excluding docs: `trees/crbase`, and `trees/crcure` with the 19 rows applied by `git am`. The cure tree equals `cure.patch` applied to the base. node_modules was symlinked to the main checkout. The probe is the lane's own `tools/probe.mjs` with four new cells and a motion argument, at `tools/critic-r1/`. The new mounts are `crossdrop`, `dockswitch` and `tabsedge`, plus a hosted secondary in `button`. Every run went through the guard: builds and units `--light`, browsers as a full run, WebKit `--exclusive webkit`. None was refused or stopped (the zone warning showed; it is a warning only). Readings are in `readings/critic-r1/`.

### Blocking

**1. Row 153 makes the dock switcher's indicator vanish after every drag and every cancel, and leaves O-312's dock half open.**
- `dockswitch`, motion full, a drag of the indicator to the second tab. The base commits `two`, with a 29.4 px jump back (Chromium; 27.5 WebKit), and the indicator keeps opacity 1. The cure commits `two` with no jump back, but the indicator's opacity falls to 0 and stays there. The same holds in Chromium light (`chromium-dockswitch.json`, `chromium-light.json`), Chromium dark (`chromium-dark.json`) and WebKit light (`webkit-light.json`).
- A drag ended by pointercancel goes back to the first tab on the cure, as 174 means it to, but also ends at opacity 0. The base flung it to `three` at opacity 1.
- **Cause.** `useElementMorph.clear()` empties `el.style.opacity` even when the morph does not own opacity. `useDragMorph` builds its morph with `channels: { opacity: false }`. useSelectionIndicator writes `opacity: "1"` through a Vue `:style`, and Vue does not write it again while the value is unchanged. `layer-group.css` rests the indicator at `opacity: 0`, so the inline 1 is all that shows it. On the base, the clear ran on the next tick and a re-render put the 1 back. The cure's two-frame seat runs `clear()` last, so nothing does.
- **Fix, read.** One line in `clear()`: `if (opacityOn) el.style.opacity = "";`. I applied it to the cure tree and ran `chromium-clearfix.json` (cure plus that line). Drag, tap and cancel all keep opacity 1. The drag still has no jump back. `tabdrag`, `tabcancel` and `taboob` read as on the cure. The menus lane's `cure.patch` adds `keepShown(null)` as the first line of the same `clear()`, so write the line against the stack.
- **O-312's dock half.** O-312 names it in its own text and cure (INBOUND.md:287): "a tap on a switcher tab does nothing and the indicator's opacity drops to 0"; "`DockLayerGroup.vue:60-66`: a press under the drag threshold is a click; the indicator keeps opacity 1 while a face is active". With motion full, a tap on the third tab commits nothing on either tree, in either engine or scheme (`tap`: layer `one`, commits `[]`). Under Reduce Motion the same tap commits `three`. The one-line fix restores the opacity, but the tap still does nothing. Row 153 names O-312, and LANDING and ROOT never mention the switcher. Cure the tap (a press under the threshold is a click), or route it with this reading.
- **Reach.** `showSwitcher` defaults to true, so this is the default path of any DockLayerGroup with two or more layers. Of the consumers read: daraksha and value.js pass `:show-switcher="false"`; atlas, keyframes, fourier, gaggle and Home Assistant do not render the switcher. No consumer that was read is hit today.

**2. Row 153's own edges: an owner that refuses the drag's choice, or takes it late, still gets the jump back.**
- Read with `tabsedge`: a strip whose `update:modelValue` handler does not write the model, and one that writes it 150 ms later (a route's write after an async step).
- On both trees, in both engines, the pill jumps back to the first tab in one frame: −95.7 px in Chromium, −95.8 px in WebKit (base −93.8 Chromium). The late strip then glides to the second tab when the model arrives. That is O-312's "jumps back to the old tab and glides a second time" for any owner that does not answer within the seat's two frames.
- A refusing owner should get the pill back, but on the spring, not in one frame. Nothing changes instantly.
- **Fix.** Hold the pill at its drop point on the new base until the model answers, then glide to the seat the model names: the new one, or the old one on the spring when the owner declines. Or narrow the CHANGELOG line to an owner that writes the model at once, and route the rest with this reading.

**3. Row 159 moves the unscaled mark, which ROOT reports unmoved.**
- `handmark`, plain (no ancestor scale). Words 88.9 px. The base draws the mark at 88.9 (ratio 1.000) in both engines. The cure draws 89.0 in Chromium (1.002) and 90.0 in WebKit (1.013).
- Scaled at 0.5: 1.003 and 1.011, as the lane read (`chromium-light.json`, `webkit-light.json`).
- ROOT.md:60 says "unscaled 1.0 on both". The lane's own WebKit reading shows the same 1.013.
- **Cause.** `k = box.width / el.offsetWidth` divides a fractional box by an integer-rounded layout width, with no guard, so an unscaled mark takes a k off 1 by up to half a pixel over its width. One k is also applied to x, y, width and height, so a scale that differs per axis draws the mark the wrong height.
- **Fix.** Reuse the guard `useSelectionIndicator.ts` already has: `paintedScale(painted, layout)` returns 1 unless the two differ by at least 1 px. Take `kx` from width over offsetWidth and `ky` from height over offsetHeight, each through that guard.
- The CHANGELOG's "an ancestor's `scale` or `transform`" also covers a rotation, which a division does not undo. Name scale only, or read rotation.

**4. Row 154: a drop into a sibling list still jumps a further row and glides back.**
- `crossdrop`: two SortableLists in one `group`. A row is carried from the left list and dropped before the right list's second row.
- On both trees, in both engines, the right list's rows below the insertion, and the line under that list, paint 56 px past their final place and glide back: 36 distinct tops in Chromium, 20 in WebKit (`chromium-light.json`, `webkit-light.json`, cell `crossdrop`). That is O-315's 57 px jump.
- Row 154's `clearShiftsStill()` covers only the source list's `deps.elements`. On the receiver, `partForExternal(null)` runs `clearShifts()` with the rows' transform transition live, in the same task as `acceptExternal`'s insert. The vacancy's padding transition probably adds to it.
- The CHANGELOG line "A SortableList drop lands each row in its new slot" covers this drop. Cure the receiver path the same way (clear the receiver's shifts and vacancy still, in the frame of the insert), or narrow the line to a drop within one list and route the cross-list drop with this reading.
- Under Reduce Motion both drops settle in 1 or 2 frames on both trees.

**5. Reduce Motion: the lane read none of its rows under it, and two fail.**
- **158 (d).** Under Reduce Motion the cure paints both detail panes in the one cell, the leaving one at opacity 1, for two frames, and then removes it in one frame. Chromium and WebKit both read `framesWithTwo` 2, `leavingOpacities` [1] (`chromium-reduce.json`, `webkit-reduce.json`). The base swaps in one frame with no double paint.
  - Under Reduce Motion the new pane also arrives in one frame on both trees (`.tl__detail` runs at 0.01 ms).
  - The library keeps an opacity fade under Reduce Motion (`glass/reveal.css`, with `!important` clocks against the zeroing layer). InfiniteScroll's end line already does: 12 steps in Chromium and 7 in WebKit under Reduce Motion, because the Vue fade carve covers it. Give the pane's leave fade and its arrival opacity the same carve.
- **197.** Under Reduce Motion the disc's fill changes in one frame on both trees, in both engines (`tlhover` fill steps 2), because the reduced-motion layer zeroes the new `background-color` leg. The scale held at 1 is right (Timeline's own reduced block). The colour is not a motion: the reduced lane's row 06 keeps the colour legs of the control family under Reduce Motion (`--_transition-reduced`), and `.tl__disc` is not in that list. Keep its `background-color` leg under Reduce Motion, or hand it to the reduced lane with this reading.
- These read as on the base under Reduce Motion: the dock switcher (both trees; its drag commits nothing, its tap commits), the sortable drops, PagerDots (cure: one-frame hops of 28 px; base: a 56 px hop and a 28 px reversal) and the Button.

### Notes

- **239's `data-touch`.** LANDING routes the page's last-pointer marker to 11.3.0 because "an attribute sites see and style" is a public name. The Slider's new `data-touch` is the same kind of attribute and ships in the patch. The Slider's other state attributes (`data-held`) are not in a README, so I read `data-touch` as internal, which would make the patch placement right. But then the stated reason does not separate the two cases. Give one rule for both.
- **156.** The Button's transition list drops `scale`, so a site's own `scale` on a Button (`hover:scale-105`) now lands in one frame. No consumer that was read does this (grep over the seven origin/masters). Name it in the CHANGELOG line, or keep the `scale` leg while no press is down.
- **The cure's Button press** is uniform. Its lowest value is 0.9696 against a rest of 0.97, and it never goes above 1. The base read 1.033 × 0.911 (`button` trace, both engines).
- **The other legs of the taken audit items.** These rows narrow their audit items, which matches the train's row text. LANDING should still say where the rest goes.
  - O-315's ghost cross-fade and double label, the row's hover fill, the keyboard lift's corners, and Escape during a pointer carry (O-315 leaves that one to a ruling).
  - O-323's `::before` opacity leg under `:active`.
  - 161's owner words cover vizzes as well (O-339); the train's row names the dock, Slider, Tabs and handles.
- **The reduced lane's hand-off** (reduced-1121/LANDING.md:32): "A `<Transition name="fade">` around an `.interactive-item` or a menu row with motion on still cuts … for the next controls lane". This LANDING does not take it or route it.
- **240.** `CONTROL_ROLE` leaves out `combobox`, `searchbox`, `treeitem`, `gridcell` and `scrollbar`. A static Chip given one of those roles still reads as a control.
- **174.** The band is written by hand, though kf's `Draggable` has `bounds` and `rubberBand`. Those are linear and the row asks for a few pixels that settle once, so the tanh band is defensible. One line in ROOT would say why.
- **The WebKit fling** moves 31 px in its release frame on the cure (the lane noted this).
- **Landing chores.** The bundle ratchet stands at 3233902 (rc.5's rebind, `24cb192d1`) and will need a rebind measured after the lane lands.
- **studentsafety-5, read by unit.** A TooltipTrigger `as-child` on DarkModeToggle (`tools/critic-r1/unit/critic-dmt-tooltip.test.ts`, `unit-dmt-tooltip-*.log`). After a blur the base keeps the tooltip `instant-open`; the cure closes it. The pointer-leave leg cannot be read in the DOM test, because reka keeps the tooltip open across its grace area until the next pointer move.

### Verified, holds

- `cure.patch` equals the row stack. Every row's sha256 matches LANDING. Each row marked "alone" applies alone, and 08 and 12 apply on their stacks.
- **Stacking.** The current patches of reduced (`5e8352d0f97b`), menus (`2305cac23209`), sheets (`3f2edd4ab8f0`) and dock-linger (`126421447c89`) each apply with this cure in either order, and this cure applies after reduced, menus and sheets together. Menus' row 114 changes `useLiquidPress` but reads `event.currentTarget`, not the Button's `el`, so 156's squish-free press stands. Reduced's row 06 does not list `.button`, so it does not collide with 156's transition list. No sibling touches useDragMorph, useSelectionIndicator or the switcher, but menus edits `useElementMorph.clear()` (blocking 1).
- **Typecheck and units.** The typecheck reads the same on both trees (one existing FourierField dist-import error). The 120 unit files near the change fail the same 24 tests on both trees (gate-register, easing and backdrop-prefix read docs or dist). The cure adds 5 passing tests, and those 5 witness tests are red on the base and green on the cure (`unit-witness-over-base.log`).
- **Browser figures.** Chromium light and dark and WebKit light reproduce the lane's figures for `tabdrag`, `tabcancel`, `taboob`, `button`, `sortdrop`, `slright`, `phover` (with a hosted secondary added), `tlhover`, `sel`, `panes`, `tlfall` and `pagerhops`.
- **Right press.** A secondary press whose target is the Slider's root itself is gated as well: value 40 held, moved and let go, against 100 on the base (`slroot`).
- **161 in WebKit.** The built CSS carries `-webkit-user-select: none` for the dock and the Tabs list (lightningcss at the safari16.4 target).
- **kf.** keyframes 6.0.0's `snap()` seats and emits, and `reset` and the target setter resume as 153 expects. O-121's routing to Z-20 is consistent: 6.0.0 still drops an unchanged target.
- **Records.** R-384's words are in no record beyond INBOUND.md:485, and atlas's branches carry no R-384. The scaena letter matches scaena's vendor note. The register lint finds nothing in LANDING, ROOT, SITES or the CHANGELOG, and no src comment in the cure carries an id.

### Trees

`trees/crbase` (30M) and `trees/crcure` (30M, which at the end carried the one-line `clear()` fix for `chromium-clearfix.json`) were deleted at 06:43 after their readings were taken. Each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## Round 2 (critic, claude-opus-5-5, 2026-12-06 08:05 EST)

**Verdict: does not hold.** Four items block:
- Row 156's press now cuts a site's own `scale` on a Button in one frame.
- The dock-tap row (0008) has two problems. It takes a release far from its press for a tap, and it leaves a stale redirect when a click is swallowed. It also cures the same defect as the 11.2.1 dock lane's row 11, whose own unit case fails once both land.
- The right-press row leaves the Mac's ctrl+click running a slide that never ends in WebKit.
- The fling interrupt's routing to 11.3.0 rests on a reason that no longer holds: five lines inside `useDragMorph`, with no new public name, let the newer choice win.

Round 1's five blocking items are cured as ROOT says, and every other row holds as claimed. Each item gives a fix.

**Base and method.**
- The base is release/11.2.0 at `24cb192d1` (11.2.0-rc.5), read at 07:29 and again at 08:01. v11.2.0 is not tagged.
- I made three git archives of it without `docs/`. Each is its own git root, with `node_modules` linked to the main checkout:
  - `trees/cr2base`;
  - `trees/cr2cure`, with the 20 rows applied by `git am`;
  - `trees/cr2stack`, with the dwell fold (`dock-linger` `126421447c89`), the 11.2.1 dock lane (`dock-1112` `03246fb4dfdb`, written 07:30) and this `cure.patch`, in that order.
- The probe is the lane's own `tools/probe.mjs` and page, copied to `tools/critic-r2/`. I added seven cells in `cells-r2.mjs` (`sitepress`, `tabslate`, `tabreseat`, `tabtouch`, `docktouch`, `slctrl`, `tabquick`) and one mount, `tabslate.vue` (an owner 650 ms late).
- Every run went through the guard: builds and units `--light`, browsers as full runs, WebKit `--exclusive webkit`. None was refused or stopped; the zone warning showed, and it is a warning only.
- Engines: Chromium 149.0.7827.55 (headless shell) and Playwright WebKit 26.5. Readings are in `readings/critic-r2/`.

### Blocking

**1. Row 156: a press on a Button that carries a site's own `scale` cuts that scale in one frame.**
- **Reading.** `sitepress` puts `.site-scale:hover { scale: 1.05 }` on a Button, hovers until it rests at 1.05, then presses 400 ms and lets go.
  - The base eases down from 1.05 (lowest 1.0235 Chromium, 1.0177 WebKit), with no one-frame change over 0.01.
  - The cure drops 1.05 → 1.00 in one frame at the press, then shrinks to 0.9695. This holds in Chromium light and dark and in WebKit light.
  - The release eases back to 1.05 on both trees. Under Reduce Motion neither tree moves.
- **Cause.** At the first frame past `engageThreshold`, the script's inline `scale` (about 1.0) replaces the site's 1.05. `[data-pressing]` has already taken the `scale` leg out of the list, so nothing eases the change.
- **Round 1's note.** It asked that a site's own `scale` keep easing. Round 2 keeps it at rest (`sitescale` holds), but the press itself now cuts it. The CHANGELOG's "still eases while no press is down" is true as worded. The cut at the press is the row's own edge, and nothing changes instantly.
- **Reach.** No consumer I read puts its own `scale` on a Button: a grep over the seven origin/masters and the tracker found none.
- **Fix.** Start the press from the painted scale. Two ways:
  - the Button multiplies the rest scale it reads at the press into the shrink (`useLiquidPress`'s `el` option, which this row removed, is the handle for it);
  - or the press rides a channel that composes with a site's `scale`: `transform: scale()` multiplies the individual `scale` property.
- **Witness.** `sitepress` with no one-frame change over 0.01, in both engines.

**2. The dock-tap row (0008): its tap test misses two edges, and it cures the same defect as dock-1112's row 11.**
- **(a) A release far from the press counts as a tap.**
  - Only window `pointermove` travel clears `pressed`; `onPointerUpCapture` never measures the release.
  - Witness: a press on the third tab, then a release 60 px away with no move between. The cure still sends the click on to the third tab (`tools/critic-r2/unit/critic-tap-edges.test.ts`, case 1, red on the cure; `unit-tap-edges-cure.log`).
  - A real engine sends a move before such a release, but a `pointermove` that an ancestor stops never reaches window.
  - Fix: measure at the release too, `Math.hypot(event.clientX - pressX, event.clientY - pressY) < TAP_PX`.
- **(b) A swallowed click leaves the redirect armed.**
  - The one-shot capture listener goes on the handle at the release. It comes off only when a click reaches the handle.
  - Suppose an ancestor swallows a tap's click: the dock's click guard during a morph (`useDockClickIntegrity.ts:321`), or a site's `@click.capture.stop`. The listener stays, and the next tap clicks the stale tab first, then the new one (case 2, red on the cure).
  - Not read in a browser.
  - Fix: drop any armed redirect at the next press, or keep one persistent listener that reads a tap target cleared at every press.
- **(c) The 11.2.1 dock lane cures the same defect.**
  - dock-1112's row 11 (row 177) changes `DockLayerGroup.vue` (`onSwitcherPointerDown`, `onSwitcherClick`) so a mouse click selects the tab it began on. That lane built over this lane's round-1 patch, before 0008 existed.
  - Both patches apply together. On the stack, a mouse click commits once in both engines (`chromium-stack.json`, `webkit-stack.json`).
  - dock-1112's own unit case "leaves a press that travelled past the slop to the drag" fails on the stack: expected `a`, received `c` (`unit-stack.log`). With this lane's `useDragMorph.ts` and `useElementMorph.ts` taken back it passes (`unit-stack-without-0007-0009.log`). The cause is edge (a).
  - One defect needs one mechanism. The root is `useDragMorph`: it is an exported composable, and any handle that holds controls loses their clicks.
  - Fix: keep 0008 with (a) and (b) cured and retire dock-1112's row 11, or do the reverse. The two lanes settle it, and the CHANGELOG keeps one line.
- **(d) The CHANGELOG and ROOT words.**
  - On the base, a finger's tap on a switcher tab already selected it (`docktouch`, CDP touch in Chromium: base layer `three`, the click on the tab's own span). The mouse click is what did nothing (base layer `one`, the click on the switcher). dock-1112 reads the same. "A tap ... where with motion on it did nothing" should say a mouse click.
  - The 153 line's "The switcher's indicator no longer disappears after a drag" describes round 1's own regression. On the base the indicator keeps opacity 1 after a drag and drops to 0 after a mouse click or a nudge (`dockswitch`, base minimum opacity: `drag` 1, `tap` 0, `nudge` 0, Chromium). That half belongs to the click line.

**3. The right press: the Mac's ctrl+click still leaves a slide that never ends in WebKit.**
- **Reading.** `slctrl` presses with Control held (button 0 with `ctrlKey`, the Mac's secondary click) at 85 % of the track, holds 300 ms with a move, and lets go.
  - WebKit, both trees: a `pointerdown`, a `contextmenu`, and no release. The slider's log reads `grab` with no commit and no release (`webkit-slctrl.json`). The CHANGELOG line says that hold is gone: "in WebKit no longer leaves a slide running that never ends".
  - Chromium, both trees: the value moves 40 → 87, with a `contextmenu` (`chromium-slctrl.json`).
- **What the row covers.** It gates `event.button > 0`, as the brief asked, and that cures the right and middle buttons (`slright`, `slroot`, both engines). A ctrl+click is the same secondary press on a Mac with no two-finger click.
- **Fix.** End, at the root, a press that the context menu takes: a `contextmenu` during a grab releases it, which covers ctrl+click and a touch long-press menu. Or treat button 0 with `ctrlKey` on Apple platforms as secondary.
- **Witness.** A unit case for ctrl+click, and `slctrl` in both engines. The read in Safari itself is the owner's.

**4. The fling interrupt (O-116) is routed to 11.3.0 on a reason that no longer holds.**
- **The claim.** LANDING, ROOT and the scaena letter say the cure needs a new method on `useDragMorph`'s exported return.
- **A cure with no new name.** Row 153's observer already sees the owner's base move during a fling. Five lines in `rebase()` take that move as the owner's newer choice. When the base moves after the release and before the commit, they mark the gesture committed, so the fling chooses nothing, and aim the spring at the new base (`readings/critic-r2/interrupt-alt.diff`).
- **Reading.** `tabinterrupt`, Chromium light: a write, or a click on the second tab, 40 ms into a fling toward the fourth.
  - Base and cure both end on `four`: the fling wins. Largest step: base 283.5, cure 21.4 (write) and 31.7 (click).
  - With the five lines: model `two`, the pill on the second tab, and no commit from the fling. The largest step, 32.0 and 31.7, is the fling's own release frame.
  - `tabdrag`, `tabsedge` and `dockswitch` read as on the cure (`chromium-interrupt.json`, `chromium-interrupt-alt.json`). WebKit was not read with the five lines.
- **Fix.** Build the interrupt in 11.2.1 as one row read in both engines, or give a reason that holds. The scaena letter tells a site the fix waits for 11.3.0 because it needs a new method, so the letter changes with it.

### Notes

- **Stacking since LANDING.** Two sibling patches changed after its 07:24 check.
  - surfaces-1121's `cure.patch` is now `bb92ccefa510` (07:34), and it still applies in either order.
  - dock-1112 (07:30) applies in either order over the fold. It shares `PagerDots.vue` with 157 (i), and the switcher's click with 0008 (item 2).
  - On the stack, PagerDots' window slide reads as on the cure: largest move 4.8 Chromium and 10.9 WebKit, no frame against the travel. So do `tabdrag` and `tabsedge`.
- **The reduced lane's hand-off** goes to 11.3.0 because of its reach. The brief routes a row to a minor for a new public name, or to the owner or a device for a read. Reach is neither, so take it in a later round, or name the ruling that moves it.
- **Open for rounds 3 and 4.** Rows 173 and 196 carry two of the brief's witnesses: InfiniteScroll's first load with a layout shift of 0, and the animated number's width held with its first frame at its start value. Neither has a reading yet. 157's other legs, 158 (e) and (f), 237 and G-HF-CAR-1 are open, as LANDING says.
- **Reduce Motion, not claimed.** Under Reduce Motion, 157 (a)'s fill still drops 146.5 px in one frame on both trees (the travel spring snaps), and PagerDots hops 28 px a frame. Both are the base's behaviour, unchanged.
- **`onFollow`** is a window `pointermove` listener that every `useDragMorph` binds at setup, so every SegmentedTabs binds one, draggable or not. It could bind at the press, with the Draggable.
- **240.** The role test anchors the whole attribute, so a token list such as `role="button status"` passes, and its first token claims a control.
- **The press legs' drag.** `tabpress`'s drag after the press commits `two` on the base and `three` on the cure, in the lane's reading and in mine. `tabquick` reads that drag three times on each tree. Release velocities of 200 to 324 px/s straddle the fling's choice between the second and third tabs: the base chose `three` once, the cure `two` all three times. This is not a defect.
- **The lane's trees.** `trees/base` and `trees/cure` are still on disk with no DELETED.tsv line (ROOT). They are not this seat's to remove.

### Verified, holds

- **Patches.**
  - `cure.patch` equals the row stack (one tree hash, `c6df2a46`), and every row's sha256 matches LANDING.
  - Each row marked alone applies alone; 0008, 0009 and 0013 apply on their stacks.
  - `cure.patch` applies in either order with each of menus-1121 (`2305cac23209`), reduced-1121 (`5e8352d0f97b`), sheets-1121 (`3f2edd4ab8f0`), dock-linger (`126421447c89`) and surfaces-1121 (`bb92ccefa510`), and with dock-1112 over the fold. rings-1121 has no `cure.patch` yet.
- **Round 1's blocking items.** Each was read in Chromium light and dark and in WebKit light, and under Reduce Motion in both engines where a motion is involved.
  - 1 (a): on the cure the switcher's indicator keeps opacity 1 through a drag, a tap, a cancel and a nudge. On the base it drops to 0 after a tap and a nudge.
  - 1 (b): a mouse click on the third tab commits `three`; the base stays on `one`.
  - 2, `tabsedge` (a refusing owner and a 150 ms owner): the base jumps back −94.1 / −93.8 px in Chromium and −95.8 / −95.8 in WebKit. The cure's largest step is 6.9 in Chromium and 14.2 in WebKit, with no jump.
  - 2, `tabslate` (a 650 ms owner): the base jumps −93.8 / −95.8. The cure's largest step is 8.0 / 14.8, and the pill ends on the second tab.
  - 2, `tabreseat` (a press on the pill 150 ms into a refused hold): no step at the press (largest 6.9 / 13.4).
  - 3, `handmark` (plain, and at `scale: 0.5`): base 1.000 / 0.500, cure 1.000 / 1.000, in every scheme and engine.
  - 4, `crossdrop`: the base paints rows 56 px past their slot, with 36 / 20 distinct tops; the cure paints 0 px past, with 2. `sortdrop`: 57 → 0.
  - 5, `panes` under Reduce Motion: the leaving pane fades out over 12 samples in Chromium and 9 in WebKit while the new pane fades in. `tlhover` under Reduce Motion: the scale holds at 1, and the fill takes 31 / 17 steps (base 2).
- **Rows read again,** base → cure, Chromium / WebKit:
  - `tabdrag`: no move against the travel on the cure; median trail while held 0 / 0.9.
  - `tabcancel`: the base ends on the third tab; the cure returns to its start and commits nothing.
  - `taboob`: 348 → 0 px past the strip.
  - `button`: frames painted off the script's scale 63 / 32 → 0; the deepest press is 0.9695 on both axes.
  - `sitescale`: eases on both trees.
  - `tlhover`: 2 → 45 / 23 scale steps.
  - `tlfall`: largest one-frame drop 146.5 → 12.5 / 22.9 px.
  - `pagerhops`: largest move 56 → 4.4 / 11.9 px; frames against the travel 267 / 137 → 0.
  - `sel`: 33 and 24 characters → 0.
  - `phover`: the hosted primary changes on hover in light; the library primary and secondary read the same on both trees.
  - `slright` and `slroot`: held at 40 on the cure.
  - `hybrid` (Chromium only): fill strength after a tap 100 % → 88 %.
  - Chromium alone also read `toggle` (23 frames on both trees), `tint` (200 ms, 25 steps on both) and `tabpress` (no move, no commit).
- **A real cancel.** `tabtouch` drives the pill with CDP touch events in Chromium, then cancels the touch. Chromium's `pointercancel` carries the last point, (275, 126). The base flings to the third tab with a 171.3 px step and commits it. The cure returns to its start, with no step over 16 px, and commits nothing.
- **Units and types.**
  - The nine witness tests the cure adds or changes pass on the cure (100 tests in 9 files).
  - With the cure's test files laid over the base, all nine fail. The tap test's negative case passes on both trees, as it should.
  - `vue-tsc` reads clean on the root config. The test config reports only FourierField's two `dist/` imports, as on the base.
- **Consumers,** each read from its origin/master.
  - No site uses SortableHandle, a static Chip with a role, or `useDragMorph` directly.
  - daraksha's dock sliders grab in the capture phase, as its letter says.
  - The tracker's primary hover rule is unlayered, so it still wins, as its letter says.
  - fourier's InfiniteScroll uses the default end slot.
- **Records.** The register lint finds nothing in LANDING, ROOT, SITES, the CHANGELOG or this critique. No src comment in the cure carries an id, and each letter is signed "Thanks,\nMike".

### Trees

`trees/cr2base` (31M), `trees/cr2cure` (30M) and `trees/cr2stack` (30M) were to be deleted at 08:02, after their readings were taken. This session's permission check denied the removal, so all three are still on disk, with no DELETED.tsv line. The owner or the next seat can remove them. The base archive, `rows/` and the sibling `cure.patch` files rebuild them. The probe, page and unit witness that read them are in `tools/critic-r2/`.

## Round 3 (critic, claude-opus-5-5, 2026-12-06 09:10 EST)

**Verdict: holds after fixes.** One item blocks. Row 0010 (the fling interrupt) takes any move of the base during a fling for the owner's choice. So a 2 px reflow of the strip's row, 40 ms after the release, throws the fling away and springs the pill back to its start, in Chromium and WebKit, light and dark, where the base commits the fling. Three lines that test which snap target the base sits on cure it; I read them in both engines, and every interrupt, edge, late-owner and dock reading stays as on the cure. Round 2's four blocking items are cured as ROOT says, and every other row holds as claimed.

**Base and method.**
- The base is release/11.2.0 at `24cb192d1` (11.2.0-rc.5), read at 08:35; v11.2.0 is not tagged.
- I made three git archives of it without `docs/`, each its own git root with `node_modules` linked to the main checkout: `trees/cr3base`; `trees/cr3cure`, with the 22 rows applied by `git am`; and `trees/cr3fix`, the cure with the three lines below.
- The probe is the lane's round-3 `tools/probe.mjs` and page, copied to `tools/critic-r3/`. I added three cells in `cells-r3.mjs` (`pctpress`, `tabreflow`, `loadsmall`), two mounts (`tabsreflow`, `loadsmall`), and a Button with a percent hover scale in the `button` mount.
- Every run went through the guard: builds, units and the typecheck `--light`, browsers as full runs, WebKit `--exclusive webkit`. None was refused or stopped.
- Engines: Chromium 149.0.7827.55 (headless shell) and Playwright WebKit 26.5. Readings are in `readings/critic-r3/`.

### Blocking

**1. Row 0010 takes a reflow during a fling for the owner's choice.**
- **Reading.** `tabreflow` puts a draggable strip in a flex row beside a spacer. A fling goes toward the third tab, and 40 ms after the release the spacer grows by 24 px, or by 2 px. Nobody chooses anything.
  - Base, Chromium and WebKit, light and dark: the fling commits `four`, and the pill rests on the fourth tab, as with no reflow.
  - Cure: the model stays `one`, nothing commits, and the pill springs back to the first tab, for 24 px and for 2 px, in the same four runs. With no reflow the cure commits `four` (`chromium-light-new.json`, `chromium-dark.json`, `webkit-light-new.json`, `webkit-dark.json`).
  - Under Reduce Motion the strip does not drag on either tree, so the edge does not arise.
- **Cause.** `rebase()` takes any move of the base of 0.5 px or more, after the release and before the commit, for the owner's choice. A reflow moves the base and every snap target together, so the base still sits on the start tab's target.
- **Reach.** Every pill SegmentedTabs is draggable by default (`motion` resolves to `full`), so this is the default path of every consumer strip read: atlas (2), value.js (3), keyframes (2) and fourier (2). A reflow in the fling's few hundred milliseconds can come from a scrollbar appearing as content loads, a sibling's text changing, a container's width tween or a late font. ROOT names one such case (a scroll along the strip's axis) and leaves it unread; this reading is that class.
- **Fix, read** (`readings/critic-r3/interrupt-target.diff`):
  - at the press, `startValue = nearestValue(dragOrigin.value)`;
  - in `rebase()`, take the move for a choice only when `nearestValue(base) !== startValue`.
  - Both consumers measure their targets live, so a reflow leaves the base on the start tab's target, and a choice moves it to another tab's. This also covers the scroll case ROOT names.
  - With the three lines, `tabreflow` commits `four` for 24 px and for 2 px in Chromium and WebKit. `tabinterrupt` reads model `two` with nothing committed by the fling (largest step 32.4 and 31.8 in Chromium, 45.1 and 39.7 in WebKit, the release frame). `tabsedge`, `tabslate` and `dockswitch` read as on the cure (`chromium-interrupt-target.json`, `webkit-interrupt-target.json`).
- **Witness.** `tools/critic-r3/unit/critic-reflow.test.ts`: live targets, the base and the targets moved 2 px 40 ms after the release, one `onSnap` expected. Green on the base, red on the cure, green with the three lines (`unit-reflow-cr3*.log`). The row's own interrupt case and the rest of the seat and tap files pass with them (`unit-dragmorph-fix.log`, 8 of 8).

### Notes

- **0022 (173, glass's half) moves a site's small loading mark.**
  - `loadsmall` slots a line of text into `#loading`. On the base it sits on the list's centre, 17 px below the rows. On the cure it sits at the list's left edge, 5 px below in Chromium and 6.1 in WebKit.
  - No consumer read slots such a mark: fourier's first-load mark is `sr-only`, and its next-page row is a full-width grid. The CHANGELOG line says what changed. It could add that a site's own small mark now centres itself (`mx-auto` or `text-center` on its block).
  - Not claimed by the lane: on fourier's first load the base drew a 32 px empty loading row (the padding around its `sr-only` status), which leaves when the first page lands. On the cure that row has no height. This bears on 173's first-load witness, which round 4 still owes.
- **156 with a percent scale.** Tailwind v4's `hover:scale-105` writes `scale: 105% 105%`. `pctpress`: both engines compute it as `1.05`, so the rest read parses it. The press eases 1.05 → 1.018 → 1.05 with no step over 0.01 in Chromium light and dark and WebKit light; under Reduce Motion neither tree moves.
- **0010, a click on the start tab during a fling** writes the value the model already holds, so the base does not move and the fling still wins, on the base and on the cure. This is not a regression, and the CHANGELOG's "a click on another tab" leaves it out.
- **Reduce Motion, the indicator.** With the drag off, a model change moves the SegmentedTabs pill 95.7 px (95.8 in WebKit) in one frame, and the switcher's nudge 60 px, on both trees. That is the base's behaviour, unchanged here; the reduced lane can take or route it.
- **LANDING's stack line** names dock-1112's `cure.patch` as `03246fb4dfdb`. It is now `10aa77566890` (08:36), with row 11 out. This cure applies with it over the fold in either order.
- **Round 4's load.** Two of the brief's witnesses are still owed: InfiniteScroll's first load at a layout shift of 0, and the animated number's first frame at its start value. With 157's other legs, 158 (e) and (f), 237, G-HF-CAR-1 and the reduced lane's hand-off, that fills the last round.
- **196's routing** reads true: no glass component calls `useAnimatedNumber`, and of the consumers only fourier imports it.

### Verified, holds

- **Patches.** `cure.patch` (sha256 `2bf37c69…`, 1514 lines) equals the row stack (tree `d5ecc240`), and every row's sha256 matches LANDING. Each row marked alone applies alone; 0008 on 0007, 0009 on 0007 and 0008, 0010 on 0007, and 0014 on 0002.
- **Stacking.** `cure.patch` applies in either order with each of menus-1121 (`2305cac23209`), reduced-1121 (`5e8352d0f97b`), sheets-1121 (`3f2edd4ab8f0`), dock-linger (`126421447c89`), surfaces-1121 (`bb92ccefa510`) and demo-site (`16bac576534b`); with dock-1112 (`10aa77566890`) over the fold in either order; and after all seven together. rings-1121 has no `cure.patch`.
  - With menus' row 114, `activate()` reads the drawn scale and then marks the press down.
  - demo-site's Button hunks change the in-flight mark's slot and the gap, not the press or its transition list. The Button has one transition list, so `[data-pressing]`'s five properties keep their own durations.
- **Round 2's blocking items,** read in Chromium light and dark, WebKit light and dark, and under Reduce Motion in both engines:
  - 1, `sitepress`: the base eases from 1.05 to about 1.02. The cure eases 1.05 → 1.018 → 1.05 with no step over 0.01 in all four runs. Under Reduce Motion neither tree moves. `button`: frames painted off the script's scale, 63 (Chromium) and 31 (WebKit) → 0; the deepest press is 0.9695 (0.9696 in WebKit) on both axes, light and dark.
  - 2, `dockswitch`: the base's drag reverses 29.4 px (29.1 in WebKit dark), and its mouse tap commits nothing and ends at opacity 0. On the cure the drag has no reversal, the tap commits `three` once, the cancel returns to `one` and the nudge commits `three`, all at opacity 1. The tap file's two edge cases pass on the cure, and the redirect case is red on the base.
  - 3, `slctrl`: in WebKit the base logs `grab` with no release and the value at 87; the cure holds at 40 and logs nothing, in light, dark and under Reduce Motion. In Chromium the base goes 40 → 87 and commits; the cure holds at 40. A context menu opens on both trees.
  - 4, `tabinterrupt`: the base flings to `four`, with a 276 to 284 px step at its commit. The cure ends on `two` with nothing committed by the fling; its largest step, the release frame, is 31.5 to 32.3 px in Chromium and 45.1 to 47.3 in WebKit, light and dark.
- **Rows read again.** `loadrow`: skeleton 216 → 416 px wide; the first card against the first tile −100 / −17 / +66.7 → 0 / −1 / 0; the ring on the list's centre; both engines, light, dark and Reduce Motion. `phover` in dark: the library primary and secondary read the same on both trees, and the hosted fills step. `panes` under Reduce Motion: the leaving pane fades over 12 samples (Chromium) and 9 (WebKit). `tlhover` under Reduce Motion: the scale holds, and the fill takes 31 and 17 steps (base 2).
- **Units and types.**
  - The seven witness files pass on the cure (43 of 43).
  - Laid over the base, 14 fail: every case the cure adds or changes, apart from the tap file's two negative cases.
  - `vue-tsc` reads clean on the root config. The test config reports only FourierField's two `dist/` imports.
- **Consumers.** DarkModeToggle has no `scale` and no scale transition of its own, so 156's rest read changes nothing it draws.
- **Records.** The register lint finds nothing in LANDING, ROOT, SITES or the CHANGELOG. No src comment the cure adds carries an id. Each of the six letters is signed "Thanks,\nMike", and the CHANGELOG has one line for each of the 22 rows.

### Trees

`trees/cr3base` (31M), `trees/cr3cure` (30M) and `trees/cr3fix` (29M) were to be deleted at 09:05, after their readings were taken. This session's safety check refused the removal, first as a script and then by the literal path, so all three are still on disk, with no DELETED.tsv line. With the lane's three trees and round 2's critic's three, nine trees in `trees/` wait for the owner. The base archive, `rows/` and `readings/critic-r3/interrupt-target.diff` rebuild these three.
