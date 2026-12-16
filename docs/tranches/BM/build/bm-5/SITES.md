# BM-5 sites: the Slider in 11.4.0, read at each consumer's live line

Written 2026-12-09 by the BM-5 build seat (round 1), re-read on 2026-12-15 against each live line below, amended in round 2 (2026-12-15) for the round-1 critique (the four site reads it found, and what round 2 changes in row 4), and amended in round 3 (2026-12-15) for the round-2 critique: the floating track now floats in glass's own scroll panels and in each site's panels with a fading edge, keeps their fade, takes no press from a layer of the page over it, and stays on its slot through a scroll. Round 4 (2026-12-15, for the round-3 critique) adds what each site sees of four more changes: the floating track sits on its slot under a parent's transform in every browser (glass's Dialog and Popover, a menu, a dock that slides), a slider scrolled out of its panel is cut by the panel, the readout stays inside the slider's own box, and a kept-alive view puts a slider in use away cleanly. It also adds the readout to the sections that left it out (keyframes, fourier, value.js) and corrects fourier's band. Every repository was read only, by `git grep`, `git show` and `git log` at the ref named, with nothing fetched, checked out, built or changed. The patch is `cure.patch` on v11.3.0 (rows 1 to 7, LANDING.md).

What every slider site sees on 11.4.0, by row:

1. A key step (an arrow, Page, Home, End) and a press on the track away from the end glide to the new value over about a third of a second; a drag and a value a clock writes still land on the frame they arrive. A playing scrubber writes no layout per frame.
2. The fill takes the library accent (`--accent-color`: the text ink in light, the light warm grey in dark), flat, with no rim, blur or shadow. The empty track is the slider's own ink at 50 % in light, which holds 3:1 on the page and on a cream card, and at 16 % in dark, with no inset line at its top. `--slider-range-bg` and `--glass-slider-track-background` still win. `--liquid-fill-tint` no longer reaches a slider's fill. A held fill shows its press by moving its own colour toward mid lightness, so a dark fill lightens.
3. A single-value slider draws no knob: the fill's round end is the grip. A range keeps a knob at each end. `knob` draws one on a single value; `:knob="false"` removes a range's. The knob is a child element, `.slider-knob`, in the page's colour; `--slider-thumb-bg` recolours it. The thumb element itself paints nothing on a slider with a fill.
4. While a slider is in use (a press, Tab, or a mouse resting on it for 120 ms), its track floats above the page and its ground grows round the fill: 4 px for a resting mouse, 8 px on a press or Tab (`--slider-expand-outset`, at most two thirds of the band), over 200 ms both ways. It takes no layout space and adds no scroll width. Inside a scroll panel or a clipping group its growth and its readout reach past the panel's edge; as the slider leaves the panel that reach closes, so a slider scrolled out of its panel, focused or not, is cut by the panel as on 11.3.0. While in use the grown ground past the slider takes the press and the drag out to its edge, unless something of the page lies over the slider beside it; once use ends it takes nothing and the neighbours are reachable while it folds. Over the slider's own box the floating track takes no press: the page answers there, so a bar or a toast over the slider keeps its presses. The floating track sits on the slider where the page draws it, in a dialog, a popover, a menu or a dock as anywhere else. Where the browser anchors to the slider as drawn (Chromium 144 and later, Safari 26 and later; read in Chromium 149 and Playwright's WebKit) the track is anchored, so it stays on its slot through a scroll, including a touch swipe begun on it, and when a block above it grows or a dock or a sheet slides. Where the browser's anchor leaves out a parent's transform (Firefox, read in 151; Chromium and Edge 125 to 143, read in Chromium 149 with that reading turned off), the track is anchored while no parent is transformed and placed by script, from the slider's drawn box, under one; browsers without anchoring place it by script. A track placed by script can sit a frame or two behind a fast scroll. A slider under a turned or skewed group stays in the page. It keeps its group's opacity, filters and masks, so a dimmed, fading or feathered group (glass's FadingScroll, a Configurator's controls, a card's scroll host, a panel that fades at its foot) dims, fades or feathers it as before. A slider inside a blended group stays in the page and does not grow. Every knob grows on a press; under Tab the focused end's knob grows, and a range's focused end keeps its ring outside it. The track's focus ring stands at the grown edge. `:expand="false"` keeps a slider at its resting size, and `LabeledSlider` takes `expand` and `knob` with the same defaults. The floating element is `.slider-body` (`popover="manual"`, in the top layer while in use); its grown ground is `.slider-shell`. A slider that a `KeepAlive` puts away while in use lands at once and floats again on its next use. The floating track takes no pointer, so a test that hovers or clicks a thumb found by its role (Playwright's `getByRole("slider")`) now times out waiting on the slider's own box; a test that presses by coordinates, as every site's specs at their live lines do, is unaffected.
5. With `valueText`, a held or Tab-focused slider says its value in a small capsule above the end being changed. It rides the end inside the slider's own box, so at the minimum and the maximum it stops at the band's end instead of running off the screen. It fades in from 0.9 and fades out.
6. No held slider raises the lens or frosts the page, with or without `loupe`, which now does nothing (the name goes in 12.0.0). No site at its live line sets `loupe`.
7. Under Reduce Motion nothing lands in one frame: a step glides over 100 ms, the press and a fill colour change fade over 100 ms, and the grown ground fades in at its full size with nothing growing.

