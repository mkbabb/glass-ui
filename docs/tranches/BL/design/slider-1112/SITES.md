# Sliders: what changes for your site

Hi all,

The Slider is getting a set of fixes in 11.2.0, plus one new default there. Four of the fixes are already on the 11.2.0 branch: the width floor, the chip, the thumb's first frame and the fill's shape. The touch change, the disabled press and the tap's hover look follow, in 11.2.0 if they're ready in time and in the patch after it if not. I'll tell you which on the day. The fixes may also reach the 11.1 line in a patch. None of this adds or renames a prop. Below is what changes, then a short note for each site with what I'd like you to check.

## What changes, on both lines

- **A swipe that lands on a slider scrolls the page.** A vertical swipe on a horizontal slider now scrolls the page and leaves the value where it was. A slide starts once your finger has moved about 10 px further along the track than across it. If you took the thumb, it keeps the spot you took it by and glides the last few pixels to your finger over a fifth of a second, rather than jumping there. If you let go during that glide, the value is the one the thumb shows. The slider sets `touch-action: pan-y` (`pan-x` when it's vertical). A mouse press works as before, and so does a press your own script dispatches: the slider takes it at once.
- **With `loupe` on, the loupe opens when a touch slide starts.** A finger resting on the slider doesn't open it until it slides; a mouse press opens it at once, as today.
- **A finger resting on a slider in a dock keeps the dock open,** as a mouse press there does, and so do two fingers resting together: the dock stays open until the last of them lifts. A third touch counts on its own, so a palm the screen reads as three or more contacts can set the value as one of them lifts and let the dock fold while the rest still rest, as it can today. The held look (`data-held` on the slider) comes when the slide starts, so a swipe across the dock doesn't flash it.
- **When a touch on a slider turns into a scroll, your page still hears it end.** If you listen for `pointerup` or `pointercancel` on the window, you get the browser's `pointercancel` once the scroll takes over, or the `pointerup` of a press that wandered. Today the same touch never scrolls, and you get a `pointerup`.
- **A second finger leaves the slider alone.** If a second finger lands while the first is still resting on the slider, the slider treats the pair as a page gesture: neither finger changes the value, and lifting them doesn't count as a tap. If you're already sliding when another finger or a palm touches it, your slide carries on, and the other touch is ignored.
- **A tap sets the value once and commits it once.** In Safari a tap used to set the value and never send `valueCommit`. Now it does, once, in every browser. The mouse events after a tap are the ones you get today.
- **A tap ends cleanly even when your wrapper holds the pointer.** If an element around the slider calls `setPointerCapture` as the finger lands, the browser sends the release to that element, not to the slider. The slider still ends the tap at that release: `valueCommit`, then `release`, and from then on the thumb follows your model again.
- **A tap's press reaches your page as the finger lifts.** The slider holds a touch press until it knows which way the finger is going, then hands itself a copy of the press: for a tap at the lift, for a slide once it starts. A `pointerdown` listener on the page, in the usual bubble phase, sees only that copy, which isn't `isTrusted`. A listener in the capture phase on the slider or anywhere above it also sees the browser's own press as the finger lands, so it runs twice for each tap or slide.
- **A tap no longer leaves the slider looking pointed at.** On a phone or tablet the fill keeps its resting strength after a tap, instead of staying at its hover strength until you tap somewhere else. A laptop with both a touch screen and a trackpad may still show it after a tap.
- **A short drag that wanders does nothing.** If your finger moves about 10 px but never clearly along the track or across it, letting go leaves the value as it was.
- **The touch floor no longer takes your width.** On a touch screen, the slider's minimum now applies to its height (its width when vertical) and leaves its length to you. Before, a slider with `min-w-40` in a row could shrink to 92 px on a phone. It now stays 160 px.
- **A selected chip keeps its size.** It no longer grows or pops when you pick it; its fill and border show the selection. A full-width chip in a scroller no longer grows past its box and nudges the scroller sideways.
- **The thumb is in place on its first frame,** with no hop at 0 or 100.
- **The fill keeps its shape under your finger.** It doesn't stretch, squash or swing past the thumb any more, while you hold it or after you let go, so its end stays at the thumb the whole time.
- **A disabled slider ignores a press entirely.** Nothing holds, changes or animates. A held fill also no longer frosts and thins under the finger.

## New in 11.2.0 only

- **A slider on a touch screen is 44 px tall** (it was 24).
- **Each end of a two-value range is a target of its own,** as tall as the slider. It reaches out from its thumb toward its own end of the track, and a press between the two ends goes to whichever is nearer. So a finger takes the end it lands on, and where two ends sit close together, each thumb is still its own: a press on the lower thumb takes the lower end. Nothing paints there, and the slider adds no width to your page.
- **`--slider-touch-target` is the knob,** and it's now 2.75rem.

## Your site

**atlas.** The touch targets for range ends are the ones you asked for, and they arrive with 11.2.0. Could you try the enrollment range and the two band ranges at 390 once you're on it? I'm most interested in two ends that sit close together. Each end's own target reaches outward, toward its end of the track, so a press on either thumb takes that thumb. A press in the gap between them takes the nearer end and moves it to your finger, rather than picking it up where it sits. Tell me if that feels wrong in use. Your filters' `min-w-*` also hold on a phone now.

**value.js.** Your touch-intent lock says it goes when glass ships one, and the touch change is that one. I checked both installs and the smoke test against your master as it stands today.
- **Please remove both installs for glass sliders in the bump that brings the touch change,** so every slider on the site waits for its direction by one rule:
  - the app root's: drop the glass sliders from `TOUCH_INTENT_CONTROLS` in `demo/shared/touch-intent/controls.ts`, and their rule from `controls.css`. Keep the gradient rail's.
  - the picker's channel sliders: the `attachTouchIntent` call on each wrapper in `useSliderTouchIntent.ts`. The capture recovery beside it is separate, so keep it if you still want it.
- **Until they're gone, nothing changes for you.** Your lock holds the browser's press and hands the slider one of its own, and the slider takes a press from script at once. So your lock decides, exactly as today: a slide starts at your 6 px, and a tap sets the value where the finger landed.
- **Once they're gone,** a slide starts when the finger is about 10 px further along the track than across it, from where it landed, and a tap sets the value once when you lift. Your channel sliders keep their own `touch-action: pan-y`, so a vertical move still scrolls the page there.
- **One smoke test goes red with 11.2.0,** whichever release brings the touch change, because the fill's shape fix is already on the branch. `--slider-range-origin` is gone from the slider's stylesheet, since the fill no longer scales from an origin. The "slider seam" check in `e2e/smoke/a11y-select-title.spec.ts` (lines 536 to 542) asserts the stylesheet still declares it. Please drop that assertion when you take 11.2.0.
- **Your needle `::after` on the thumb is untouched.** The new end targets are only on two-value ranges under a coarse pointer.
- **In 11.2.0, the `--slider-touch-target: 2.75rem` in `foundation.css` matches the default,** so it can go then. The picker's 2.875rem stays yours.

**keyframes.** The scrub's `--slider-touch-target: 2.75rem` matches the 11.2.0 default, so you can drop it when you move to 11.2.0. Your 44 px band test passes either way. With the touch change, a touch drag on the scrub starts after about 10 px along the track instead of at the touch, and the thumb then glides to your finger over a fifth of a second. Could you give the timeline a few drags on a phone and tell me if that start reads as a lag?
- **Your scrubs' wrappers are covered.** `TransportScrub` and `PlaybackRibbon` take the pointer on their wrapper as the finger lands, so a tap's release goes to the wrapper. I built a page that binds a scrub the same way, alone and in an open dock, with the model on a playback clock: each tap sets the playhead once, sends one `grab` and one `release`, and the thumb goes straight back to following playback. The next tap and the next drag work as before. Could you also tap the scrub a few times on a phone, in the dock and in the ribbon, and check that the thumb keeps up with playback afterwards?

**daraksha.**
- **Your two dock scrubs still hear every press end.** They take the press with `@pointerdown.capture="grab"` and wait for `pointerup` or `pointercancel` on the window. After a scroll that starts on a scrub, the browser's `pointercancel` arrives; after a tap or a slide, the `pointerup`. So the write-in's clock picks up again and the site dock lets go as soon as the finger is done.
- **`grab` runs twice for each tap or slide,** once as the finger lands and again for the slider's own copy of the press. I read both through and each takes it in stride: `useHeldPress` keeps a single hold, the name page's `hold(true)` sets the same flag again, and the portraits stage's `grab()` finds the figure already stopped. A scroll that starts on a scrub runs it once, and its cancel ends it.
- **When it suits you, the slider's own `grab` and `release` events can take over from the capture listener.** They fire once each, when a slide or a tap starts and when it ends, and not at all for a scroll. Your NameDock header already plans that move; with the touch change it's a tidy one, though nothing breaks if it waits.
- **The fold spec still slides.** With the touch change, a touch drag on the slider in the dock starts after about 10 px along the run. The fold spec's drag moves 5 % of the width per step.
- **Please rerun the plate-height check after 11.2.0.** The slider in the dock is 44 px tall on a phone there, the same as its seat, and the check is 44 + 12 + 2.5.
- **The plate's veil is unchanged.** The dock plate's `--glass-veil-rung` reads as before. Only the slider's fill stopped reading it.

**fourier.** At rest nothing moves. A held measurement of the fill now equals its resting one, because the fill no longer scales. The thumb is placed by its inline offset rather than by reka's transform. None of your specs reads the thumb's transform, but anything new that does will find `none`.

**Home Assistant.** The touch, the floor, the tap and the disabled changes come with 11.2.0 or the patch after it, and may reach the 11.1 line first. Either way your rails get them without a change on your side. On a wall tablet, two touches on a rail at once leave it where it is: a palm the screen reads as one or two contacts won't move it, and neither will a finger that lands beside it, until the palm lifts and you touch again. If the rail sits in a dock, that palm keeps the dock open until it lifts, as a single finger does. A palm read as three or more contacts behaves as it does today: one of its contacts can set the value as it lifts. A slide you've already started keeps going if a palm or another finger lands. A tap no longer leaves a rail at its hover strength. The 44 px height comes with 11.2.0 only.

Thanks,
Mike
