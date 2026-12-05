# BM-14: the discrete slider

| field | value |
|---|---|
| seat | B22's design seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04 from 18:21 |
| order | the owner on color.babb.dev, 2026-11-23: sliders like Gradient's "Colors 5" should be "thicker and shorter, with its stops shown as dots (discrete values)", wherever a slider is discrete (IN O-438 (2); `../ACCEPTANCE.md` A1 to A6) |
| target | 11.4.0, BM's parts minor, on BM-5's sheet; by Q-23 it is built only after the owner's word, and without it rides the next minor |
| starts from | color's own stand-in, built from glass's parts after his note: `size="lg"`, `step` 1, `marks` at each count between the ends, 16rem at most (value.js `demo/workbenches/generate/GenerateControls.vue:416-436`, `:484-487`, origin/master `b447e4304`) |
| also read (added at review) | the ChatGPT app's slider, which the owner named for the grow on use on the day of this note (IN O-426): a short, thick, five-stop slider with "dots on the shell's axis, grey outside the fill and white inside it" (`BL/design/slider/MEASURE.md` §2.2; frames `BL/design/slider/measure/crops/ref-chatgpt-{min,max}-2x.png`, shown in the mock). BM's study refused those dots while no site had asked for marks (`BM/study/DESIGN.md` §13.10) and records iOS 27's own as "a pill that absorbs the next stop's dot" (§13.6, S9). The two differ on a passed stop (§9) |
| mock | `mock.html` in this folder, opened in headless Chromium 149 through the guard with nothing on its console (`../shots/discrete-slider-check.json`); stills in `../shots/discrete-slider-*.png` |
| not run | Playwright WebKit, Safari, a phone, forced colours in a browser (the rules are written, unread) |

## 1 The form

A discrete slider is the Slider with four things changed: its band is thicker, its length is set by its stops, every stop ahead of the value is a dot, and the fill's end rests only on a stop. Nothing else about the Slider changes.

```
 continuous, md            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   20 px band, the row's width
 discrete, md, 12 stops    ████████████▌ •  •  •  •  •  •  •                     28 px band, 248 px long
 held                     ╭████████████▌ •  •  •  •  •  •  • ╮                   its ground out by 8 px
```

- **The band** is the size's own track height plus 8 px (`--slider-expand-outset`, the grow's own step): 20, 28 and 36 px for sm, md and lg. The fill, a knob where a site asks for one, and the track's two ends keep one height and one radius (half the band), as today.
- **A stop** sits every half band plus one dot along the travel: 14, 20 and 26 px, so the first dot ahead of the fill stands half a dot clear of its cap. Stop *k* of *n* is centred at `H/2 + k·(W − H)/(n − 1)`, which is where the fill's cap is centred at that value, so the fill's round end and the stop under it are concentric at every value, the first and the last included.
- **The length** is `H + (n − 1)·pitch`, and never more than the container: `inline-size: calc(...)` with `max-inline-size: 100%` (a `min()` with a percentage collapses inside a shrink-to-fit parent; read in the mock). Twelve stops at md are 248 px, where color's stand-in is 256.
- **A dot** is 4, 6 and 8 px across (0.25, 0.375 and 0.5rem; md's is today's `--value-mark-size`). Its ink is the text colour at 64 %, written from two tokens: `calc((var(--ink-perimeter) + var(--ink-edge)) * 100%)`. The perimeter ink alone (48 %) reads 2.87:1 on the slider's ground in light and 2.96:1 on a dark card, since the ground already holds 16 % of the ink; at 64 % a dot reads 4.5:1 on the light page's ground and 4.0:1 on a dark card's (computed from the token values). The dots read `--value-mark-color` first, the token `marks` already publishes, so a site that inks its marks inks its stops, and a site with a ground of its own (daraksha's gold groove) sets it there.
- **The fill swallows the stops it has reached.** A dot at or behind the value has opacity 0, the family's own rule for a passed mark (`styles/glass/value-marks.css`, `[data-consumed]`), so the dots count what is left and the fill says the rest. At the first stop the fill is one disc; at the last the track is full and no dot shows. A stop under the fill shows again, in the page's colour, while a mouse is on it, so the stop a press would go back to answers first. iOS 27's slider swallows its dots the same way; the ChatGPT app's keeps them inside the fill. This is the one choice the owner is asked about (§9).
- **No knob by default**, as BM-5 builds it for a single value with a fill: the fill's capped end is the grip. With BM-5's knob prop the knob sits on the stop in the page's colour and grows with the ground. A two-value slider keeps its knobs (atlas's answer 5), and the stops between its two knobs are swallowed.
- **The ground grows on use**, BM-5's construction unchanged: 4 px under a resting mouse after 120 ms, 8 px on a press or on Tab, over 200 ms on present's curve both ways, floating over its neighbours and taking no layout space (O-439). Grown, the three sizes stand 36, 44 and 52 px tall.

