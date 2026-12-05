# BM-15: the Blob's body

| field | value |
|---|---|
| seat | B22's design seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04 from 18:21 |
| order | the owner on color.babb.dev, 2026-11-23: the hero Blob "more substantial, larger satellites, less jittery." (IN O-438 (1)); and on 2026-11-09: "satellite blobs and goo morphing needs to be more pronounced, less shaded" (value.js `HeroBlob.vue:178-181`), the order that set the hero's fission to 0.8 (`../ACCEPTANCE.md` B1 to B4) |
| target | 11.4.0, BM's parts minor; by Q-23 it is built after the owner's word. §2's fault is a fix, not this minor's (§2, "Where it goes") |
| subject | color's hero at its own values on origin/master `b447e4304`: body 0.29, orbit 0.40, four satellites of 0.15, eccentricity 0.03, fission 0.8, `morphT` 0.3, no contact shadow, a membrane at 0.7 of its reach, 0.6 of its speed and 0.7 of its warp (`HeroBlob.vue:186`, `:196`, `:203`, `:247-259`) |
| read | `BL/design/blob-1112/ROOT.md` rows 121 and 122, `row-122.patch` (sha256 `9cdbc9ee…`, as the train cites it), `LANDING.md`; the lane's films, frame by frame (`readings/film-cure-chromium-gpu.json`, `film30-base-chromium-gpu.json`); the Blob's source on release/11.2.0 at `b172fbfed` |
| mock | `mock.html` in this folder, opened in headless Chromium 149 through the guard with nothing on its console (`../shots/blob-body-check.json`) |
| not run | glass's own shader in any browser. Every figure marked *stand-in* is from the mock's engine, which transcribes glass's field arithmetic and motion and leaves out its edge noise, lighting and pointer lean. Nothing here was read on the GPU lane, in Playwright WebKit or in Safari; the build's first step is that film (§8) |

Units throughout are the config's own: the wrapper's half-width is 0.5, and color's hero is about 180 px across at 1440, so 0.01 is 1.8 px there.

## 1 The answer in four lines

1. The body stays at color's 0.29. The satellites go from 0.15 to **0.17** on an orbit of **0.365**, which draws a bead two thirds wider (0.03 to 0.05 across its radius), because the first 0.12 of a satellite's radius is never drawn (§3).
2. What is left of "jittery" after 11.2.0's cure is a third fault, not designed motion: the body's breath replays its whole elapsed phase whenever the mood changes, and a split changes the mood (§2). It is a fix.
3. Fission stays at **0.8**, the 9 November order. The split itself is redrawn so the bead tucks under the skin, parts on a neck that thins, and settles once, and at rest the body gives by 3.5 % or less where it rang (§4).
4. `row-122.patch` is taken: the body paints its whole ramp, centred on the seed's hue (§5).

## 2 A third fault: the breath's clock

Row 121 cured two faults and left the split's "snap" to this wave as the sharpest part of the designed motion: "the goo's area swings 4 to 15 % a frame for about a third of a second", with its critic's lead that the body's pulse fits it better than the reach curve. Reading the lane's own film against the source settles the lead, and it is neither.

**The cause, in three lines of the source** (release/11.2.0):

- The body's radius is `uBodyRadius + breath(uPulsePhase) * uPulseAmp` (`shaders/metaball.frag.ts:94`), and the phase is the Blob's elapsed time multiplied by the mood's rate: `timeSec * cMem.pulseFreq * params.pulseFreq * Math.PI * 2` (`composables/uploadBlobUniforms.ts:189-192`).
- So when the mood eases to a new rate, the phase moves by the *whole elapsed time* times the change of rate, inside the mood's ease. It is the fault row 121 cured on the orbit's angle, on the breath's clock.
- A split's kick is delivered as a click, `deps.satellites.onPinch((impulse) => deps.pointer.click(impulse))` (`composables/blobSimulation.ts:109`), a click sets the mood to excited for 0.9 s (`:280-283`; `useBlobMood.ts:140-142`), and excited runs the breath at 1.5 where sleepy runs it at 0.285 (`constants.ts:71-75`, `paramsFor`).

