# Dock frames: one note per site

Each note below is ready to send to the session that keeps that site. They share the owner's request, then say what glass will ship, in which release, and what the site should do at the bump. The second challenge (2026-11-28 and 29) added a block to each per round, and each ends signed. Its third to fifth rounds corrected the earlier blocks in place where they had said less than, or other than, what the release does. Numbers come from headless Chromium and Playwright's WebKit (not Safari); none of them depends on backdrop blur.

---

## fourier (fourier.babb.dev)

**What the owner asked.** On fourier's top dock, at a desk, in light: the dock's motion needs refining at its start and end; the dock should not shift sideways while it moves; hovering or pressing the theme toggle should not move it; the last few frames of the close jump; and the theme seat's tooltip, "Switch to dark mode", showed at the far left edge of the screen while he hovered the seat at the right end. He asked that every dock hear about it.

**What glass will ship in 11.1.2.**

- The two faces of the dock trade in turn: the old one is gone by about 80 ms, the new one fills in after it, and they never show at strength together. The Log in seat, which sits in a wrapper with no box, fades with the rest instead of showing at full strength in the first frame.
- Nothing inside the dock slides sideways while it opens or closes. Your page seats moved 8.5 to 9.9 px and the mark about 4 px on every motion; now they stay where they rest.
- Pressing the theme seat, or reaching it with the arrow keys, no longer moves the row at desktop width (it moved every seat 4 px left in one frame). On a phone, where the row is wider than the dock, the row glides to the seat over 8 to 14 frames instead of jumping.
- The close ends when it is seen to end, about 260 ms in instead of about 550 ms, and the mark lands exactly on its rest. It used to wait about 290 ms and then step 2.5 to 4 px.
- Your animation controls dock keeps a seat in the dock in both postures. That seat still slides with the dock's moving edge, and now lands on its rest; on glass's own page such a seat stepped about 1 px at the end.

**What fourier should change at the bump.** Nothing is required.

**Open.** The tooltip at the screen's edge was the browser's own, drawn from the seat's `title`, which no headless browser draws. You have since given the seat glass's `Tooltip` (`web/src/components/layout/DarkModeToggle.vue:35`), which stands on its seat, so the browser's placement no longer comes into it.

**The first frames.** A long frame at the start of a motion still comes: it is glass's own work as the motion starts, and making it short is glass 11.2.0's. From 11.1.2 it no longer turns into one large step (below). The earlier note here said a keyframes.js release would make that step smaller; it would not, past frames of about 70 ms.

**Also in 11.1.2 (added 2026-11-28).**

- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- The dock's words and its theme glyph change on the frame the page changes theme. They eased for about 200 ms after it, faint against the new plate for part of that.
- Your editor controls dock swaps its faces with `DockCrossfade`. On a fold, that face was clipped away in the first frame and came back as the plate closed; it now narrows with the plate.
- A popover whose trigger sits inside a Tooltip now places itself against that trigger, so the About card's `:reference="aboutAnchor"` (`web/src/components/layout/AppDock.vue:722`, `:521`) is no longer needed. Keeping it does no harm.
- Under reduced motion the dock's two faces trade by a fade in place of about 140 ms, with nothing moving.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- Your plot tools seat (`web/src/components/equation/PlotToolsDock.vue:50-55`) wears a status dot beside its glyph when it is folded. If the dot comes or goes while the dock is folded, only the dot fades; the glyph stays.
- A vertical dock's ends now take its side pad, so the end seat's selection sits concentric with the round end. `StageDock` turns vertical in a phone's column (`web/src/components/shared/StageDock.vue:98`) and sets no block pad of its own, so that open column grows by 8 px (4 px at each end). Set `--dock-padding-block` on it to keep today's ends.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, change.** These lines put an ease-out fade on a spring's clock, so on 11.1.2's clocks they would run longer. glass moved its own lines of this kind to fixed lengths, each the length its clock had on 11.1.1, and yours want the same:

- `web/src/components/visualization/VisualizationView.vue:1354` and `:1363`, the aside's fade on the panel clock: `calc(0.45s * var(--motion-tempo))`, where they would take 0.67 s.
- `web/src/components/shared/CoefficientsSpectrum.vue:248`, the row's fade on the present clock: `calc(var(--duration-fast) * var(--motion-tempo))`, 0.20 s, where it would take 0.33 s.

A spring curve on its own clock needs nothing, such as the transforms beside those fades (`VisualizationView.vue:1364`, `CoefficientsSpectrum.vue:248`) and the contents drawer's padding (`web/src/components/paper/PaperTocDrawer.vue:352-353`). It moves as it did until its end, where it no longer steps.

Thanks,
Mike

---

## colour (color.babb.dev, value.js)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it.

**What glass will ship in 11.1.2.**

- Your dock's tool group (`demo/shell/dock/Dock.vue:306`, six seats in one group) no longer grows from 82 % about its own centre on each open, so its end seats no longer slide 31.6 px outward.
- The dock's two faces trade in turn instead of overlapping, nothing inside it slides sideways, and the close ends when it is seen to end, with no step at the end.
- On phones your dock never folds, so it sees none of the fold changes there.

**What colour should change at the bump.** Nothing.

**Also in 11.1.2 (added 2026-11-28).**

- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- The dock's words and its theme glyph change on the frame the page changes theme. They eased for about 200 ms after it, faint against the new plate for part of that.
- Your action bar swaps its faces with `DockCrossfade` (`demo/shell/dock/layers/ActionBarLayer.vue:240`). On a fold, that face was clipped away in the first frame and came back as the plate closed; it now narrows with the plate.
- Under reduced motion the dock's two faces trade by a fade in place of about 140 ms, with nothing moving.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- Your seal hands its glyph over through `vj-morph` (`demo/shell/dock/Dock.vue:501-512`): the new glyph lands at 0 and fades itself in. glass leaves an arrival that brings its own entrance alone, so that hand-over runs as you wrote it.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, change.** glass moved each of its own lines that reads a spring's clock for something other than that spring (a bezier, a linear fade, a delay) to a fixed length, the length that clock had on 11.1.1. Yours want the same:

- The FLIP, `demo/shell/flipRegions.ts:47`, reads `--spring-panel-settle` for its sine-eased move, so the move would take 0.67 s, past the 450 ms window its comment names. Take 0.45 s times the tempo there.
- `demo/app/composables/boot/overture.css:25`: the channel cascade's delay adds `--overture-plate-land`, the panel clock, so the cascade would wait 0.71 s where it waits 0.49 s. Add 0.45 s times the tempo there instead. The plate's own landing (`:96`, `:128`) is the panel spring on its own clock and needs nothing.
- `demo/picker/ColorPicker.vue:589` plays the press curve (`--transition-liquid-spatial`) on the present clock. 11.1.2 gives that curve its own clock, `--transition-liquid-spatial-duration`, which is the press clock and turns to 0.12 s with the curve under `.motion-calm` and reduced motion. Read it there and the two are one curve on its own clock.

A spring curve on its own clock needs nothing (`demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:548`, `:555`).

Thanks,
Mike

---

## keyframes (keyframes.babb.dev and keyframes.js)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it.

**What glass will ship in 11.1.2.**

- The chrome dock's closed seal keeps its tooltip, "Scene", open after the dock opens no longer. In WebKit it stayed open and followed the hidden seal 142 to 145 px along the open dock; from 11.1.2 anything opened from either face of the dock closes when that face is hidden.
- The dock's two faces trade in turn, nothing inside it slides sideways, and the close ends when it is seen to end.
- Your transport dock keeps a seat in the dock in both postures. That seat still slides with the dock's moving edge, and now lands on its rest; on glass's own page such a seat stepped about 1 px at the end.

**What the site should change at the bump.** Nothing in the chrome dock or the transport dock.