| size | continuous band | discrete band | stop pitch | dot | 12 stops long | grown height |
|---|---|---|---|---|---|---|
| sm | 12 | 20 | 14 | 4 | 174 | 36 |
| md | 20 | 28 | 20 | 6 | 248 | 44 |
| lg | 28 | 36 | 26 | 8 | 322 | 52 |

All in px. In the sheet the pitch is `calc(H / 2 + d)`. The mock's own readings: md at 12 stops is 28 px by 248 px with a 6 px dot, and sm at 5 stops is 20 px by 76 px with a 4 px dot.

## 2 When a slider is discrete, and the prop

A slider is discrete when its values are a small set: `step` is set, `(max − min) / step` is a whole number, and it has **16 stops or fewer**. Sixteen is the most stops a phone's column holds at a pitch where the dots still stand apart (16 stops at md are 328 px, a 390 px screen less its margins and a card's padding), and it takes in the slider the owner's note names and its twin, color's two "Colors" counts (12 and 16). Above it a slider's dots would be a texture, not stops, and it stays as it is.

One prop, `discrete`, on the Slider:

| value | what it does |
|---|---|
| unset | the rule above decides: 16 stops or fewer is discrete |
| `true` | the discrete form whatever the count; past the dots' floor (below) the dots are not drawn |
| `"fill"` | the discrete form at the container's width: the stops spread to fill it (§5) |
| `false` | **today's form.** The slider keeps the continuous band and the row's width, and still snaps by `step` |

- It applies to the scrubber variant. A spectrum slider has no fill to swallow a dot and a ramp no dot can hold 3:1 against, so it keeps its length and its one mark (`../spectrum-line/DESIGN.md`) and still snaps by `step`.
- `marks` keeps its meaning: decorative checkpoints on a continuous slider that never snap the value. On a discrete slider every stop already has its dot, so `marks` draws nothing more. color drops `size="lg"`, `:marks` and its 16rem cap when it takes the form.
- **The dots' floor.** In a container too narrow for its stops the track takes the container's width and the pitch closes up. Below two dot-widths of pitch (8, 12 and 16 px) the dots are not drawn and the slider reads as a thick continuous one that still snaps. In CSS alone: the dot's size is `clamp(0px, (100cqi − floor) * 999, d)` on the root's own size container, where `floor` is `H + (n − 1)·2d`. md at 16 stops needs 208 px. Hiding the dots is the form's own narrow state, not a cover for a fault, and in development glass warns once on the console, naming the slider's stops and the width they need.

## 3 Motion

Each line is a tween with a start and a stop, both ways (P0), on a clock the canon already names.