At 22.3 s that is `22.3 × 0.3 × (1.5 − 0.285)` = 8.1 turns of the breath inside the mood's 600 ms ease, at an amplitude the kick has just raised, and 8.6 more unwound over the 2.5 s the mood takes to relax.

**The film agrees** (`tools/film.py`, on the cure film: color's hero at rest, Chromium on the GPU lane, 3,602 frames at 8.3 ms; `tools/film-reading-cure.txt`):

| Reading | Value |
|---|---|
| Frames whose area changes by more than 2 % | 31, all between 22.339 and 22.873 s: the 0.53 s after the kick |
| The largest | 9.25 % in one 8.3 ms frame, at 22.430 s |
| The body's median radius in that window | 51.5 to 68.1 px, around a rest of 52 to 57 |
| Its turning points of 0.6 px or more | 14 in 0.62 s, 22.6 a second; 8.1 turns predicts about 16 |
| As the mood relaxes, 22.92 to 24.5 s | 7.0 a second; 8.6 turns over 2.5 s predicts 6.9 |
| The same measure elsewhere in the film | 0.7 to 3.2 a second |

**It is not only the split.** The same line runs on every change of mood: the pointer entering the Blob (curious), every click, and the first frame of every slowing pointer over it, which also kicks through `pointer.click` (`blobSimulation.ts:271-277`). And it grows with the Blob's age, since the phase that replays is the whole time it has run: at five minutes a hover replays about 49 turns of the breath in 0.8 s, faster than the screen can draw, so the body's edge shimmers by a few pixels. On color the hero is hovered, scrubbed and saved all day, so this is likely most of what "jittery" was. The lane's film was at rest for 30 s and its centroid measure cannot see a body that swells evenly, which is why it read clean.

**The cure** is one accumulator: the phase adds each frame's own step, `phase += dt × rate`, as row 121 made the orbit's angle carry on from where it is. In the mock's stand-in, over ten simulated minutes at rest on one seed, today's engine at color's values has 1,220 frames whose area changes by more than 2 % and the design has none (its largest is 1.4 %); `tools/measure-600s.json`. *Stand-in.*

**Where it goes.** It changes no default and no public name, and it removes a motion that changes in one frame, so by the patch rule it is a fix: the Blob lane's, for the next 11.2.x, with the film above as its red witness. It is not held for this minor or for the owner's word. This seat writes no patch.

## 3 The body and the satellites

**What is drawn today.** The shader pushes a satellite's distance out by `(1 − opacity) × 0.3` of the *canvas* (`metaball.frag.ts:150`), an orbiting satellite's opacity is 0.75, and the canvas is 1.6 wrappers wide, so in the config's units a satellite is drawn **0.12 smaller than its radius**. color's note takes that cut as 0.075 (`HeroBlob.vue:224-225`, `:241-242`), the canvas's figure read as the wrapper's. So:

| | config radius | drawn radius | at a 180 px footprint |
|---|---|---|---|
| color before 23 November | 0.12 | 0.00 | no bead of its own, only a bulge where it meets the body |
| color today | 0.15 | 0.03 | a bead 11 px across |
| what color's note expects of 0.15 | | 0.075 | 27 px across |
| the design | 0.17 | 0.05 | 18 px across |

The film bears the 0.03 out: the beads that stand out from its body span two rays of four degrees in 1,316 frames and three in 481, a median 12.9 px across at their distance, where a 27 px bead would span four or five (`tools/film-reading-cure.txt`). So "larger satellites" has so far been answered with a bead a ninth of the body's radius.

**What the box allows.** The goo is cut at the wrapper's box (0.5 on either axis), and a satellite's centre wanders well past its orbit (the orbit times 0.85 to 1.05, a wobble, and a drift of up to 0.08). So a wider bead needs a tighter orbit, and a tighter orbit puts the bead on a neck more of the time:

| | body | orbit | satellites | drawn bead | goo past the box | a bead standing free |
|---|---|---|---|---|---|---|
| color today | 0.29 | 0.40 | 4 × 0.15 | 0.03 | 1.9 % of frames | 29 % of frames |
| the design | 0.29 | 0.365 | 4 × 0.17 | 0.05 | under 0.1 % | 15 % |

*Stand-in*, three seeds of five minutes each (`tools/seeds-300s.json`). The lane's 30 s film has no frame past the box at color's values, so today's 1.9 % is the stand-in's long run, not a filmed fact. The body is color's own 0.29: 1.74 times the area of glass's default 0.22, and 15 % over the 0.27 he saw on 23 November. One step wider (0.175 on 0.36) cuts at the box about as often as today's does; larger than that needs a smaller body or a larger footprint, and the footprint is color's (`--blob-fp`).

The satellites spend more of their time joined to the body by a neck, and less as loose dots. That is the 9 November order's "goo morphing … more pronounced" as well as the 23 November "larger satellites": a bead on a neck is the goo.

At this geometry the worst-case orbit no longer leaves a gap the band must stretch over, so glass's bridge-widening (`uploadBlobUniforms.ts:249-262`, up to 1.25 at color's values) falls to 1 by its own arithmetic. No line of it changes.