**What keyframes.js should change.** For the dock, nothing: from 11.1.2 glass drives its dock springs on its own clock (below). The earlier ask here, a first step of 0, would not have done what it said. A long frame at a motion's start falls on the spring's second frame, and with a first step of 0 the leaving face's step across a 25, 36, 50, 80 or 92 ms frame is 0.18, 0.33, 0.54, 0.98 or 1.00, against 0.33, 0.49, 0.70, 0.91 and 0.91 today. The step is bounded by holding what one frame may cover to one 30 Hz frame, 33 ms, with nothing kept from frame to frame: after a 60 Hz first frame the step across those frames is then 0.33, 0.45, 0.45, 0.45 and 0.45, and a page that paints at 30 Hz or faster keeps the wall clock. A 60 Hz frame would bound the step more tightly but run every motion at half speed on a page that paints at 30 Hz, and a bound read from the page's own recent frames lets one long frame pass for the page's pace. keyframes.js's managed loop (`src/animation/physics/playback.ts:242`) still covers the whole time since the last frame, so every other spring on it, yours and glass's outside the dock, still jumps after a long frame; the same bound in `drive` would hold them all. glass's is three lines, `frameStep` in `src/composables/motion/spring/exitClock.ts`: `Math.min(Math.max(0, now - last), 1000 / 30)`.

**Also in 11.1.2 (added 2026-11-28).**

- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- The dock's words and its theme glyph change on the frame the page changes theme. They eased for about 200 ms after it, faint against the new plate for part of that.
- The folded seat fades in what arrives in it. At 390 it sat empty for 120 to 200 ms after a fold into a new page, then its content appeared at full strength.
- Aurora keeps its field drawn until its canvas has left the page, so a `Transition` leave fades a live field, not a blank one; the fade by hand before unmount can go. It also fades in from clear on mount.
- Moving straight from seat to seat: glass's own tooltips, under a provider at 700 ms delay and 300 ms skip, open on the next seat 46 to 78 ms after the pointer reaches it (Chromium and WebKit), before and after this release. If `useDockTip` still shows nothing on that move, a short repro would let us look at it.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- Content that lands in the folded seat while the dock is still folding, as yours does 120 to 200 ms into a fold, now fades in with the seat instead of appearing at the seat's strength in one frame.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, change.** `demo/components/instrument/pane/channel-controls/ChannelOptions.vue:420` sets `--drill-clock` from the present clock. The rows' height and padding ride the present spring on it (`:421`, `:490`, `:495`) and need nothing. The content's fades and their delay are an ease-out on 0.4 and 0.6 of it (`:479`, `:484-485`, `:489`, `:494`), so they would grow from 80 and 120 ms to 132 and 198 ms. glass moved its own fades of this kind to the length their clock had on 11.1.1; give these a clock of their own at the drill's old length, `calc(var(--duration-fast) * var(--motion-tempo))`.

Thanks,
Mike

---

## daraksha (daraksha.babb.dev)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it.

**What glass will ship in 11.1.2.** daraksha is on 11.0.2. At 11.1.2 it gets, with what 11.1.0 and 11.1.1 brought: the dock's two faces trade in turn, nothing glass draws inside the dock slides sideways, a press on a seat never moves the row, and the motion ends when it is seen to end (about 260 ms, where daraksha's dock now takes about 550).

**What daraksha should change.**

- **The sideways drift is daraksha's own.** The whole dock moves 58.95 px sideways on each open and close, at both widths. That is the fission row's centring: it slides the row, main dock included, by half the theme seat's width and gap as the seat pulls out (`src/shell/SiteDock.vue:476-488`). The bump does not change it. Centre the pair at rest and hold it still while the dock moves, so the main plate grows in place and only the seat travels.
- **The page's controls in the dock** shrink toward the dock's leading end as they fold (the `.site-dock :global(.glass-dock #dock-page > *)` rule, from 60 % about the left edge), which slides them sideways too. From 11.1.2 glass fades the whole face out, then the other in, by 55 % of the motion; read whether that rule is still needed after the bump, and drop it if not.
- **At the bump** move from 11.0.2 to 11.1.2; nothing in the dock's markup has to change for this study.
- **At 11.2.0** the fission seat moves into glass, as daraksha's own note says. glass will hold the main plate still while the seat leaves it.

