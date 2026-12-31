# Grounds: the study

The constellation and grid paper as they stand on 2026-12-30. Base: `release/11.5.0` at `4da7093f5`, in `trees/t`. File and line numbers are that commit's. What was read in a browser is under "How it was read".

## What it says

1. **The home page's field is glass's still one, on real places.** The owner's picture 070811 shows `StillConstellation`, drawn from 293 school units by atlas. It is an SVG with `pointer-events: none` and no listener (`StillConstellation.vue:6-8`, `:63`). A sweep of the pointer changed 0 pixels, light and dark (`gates/faults.json`).
2. **The heaps are the places themselves.** 65 of the 293 stand within 7 px of another, and the nearest pair is at one point. Glass caps the links a place keeps (`stillField.ts:71`) and never thins the places.
3. **The live field is uneven too, for a different reason.** It drops its nodes at random (`constellationField.ts:60-61`). Its evenness ratio is 1.07, where random is 1.0 and a Poisson-disc fill reads 1.83 (`gates/stats.log`).
4. **The live field's answer to a pointer makes a heap.** Held still for 40 s, the pointer had 21 of 64 nodes within 90 px of it. Behind a page the nodes near it had moved a median 0.1 px after half a second and 77 px after five. The order says "felt and never frantic"; this is first unfelt, then a knot.
5. **Glass has no grid ground.** It has a class, `.paper-grid`, that puts four still gradients on one element (`styles/paper.css:208-240`). Four sites use a ruled ground, and three of them wrote their own.
6. **Cost does not decide between the ways to draw them.** In Chromium a warped grid redrawn every frame took about 0.1 ms of the page's thread on a canvas or in WebGL, and 0.5 to 0.8 ms as an SVG path. What decides on an iPhone is Low Power Mode, which holds script-drawn frames to 30 a second, and a busy page. Motion on `transform` and `opacity` is the only kind Safari runs apart from the page.

## The faults, reproduced

| The owner's words | Picture | What is there |
|---|---|---|
| "too clustered" | `shots/fault-1-heaps-close.png`: his picture left, the witness right, the same places and links. Whole: `shots/fault-1-heaps-dark.png`, `-light.png` | 65 of 293 places within 7 px of another; evenness 0.66, more clustered than chance (1.0); 39 of 100 equal boxes of the field are empty (`gates/stats.log`) |
| "not interactive with your cursor" | the same | 0 pixels changed |
| "looks awful" | the same | One dot size and one ink. Nothing is nearer or farther. Heaped dots add up to a brighter spot, so the eye goes to the heaps |
| the live field, clustered | `shots/live-1440.png` | 64 nodes at 1440 by 900: median nearest pair 11.8 px over 200 seeds |
| the live field, under a still pointer | `shots/fault-2-heap-under-pointer.png`: on its own left, behind a page right | as in point 4 |
| the live field on a phone | `shots/fault-3-phone.png` | Still 64 nodes, so four times as dense as at 1440. The link's length shrinks with the width (`useConstellation.ts:445`, `constellationField.ts:287`): 26 of 64 nodes have no link |
| "our grid-paper (needs to be animated and more well defined)" | `shots/fault-4-grids.png`: glass's class, keyframes.js's, atlas's card grid, light and dark | see "Grid paper" |

**His dots are more than twice the size atlas asks for.** Atlas sets 3.5 px (`Atmosphere.css`, `stroke-width: 3.5px`). In his picture they are about 16 device px across at 2x, so 8 px (`shots/fault-1-heaps-close.png`, left). The field is drawn at 2.3 to 2.4 times its own units there, and 3.5 times that is 8. So the browser scaled the dot with the field, which `vector-effect: non-scaling-stroke` (`StillConstellation.vue:81`) is there to prevent. Chromium held it: 3.0 to 4.0 px at 1x, 2x and 3x, standing still and in drifting layers held on one frame. The cross at the left of the tab in his picture 072648 points to Safari; WebKit has not been read, so that is a guess. It matters twice: large dots make the heaps heavier, and a dot whose size hangs on `vector-effect` may be wrong on an iPhone. A dot drawn as a filled shape in the field's own units, or on a canvas, does not depend on it.

