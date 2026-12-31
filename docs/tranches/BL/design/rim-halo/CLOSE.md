# How these two rows close (2026-12-31 14:23, the orchestrator)

Two rounds are done. Both rows go to the small release after 11.5.0, in its joining lane, where one build and one critic finish them.

## Row 1, the floating sheet: rows/1-halo.patch with one more rule

A flush sheet with detents and a site's own corners on all four still draws a square frost past the two corners at the window's edge (559 to 579 px outside the plate; 773 to 794 without the patch). Drop the surplus length when the sheet has its own corners, as the critic says: `[data-flush]:not([data-corners])`. Read again: the critic's 'detents flush, all corners 36' on four sides and a phone, and a flush sheet with no corners of its own, which must not change by a pixel.

## Row 2, the scroll line: rows/2-rim.patch is dropped

It is 587 changed lines, and each round found new places where the line's ends leave the host: a dock that changes size, a screen at 125 %, corners that differ. The line as it is drawn today, the host's own border under a clip, has none of these faults. Only its step under a wheel was wrong.

So keep today's drawing, and ease that step with what the component has: `glide()` in `ScrollProgressRim.vue` already runs a jump through `--_scroll-progress-rim-lag`, and glides add up. A wheel notch is drawn in one frame because a change within two frames of the reader's wheel counts as a scroll. Give a change made by a wheel a short glide, about 130 ms, when it isn't a stream; a finger's stream and a trackpad's stay drawn in their own frames. No new element, no new prop, no round ends, no `scroller`.

Done when: the largest frame of one notch is at most about a third of it, in Chromium and in WebKit; six quick notches never move the line backwards; a finger's stream is as it is today; nothing runs at rest; Reduce Motion doesn't glide; and at rest every pixel is as in 11.5.0. The change should be under 40 lines with its test. If it can't be, the line stays as it is.