**Also in 11.1.2 (added 2026-11-28).**

- The dock no longer restyles the page on every insertion. Your root rule (`src/shell/ControlsSeat.vue:238`, `:root:not(…):has(.controls-seat[data-catch])`) makes the root a `:has()` subject, so every node inserted anywhere reached the dock's summary and run rules, and their trailing `> *` restyled the subtree. On glass's test page with a rule of that shape, each insertion restyled 214 elements before and 11 or 12 after, and no dock rule shows in the trace.
- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- The dock's words and its theme glyph change on the frame the page changes theme. They eased for about 200 ms after it, faint against the new plate for part of that.
- Aurora (`src/palette/HerGround.vue:27`) fades in from clear on mount, and keeps its field drawn until its canvas has left the page.
- Under reduced motion the dock's two faces trade by a fade in place of about 140 ms, with nothing moving.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- A vertical dock's ends now take its side pad, so the end seat's selection sits concentric with the round end. `ControlsSeat` turns vertical at 430 px and under (`src/shell/ControlsSeat.vue:161`) and sets no block pad of its own, so that open column grows by 8 px (4 px at each end). Set `--dock-padding-block` on it to keep today's ends.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, change.** These lines put a bezier or a delay on the dock clock, so on 11.1.2's clocks they would run 0.43 s where they run 0.21 s. glass moved its own lines of this kind to fixed lengths, the length each clock had on 11.1.1; give these `calc(0.21s * var(--motion-tempo))`:

- The Folio delay, `src/scripture/Folio.vue:444`: the name's fade waits for the dock clock. At 0.21 s it starts as the room is seen open, as it does now.
- `src/scripture/Folio.vue:547-548` (the colour and the shadow) and `src/shell/PagesMark.vue:46` (the fill).

Their 210 ms fallbacks apply only without glass's tokens. A spring curve on its own clock needs nothing: the room itself (`Folio.vue:435`, `:443`), the tray (`src/scripture/PhraseTray.vue:268-270`), the portraits (`src/pages/PortraitsPage.vue:968-969`) and `src/scripture/correspond.ts:97`.

Thanks,
Mike

---

## glass's demo (glass.babb.dev)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it.

**What glass will ship in 11.1.2.** The bottom dock at phone width holds a ten-seat group in a wrapper with no box; the group now fades with the dock's face, and its seats no longer slide 49.6 px as it opens. The sidebar's and the bottom dock's motions end when they are seen to end, with no step.

**What the demo should change at the bump.** Nothing; it deploys with the release.

**Also in 11.1.2 (added 2026-11-28).**

- The sidebar's current category now sits concentric with the dock's round end: its disc is 16 px from the end and from both sides, where the end was 12. Any vertical dock that does not set its own `--dock-padding-block` gets its side pad at its ends.
- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- The dock's words and its theme glyph change on the frame the page changes theme. They eased for about 200 ms after it, faint against the new plate for part of that.
- Under reduced motion the dock's two faces trade by a fade in place of about 140 ms, with nothing moving.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

Thanks,
Mike

---

## atlas

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it. atlas filmed its own docks for it, thank you; this note answers that film.

**What glass will ship.** These fixes go into glass 11.1.2, on the 11 line. atlas is on 10.1.2, so it has them when it moves to 11.1.2: the rail's and the figure docks' motions end when they are seen to end, about 280 ms sooner than now (the rail's crest no longer waits that long before its 1.16 px drop; whether the drop itself goes was not read on atlas, though the same kind of end step is gone on glass's own pages), the two faces trade in turn, and nothing glass draws inside a dock slides sideways. Two of the film's faults are glass's and wait for glass 11.2.0: a dock's width in the page's flow (it changes in one frame at the end of a close), and an end-anchored figure dock's resting seats riding its moving edge 88 to 104 px.

**What atlas can change now, on any glass version.**