## What glass has

### The live constellation (`src/components/constellation`, 2,022 lines without its README)

- **Seeding.** `seedField` takes x and y at random. No spacing, and no node is moved when it lands on another. Nodes then drift in straight lines and bounce (`constellationField.ts:139-155`), so an even start would not last: evenness has to be held by the motion as well.
- **Density.** `count` is a number of nodes, 64 by default and 256 at most (`useConstellation.ts:121`, `constants.ts:97`). Nothing relates it to the area: 1.94 nodes to a 100 px square on a phone, 0.17 at 2560 by 1440.
- **Depth.** Each node is given a depth (`constellationField.ts:69`), and only a parallax reads it. The parallax is fixed at 0 with no prop to raise it (`useConstellation.ts:127`, `constants.ts:118`). Size and ink do not follow depth.
- **Colour.** Node inks are `hsl(36 8% 46%)` and `hsl(36 8% 60%)` in light, `hsl(42 9% 72%)` and `hsl(42 8% 56%)` in dark (`styles/tokens/color-radius.css:272-276`, `dark-arm.css:244-246`). At 8 to 9 % saturation they read as grey. The nodes take full opacity and ignore `--constellation-alpha` (`constellationRender.ts:94`); only links are dimmed by it (`:61`).
- **Themes.** The colours are read again when the `class` on `<html>` changes (`useConstellation.ts:433`). Atlas's White theme is `data-theme="white"` on the same class as Paper, so a change between the two is not heard.
- **The pointer, on its own element.** Near nodes turn toward it (`constellationField.ts:157-198`) and keep their speed, so they arrive and stay. The pointer also gets links to every node in reach (`:325-353`).
- **The pointer, behind a page.** `backgroundInteractive` reads one passive listener on the window (`useRoutePointer.ts:136`). It works with `pointer-events: none`, and it makes its own listener when no parent did (`:89-91`). The heaviness comes from its numbers: a pull of 5,200 over 480 px at half strength, eased in with a 600 ms half-life (`useConstellation.ts:70-77`, `:171`). It is chosen once, when the part is made (`Constellation.vue:70-77`), so changing the prop later does nothing.
- **A finger.** The window listener hears `pointermove` alone. A tap without movement is not heard. When Safari takes the finger for a scroll it sends `pointercancel`, which this listener does not hear either. In Chromium's touch emulation the pull was 0.03 of 1 while the finger moved and 0.00 three seconds after it lifted.
- **Life at rest.** Speed is 0.16 px a frame, fixed (`useConstellation.ts:126`), and not scaled by time: at 120 frames a second it drifts twice as fast as at 60, and at 30 half as fast (`constellationField.ts:139`).
- **Parking.** It stops off screen and in a hidden tab, through `createCanvasLifecycle`: still when 4,000 px below the screen (`gates/faults.json`). Under Reduce Motion it stood still with all 64 nodes drawn. Both are kept.
- **Work it does each frame.** One `stroke()` for each link (`constellationRender.ts:76-79`); one `getComputedStyle` for a number that rarely changes (`useConstellation.ts:449`); and, behind a page, one `getBoundingClientRect` (`:538`), which makes the browser finish any layout the page has waiting.

### The still constellation (`StillConstellation.vue`, `stillField.ts`)

It takes a site's points in the unit square, joins near ones, and paints four SVG paths. It thins nothing, has no size for its dots (2.5 px, `StillConstellation.vue:79`; atlas reaches in with `:deep` to set 3.5), no depth, no motion and no pointer.

### Grid paper