| What changes | How | Clock and curve |
|---|---|---|
| The value moves a stop (a key, a press on the track, a drag crossing the midpoint between two stops) | the fill's end travels one pitch by `translate`; it never rests between stops (choice 22 B, BL's R-9 leg) | `--spring-press` over `--spring-press-duration`; a new stop mid-travel turns the fill from where it is |
| A stop is reached, or left behind | its dot fades out as the cap arrives, and back in as the cap leaves | opacity, 150 ms, `--ease-standard`, one declaration both ways |
| The pointer rests on a stop | ahead of the value, that stop's dot goes to the full text colour; under the fill, it shows in the page's colour. The stop a press would take answers first | background colour and opacity, 167 ms (a page-thread leg, P0a's 30 fps line), `--ease-standard`; hover-capable pointers only |
| Hover, press, Tab | the ground grows, BM-5's leg, unchanged | `clip-path`, 200 ms, present's curve; hover waits 120 ms |
| Held | the fill steps 12 % toward the text colour, 11.2.0's rule, unchanged | `--spring-press` over `--spring-press-duration` |
| The number of stops changes | the track's length tweens and the stops that come or go fade (§4) | 200 ms, present's curve; dots 150 ms |

The pointed stop needs no listener in glass: each stop's own cell takes `:hover` and its dot reads it. The mock lays a native input over the control, so it asks the pointer's place instead; that is the mock's, not the design's.

**Counts** (`restraint.md`, the ceiling). A hover runs two: the ground's clip and the pointed dot's ink. A step runs two: the fill's travel, and the dot it covers or uncovers, which is the fill's own edge and counts with it as a window counts with what it shows, plus a readout's ride on the same clock where a site gives one. A press runs BM-5's count. A press that lands away from the cap would start the press's legs and the step's in one frame; there the travel goes first, since the value must answer the hand, and the fill's ink step waits for it to land, as a control's held fill waits for its panel in the same rules. No part of this form carries a `data-motion-count`.

One thing for BM-5's lane, found while drawing this: BL's slider build makes the default fill `currentColor` (W-B.18 R-7; `fe30f9882`, `styles.css:139-141`), and where that is the page's text colour, 11.2.0's step toward `--foreground` changes nothing, so a held default slider shows the press by its ground alone. The step shows on any fill a site colours (the mock's gold and violet rows).

## 4 When the stop count changes

fourier's Low and High levels change each other's `max` and `min` as they move (`web/src/components/morph/HarmonicLevelGrid.vue:10-28` on origin/master `8fa4188`), so a discrete slider's length can change on screen.

- The painted track tweens over 200 ms on present's curve. It rides the ground's own `clip-path`, as one more term on its inline end, so no node is added and the moving end stays a capsule's end.
- The box takes its new length in one step, **before a grow and after a shrink**, so the paint never leaves its box and nothing is laid out per frame (P5).
- Stops that arrive fade in over 150 ms; stops that leave fade out first. A value past the new last stop travels back to it on the press spring.
- The fill's end does not move. The fill's own box changes length with the track's, so its travel is cut for that one frame. Left on, the cap lurches a quarter of a stop and springs back: the mock did so until the review (5.7 px on a grow and 5 px on a shrink, over 280 ms; `../shots/review-before.json`), and holds still now (`../shots/review-after.json`).
- A neighbour that follows the slider on its line moves in the frame the box changes. A site that seats a readout after a slider whose count changes gives the slider a seat of its own (`min-inline-size`), or uses `discrete="fill"`, whose length never changes. That is this form's one limit, and each site's note says so.

The mock's stepper runs it: 8 stops to 11 (228 px) and back down to 6 (128 px).

## 5 The full width, with a site's labels (atlas's question)

Yes. `discrete="fill"` is the same form at the container's width: the band, the dots, the snap and the growth are unchanged, and the stops spread evenly, at `H/2 + k·(W − H)/(n − 1)`.

A site's stop labels go in one scoped slot, `#stop="{ value, index, current }"`. glass seats what the slot returns under the track, centred on its stop's centre, in a row of its own that starts 8 px plus 6 px below the band, so the grown ground never covers it. The first and last labels sit flush with the track's ends, so none overhangs the row. A stop whose slot returns nothing has no label, so a site labels every stop, every other one, or the ends. The labels are `aria-hidden`: the value is already said by the thumb's `aria-valuetext`. Type is the caption step in the muted ink, tabular figures; the current stop's label takes the text colour over 150 ms.

Why glass seats them: atlas's labels sit by percentage of the row's full width (`RangeFacet.vue:62-90`), and a stop's centre travels half a band inside each end, so labels placed by plain percentage stand up to 14 px off their stops at md. Seated by glass they share the stops' geometry at every width. RangeFacet is a two-value slider, so it keeps its two knobs on this form.

## 6 Reduced motion, forced colours, contrast, touch

- **Reduce Motion.** Nothing travels and nothing grows. A step's travel becomes a length change of 120 ms on `--ease-out`, the form P6 gives a fill's length. The dots keep their fades (150 ms, under P6's 150 ms line). The grown margin fades in where it stands, BM-5's reduced form. A change of stop count reveals the new length over 167 ms on `--ease-out` (a page-thread leg), and the dots cross-fade. Each is a carve in the slider's own sheet until BM-3's rule ships.
- **Forced colours.** The ground is `Canvas` with a 1 px `CanvasText` edge and the fill `Highlight`, as today. The dots are `CanvasText` with `forced-color-adjust: none`, so every stop ahead of the value still shows.
- **More contrast.** The dots take the full text colour. Nothing else changes.
- **Touch.** 11.2.0's rows hold: the root is 44 px on its short axis, a vertical swipe scrolls the page, no value is set until the finger has slid 10 px more along the track than across it, and a tap on a stop sets it once at release.
- **Keys, events, form.** Unchanged: arrows move a stop, Home and End the ends; `update:modelValue` carries the live value and `valueCommit` fires once at release (O-432).

## 7 What it keeps, and what it changes

**Keeps:** the grow on use, on by default (O-426); the thumbless default and the knob prop (O-408, BM-5); the floating growth (O-439); 11.2.0's touch intent, 44 px touch target and held ink step; a step's travel at each boundary crossed (choice 22 B); the value's two events and the fill's colour through `--slider-range-bg` (O-432); `marks` as decorative checkpoints; one height and one radius for band, fill and knob.

**Changes:** a scrubber with 16 stops or fewer is drawn 8 px thicker, as long as its stops, with a dot at each stop ahead of the value. That is a changed default look, so it rides a minor, and every site in §8 sees it when it moves its pin. One prop is added, `discrete`, and one slot, `#stop`. Nothing is removed or renamed.

**Removes from a site:** color's stand-in (`size="lg"`, `:marks="COUNT_MARKS"`, the 16rem cap) goes when it takes the form.

## 8 The census

Stops are `(max − min) / step + 1`. "Flips" means the default form changes at the minor unless the site sets `:discrete="false"`.

| Site | Slider | Range, step | Stops | At the minor |
|---|---|---|---|---|
| value.js | Generate's "Colors" (`GenerateControls.vue:427`) | 1 to 12, 1 | 12 | flips; the slider the note names. Read by this seat |
| value.js | Extract's "Colors" (`ExtractControls.vue:48`) | 1 to 16, 1 | 16 | flips in its scrubber state; as a spectrum (when it shows a gradient) it has no discrete form, so its length would change as the ramp develops. value.js is asked whether it takes `"fill"` there. Read by this seat |
| value.js | Extract's "Vividness" (`ExtractControls.vue:77`) | 0 to 1.5, 0.1 | 16 | flips: a scalar in tenths that happens to have 16 values. value.js is asked whether it keeps it continuous. Read by this seat |
| value.js | Gradient's direction (`GradientVisualizer.vue:322`) | 0 to 360, 1 | 361 | stays; its `marks` every 45° stay. Read by this seat |
| value.js | the channel sliders, `ConfigSliderPane`, the stop inspector | fine steps | over 16, or per definition | stay; `ConfigSliderPane` takes each definition's own step, so a definition of 16 values or fewer flips |
| fourier | "Magnet" (`EditorControlsDock.vue:121`) | 0 to 10, 1 | 11 | flips, inside its menu row. Read by this seat |
| fourier | "Low" and "High" levels (`HarmonicLevelGrid.vue:10`, `:20`) | each bounded by the other, 1 | changes as they move | flips, and its length would change as the other moves (§4): fourier is asked to take `"fill"`. Read by this seat |
| fourier | "Terms" (`EquationPanel.vue:116`) | `EN_MIN` to `EN_MAX`, 1 | not read | flips if 16 or fewer |
| atlas | RangeFacet's years (`RangeFacet.vue:62`), the sci filters' step-1 sliders | 1 | not read | atlas answered that they stay continuous until this design answers its question (BM-14's file); it sets `:discrete="false"` at the minor, and looks again at `"fill"` with `#stop` for RangeFacet (§5) |
| Home Assistant | the rails (`frontend/src/tiles/rails.ts:246`) | each rail's spec | per rail | a rail of 16 values or fewer flips; its own hand stands in front of the slider, so it is asked which it wants |
| daraksha, keyframes | scrubbers and transports | fine steps | over 16 | stay |

## 9 The one question for the owner

Whether a stop the fill has passed still shows as a dot. Default: no, the fill swallows it, as color's stand-in does today, as glass's marks already do and as iOS 27's slider does. The mock shows both (`mock.html`, "The one choice left").

Added at review. The references part on this point, and his words of 23 November do not settle it alone, so the question says so:

- **Swallowed** is iOS 27's ("a pill that absorbs the next stop's dot"), color's stand-in and glass's one law for a passed mark. A slider at its last stop then shows no dot, and one near it shows one or two.
- **Kept** is the ChatGPT app's ("grey outside the fill and white inside it"), and the nearer reading of "its stops shown as dots". BM-14's own list also asks for the dots' ink "against the fill and the ground" and "how a dot's ink changes as the value passes it", which is this form.
- **Kept, the figures.** A passed stop's dot is the page's colour at 64 % on the fill, the mirror of a dot ahead (the text colour at 64 % on the ground), and the stop under the cap shows no dot: the cap is that stop. Computed from the token values, it reads 7.5:1 in light and 5.6:1 in dark on the default fill (the text colour), 3.1:1 and 4.8:1 on the mock's gold, 3.2:1 and 4.1:1 on its violet. On a pale fill (11.2.0's own warm default would read 1.2:1 in light) a site inks it through one more token, named at the build. Under the pointer it takes the page's colour whole. Its ink changes over 167 ms as the cap takes it or leaves it. Under forced colours it is `HighlightText` on the `Highlight` fill.

## 10 For the build

- **Files:** `src/components/slider/Slider.vue` (the stop count, the dots and the `#stop` slot, the count-change order), `types.ts` (`discrete`), `styles.css` (the rules under "THE DISCRETE FORM" in the mock, on BM-5's sheet). The dots can reuse the value-marks register's geometry, inset to the lane as `marks` already is.
- **Bytes:** not priced. This seat's guess is under 1 KB gzipped in the slider's own chunk; the build prices it and G-4 reads each site.
- **The stop count is read with a tolerance** (added at review). In floating point `(max − min) / step` is 15.000000000000002 for color's Vividness (0 to 1.5 by 0.1), so the whole-number test of §2 rounds within a small epsilon, or a slider like it is never discrete.
- **Proof** (BM-14's list, with this design's figures): the strip at 390 and 1440, light and dark; the fill on each stop by pointer, touch (from the 10 px point) and keys; a dot's opacity tweening over 150 ms as the value passes it, both ways; the length tweening over 200 ms when the count changes, with the box changing once; the dots at 3:1 or better on the ground in both themes and on a card; forced colours; the dots' floor; `discrete="fill"` with labels centred on their stops to half a pixel at 390 and 1440; G-2, G-3 and G-5 in both modes, in Chromium and Playwright WebKit.
- **Sites' notes:** each site in §8 with a slider that flips is told, with `:discrete="false"` as the way to keep today's form and the candidate that fixes the default.

## 11 What the mock is and is not

It is a stand-in drawn from glass's token values (release/11.2.0 at `b172fbfed`) and BM-5's construction, with a native range input for the pointer and keys. It is not glass's Slider: reka's thumb, the touch intent's 10 px wait, the floating top-layer growth and the readout are not in it. Its readings (`../shots/discrete-slider-check.json`): the console is empty in five cells. A press on the eighth stop sets 8: the fill's end travels from 108 to 168 px, passing it by 0.7 px on today's press spring (BM-3's curve does not pass), and the ground's clip runs from `inset(8px round 14px)` to `inset(0px round 22px)` in about 200 ms. Released under a resting mouse it settles at `inset(4px round 18px)`. On Tab the ring shows and the ground stands at 8 px; three arrow keys take 8 to 5. Under Reduce Motion a held slider's clip stays at rest, its margin shows as a ring of the ground's own colour, and the step's clock is 120 ms.

Changed at review (2026-12-04; `../REVIEW.md`): two frames of the ChatGPT app's slider sit under "Where it starts" and both references are named under "The one choice left"; the fill's end holds through a change of stop count (§4); a kept stop under the pointer takes the page's colour whole; a press on the theme toggle tweens every colour, where the plates and the grounds cut before; on a finger the page's buttons are 44 px tall.