## 4 The split, and fission at 0.8

**Fission stays at 0.8.** The 9 November order set it there so "the resting colony splits on most merge windows", and nothing in the 23 November note is about how often: the film's splits are one every 23 to 35 s. What read as jitter at a split was its two faults (11.2.0) and the breath's clock (§2). So the design keeps the cadence and spends its changes on making each split larger, slower at its ends, and free of the shudder. The owner is asked (§7).

**The split at color's values, as it is.** Three things, each read from the source:

- The beat's reach runs between two constants, 0.18 and 0.40 (`constants.ts:214-217`), tuned for a 0.22 body and a 0.30 orbit. At color's values the first is deep inside the 0.29 body and the second is the orbit itself.
- The bead is scaled to 0.78 as it gathers, which with the 0.12 cut draws it at nothing (`0.15 × 0.78 − 0.12` is under zero).
- The neck never thins. The engine marks the splitting satellite so that its bridge alone can drop (`types.ts:39-44`, `useBlobSatellites.ts:390`), and nothing reads the mark: the shader joins every satellite with one band (`metaball.frag.ts:151`, `uSmoothK`), and the uploader sets that one band from the widened worst case (`uploadBlobUniforms.ts:262`).

So today's split is a bead that vanishes into the body, reappears where it was on the same thick neck, and returns while the body shudders. That is not the split the 9 November order asked to see more of.

**The split as designed.** Starting constants for the build, from the field's arithmetic and the stand-in; the film in §8 confirms or amends each.

| Part | Today | The design |
|---|---|---|
| Where the bead gathers | 0.18, a constant | the body's radius less the drawn bead (0.24): tucked under the skin, still a bulge |
| How far it reaches | 0.40, a constant | the body, the drawn bead and 1.6 bands (0.42): a neck's length clear of the skin, with its far edge at 0.487, inside the box |
| Its size through the beat | down to 0.78 | down to 0.93, so the drawn bead never falls under three quarters of itself |
| The neck | every satellite's band alike | the splitting bead's own band eases to half across the snap and back over the beat's last fifth, so the neck thins, parts and re-forms; the mark the engine already writes gets its reader |
| The curve (`easing.ts`, `fissionSnap`) | the gather ends moving and the snap starts at full speed: the speed steps about twentyfold in one frame; it passes its apex by 12 % and rings back | every leg leaves rest at no speed and stops: a gather that dips and returns, a smoothstep out, one pass of the apex by 4 %, one settle. Overshoot is the Blob's by ruling (`restraint.md`, Motion), and 4 % is glass's one overshooting row |
| The kick to the body | `0.18 + 0.22 × amp`, capped at 0.4: at rest the body's radius can move by up to 0.08 on a 0.29 body | `0.02 + 0.03 × amp`, capped at 0.05: at rest 0.01 at most, 3.5 % of the body, P0a's figure for a morph that grows; 0.016 at the cap |
| What the kick reaches | the pulse spring and, as a click, the mood | the pulse spring only. A split is the colony's own motion, not a person's hand, and it should not excite the colony |