- `.paper-grid`: 1 px lines each 16 px at 8 % of the page's ink, heavier ones each 64 px at 12.8 % (`styles/paper.css:208-240`, `tokens/scale-paper.css:155-166`). Every fourth line is the major one.
- `--grid-pitch`, `--grid-major`, `--grid-line`, `--grid-line-major`: a second set, 16 px and 80 px, 3 % and 11 % (`scale-paper.css:135-138`). Their comment names `.grid-bg` in `story-hero.css` as the reader. No rule of that name is left, and only `--grid-pitch` is read (`rg -n 'grid-(line|major|pitch)' src demo`). The two sets disagree on where the major line falls, the fourth or the fifth.
- The class uses the element's own `background-image`, so it cannot fade in, be drawn in, or move without repainting the element.
- `background-blend-mode: multiply` and `screen` (`paper.css:239`, `:243`) mix the four gradients with each other and the element's own colour. On a ground with no colour of its own they do not touch the page.
- Reduce Transparency removes it (`:252-255`). No Safari on iOS has that query (table below), so on an iPhone it never happens.

### Their names, side by side

| | Aurora | FourierField | Constellation | StillConstellation | `.paper-grid` |
|---|---|---|---|---|---|
| Strength | `opacityCeiling` | none | `opacityCeiling` | the host's `color` | `--paper-grid-opacity` |
| Answers the hand | `config.interactivity` | `interactive` | `pointerReactive`, `backgroundInteractive`, `gravityWell`, `warpOnClick` | no | no |
| Reads the pointer behind a page | no: a site calls `setCursor` | no | yes | no | no |
| Held still | `renderMode="css"` | `freeze` | `freeze` | always | always |
| Repeatable | in `config` | `seed` | `seed` | its points | - |
| `pause()`, `resume()` | yes | yes | yes | - | - |
| Says what drew it | `rendererStatus` | `rendererStatus` | `rendererStatus` | - | - |

`opacityCeiling`, `seed`, `freeze`, `pause()`, `resume()` and `rendererStatus` are already shared by two or three of them. The pointer is where the names part.

## What the sites do

Read with `git show` and `git grep` at each repo's newest local ref; nothing was fetched.

| Site, ref | Glass | What it does |
|---|---|---|
| atlas `u/r13-card-atlas` 172a6528, `Atmosphere.vue` | 11.4.1 | The home page. Deals the places into three `StillConstellation`s, each on its own slow loop of 16 px and half a degree, over a 140 s sweep. 3.5 px dots at 22 % ink in light and 26 % in dark, links at 7 and 8 %. No points under 768 px |
| the same, `StoryGround.vue` | 11.4.1 | A card's ground: aurora, still constellation (at most 160 points, two links each, below the title), or its own 24 px grid at 5 % with no major lines. sci-report keeps the constellation off every map, because its points read as data (`u-st-sci-b.spec.ts:173`) |
| fourier-analysis `f62g` b712caa | 11.4.1 | `.paper-grid` fixed behind the whole app (`App.vue:193`), and twice more on sticky bars so the lines run through (`FourierMorphDemo.vue:21`, `PaperTocBar.vue:92`) |
| keyframes.js `kf62g` f95c7f39 | 11.4.1 | Its own `.grid-background`: 16 and 80 px, 3 and 11 %, the ink a token a skin can set (`design-idioms.css:314-334`) |
| speedtest `glass-10.1` 4af04ba0 | 11.0.1 | Its own SVG tile, 32 px, 5 and 12 % (`design/index.css:178-215`), and `.paper-grid` on one card |
| daraksha `reader-1230` a0ef8cf | 11.1.4 | Took `.paper-grid` off its root on the owner's word: "the current grid background is too much--our first pass, subtle grid/dots, was perfect" (`src/styles.css:228-233`) |
| slides `npig` 3cec2cb | 10.1.4 | A parked deck on the engine's functions: `seedField`, `readPalette`, `kVisOf`, `warpStep`, `warpTo`, `BASE_WIDTH`. It works out its own count from the area, because glass does not |
| value.js, gaggle, muster | 11.4.1, 11.3.1, 3.1 | Aurora alone |

**What follows.** The functions slides imports are public and stay through 11.x and later minors. Sticky bars need a grid that lines up with the page's, so a site must be able to read the step, the origin and any drift. Atlas's points must be thinned by glass, not dropped by the site, and must keep their places.

## What the owner has ruled on these before

From `~/.dev-logs/feedback-canon/CANON.md`, newest last.

