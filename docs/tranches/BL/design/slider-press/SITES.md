# The held slider's press sign: notes for the sites whose sliders change

Round 3. One note per site, to send as written. Each was read against the site's origin/master on 2026-12-04:
- value.js `b447e4304`;
- keyframes.js `fae4b7c4`;
- daraksha `2ae018b`;
- atlas (sci-report) `bbcbd503`;
- fourier-analysis `8fa4188`, pinned at glass-ui 11.1.0, so its sliders change when it updates.

What changes on every site: while a slider is held, its fill and its thumb each take a plate of the page's text colour at 12 %, laid over their own paint (a `::before` on each), on the press clock both ways, or at once under reduced motion.
- A thumb coloured with `--slider-thumb-bg` takes the plate in proportion to its colour's opacity.
- Glass's own thumb takes none; it is the text colour already.
- Neither part's own background changes, at rest or held: a thumb's computed `background-color` and `background-image` read what they read on 11.2.0-rc.3.
- A press of any button but the main one no longer holds a slider. A context menu ends a hold unless the page cancels it.
- A host's range colour change at rest eases on the fast clock as before.

What each site sees, and which of its specs read the change (readings in ROOT):

| site | sliders | held | its specs |
| --- | --- | --- | --- |
| value.js | the scalar sliders paint the thumb with the fill's colour (`demo/styles/foundation.css:495-507`); the channel sliders are spectrums | fill and thumb take the plate together, painted seam 0 on every frame; the spectrums are unchanged | `e2e/smoke/slider-thumb-fill.spec.ts` reads the thumb's colour against the fill's at rest: unchanged |
| keyframes.js | fill and thumb in the progress violet (`demo/styles/style.css:253-255`) | the same, seam 0 | `test/e2e/slider-thumb.spec.mjs:84` (each thumb's `background-image` is `none`, its colour the range colour) holds, in both engines, light and dark |
| fourier-analysis | the timeline (`web/src/components/shared/FourierTimeline.vue:292-293`) and the animation strength (`web/src/components/visualization/AnimationControls.vue:674-675`), amber thumb on amber fill; the parameter rows (`web/src/components/ui/SliderControl.vue:272`), thumb from the row's hue, else glass's fill ink | amber, and a row with a hue: seam 0. A row with no hue in light: glass's warm capsule, opaque, seam 0. In dark, glass's fill ink is translucent: the thumb takes a share of the plate and shows the fill's plate through it, so it steps a little less than the fill (Chromium 30.6 against 32.3; WebKit 29.4 against 31.8), and its seam to the fill, 59.5 at rest (the base's own), reads 57.2 to 57.8 held | `web/e2e/o41-shell-rows.spec.ts:34` (audit 14: the row thumb's image `none`, its colour the fill's) holds, in both engines, light and dark |
| daraksha | the dock's scrub sliders: gold fill, knob the paper's ground by day and the gilt's light at night (`src/gilt/gilt.css:58-65`) | the gold takes the plate; the knob takes it over its own colour (light: greys a touch; dark: lifts barely) | `e2e/name.spec.ts` reads at rest: unchanged |
| atlas | the dashboards' filter sliders, glass's own fill and thumb | the warm fill takes the plate; the thumb is unchanged | none read a hold |

Gaggle and the Home Assistant config set no slider paint.

## value.js

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows that it's held. While the main mouse button holds it, or once a finger starts to slide it, the fill takes a light wash of the text colour, the way a pressed button does. It eases in and out on the press spring, and lands at once under reduced motion. Its shape doesn't change.

Your scalar sliders paint the thumb with the fill's own colour, so the fill's rounded end is the handle. The thumb takes the same wash at the same moment, so the end stays one with the fill on every frame of a drag: still capped and invisible, a shade deeper in light and a shade lighter in dark while it's held. The thumb's own colour isn't touched, at rest or held, and the channel sliders are unchanged. So your thumb-and-fill smoke test and the contrast census read as before.

Could you drag a slider in the extract and generate panes and tell me whether the wash reads right to you?

Thanks,
Mike

## keyframes.js

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows that it's held. While the main mouse button holds it, or once a finger starts to slide it, the fill takes a light wash of the text colour, the way a pressed button does. It eases in and out on the press spring, or lands at once under reduced motion. Its shape doesn't change, and a disabled slider shows nothing.

Your sliders paint the fill and the thumb in the progress violet. The thumb takes the same wash at the same moment, so the handle stays the fill's end while you drag. The wash is laid over the thumb, not painted into it, so the thumb's background reads exactly as before. I ran your thumb spec's own checks (no image on any thumb, and the thumb in the range colour) against the new build in Chromium and WebKit, light and dark, and both hold. Would you check the transport scrub and the spring panel while you drag them?

Thanks,
Mike

## daraksha

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows that it's held. While one of the scrub sliders in the name and portraits docks is held (with the main mouse button from the press, with a finger once it starts to slide), its gold fill and its knob each take a light wash of the text colour, the way a pressed button does. By day the deep gold deepens and the paper knob greys a touch. At night the gold lifts a little toward the light ink, and the light knob barely changes. Both ease back when it's let go, on the press spring, or at once under reduced motion. The bar keeps its shape, and once it's let go it is the same gold as before, so a written name still ends on a full gold bar.

Nothing to change on your side. If you'd rather the knob stayed as it is while held, tell me and we'll talk it through.

Thanks,
Mike

## atlas

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows that it's held. On the dashboards' filter sliders, while a range is held (with the main mouse button from the press, with a finger once it starts to slide, either end alike), the warm fill takes a light wash of the text colour and eases back when it's let go. It eases in and out on the press spring, and lands at once under reduced motion. The fill keeps its shape, with its end at the thumb, and the thumb is unchanged. Nothing shows on a disabled slider, after a swipe that scrolls the page, after a tap, or after a right-click.

Nothing to change on your side.

Thanks,
Mike

## fourier-analysis

Hi,

A heads-up for when you move past glass-ui 11.1.0: a held slider now shows that it's held, in its colour rather than its shape. While the main mouse button holds it, or once a finger starts to slide it, the fill takes a light wash of the text colour, the way a pressed button does, and eases back when it's let go, on the press spring, or at once under reduced motion. The held fill no longer stretches or squashes.

The timeline, the animation strength slider and the parameter rows paint the thumb with the fill's colour. On the amber sliders, and on a row with a hue, the thumb takes the same wash at the same moment, so the handle stays the fill's end while you drag. A row with no hue takes glass's own fill colour, which in dark is see-through: there the handle lets the fill's wash show through and takes a share of its own, so it changes slightly less than the fill, and the lighter disc it shows at rest stays about as it is.

The wash sits over the thumb rather than in its background, so your row spec's checks (no image in the thumb, and the thumb in the fill's colour) hold as they are. I ran them against the new build in Chromium and WebKit, light and dark.

Thanks,
Mike