- **The wrap at 390.** A closing figure dock gives its row the open tray's width until glass's motion ends, because the lift out of the row stops when the close starts (`charts/frame/PlateDock.vue:343`; `charts/frame/ChartFrame.css:441-473`; `editorial/StoryCard.vue:351-357`). At 390 that wraps the row and drops the figure 64 px for about half a second. Keep the dock lifted until the motion has ended: key the lift on the dock's `data-morphing` as well as on `data-expanded`.
- **The rail's crest** slides 14 px right and 14 px down as the rail opens, because the open rail pads its crest and the closed disc does not (`platform/chrome/dock/Dock.css:52-71`). Give both the same inset and the crest stays put.
- **A press on the closed disc** follows the home link, because the pointer's arrival has already opened the rail when the press lands (`platform/chrome/dock/components/DockCrest.vue:36-48`).
- **A pick that closes the tray and opens a surface** in the same moment puts a 40 to 177 ms frame inside the close (`charts/frame/PlateDock.vue:250-256`), and the plate covers 39 to 99 px in one step. Start the surface after the close's first frames.

**Also in 11.1.2 (added 2026-11-28).** These reach atlas when it moves to the 11 line.

- A vertical dock's ends now take its side pad, so the end seat's disc sits concentric with the round end. Your rail sets its own `--dock-padding-block: 0.875rem` (`platform/chrome/dock/Dock.css:52`) and keeps it.
- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.
- Aurora (`platform/chrome/background/Atmosphere.vue:137`) fades in from clear on mount, and keeps its field drawn until its canvas has left the page.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- `data-morphing` stays the landing signal: set while a dock travels, removed when it lands. Under load a motion now lasts longer by what a long frame overran past 33 ms, and the flag lasts with it, so a figure dock's lift keyed on it holds until the dock has landed.
- The pick that closes the tray and opens a surface (above): from 11.1.2 its 40 to 177 ms frame moves the close by at most 33 ms of its spring and delays the rest by what it overran, where the plate covered 39 to 99 px in one step. Starting the surface after the close's first frames still keeps the close from stopping.
- A figure dock's folded handle declares a dot beside its Ellipsis (`src/charts/frame/PlateDock.vue:414`, `v-if="dirty"`). No caller passes `dirty` on your live line today; when one does, the dot fades in alone and the Ellipsis stays.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, change.** These lines put a bezier, a linear fade or a delay on one of glass's spring clocks, so on 11.1.2's clocks they would run longer. glass moved its own lines of this kind to fixed lengths, the length each clock had on 11.1.1: press 0.12 s (`--duration-control`), present 0.20 s (`--duration-fast`), dock 0.21 s and bloom 0.37 s, each times `--motion-tempo`. Yours want the same:

- The swap, `platform/chrome/dock/Dock.css:314`: an ease-out on the dock clock, 0.21 s.
- `design/tokens/motion.css:58`, `--transition-control`: the press clock with `--ease-standard`, which ten files read. `calc(var(--duration-control) * var(--motion-tempo)) var(--ease-standard)` there moves them all.
- Fades on the present clock: `charts/frame/VizPlate.css:130` and `:136`, `charts/glyph/EntityIcon.vue:366`, `charts/glyph/Glyph.vue:394`, `editorial/StoryGround.vue:179`, `platform/chrome/background/AuroraVeilStage.vue:120` and `platform/chrome/dock/components/DockProgressRim.vue:27`.
- On the press clock with `ease` or `--ease-standard`: `EntityIcon.vue:367`, `Glyph.vue:395`, `charts/scene/ScrollTimeline.vue:384-385`, `platform/chrome/dock/components/DockRoster.vue:76` and `:90`, `DockSavedViews.vue:70` and `DockSearch.vue:161`.
- On the bloom clock with `--ease-standard`: `charts/geo/GeoChoropleth.css:18-19`.
- Delays: `platform/chrome/dock/components/DockNavItem.vue:139` (a third of the press clock per rung, 40 ms) and `charts/geo/useGeoEntrance.ts:126` (the map's spread over the dock clock, 210 ms). The map's fades themselves (`:103-109`) are the dock spring on its own clock.
- `platform/chrome/shell/SiteShell.vue:195`: the root group's move on the dock clock, with the browser's own ease.
- In script, where `surfaceClock()` (`motion/rule.ts:105-128`) reads a row's `--spring-<row>-duration` for a timer or a fade. Each wants a clock of its own at the length below, times the tempo: `--duration-control` and `--duration-fast` give 0.12 and 0.20 s, and 0.21 and 0.37 s have no glass token, so they are atlas's own constants.
  - The period play's step and its cap, `charts/scene/PeriodControl.vue:88`, `:97` and `:140`, on the bloom clock: 0.37 s. On 11.1.2's clock the play would rest 0.58 s between steps.
  - The hover intent before a seat unfolds, `charts/frame/PlateDial.vue:70`, on the press clock: 0.12 s, where it would wait 0.28 s.
  - The swap's timer, `platform/chrome/dock/Dock.vue:361`, which ends the swap `Dock.css:314` plays: 0.21 s, with it. The bar's return window, `:500`, is the bar's slide as it is seen: 0.21 s, where it would stay open 0.43 s.
  - The fades as the feed lands, `editorial/DashboardHero.vue:228-230` and `editorial/CrownFigure.vue:118-121`, linear on the present clock: 0.20 s, where they would take 0.33 s.
  - The card body's fade on a title change, `interaction/HoverCard.vue:693-694`, linear on the press clock: 0.12 s, where it would take 0.28 s.
  - The popover's opacity, `motion/Presence.vue:41-45`, on the present clock with glass's ease-out: 0.20 s. Its scale (`:47`) is the present spring on its own clock and needs nothing.
  - The landing wait, `Dock.vue:384`, waits on the plate's own spring and gives up after three dock clocks. It reads that spring's clock for that spring, so it needs nothing; the wait still ends when the plate lands.

The spec that expects 210 ms, `Dock.ow-chrome.browser.spec.ts:5` and `:126`, times the pager's clip, which rides the dock spring on its own clock (`platform/chrome/dock/MembraneTitleLozenge.vue:85`). A spring curve on its own clock needs nothing, so the clip takes 0.43 s. The spec reads the clock from the page, so its test should still hold; its two comments want 430 ms. `tests/unit/dp3-dock-motion.spec.ts:15` pins the rung delay's text and moves with it.

Thanks,
Mike

---

## gaggle (the studentsafety report dock)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it. Thank you for filming yours and for fixing the 390 row.

**What glass will ship in 11.1.2.** Your dock never folds, so the fold changes do not reach it. Your 390 jump was the row overflowing by 7 px, now fixed on your side. Where a row still overflows (yours at 320 px, by 37 px), a pressed seat's row now glides to it instead of jumping in one frame; that jump was glass's glide being snapped, not the browser's focus scroll. A row that fits is no longer scrolled by a press or a key.

**What gaggle should change at the bump.** Nothing.

**Also in 11.1.2 (added 2026-11-28).**

- The seat words that faded through low contrast for about 0.2 s after a theme flip now change on the frame the page does, with no prop to pass.
- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths. Your report dock reads none of these clocks.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- Your dock never folds, so the folded-seat change does not reach it. The row's glide to a pressed seat (yours at 320 px) runs on the same capped clock.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

Thanks,
Mike

---

## Home Assistant (the glass cards)

**What the owner asked.** On fourier's dock: the motion needs refining at its start and end; the dock should not shift sideways while it moves; pressing the theme toggle should not move it; the close's last frames jump. He asked that every dock hear about it.

**What glass will ship in 11.1.2.** Your dock never folds (`collapse: false`), so the fold changes do not reach it. A press or a key on a seat of a row that fits never scrolls the row. `--dock-collapsed-padding` (`frontend/src/styles/scale.css:60`) is read only by a dock that folds, so it changes nothing.

**What Home Assistant should change at the bump.** Nothing.

**Also in 11.1.2 (added 2026-11-28).**

- Every spring easing now runs until it is within 0.1 % of its end, so none steps in its last frame (the dock spring stepped 4.2 px at the end of a 157 px glide). Each spring's clock grows to that point: `--spring-<name>-settle` and `-duration` become press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58 and world 0.72 (from 0.12, 0.20, 0.21, 0.45, 0.37 and 0.57). A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths.

**Also in 11.1.2 (added 2026-11-28, second round).**

- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: up to 0.62): about what a page painting at 30 Hz shows in every frame.
- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281). The 17 ms is the first frame, which now shows where the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: at 80 ms frames, 2.4 times as long.
- When something arrives in the folded seat, a glyph or a dot, only what arrived fades in, over about 190 ms, and what was already there stays as it was. An element fades in when it is added where nothing left in the same change: a dot beside a glyph, or a seat that sat empty and is filled, which fades in once. A word, a count or a glyph that changes, or is swapped for another element (a keyed value, an icon whose glyph changed), changes in place, as on 11.1.1, so a live value such as a timer or a progress figure never fades. An element that brings its own entrance keeps it. The first version of this release faded the whole seat, so a dot added beside a glyph took the glyph to almost nothing for about 180 ms.
- Your dock can fold again. From 11.1.2 the dock tells a press inside it from one outside by the press's composed path, so a dock in Home Assistant's shadow roots keeps its seat presses, and a press on the page still folds it. On glass's test page a dock mounted in an open shadow root opened its seat's menu and stayed open on a seat press, and folded on a press outside, in Chromium and WebKit; on 11.1.1 it folded under its own seat press. The `collapse: false` you set for this (`frontend/src/tiles/GlassTabs.ts:342`) can go at the bump.
- With the fold back, the folded face (`foldedFace`, `frontend/src/tiles/dock_parts.ts:95`) keeps the house glyph still when the not-working dot comes or goes. The dot blooms in by its own animation (`frontend/src/tiles/css/tabs.css:129-141`), and glass leaves an arrival with its own animation alone. Under reduced motion your dot has no animation, so glass fades it in over 0.14 s, within the house's 150 ms for a reduced-motion fade. A page change while the dock is folded swaps the glyph (`tabIcon(path)`, `dock_parts.ts:68-81`), and the new one shows at full strength in the old one's place, as on 11.1.1.