- 2026-06-10, over the constellation: a line of text "is not quite readable with the constellation" (C-45).
- 2026-06-11: "tone down the magnetism of the other points to the cursor, more subtle" (C-56).
- 2026-06-12: "EVERY core page should have an interesting background ... with subtlety and within our idioms, paper grid, too" (C-20).
- 2026-06-18: "Our new grid background is a blurry mess ... It's a SIMPLE grid--like in keyframes.js" and "the grid should be consistent and larger" (C-21).
- 2026-06-30: "the constellation dots--ALL of them--track the cursor and shift around" (C-56).
- 2026-11-17 and 12-04, in atlas's code (`Atmosphere.vue`): "too small and frozen"; "confined to the viz area".
- 2026-12-30: the order. It asks for an answer to the cursor again, so the answer must be local: near nodes only, home again after.

C-56's own summary has "gridlines perturbed like an affine transform", which is a precedent for a grid that bends under the hand. `restraint.md` allows idle motion for ambient identity, names the aurora, the gamut and the blob, and stops it under Reduce Motion. The order adds the grid and the constellation to that list, and the precept should say so. It also bars "cursor light": a pool of light that follows the pointer is out; inking the lines or links near it is a change of state.

## Words over them

The contrast a word keeps where it crosses each ink, on glass's own paper (`node tools/ink.mjs`, `gates/ink.json`). Quiet ink is `--muted-foreground`. Below 4.5 is in bold.

| Under the word | Light: ink | Light: quiet | Dark: ink | Dark: quiet |
|---|---|---|---|---|
| the paper alone | 16.8 | 5.2 | 15.9 | 7.7 |
| the live field's node | **4.0** | **1.2** | **1.6** | **1.3** |
| its fainter node | 6.3 | **2.0** | **2.5** | **1.2** |
| its link at half reach | 12.9 | **4.0** | 12.3 | 6.0 |
| atlas's node | 10.5 | **3.3** | 8.0 | **3.9** |
| three of atlas's nodes in a heap | 4.6 | **1.4** | **2.7** | **1.3** |
| atlas's strongest link | 14.8 | 4.6 | 14.2 | 6.9 |
| `.paper-grid`, fine line | 14.3 | **4.4** | 13.8 | 6.7 |
| `.paper-grid`, major line | 10.9 | **3.4** | 9.9 | 4.8 |
| `--grid-line`, 3 % | 15.8 | 4.9 | 15.3 | 7.4 |
| `--grid-line-major`, 11 % | 13.4 | **4.2** | 12.9 | 6.3 |
| atlas's card grid, 5 % | 15.1 | 4.7 | 14.7 | 7.1 |

**The room there is.** Quiet words in light have 5.2 to start with, so nothing that lies under them may stand more than 1.15 to 1 against the paper; in dark, 1.7 to 1. A major line that is seen, and any node worth seeing, is past the light limit. So the inks alone cannot do it: the field has to keep its nodes from behind words, or drop its strength there, or the words need a plate. A 1 px line crossing a letter hurts less than a dot under one, but the brief asks for 4.5 to 1 and the table is what is measured.

## iOS 27 and the web's best

