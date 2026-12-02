# The slider tint tween (atlas's G-RC1-7), for 11.2.0-rc.3

The owner's law: nothing changes instantly. Atlas's quiet range (`RangeFacet.vue`) sets `--slider-range-bg` to 24 % ink at a bound and full ink once narrowed, and the fill changed colour in one frame.

**Root.** The slider bridges `--slider-range-bg` onto the liquid fill's `--liquid-fill-tint` knob, and the fill paints `color-mix()` over the knob. The knob is unregistered, so a change to it has no interpolation, and the fill transitions only `box-shadow`: a `transition: background` would ease the grasp register's 0 ms shed (the two-clock defect, `liquid-fill.css`). The slider's own unlayered transition lists, at rest and under the hand, replace the fill's list, so a fix in the fill alone never runs on the slider.

**Cure** (`G-RC1-7.patch`, sha256 3252ce2a, 3 files, against release/11.2.0 at 2ffa97b9e):
- `src/styles/glass/liquid-fill.css`: a registered `<color>`, `--liquid-fill-paint` (not inherited, initial transparent), set on the fill from the knob with its fallback, and the mix reads it. The fill's list adds it on the fast clock. The knob stays unregistered, so an ancestor's value and the fallback still reach it, as `--control-surface-fill` does for the control surfaces.
- `src/components/slider/styles.css`: the rest list and the held list add `--liquid-fill-paint` on the fast clock (a range that leaves its bound under the hand changes ink). Reduced motion keeps the slider's zero clock, as its sheet rules.
- `tests/components/liquid-fill.tint-tween.browser.test.ts`: the source CSS in Chromium, the range colour changed, the fill's computed colour read each frame.

**Readings** (Chromium 149, `npm run test:browser` config):

| cell | rc.2's source | cure |
| --- | --- | --- |
| a range colour change passes through colours between its ends | RED: 0 between | GREEN |
| the same under the hand (`data-held`) | RED: 0 between | GREEN |
| settles on the new colour | GREEN | GREEN |
| the slider size-token browser test | GREEN | GREEN |

A first run read RED on both trees for the page's own fault: it left the motion tokens the slider's lists read undefined, so each list was void at computed time (`transition: all`, 0 s). The page now defines them. Playwright WebKit 26.5, by a one-off probe of the same page on the cure (`guarded --exclusive webkit`): the rest list computes with `--liquid-fill-paint 0.4s linear` in it, and over 30 frames (20 to 503 ms) the fill paints 24 distinct colours, settling on the new one. The release tree is left clean; the patch lands with rc.3.
