# What each site sees

Hi all,

This batch is about the Blob and the canvas underneath it, which the Aurora, the Fourier field and Constellation share. It is all fixes, so it is headed for 11.2.0, and each of them also applies cleanly to 11.1 if we cut another patch there. Nothing you import is renamed or removed. Below is what changes, then a note for each site.

## Everywhere a Blob, an Aurora, a Fourier field or a Constellation runs

- **Time carries on.** A Blob, an Aurora or a Fourier field used to restart its clock about a second in every time it came back: a tab return, a scroll back into view, a play. Its time now picks up where it stopped. On the Blob, a play used to start with a visible lurch, and it no longer does.
- **Pause and play ease.** A pause used to stop the motion dead, and a play started it at full speed. On the Blob, the Aurora and the Fourier field both now ease over about 0.4 s. Three cases still stop at once, as they do today: reduced motion; a device whose frames come more than 50 ms apart (slower than 20 frames a second), where the ease would draw in visible steps and each extra frame is likely a long task; and a Constellation or anything else drawn with `useCanvas2D`, whose `render(ctx, now)` keeps getting the real time. The pace is read over the last few frames, so one late frame on a 60 or 120 Hz screen, or a 30 Hz loop's usual jitter, doesn't turn the ease off.
- **A paused canvas still answers.** Change a paused Blob's colour, or resize a paused canvas, and it now draws one frame with the change and stays paused. It used to keep the old frame. Getting that frame no longer reads layout: `resume()` used to measure the canvas, which forced a style and layout pass whenever the page had just written a style.
- **Mounted paused, then played.** A Blob mounted with `paused` never passed that pause to its canvas, so when you later played it there was nothing to lift and it stayed frozen. It now draws its first frame, holds, and plays when you play it, on WebGPU and WebGL2 alike. On WebGPU the canvas's startup check also used the same pause switch as you do, so a pause made while that check ran was cleared at its end. It now keeps its own.
- **Changes made while you were away show when you come back.** If a paused canvas changed while its tab was hidden or it was scrolled out of view, it draws that one frame when it is visible again. Coming back to a paused canvas that didn't change draws nothing.
- **After a lost GPU context**, a paused canvas used to come back blank. It now draws itself again, or on your return if the tab was hidden at the time.

## The Blob

- **The jitter.** A Blob with fission on (`surface.fissionAmp` above 0) used to jump in two places during each split: at its start, where the bead dropped inside the body for a frame, and at its end, where it snapped back along its orbit by up to 78 px. A mood change also swung every satellite around its orbit. All three are fixed, and the split now flows from where the bead is. glass's default has fission off, so only a Blob that turns it on was affected.
- **A new colour eases in, around the colour wheel.** A new colour or palette used to land in a single frame. It now eases in over about a third of a second, with no frame moving more than a fifth of the way, and it travels around the hue rather than straight across. So a blue going to an orange passes through violet and red at full strength instead of greying out in the middle. The palette's stops all turn the same way as the base colour, so even a swing of half the wheel moves the ramp as one. Colours given as tokens ease the same way when the page flips between light and dark. A paused Blob, and any Blob under reduced motion, shows the new colour at once. If the colour changes while a pause is still easing the Blob to a stop, it eases while the body moves and settles the rest once the body has stopped. One thing still lands in a single frame: a change in how many stops the palette has. That only shows where a palette goes from, say, three stops to four; color's palettes always have four.
- **A new config reaches it.** Hand the Blob a fresh `config` object and it now picks the whole thing up (size, satellites, motion), not only the colours, and the hit area follows the body. A change of size lands in a single frame for now; it gets its own tween in a later minor.
- **Fewer satellites mid-split.** Lowering the satellite count while the satellite being removed was mid-split used to stop splits for good on that Blob. They now carry on.
- **The first frame.** With the entrance armed, the first frame could show at full strength and then drop to nothing before fading in. The canvas now waits at 0 until its entrance starts.

## The Fourier field