In the stand-in the design's bead stands free for half a second or more in 27 of 34 splits, about 2.4 s each, and no split moves more than 2.4 % of the goo's area in a frame; today's does in 15 of 37, most for a few frames. In the seven that do not part, a neighbour's neck holds the bead, and it stretches out and returns. A rule that a split waits until no neighbour stands within a sixth of a turn raises that to 33 of 38; it is one more rule in the engine, and it is left out unless the film shows the unparted splits read badly. *Stand-in.*

**The membrane.** color's calmer skin (0.7 of the reach, 0.6 of the speed, 0.7 of the warp, `HeroBlob.vue:203`) is the hero's, and moves into the preset as values: `noiseAmp` 0.0266, `noiseSpeed` 0.048, `warpAmp` 0.245. glass's defaults do not move, so the hero is not calmed twice through color's clone.

## 5 The colour: `row-122.patch`

Taken, as a new default for every palette Blob in this minor.

The body's colour is the palette's ramp sampled by a three-octave noise whose octaves sum to 0.7982 at glass's gain of 0.42. So today the ramp is painted from 0 to 0.80 around 0.40: its lightest fifth is never reached and the middle of the body sits below the ramp's middle, 8° off the seed at hue 150 (row 122's reading: 141.7° against 150°). The patch divides the noise by its span, derived from `FBM_GAIN` in both shader legs, so the ramp a site wrote is the ramp that is painted: the core's hue comes to 147.4° at hue 150 and 326.5° at hue 328.

Why take it: a palette is the site's statement of the body's colour, and a fifth of it is dead today. A body that paints its whole ramp also has more depth across it, which is "more substantial" by paint, with no shading added (the 9 November "less shaded" stands; `morphT` is untouched).

Row 122 left this design one question, whether the body should paint the seed's own lightness (added at review, where the design had answered it only by taking the patch). It does not: the ramp is the site's, and color's hero ramp climbs 0.18 in lightness from the seed, so the core paints lighter than the seed before the patch and after it (L 0.766, then 0.784, against the seed's 0.65). The patch brings the hue onto the seed and leaves the lightness to the ramp. A body at the seed's own lightness is a different ramp, and that is color's to write; the owner's note says the body will still read lighter than his swatch.

What it costs: every palette Blob's look changes, glass's cream default included, which is why it is a minor's. color's chroma check fails before and after, because it compares the body with the seed at the seed's own lightness while the ramp climbs from there; value.js's note asks it to compare with the painted ramp's middle stop instead.

## 6 Where the values live, reduced motion, what is kept

**`BLOB_HERO`** (`src/components/blob/presets.ts`) becomes the hero the owner has ruled on, so the next site that mounts a hero gets it, and color can mount the preset and delete its overlay:

| atom | today's preset | the design |
|---|---|---|
| `geometry` | body 0.22 (inherited), orbit 0.30, 4 × 0.10, eccentricity 0.04 | body **0.29**, orbit **0.365**, 4 × **0.17**, eccentricity **0.03** |
| `membrane` | `smoothK` 0.06, the rest inherited | `smoothK` **0.05**, `noiseAmp` **0.0266**, `noiseSpeed` **0.048**, `warpAmp` **0.245** |
| `surface.fissionAmp` | 0 (inherited) | **0.8** |
| `surface.shadow`, `morphT` | on, 1 (inherited) | **off**, **0.3**: color's painted body from the 9 November order. value.js wrote these two; its note asks it to confirm them as the preset's |
| `color.lightnessFloor` | 0.15 | 0.15 |

