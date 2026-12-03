# Sliders: what changes for your site

Hi all,

The Slider is getting a set of fixes in the next 11.1 patch and in 11.2.0, plus one new default in 11.2.0. None of them adds or renames a prop, and `loupe` still works as it does today. Below is what changes, then a short note for each site with what I'd like you to check.

## What changes, on both lines

- **A swipe that lands on a slider scrolls the page.** A vertical swipe on a horizontal slider now scrolls the page and leaves the value where it was. A slide starts once your finger has moved about 10 px further along the track than across it, and it starts from where you touched, so the thumb doesn't jump. The slider sets `touch-action: pan-y` (`pan-x` when it's vertical). A mouse press works as before.
- **A tap sets the value once and commits it once.** In Safari a tap used to set the value and never send `valueCommit`. Now it does, once, in every browser.
- **The touch floor no longer takes your width.** On a touch screen, the slider's minimum now applies to its height (its width when vertical) and leaves its length to you. Before, a slider with `min-w-40` in a row could shrink to 92 px on a phone. It now stays 160 px.
- **A selected chip keeps its size.** Its fill and border show the selection. A full-width chip in a scroller no longer grows past its box and nudges the scroller sideways.
- **The thumb is in place on its first frame,** with no hop at 0 or 100.
- **The fill keeps its shape under your finger.** It doesn't stretch, squash or overshoot any more, so its end stays at the thumb the whole time you hold it.
- **A disabled slider ignores a press entirely.** Nothing holds, changes or animates. A held fill also no longer frosts and thins under the finger.

## New in 11.2.0 only

- **A slider on a touch screen is 44 px tall** (it was 24).
- **Each end of a two-value range has its own 44 px target,** so a finger takes the end it lands on. Nothing paints there, and the slider adds no width to your page.
- **`--slider-touch-target` is the knob,** and it's now 2.75rem.

## Your site

**atlas.** The 44 px range ends are the ones you asked for, and they arrive with 11.2.0. Could you try the enrollment range and the two band ranges at 390 once you're on it? I'm most interested in two ends that sit close together. Where they're within 44 px of each other, the second end's target is on top, so a press between them takes the upper end. Tell me if that feels wrong in use. Your filters' `min-w-*` also hold on a phone now, on both lines.

**value.js.** Your touch-intent install says it goes when glass ships the lock, and this is that release.
- **Please delete it** for glass sliders when you take the next 11.1 patch: `demo/shared/touch-intent/controls.ts` and `controls.css`. Keep the gradient rail's. Until it's gone, both gates run: yours replays the press at 6 px, then mine waits for another 10 px along, so a slide starts late.
- **The picker's channel sliders.** A touch that starts on a thumb now waits for its direction like any other touch, so a vertical move from the handle scrolls the page. If the picker should keep the page still there, set `touch-action: none` on `.channel-slider`. A vertical move on it will then do nothing rather than scroll.
- **Your needle `::after` on the thumb is untouched.** The new end targets are only on two-value ranges under a coarse pointer.
- **In 11.2.0, the `--slider-touch-target: 2.75rem` in `foundation.css` matches the default,** so it can go then. The picker's 2.875rem stays yours.

**keyframes.** The scrub's `--slider-touch-target: 2.75rem` matches the 11.2.0 default, so you can drop it when you move to 11.2.0. Your 44 px band test passes either way. A touch drag on the scrub now starts after 10 px along the track instead of at the touch. Could you give the timeline a few drags on a phone and tell me if that start reads as a lag?

**daraksha.**
- **The fold spec still slides.** In the dock, a touch drag on the slider starts after 10 px along the run. The fold spec's drag moves 5 % of the width per step.
- **Please rerun the plate-height check after 11.2.0.** The slider in the dock is 44 px tall on a phone there, the same as its seat, and the check is 44 + 12 + 2.5.
- **The plate's veil is unchanged.** The dock plate's `--glass-veil-rung` reads as before. Only the slider's fill stopped reading it.

**fourier.** At rest nothing moves. A held measurement of the fill now equals its resting one, because the fill no longer scales. The thumb is placed by its inline offset rather than by reka's transform. None of your specs reads the thumb's transform, but anything new that does will find `none`.

**Home Assistant.** If the rails build on the 11.1 Slider, the touch, the floor, the tap and the disabled changes come with the next 11.1 patch. The 44 px height comes with 11.2.0 only.

Thanks,
Mike