When the pointer came in from the left, the field's drawing could stop for about a quarter of a second, and coming in from the right sped it up for a moment. The field misread the pointer catching up to where it entered as a scrub. It now starts from where the pointer comes in, and your own scrub eases in over about 150 ms.

## Moved to a later minor

Every Blob with a palette spreads its stops with a noise field, and that noise has sat a little low, so the body leaned toward the deep end of the palette and the lightest stop never showed. Centring it puts the body's hue on the colour you gave it: on a hue-150 green it moves from 142° to 147°. But it also changes how every palette Blob looks, glass's own default included, so it is not a fix. It goes to the minor that redesigns the Blob's body, where it is weighed with the rest of that work.

## For color

- **The hero's jitter** is the split fix above. Your fission at 0.8 is the only setting that reaches it. With the fix in, the hero's motion at rest is what you designed: the wobble, the drift, and the split itself, whose snap is still the sharpest moment. The fuller body and calmer motion you asked for are coming in a later minor, and there I'd love to know whether fission stays at 0.8.
- **The software tier's park.** Your hero pauses two frames after it is ready on the software tier. Where that tier draws at about 83 ms a frame, as you measured, the pause still lands at once, with no frame more than today, even if one frame along the way came quickly. Where a software tier draws faster than 20 frames a second (this machine's draws every 14 ms), the pause eases like any other: about 25 more frames over 0.4 s, one of them a long task of 57 ms here. If you'd rather it always park at once, tell me and we can talk about a way to ask for that.
- **The parked repaint.** Once you are on this release, a register change on the parked hero draws one frame on its own, with no layout read, and it does the same when the tab comes back after a change made while hidden. So `repaintParked()` and the pause/resume in `onEmergeEnd` can simply go. If you keep the pair for now it still works, and on a parked hero it costs no extra frame.
- **The hue-150 chroma check** (`webgl-blob-idle.spec.ts`). The hero's core paints the palette, not the base colour, and the palette climbs in lightness from your seed. At those lighter steps green holds more chroma than at the seed's own lightness, so the core lands above the mapped target: +0.054 today, +0.044 with the noise change in the later minor. That will not pass whatever glass does. Could the check compare against the palette's own middle stop as derived, or would you rather the body paint the seed's own lightness? The second is a design change for that minor.
- **The picker blob's hover diff** (`w12-picker-blob.spec.ts`, the fixme). The parked hero itself does not change: 0 pixels differ and nothing is drawn. What changes is the Blob's hover shadow, which lifts over 0.45 s whenever the bead has a press surface. A first shot taken inside that window differs from the next by up to 18 per channel, which fits "about half the runs". If the first shot waits for the shadow to settle, I'd expect it to read 0.
- **The WebKit jump under a drag** (`dual-webgl-atmosphere.spec.ts`). On glass's page the hero, dragged around the hue circle every frame for 3 s, never moves more than 1 px between frames in WebKit or Chromium, and with this batch about 0.6 px. Your check finds the blob by its distance from the corner's colour, and the drag recolours the ground behind the canvas, corner included. Could you have a look at whether the mask takes in ground there?
- **The Tools wordmark** at 1.55:1 in light comes from your `toolsInk` while the band is still mounting. You've said that is fixed on your side, so there's nothing for glass here.

## For atlas

Your Aurora takes the shared canvas changes: it picks up its time where it left off after a tab switch or a scroll back, it eases when paused, and it repaints after a lost GPU context even while paused. Your Constellation behind the brand is drawn with `useCanvas2D`, so its freeze on a palette change stays immediate, as today. Nothing in your code needs to change.

## For daraksha and keyframes

Your Aurora takes the same shared changes: its time carries on after a tab switch or a scroll back, a pause and a play ease, and it repaints after a lost GPU context. Its entrance stays as it is, since the Aurora's reveal is off by default. Nothing in your code needs to change.

## For Home Assistant, fourier and gaggle

None of you mount the Blob, the Aurora, the Fourier field or a Constellation, so this batch doesn't change anything you'll see.

Thanks,
Mike