**Also in 11.1.2 (added 2026-11-29, third round).**

- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit), under reduced motion too. A lone long frame delays an exit by what it overran past 33 ms.
- glass's own fades, delays and bezier legs that read a spring's clock keep the lengths they have on 11.1.1, now as fixed lengths times the tempo: a menu's fade and the disclosure chevron 0.20 s, an overlay's fade 0.45 s, the route cut's fade 0.20 s and the world's 0.57 s. A press under `.motion-calm`, which plays a bezier, keeps 0.12 s on a new clock, `--transition-liquid-spatial-duration`; where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, to the end.

**At the bump, check.**

- Regenerate the theme (`npm --prefix frontend run theme`) so the curves and the `-settle` clocks move together; your cards take both from it (`frontend/src/styles/motion/tokens.css:24-37`), and a new curve on an old clock would run fast.
- Your reduced-motion arm still stops the springs, since `-duration` reads `-settle`, and it still holds glass's exits to 0.12 s: each exit is written over its row's `-settle`, so a zeroed `-settle` gives 0.12 s, as on 11.1.1. Your dot's leave (`frontend/src/tiles/css/tabs.css:133-135`) and glass's own exits inside your cards keep that length.

**At the bump, change.** The shake, `frontend/src/features/glass-hold/GlassHold.ts:13`, is an ease-out on the panel clock, so on 11.1.2's clocks it would take 0.67 s. glass moved its own lines of this kind to fixed lengths, the length each clock had on 11.1.1; give the shake 0.45 s (times `--motion-tempo` if it should follow the tempo). A spring curve on its own clock needs nothing, such as the dot's bloom (`tabs.css:129-131`).

Thanks,
Mike