- **Motion.** "Add motion purposefully, supporting the experience without overshadowing it." "Aim for brevity and precision in feedback animations." For large moving grounds: raise their translucency or lower their contrast, and avoid showing something that swings at about 0.2 Hz for long, "because people can be very sensitive to this frequency". That last part is written for visionOS; a slow drift should still keep far from a five-second swing. [Apple, Human Interface Guidelines, Motion, last change September 9, 2025](https://developer.apple.com/design/human-interface-guidelines/motion), read today.
- **Reduce Motion.** Cut "automatic and repetitive animations"; track the hand directly; turn moves into fades. [Apple, Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), read today.
- **Glass over a ground.** iOS 27's glass spreads a busy ground more before showing it, and its default is more tinted than iOS 26's. [YugaTech](https://www.yugatech.com/news/ios-27-fixes-liquid-glass-and-brings-design-refinements/), [MacStories' review, page 2](https://www.macstories.net/stories/ios-and-ipados-27-review/2/), 2026. So a fine grid under a dock loses its lines there. That suits it.
- **Apple's own ruled grounds are quiet and optional.** Freeform has "a grid of gray dots" that a button shows or hides, and items can hold to it. [iPad User Guide](https://support.apple.com/guide/ipad/change-freeform-settings-ipadcb84e16e/ipados). Notes offers three line spacings and three grid sizes, set for a note or for all. [iDownloadBlog, April 17, 2018](https://www.idownloadblog.com/2018/04/17/how-to-customize-notes-iphone-line-grid/). No source was found for an iOS 27 wallpaper that answers a finger.
- **An even field.** Bridson's method fills a box with points no nearer than a set distance, in time proportional to their number. [SIGGRAPH 2007](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf). Yuksel's sample elimination does the reverse: it takes points you have and removes the most crowded until an even set of the size you want is left. [Eurographics 2015](https://www.cemyuksel.com/research/sampleelimination/sampleelimination.pdf). The first suits a field glass seeds; the second suits atlas's places, since every point left is still a true place. Red Blob Games compares the ways and names a jittered grid as the quick one, with some clumps. [2018, last change April 2025](https://www.redblobgames.com/x/1830-jittered-grid/). Mike Bostock shows them drawn. [June 26, 2014](https://bost.ocks.org/mike/algorithms/).
- **A linked field.** particles.js set the pattern this one follows, and already ties the count to the area (`density.value_area`) and links the pointer to near nodes (`grab`). [README, v2.0.0](https://github.com/VincentGarreau/particles.js). Its defaults are the look to stay away from: 80 particles at speed 12.
- **A grid that bends.** Michael Hoffman's warping grid: a mass at each crossing, springs between, a weak spring home, the edge pinned, and curves drawn between masses. [Envato Tuts+, August 26, 2013](https://gamedevelopment.tutsplus.com/tutorials/make-a-neon-vector-shooter-in-xna-the-warping-grid--gamedev-9904). For one pointer a direct formula (a push that fades to nothing at a radius) needs no springs between masses; the pointer's own easing gives the weight. The bench draws that.
- Searches for how Linear, Stripe and Vercel draw theirs gave no first-hand source, so none is cited.

**Pausing.** WCAG 2.2.2 (level A) asks for a way to pause, stop or hide anything that moves on its own for more than five seconds beside other content. [W3C, updated November 16, 2026](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide). Reduce Motion is a system setting, and whether it is enough is argued. Glass has `pause()` on each part and `useRoutePointer({ paused })`, and no control that a page can show. Aurora has the same gap.

## The web's facilities

First Safari on iOS is from MDN's compatibility data 8.1.14 (2026-12-17). Releases are from Apple's notes: [27, September 14, 2026](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes), [27.3, December 14, 2026](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes).

| Facility | First Safari on iOS | Good for | Limit |
|---|---|---|---|
| CSS gradients | 7 | a still grid, with the first paint | lines cannot bend |
| `translate`, moved by an animation | 14.5 | a slow drift | From 27.3 time-based `transform` and `opacity` run apart from the page, as scroll-driven ones have since 26.4; before that a busy page can hold them up |
| Moving `background-position` | all | nothing here | repaints each frame |
| `mask-image` | 15.4 | drawing the grid in; stronger lines near the hand | repaints each frame while it moves |
| `@property` | 16.4 | easing a mask's centre | the same repaint |
| SVG path, `vector-effect` | 5 | sharp still lines of any length | `d` is not animatable from CSS on iOS; a script rewrites and repaints it. 27 changed how `vector-effect` is applied (103573160) |
| Canvas 2D | all | both grounds, moving | runs with the page's scripts |
| `OffscreenCanvas` in a worker | 16.4 | the same, off the page's thread | colours and pointer have to be sent to it |
| WebGL 2 | 15 | a grid with a wave, at any size | another GPU context on a page that has an aurora; first paint waits for it |
| WebGPU | 26 | nothing these need | leaves out iOS 18 |
| `content-visibility: auto` and its event | 18 | parking off screen (glass uses it, with an `IntersectionObserver` under it) | - |
| `animation-timeline: scroll()` | 26 | a slight lag behind the scroll | travel, so off under Reduce Motion (`motion-canon.md`, P6) |
| `linear()` easing | 17.2 | a spring's shape in CSS | - |
| `light-dark()` | 17.5 | theme inks | not for a canvas to read raw |
| CSS `paint()` | none | - | not in Safari |
| `prefers-reduced-transparency` | none | - | not in Safari |
| `prefers-contrast` | 14.5 | fainter or no ground | - |

**Frames on an iPhone.** Safari holds `requestAnimationFrame` near 60 a second by default. [WebKit bug 173434](https://bugs.webkit.org/show_bug.cgi?id=173434). In Low Power Mode it is held to 30, on purpose. [Bug 168837](https://bugs.webkit.org/show_bug.cgi?id=168837), fixed 2017. So a field moved by script cannot give 60 there, and any motion must be scaled by time.

## What each costs

The witness draws one warped grid of 24 px cells by each facility, with a page of text scrolling over it (`app/arms.ts`, `tools/bench.mjs`). Milliseconds a frame, over a page with no ground. "Page" is the page's own thread; "GPU side" is the time the browser's GPU thread spends handing work over, not the time the chip spends drawing. Chromium's GPU lane on this Mac, 120 frames a second, no late frame in any row (`gates/bench-chromium.json`).

| Drawn by | Page, 390 by 844 at 3x | GPU side | Page, 1440 by 900 at 2x | GPU side |
|---|---|---|---|---|
| CSS, still | 0.0 | 0.0 | 0.0 | 0.0 |
| CSS, drifting on `transform` | 0.1 | 0.0 | 0.1 | 0.0 |
| CSS, moving `background-position` | 0.1 | 0.6 | 0.1 | 0.5 |
| CSS, stronger lines through a mask at the hand | 0.9 | 0.8 | 0.9 | 0.8 |
| SVG path, wave at the hand | 0.5 | 0.5 | 0.8 | 0.6 |
| Canvas 2D, the same wave | 0.1 | 0.2 | 0.2 | 0.3 |
| The same, in a worker | 0.0 | 0.2 | 0.0 | 0.3 |
| WebGL 2, the same wave | 0.0 | 0.3 | 0.1 | 0.3 |
| today's constellation behind the page, 64 nodes | 0.2 | 0.3 | 0.2 | 0.3 |
| the same, 160 | 0.2 | 0.3 | 0.3 | 0.5 |
| the same, 256 | 0.3 | 0.5 | 0.6 | 0.9 |
| atlas's three drifting still fields | 0.1 | 0.0 | 0.1 | 0.1 |

A 320 by 56 px dock with a 20 px blur added 0.2 to 0.3 ms on the GPU side, over a still ground or a moving one (`&dock=1` rows).

**WebKit and the simulator: not read.** The run was queued at 10:15 and had not started by 12:13, when it was taken out of the line, with about 30 others waiting and two starting an hour (`~/.claude/guard/log/guarded.log`). It is ready to run: `guarded --exclusive webkit --timeout 12 -- tools/webkit.sh` reads the dots and the bench in Playwright's WebKit, then the bench and two pictures in Safari on the simulator.

The table ranks the ways in Chromium on a Mac. It holds no iPhone's number.

## What the design has to settle

1. **One even spacing for all sizes.** A distance in px rather than a count, so a phone and a wide screen look the same. `count` stays and wins when given (a minor removes nothing). The link's reach should follow the spacing, not the width: today it leaves 26 of 64 nodes unlinked on a phone and 3 at 2560.
2. **Given points, thinned to that spacing**, each kept point a true place, and the choice stable as the window grows, so places join and leave by fading. **Thinning cannot fill the field.** Removing the closest pairs until none stand within 72 px leaves 102 of the 293 and an evenness of 1.32, but 44 of 100 boxes are still empty, because the state does not fill its rectangle. Either the open parts stay open, as a map's would, or glass adds quieter points of its own there, which are then no school's place. That is atlas's choice and the owner's; the first keeps every point true.
3. **A home for each node.** Drift around it and return to it. That keeps the field even for as long as it runs, gives the lean somewhere to settle, and makes the held pointer safe. It replaces the straight-line drift and bounce, which is a change of behaviour with no change of name.
4. **An answer within 100 ms and a few px,** near the hand only: lean, ink and link, eased back over about a second. `pointerdown`, `pointerup` and `pointercancel` have to be heard for a finger.
5. **Depth from `z`,** which each node has: size, ink and drift. Fewer, larger, fainter ones far; small sharp ones near, or the reverse; two or three layers at most.
6. **Inks that leave words readable.** The table above: 1.15 to 1 in light. Either nodes keep clear of words, or the ground fades there, or the words have a plate. Atlas already does the first on cards (`StoryCard.vue:81-83`).
7. **Warm inks by theme,** with more colour than 8 %, read again when `data-theme` changes too, nodes dimmed by the same strength as links.
8. **A still picture first.** The same points, drawn before any script by SVG or gradients, so the live field fades in over itself with no flash. The still picture is also what Reduce Motion, print and a page without scripts get. This is Aurora's scheme (`Aurora.vue:28-33`).
9. **Grid paper as a part,** with step, major-every, line weight, strength and a warm paper of its own, on whole device pixels (C-21: "blurry mess"). One rhythm in place of the two token sets: the fifth line, as keyframes.js has it, or the fourth, as fourier has it now. `.paper-grid` stays as it paints.
10. **Life in the grid.** Drift on `transform` alone is almost free and needs no script. Its pace in Low Power Mode has to be read on a phone. A wave under the hand needs a canvas or WebGL. The two can be one part: the still CSS grid at rest, and the canvas awake only while a hand is near.
11. **Data over it.** `APPLE.md` in atlas's order keeps grid paper off a figure's plate (line 267), and the plate stays solid. Then the ground needs no fade under data; it stops at the plate's edge.
12. **One name for the pointer** across Aurora, both grounds and FourierField, added beside today's names, with Aurora able to read the page's own pointer.
13. **A pause control** a page can show (WCAG 2.2.2), and one for all grounds on it.

## Where it would land

- **11.5.0**: faults with no new name. Even seeding and a hold on the heap under the pointer; drift by time; `data-theme` heard; the pointer behind a page heard at once; `pointercancel` and `pointerup`; one `stroke()` for each weight of link; no layout read each frame.
- **A later minor**: points for the live field, thinning, spacing, depth, grid paper as a part, the shared pointer name, the pause control.
- **12.0.0** (`5d01bf65a`): the constellation's API is nearly the same. `WARP_RESPONSE` and `WARP_ZETA` are gone from the barrel, `field.warpCfg` is `{ spring }` where it was `{ response, zeta }`, and the two `--constellation-warp-*` tokens are gone (`git diff 4da7093f5 5d01bf65a -- src/components/constellation`). Component styles sit in `components.glass`, so a new sheet has to use that layer there. `.paper-grid` paints the same. 12.0.0 is where the four pointer props could fold into one.

## Atlas's shared language

`owner-1230/LANGUAGE.md` did not exist when this was written. What atlas has said so far agrees with the list above: few links, a quiet ink, warm in Paper and Dark, true places thinned to an even spread (`RULING.md`, "From atlas's session"). `GLASS-STOCK.md:89` adds that the paper moved off peach on November 30 for "a bit less pink". A warm paper for the grid should keep to that hue, 64.

## How it was read

- `node tools/build.mjs` builds `app/` over `trees/t`. The page's points are atlas's digest at `u/o95-r13-warm-sci`, kept in `trees/`, which is not committed.
- `node tools/stats.mjs` runs glass's own `seedField`, `stepField` and `stillEdges`: `gates/stats.log`.
- `node tools/shoot.mjs`: the pictures and `gates/faults.json`. `node tools/ink.mjs`: `gates/ink.json`. `node tools/bench.mjs chromium`: the costs. `tools/webkit.sh` has not run. The dot sizes in Chromium were read by an earlier form of `ink.mjs`; `tools/dots.mjs` now does that reading, and has not run.
- Every browser ran through `guarded`, Chromium's headless shell on the GPU, one a run.
- The witness sets glass's own light and dark paper, not atlas's, so its dark is blacker than the owner's picture.