The 44 px touch box, the direction wait before a finger takes a value, each end's 44 px target on a range and the focus ring's clock are 11.2.x's and stay as they are.

## atlas (live line `u/lv-atlas` in ~/Programming/atlas at `d581ebb`, unchanged since 2026-12-02; ~/Programming/sci-report `origin/master` at `bbcbd503`)

- Sliders: `src/filter/ui/RangeFacet.vue:62`, a two-value slider with `value-text` (`:67`) and `@value-commit`. sci-report's `origin/master` mounts no Slider outside its docs.
- RangeFacet keeps both knobs (row 3), as atlas asked, now in the page's colour on the accent fill.
- The growth floats (row 4): no added scroll width on the Filters body, no clip, and a press up to 8 px past an end steers the value. The body's fade at its foot while more lies below (`FilterPanel.vue:696-698`) is carried onto the floating track, so a facet floats and grows whether or not more lies below, and a facet in the fade stays faded while it floats. RangeFacet sets no `:expand`, so nothing needs removing. The floating element for the box-identity suite is `.slider-body`, with `.slider-shell` as its grown ground; at rest it is in the page's flow inside the slider's root.
- RangeFacet gives `value-text`, so a held or Tab-focused facet shows the readout (row 5) above the end being moved, inside the facet's own width.
- A facet tabbed to and then scrolled out of the Filters body is cut by the body, as on 11.3.0; it is no longer drawn over the drawer's header. Near the body's top edge its growth is cut at the edge, because the body's mask paints only inside the body.
- The fill becomes the accent and the empty track darker in light (row 2). A suite that reads the fill's colour or the thumb's paint will see both move.

Letter:

> Hi atlas,
>
> The floating slider you asked for is built against 11.3.0 and will ride the next minor, 11.4.0. While a slider is in use (pressed, tabbed to, or under a resting mouse), its track lifts into the top layer and its ground grows round the fill. It takes no room in the row, adds nothing to the Filters body's scroll width, and isn't cut by the panel's clip. It works the same whether or not more of the body lies below: the fade at the body's foot carries over to the lifted track, so a facet down in the fade stays faded while you use it. It stays on its slot through a scroll, a swipe begun on it included, and a facet scrolled out of the body is cut by the body as it is today, even while it has focus. A press or a drag up to 8 px past either end still steers the value. When use ends it folds over 200 ms, and anything beside it can be pressed straight away. For your box-identity suite, the floating element is `.slider-body` (a manual popover) and the grown ground is `.slider-shell`. RangeFacet keeps both knobs, and since it gives `value-text` it will show the value in a small capsule above the end being dragged.
>
> Two looks change by default. The fill takes the library accent, the text ink in light and a light warm grey in dark. The empty track is darker in light so it reads at 3:1 on the page. `--slider-range-bg` and `--glass-slider-track-background` still override both.
>
> Could you read the candidate on the Filters body at 390 and 1440, in Chromium and WebKit, once it's under `next`? I'd like to know whether the readout above RangeFacet crowds the facet labels.
>
> Thanks,
> Mike

