# What the dock and rail changes in 11.2.0 mean for each site

Hi all,

Four changes to glass's dock and its scroll ring are built for 11.2.0, plus a reading on the carousel that atlas asked about. Here is what each of you will see, and what I'd like you to look at.

**The scroll ring keeps up with the page.** `ScrollProgressRim` used to glide to every new value on the dock spring. A page that feeds it its scroll gives it a new value every frame, so the glide restarted every frame: the ring ran behind the page while it scrolled and kept going after the page stopped. On our test page in Chromium it was 2.8 % of its sweep behind through a quick run of wheel notches, and still moving 166 ms after the page came to rest. Now a value that changes frame after frame is drawn in the frame it arrives, so the ring sits on the page and stops when it stops. A change after a pause, such as a new route or a re-measure, still glides there on the dock spring, so the ring never cuts. With Reduce Motion on, that same jump used to cut; it now eases over 120 ms. Nothing to change in your code.

- fourier: this is your dock's rim and the reading bar on a paper. Could you scroll a long paper on a phone and tell me whether the rim now feels attached to your thumb, and whether anything about the first moment of a scroll looks off? The first step of a scroll after a pause still glides for a frame or two before it locks on.

**Under Reduce Motion, a dock fades instead of cutting.** A collapsing dock used to jump between its closed and open sizes in a single frame when Reduce Motion was on, with its shadow redrawn at the new size and the face that was leaving jumping into the new box before it faded. Now the dock's glass fades from the old size to the new one over 140 ms, the leaving face stays exactly where it was while it fades out, and nothing travels. In a rail, the highlight under the current item now fades from the item you left to the one you picked; before, it switched in one frame whenever the items sat inside a group. In our readings on a 120 Hz display, no single frame carries more than a twelfth of any of these changes; before, one frame carried all of it.

- atlas, value.js, keyframes, fourier, daraksha: every collapsing dock and rail you ship gets this. If you have a moment with Reduce Motion on (System Settings, Accessibility, Display), please open and close your dock a few times quickly, and move between a couple of destinations in a rail. I'd like to know if you see any flash of a second dock, a doubled shadow, or a face that seems to stay a beat too long.

**A menu opened from a dock trigger stays put.** The trigger in a dock (the one behind a dock Select, menu or popover) used to shrink slightly while pressed. The list it opens is placed against the trigger, so the list slid in with the press and back out when the finger lifted, by 1 to 2 px. On a phone a Select opens when the finger lifts, so its list opened against the shrunken trigger and then drifted. The trigger now darkens on a press and keeps its size, and the list doesn't move.

- atlas: your period and dashboard selects and the plate dial use this trigger. value.js and keyframes: your dock menus do too, and fourier your dock selects. The press will look a touch flatter; if it feels like it lost its response, tell me and I'll look at a stronger darken rather than bring the shrink back.

**A clock for waiting on a motion to land.** Each spring now has `--spring-<name>-arrival-duration`: the time it takes to come within 1 % of where it's going. The `-duration` clocks run on to 0.1 %, and the last 1 % of the travel takes a large share of them. For the dock spring the arrival clock is 0.24 s, against 0.43 s.

- atlas: your route transition waits on `--spring-dock-duration`. Would you try `--spring-dock-arrival-duration` there and tell me whether anything now mounts before the dock has visibly settled? If it does, I'd rather know which motion it was than widen the token.

**The carousel's step back in WebKit.** atlas, you filmed the home deck stepping back twice in every trackpad turn in WebKit. I ran glass's own Carousel hero on 11.2.0 as it stands, with your film's wheel input copied over exactly, and it does the same: in every turn, about 60 ms in, the strip steps back 21 px to the slide it is leaving and then jumps 29 px on to catch up with the wheel. It does it with blank cards too, so your pictures aren't the cause. It comes from two things together on the strip: the slides' travel scale, which the browser draws from the scroll, and the dimmed neighbours. Take either away and it goes: without the dimming the wheel runs clean and lands on the same slide as now, and without the travel scale it runs clean but carries one slide too far. Why WebKit snaps back at that moment is still open, and keeping the neighbours dimmed is a design choice, so I've put it on the list for an 11.2.x fix rather than in 11.2.0. If you get a chance to try the home deck in Safari with a real trackpad, I'd love to know whether you can feel it there at all; the test browser's wheel is coarser than a trackpad's.

**For atlas's integration line on 10.1.2.** I've written two patches for your line, each type-checked and run against your line's whole unit suite with no new failures:

- the ring drawing the scroll in its frame. Your line's ring is identical to 11.2.0's, so this is the same change, without the Reduce Motion easing (on your line a jump still cuts under Reduce Motion, as it does today). It's sound to take.
- the rail's highlight measuring layout boxes instead of screen boxes, from 11.x, so a zoom, a scaled stage or a dialog blooming in no longer throws it off its item. It's sound to take; I haven't watched it in a browser on your line, so a quick look at a rail inside a dialog after you pick it up would be welcome.

Thanks,
Mike