`BLOB_CONFIG_DEFAULTS` does not change: no second site asks for a fuller default body, and its fission stays 0. The split (§4) is the engine's: `constants.ts`, `easing.ts`, `useBlobSatellites.ts`, and one band per satellite in the two shader legs and their uploads. It reaches only a Blob whose fission is above 0, which today is color's alone.

**Reduced motion.** Unchanged: the Blob's idle motion is ambient identity and stops (`blobSimulation.ts:253`, tempo 0), so it stands as a still of this geometry and paints this ramp. A colour change under Reduce Motion is B11's row, not this one.

**Keeps:** the body at color's 0.29; four satellites; fission at 0.8 and its cadence; the painted, unshaded body; the Blob's licence to overshoot and to split; `BLOB_CONFIG_DEFAULTS`; every public name.

**Changes:** `BLOB_HERO`'s values (a changed default look for anything that mounts it, which today is glass's demo only); the split's reach, size, neck, curve and kick, for a Blob with fission on; the palette noise's span, for every palette Blob.

## 7 The one question for the owner

Whether the hero keeps splitting about as often as it does now, every half minute or so at rest, as his 9 November note set it. Default: yes, 0.8 stays, with each split redrawn as above.

## 8 For the build

1. **Film first**, on the GPU lane with the renderer recorded, and in Playwright WebKit: color's values and the design's, at rest for 60 s, through a hover, a click and a forced split, with the Blob 20 s and 5 min old. Read: frames whose area changes by more than 2 % (today 31 at one split; the design none); the body's median radius turning no more than 4 times a second outside a person's own click (today 22.6); a split's bead standing free for a second or more in most splits; goo past the wrapper's box in no more frames than at color's values today; the drawn bead's radius (0.05 of the wrapper, by the rays). The design's §3 and §4 figures are confirmed or amended there, and an amended figure goes back to the owner only if it changes what he was shown.
2. **Then the values:** `presets.ts`; the split's constants, curve and per-satellite band; `row-122.patch` as it stands.
3. **Proof**, BM-15's list: the hero at its own values and at the design's, light and dark, 390 and 1440; `BLOB_HERO` on glass's demo; reduced motion still; G-2 and G-5.
4. **value.js's note:** mount `BLOB_HERO` in place of the overlay (`HeroBlob.vue:186-259`), or set the overlay to these values; the 0.12 cut, against its note's 0.075; its chroma check's target; `shadow` and `morphT` confirmed as the preset's.

Bytes: a few constants, two short functions and one uniform array of four; priced at the build.

## 9 What the mock is and is not

Two live panes on one clock and one seed: color's hero on 11.2.0's engine, and the design. "Split now" asks both for a beat, and takes a bead with room round it so the neck shown is its own; the pointer over either pane, or a press, changes the mood on both, which is where today's shudder shows; "Page open five minutes" starts both at that age. Below, the body four ways at one footprint, and the ramp's painted span before and after row 122. Its engine is in the page (`<script id="engine">`), and three scripts step the same code with no browser: `tools/measure.mjs` (ten minutes on one seed), `tools/seeds.mjs` (three seeds) and `tools/stills.mjs` (`../shots/blob-body-standin-stills.png`, the four bodies at four moments; `../shots/blob-body-standin-split.png`, nine moments of one split, today's above the design's).

It is a stand-in: flat paint, no edge noise, no lighting, no pointer lean, a noise of its own with the shader's span. It overstates today's shudder against the film (in the stand-in a frame can move tens of per cent of the area; the film's largest is 9.25 % at 120 Hz), so its figures compare its two panes with each other and are never the shipped Blob's.

Changed at review (2026-12-04; `../REVIEW.md`): a new seed eases the palette in over 200 ms on the panes, the four stills and the two ramp bars, as glass's Blob eases its own palette, where the page swapped it in one frame; "Page open five minutes" restarts the panes behind a 150 ms fade; each swatch takes a finger's reach; a press on the theme toggle tweens every colour. The engine script is untouched, so `tools/measure.mjs`, `tools/seeds.mjs` and `tools/stills.mjs` read what they read before.