## value.js (`origin/master` at `b447e4304`, unchanged since 2026-11-29)

- Sliders: the channel sliders (`demo/picker/controls/ComponentSliders/ComponentSliders.vue:63`, inside the picker's `.card-scroll-host` at `demo/picker/ColorPicker.vue:26`; spectrum, a ramp on `--glass-slider-track-background`, `--slider-thumb-bg` and `--slider-thumb-border-color` live), `demo/scenes/ConfigSliderPane.vue:217`, `demo/workbenches/extract/ExtractControls.vue:48` (spectrum on a gradient) and `:77`, `demo/workbenches/generate/GenerateControls.vue:427`, `demo/workbenches/gradient/GradientVisualizer/GradientVisualizer.vue:322`.
- The channel sliders keep their ring. Their ramp is an image ground, so the grown ground's margin round it stays clear and the ramp keeps its colour under each value.
- The channel sliders sit in glass's `.card-scroll-host` and ConfigSliderPane's in a FadingScroll port (`demo/scenes/ConfigSliderPane.vue:157`). Both keep a mask on at rest; on 11.4.0 the mask is carried onto the floating track, so these sliders float and grow like any other, and one in a port's fading edge stays faded while in use.
- The scalar sliders paint their knob in the fill's colour (`demo/styles/foundation.css:506`). On 11.4.0 a single value draws no knob, so that line has nothing to paint unless the site sets `knob`; the fill's colour from `demo/styles/utils.css:339` still wins over the accent.
- The gradient's direction slider (`GradientVisualizer.vue:322`) gives `value-text` ("90 degrees", `:331`), so a held or Tab-focused direction slider shows that text in a small capsule above the end (row 5), inside the slider's width. The channel sliders set `aria-valuetext` on the thumb themselves (`ComponentSliders.vue:258-268`) and pass no `valueText`, so they show no readout.
- `.channel-slider .slider-thumb` in ComponentSliders.vue replaces glass's transition list with `transform`, `box-shadow`, `background-color` and `border-color`. On 11.4.0 a step moves the thumb by `translate`, so the channel thumbs will land a key step whole while every other slider glides. Adding `translate var(--slider-step-duration) var(--slider-step-curve)` to that list (it can replace `transform`) gives them the glide, and the short form under Reduce Motion with it.

Letter:

> Hi value.js,
>
> The slider changes coming in glass 11.4.0, as they land on the colour app:
>
> - The channel sliders keep their ring, and the ramp stays under its values. When one is pressed or tabbed to, its track lifts above the page and a clear margin grows round the ramp; nothing is drawn over the colour. That holds inside the picker's scroll host and the config pane's scroll port too, and a slider in a port's fading edge keeps its fade while it lifts.
> - Single-value sliders become thumbless by default: the fill's round end is the grip. The scalar sliders' knob colour (`--slider-thumb-bg` in foundation.css) then has nothing to paint unless you set `knob` on a slider that should keep one. The fill colour you give through `--slider-range-bg` still wins over glass's new default.
> - The gradient's direction slider gives a value text, so while it's held or tabbed to it shows "90 degrees" in a small capsule above the end. The channel sliders set their spoken text themselves, so they show none.
> - A key step now glides to its value. The channel thumbs' own transition list (ComponentSliders.vue, `.channel-slider .slider-thumb`) leaves out `translate`, so they'll jump while every other slider glides. Swapping `transform` for `translate var(--slider-step-duration) var(--slider-step-curve)` in that list fixes it, and keeps the short glide under Reduce Motion.
>
> Would any of your sliders like to keep a knob? A short list is all I need.
>
> Thanks,
> Mike

## fourier (fourier-analysis `origin/master` at `8fa4188`, unchanged since 2026-11-28)

- Sliders: `web/src/components/shared/FourierTimeline.vue:222` (amber fill; the thumb painted in the fill's colour; the 44 px touch target), `web/src/components/ui/SliderControl.vue` (the row hue on `--slider-range-bg`), mounted from FunctionInput (`:208`), HarmonicLevelGrid (`:10`, `:20`), MorphPhaseConfig (`:46`), BasisSelector, ContourSettings, EditorControlsDock and EquationPanel; `web/src/components/visualization/AnimationControls.vue`.
- The /equation and /visualize rows sit in `<Configurator scroll-mode="auto">` (`web/src/components/equation/EquationView.vue:624`, `web/src/components/visualization/VisualizationView.vue:609`), whose controls are a FadingScroll port with a mask on at rest. On 11.4.0 that mask is carried onto the floating track, so those rows float and grow, and a row in the port's fading edge keeps its fade while in use.
- Thumbless by default (row 3) matches the 2026-10-19 ruling fourier's own specs record ("the handle is the fill's edge, not a painted thumb"): `od19-p2-sliders-caret.spec.ts` and `f-w14-control-row.spec.ts` should read closer to true on 11.4.0 than on 11.x.
- fourier's specs read the liquid tint: `web/e2e/f-w14u-vstage.spec.ts`, `web/e2e/slider-scrub-contrast.spec.ts` (the track's ground expression and `--liquid-fill-tint`), `web/e2e/od19-p2-sliders-caret.spec.ts`. On 11.4.0 the fill paints `--slider-range-bg` directly and the track reads `--slider-ground`, so those reads move to the fill's own `background-color`.
- The timeline's band is `var(--timeline-track-height, 0.5rem)` (`FourierTimeline.vue:291`), and nothing at the live line sets the variable, so it is 8 px. g is capped at two thirds of the band, 5.3 px there, so the grown ground is 8 + 2 × 5.3 = 18.7 px. The root is padded across the track to the dock layer's height (`:294`), which the floating track keeps.
- Three sliders give `value-text`, so each shows the readout (row 5) while held or tabbed to: the timeline (`FourierTimeline.vue:229`, the caret's label), the convergence timeline (`ConvergenceTimeline.vue:103`, the harmonic count) and the wash (`AnimationControls.vue:371`).
- The timeline also opens its own caret, a glass Tooltip 6 px above the thumb, on hover, focus and scrub (`FourierTimeline.vue:209-221`). While the timeline is held or tabbed to, the caret and the readout say the same value in the same place, and the readout, in the top layer, covers the caret's text. A slider has no way to keep its value text for screen readers and drop the readout while the expanded view is on, so the timeline has two ways out: drop its caret, since the readout now says the value above the thumb, or `:expand="false"` on the timeline. LANDING asks the owner whether the Slider needs a switch for the readout alone (question 10; default: no switch, the site picks one of the two).
- The Magnet slider sits in a glass `DropdownMenu` (`web/src/components/visualization/EditorControlsDock.vue:116-131`), which its popper places by a transform. On 11.4.0 its floating track stays on its slot there in every browser: anchored where the anchor follows transforms, placed by script elsewhere (Firefox).
- `web/e2e/f-w14-control-row.spec.ts:110-118` reads the handle two ways. Its `integrated` branch wants the fill's right edge on the thumb's centre; on 11.4.0 the fill's box ends half a band past it, because its round cap is centred there, so that branch reads false. The spec still passes through the thumb's own box (the band's height, opacity 1). Its `glass-liquid-fill` class check (`:116`) also reads false, and the fill's own non-transparent `background-color` beside it holds.

Letter:

> Hi fourier,
>
> glass 11.4.0 brings the slider back to what your own specs ask for: a single-value slider draws no knob, and the fill's round end is the handle. The timeline and the row sliders keep their colours through `--slider-range-bg`.
>
> A few things will show up at your repin:
>
> - The fill no longer goes through the liquid-fill tint. `f-w14u-vstage.spec.ts`, `slider-scrub-contrast.spec.ts` and `od19-p2-sliders-caret.spec.ts` read `--liquid-fill-tint`; on 11.4.0 the fill's own `background-color` is the colour to read.
> - While a slider is in use its track lifts above the page and its ground grows round the fill, about 5 px out on the timeline's 8 px band, the rows inside the /equation and /visualize panels and the Magnet slider in its menu included. It never covers the canvas while you aren't using it, and a row scrolled out of its panel stays hidden.
> - The timeline, the convergence timeline and the wash give a value text, so while one is held or tabbed to it shows that text in a small capsule above the end. On the timeline that doubles your caret, which says the same value 6 px above the thumb, and the capsule covers the caret's text. Would you rather drop the caret there, now that the slider says the value itself, or keep the caret and turn the lift off on the timeline with `:expand="false"`?
> - Key steps glide to their value rather than jumping.
> - `f-w14-control-row.spec.ts` should still pass, through the thumb's own box and the fill's background colour. The fill no longer carries the `glass-liquid-fill` class, and its box now ends half a band past the thumb's centre, since its round end is centred there.
>
> Should the timeline keep a knob? It's one prop (`knob`) if so.
>
> Thanks,
> Mike

## keyframes (keyframes.js `origin/master` at `fae4b7c4`, unchanged since 2026-12-04)

- Sliders: `demo/components/instrument/pane/channel-controls/LayerConfigPanel.vue:155`, `demo/components/instrument/transport/TransportScrub.vue:10`, `demo/components/playback/PlaybackRibbon.vue:65`, `demo/scenes/spring/SpringPhysicsFacet.vue:144`. Purple fill through `--slider-range-bg: var(--color-progress)` (`demo/styles/style.css:252`) and the knob in the fill's colour; the 44 px touch target (`demo/styles/playback-idiom.css`).
- The scrub rail plays (`PlaybackRibbon.vue`); on 11.4.0 a click to seek while it plays travels for that one change and the clock's next value lands whole, and the rail writes no layout per frame.
- Thumbless by default (row 3): the scrubbers lose their purple knob unless the site sets `knob`. `test/e2e/slider-thumb.spec.mjs` reads the thumb element's own paint against the fill; on 11.4.0 the thumb element paints nothing on a slider with a fill, and a knob, where set, is `.slider-knob`.
- `test/demo/instrument/playback-ribbon-contract.test.ts:482-483` reads `.slider-range`'s inline `right` ("50%"). That inline offset was reka's range, which row 1 replaces with a plain fill moved by `translate`, so on 11.4.0 the fill has no inline `right` and the assertion fails. The value is still on the thumb's `aria-valuenow` (the next line reads it) and on the root's `--slider-p` (0.5 there).
- `LabeledSlider` in `demo/scenes/cube/matrix-editor/MatrixEditor.vue:119` and `demo/scenes/easing/EasingSidebar.vue:121` gets the expanded view too, as every slider does.
- Six sliders give `value-text`, so each shows the readout (row 5) while held or tabbed to: `LayerConfigPanel.vue:162` ("0.50"), `TransportScrub.vue:13` ("50 %"), `PlaybackRibbon.vue:69` (the time readout), `MatrixEditor.vue:125` (the entry's name and value), `EasingSidebar.vue:127` ("500 milliseconds") and `SpringPhysicsFacet.vue:150` ("damping 0.50", the stiffness and mass in seconds). Each capsule stays inside its slider's width, so a long text at an end (the easing sidebar's milliseconds at 390) stops at the band's end.
- The timeline lanes (`demo/components/instrument/timeline/components/LaneTrack.vue`) are keyframes' own control, not a glass Slider, and do not change.

Letter:

> Hi keyframes,
>
> A heads-up on the slider in glass 11.4.0, since the scrubber is where you'll feel it most:
>
> - The playing scrub rail writes no layout per frame. A click to seek while it plays glides for that one change, and the clock's next value lands where it should.
> - Single-value sliders become thumbless by default: the fill's round end is the handle, and your purple knob goes away unless you set `knob` on that slider. `test/e2e/slider-thumb.spec.mjs` reads the thumb element's paint; on 11.4.0 that element paints nothing, and a knob you ask for is `.slider-knob`.
> - While a slider is held or tabbed to, its track lifts above the page and its ground grows round the fill. The labeled sliders in the matrix editor and the easing sidebar do the same.
> - Six of your sliders give a value text: the layer panel, the transport scrub, the playback ribbon, the matrix editor, the easing sidebar and the spring facet. While one is held or tabbed to it shows that text in a small capsule above the end, kept inside the slider's width, so "500 milliseconds" at either end stays on a phone's screen.
> - `playback-ribbon-contract.test.ts` checks the fill's inline `right: 50%`. The fill no longer has an inline offset (it moves by `translate` now), so that line will fail. The thumb's `aria-valuenow`, which the test reads next, or the slider's `--slider-p` (0.5 there) carries the same value.
>
> Do the scrub and the ribbon want to keep a knob?
>
> Thanks,
> Mike

## daraksha (`origin/master` at `33b37e7`, 2026-12-14; it pins glass 11.1.4)

- Sliders: the two scrubbers, `src/name/NameDock.vue:106` and `src/portraits/PortraitsDock.vue:83`, in docks, gold through `src/gilt/gilt.css:57-65` (the knob `--slider-thumb-bg: var(--gilt-light)` at `:58`, the fill at `:59`, the groove `color-mix(in oklch, var(--gilt-body) 23.6%, transparent)` at `:60`, the light theme's pair at `:64-65`).
- Since 2026-12-09 NameDock takes the Slider's own `grab` and `release` to hold the stage's clock (its native `pointerdown` hold is gone). Both events are unchanged on 11.4.0, and the floating body keeps every press inside the slider's own element, so they fire as before.
- NameDock gives `value-text` ("50% written", at `step: 0.001`), so on 11.4.0 a held or Tab-focused name scrubber shows that text in a small capsule above the end, inside the floating layer, which the dock's clip does not cut. Its box is the widest text it has shown, so the text changing every frame moves nothing round it.
- The gold groove grows gold (row 4): the grown ground paints the site's own `--glass-slider-track-background`. The dock's height does not change (the root's box never changes; the 44 px touch root is 11.2.0's).
- Thumbless by default (row 3): the gilt-light knob is gone unless the site sets `knob`.
- `e2e/dock.spec.ts:121` expects no `body > .glass-loupe[data-engaged]`: still none, and with row 6 none can mount.
- `e2e/name.spec.ts:679` reads the knob as `.slider-thumb`'s own `background-color`, and `:692` wants it to be the gilt's light (the ground by day). On 11.4.0 the thumb element paints nothing, so that read fails, with `knob` set too: a knob is the child `.slider-knob`, which takes `--slider-thumb-bg` as before.
- Both scrubbers sit in docks. While one is in use, its floating track is anchored to the scrubber where the browser's anchor follows transforms, and placed by script from the scrubber's drawn box while the dock's transform animates and, in Firefox, under any dock transform; it keeps the dock's opacity, filters and any mask, so a dock that springs, folds, fades or feathers carries it. Something of the page over a scrubber (a toast, a sheet's edge) keeps its own presses.
- `e2e/veil-webkit.spec.ts` on the candidate with the two scrubbers grown is the read the wave asked of daraksha.

Letter:

> Hi daraksha,
>
> Here's what the glass 11.4.0 slider does to the two transport scrubbers:
>
> - While a scrubber is pressed or tabbed to, its track lifts above the dock and its gold groove grows round the fill, gold all the way out. The dock's clip doesn't cut it, and the dock keeps its height.
> - The name scrubber gives a value text, so while it's held it shows "50% written" in a small capsule above the end of the fill. It rides the end as the hand moves, and fades out on release.
> - Single-value sliders become thumbless by default, so the gilt-light knob in `gilt.css` has nothing to paint unless you set `knob` on the scrubbers.
> - The `grab` and `release` you now use to hold the stage's clock work as they do today.
> - If a dock moves or fades while a scrubber is in use, the lifted track goes with it.
> - `e2e/name.spec.ts` reads the knob from `.slider-thumb`'s background. On 11.4.0 that element paints nothing. A knob, if you keep one, is the child `.slider-knob`, still coloured by `--slider-thumb-bg`, so that read moves there.
>
> When the candidate is under `next`, could you run `e2e/veil-webkit.spec.ts` with both scrubbers held? And should the scrubbers keep their knob, and the name scrubber its readout?
>
> Thanks,
> Mike

## Home Assistant (hassio-config local `master` at `bb4dbe8a6`, 2026-12-15, its `frontend/src/tiles` unchanged since `f2a1bf5fd`; `origin/master` at `a820751bb` is July's and carries no frontend; it pins glass 11.2.1)

- Sliders: the rails, `frontend/src/tiles/rails.ts:192` (size `lg`, `valueText` from the spec at `:207`, `--slider-range-bg` per tone at `:209`, `--liquid-fill-tint` at `:210`, `--slider-thumb-bg` muted at the minimum at `:213`, marks on a rail with six steps or fewer, a spectrum rail where the spec asks). It imports the slider's own sheet through `frontend/src/core/sheet.css`, and mounts glass in a shadow root.
- Changed since 2026-12-09: the house keeps no hand of its own over a rail. A pointer's `grab` starts the hand, its updates are the hand's value, its `release` the let-go (`rails.ts:1-16`, `slider_value.ts`). So on 11.4.0 a rail grows its ground on a press, on Tab and under a resting mouse, and takes the drag out to the grown edge.
- With `valueText` set (`spec.spoken`, or "Not set"), a held or Tab-focused rail says its value in a small capsule above the end. That is the rail's own spoken text, so the words match what a screen reader hears.
- The `lg` band is 28 px, so its grown ground is 44 px, inside the 44 px touch box on a phone. A rail's marks are in the track, so they float with it.
- `--liquid-fill-tint` (`rails.ts:210`) no longer reaches the fill; `--slider-range-bg` on the line above gives the same tone, so the rail looks the same.
- Single-value rails become thumbless (row 3): the muted knob at the minimum (`rails.ts:213`) has nothing to paint unless the rail sets `knob`.
- The in-flight breath, `.rail[data-breath] .slider-thumb` (`frontend/src/tiles/css/bubble.css:129`, `rails.ts:199`), breathes the thumb's opacity. On a thumbless rail the thumb paints nothing, so a sent value shows no breath. Breathing the fill (`.slider-range`) keeps the sign; a rail that sets `knob` breathes its knob, which is the thumb's child. A spectrum rail keeps its ring, so its breath is unchanged.
- The shadow root: the floating layer is a popover, which a shadow root can show in the top layer, and its anchor name is set on the rail's own root inside the same shadow tree, where anchor names are scoped. The Reduce Motion ring and the grown margin's reach are measured from the grown ground's own box, so they need no registered property (a sheet adopted in a shadow root may not register one), and the press tests ask the shadow root itself what lies under a point. `shadow-root.browser.test.ts`'s Slider scene tabs to a slider in a shadow root and presses it, and passes in both engines; no page of the house's own was run, and LANDING lists the floating track's place there as unread.

Letter:

> Hi Home Assistant,
>
> Notes for when the frontend moves to glass 11.4.0, now that the rails take the slider's own `grab` and `release`:
>
> - A rail in use (pressed, tabbed to, or under a resting mouse) lifts above the tile and its ground grows round the fill, 8 px out on a press. A drag that drifts up to 8 px past either end still steers the value. On a phone the grown ground of an `lg` rail is 44 px, inside its touch box, so it never covers the row below.
> - A held or tabbed rail shows its value in a small capsule above the end. It's the rail's own spoken text, so the words match what a screen reader hears.
> - `--liquid-fill-tint` in `rails.ts` no longer reaches the fill. The `--slider-range-bg` line above it gives the same tone, so the rails look as they do now, and the tint line can go.
> - Single-value rails become thumbless by default, so the muted knob at a rail's minimum has nothing to paint unless the rail sets `knob`.
> - The breath that shows a value is on its way (`bubble.css`, `.rail[data-breath] .slider-thumb`) fades the thumb, and on a thumbless rail the thumb paints nothing, so the breath goes quiet. Pointing it at `.slider-range` keeps it on the fill.
>
> Could you read one rail pressed and one tabbed to in the dashboard's shadow root, in Safari, once the candidate is under `next`? And should a rail at its minimum keep a knob?
>
> Thanks,
> Mike

## gaggle (`origin/master` at `648b2b05`)

Mounts no Slider. Nothing changes; no letter.

## The invitation (~/Programming/wedding `master` at `5f77d43`)

Mounts no Slider (it uses the dark-mode toggle, tabs, toasts and tooltips). Nothing changes; no letter.
