# The held slider's press sign: notes for the sites whose sliders change

Round 2. One note per site, to send as written. Each was read against the site's origin/master on 2026-12-04: value.js `b447e4304`, keyframes.js `fae4b7c4`, daraksha `2ae018b`, atlas (sci-report) `bbcbd503`, fourier-analysis `8fa4188` (pinned at glass-ui 11.1.0, so its sliders change when it updates).

What changes on every site: while a slider is held, its fill takes one step toward the page's text colour (`--fill-selected` of `--foreground`), on the press clock both ways, or at once under reduced motion. A thumb a site paints (`--slider-thumb-bg`) takes the same step over its own colour, so one painted in the fill's colour stays one with the fill (round 1 left it a step lighter than the held fill). Glass's own thumb, the text colour, takes none and does not change. A press of any button but the main one no longer holds a slider, and a context menu ends a hold.

No site needs a change. No site test reads the fill or the thumb during a hold: value.js's `e2e/smoke/slider-thumb-fill.spec.ts` and contrast census, keyframes.js's `test/e2e/slider-thumb.spec.mjs`, daraksha's `e2e/name.spec.ts`, and fourier-analysis's `timeline-scrub.spec.ts` and `od19-p2-sliders-caret.spec.ts` read them at rest.

## value.js

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows the hand in its colour. While the main mouse button holds it, or once a finger starts to slide it, the fill takes one small step toward the text colour, and steps back when it's let go, on the press spring both ways, or at once under reduced motion. Its shape doesn't change.

Your scalar sliders paint the thumb with the fill's own colour, so the fill's rounded end is the handle. The thumb takes the same step on the same clock, so the end stays one with the fill while you drag: still capped and invisible, a little deeper in light and a little lighter in dark while it's held. Nothing changes at rest, so your thumb-and-fill smoke test and the contrast census read as before.

Could you drag a slider in the extract and generate panes and tell me whether the step reads right to you?

Thanks,
Mike

## keyframes.js

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows the hand in its colour. While the main mouse button holds it, or once a finger starts to slide it, the fill takes one small step toward the text colour, and steps back when it's let go, on the press spring both ways, or at once under reduced motion. Its shape doesn't change, and a disabled slider shows nothing.

Your sliders paint the fill and the thumb in the progress violet, and the thumb takes the same step on the same clock, so the handle stays the fill's end while you drag. Would you check the transport scrub and the spring panel while you drag them? Your thumb spec reads at rest, so it should hold as it is.

Thanks,
Mike

## daraksha

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows the hand in its colour. While one of the scrub sliders in the name and portraits docks is held (with the main mouse button from the press, with a finger once it starts to slide), its gold fill and its knob each take one small step toward the text colour: in light the deep gold deepens and the paper knob greys a touch, and in dark the gold and its light knob lift a little toward the light ink. Both step back when it's let go, on the press spring, or at once under reduced motion. The bar keeps its shape, and once it's let go it is the same gold as before, so a written name still ends on a full gold bar.

Nothing to change on your side. If you'd rather the knob stayed as it is while held, tell me and we'll talk it through.

Thanks,
Mike

## atlas

Hi,

A heads-up on glass-ui 11.2.0-rc.4: a held slider now shows the hand in its colour. On the dashboards' filter sliders, while a range is held (with the main mouse button from the press, with a finger once it starts to slide, either end alike), the warm fill takes one small step toward the text colour and steps back when it's let go. It eases in and out on the press spring, and changes at once under reduced motion. The fill keeps its shape, with its end at the thumb, and the thumb is unchanged. Nothing shows on a disabled slider, after a swipe that scrolls the page, after a tap, or after a right-click.

Nothing to change on your side.

Thanks,
Mike

## fourier-analysis

Hi,

A heads-up for when you move past glass-ui 11.1.0: a held slider now shows the hand in its colour. While the main mouse button holds it, or once a finger starts to slide it, the fill takes one small step toward the text colour and steps back when it's let go, on the press spring, or at once under reduced motion. The held fill no longer stretches or squashes.

The timeline, the animation scrub and the parameter rows paint the thumb with the fill's colour, and the thumb takes the same step on the same clock, so the handle stays the fill's end while you drag. Your scrub and caret specs read at rest.

Thanks,
Mike
