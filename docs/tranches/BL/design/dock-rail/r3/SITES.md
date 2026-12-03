# What the dock and rail changes in 11.2.0 mean for each site

Hi all,

Four changes to glass's dock, its scroll ring and the dock's menus are built for 11.2.0, and I checked one thing atlas asked about the carousel. Here is what each of you will see, and where I'd like your eyes.

**The scroll ring keeps up with the page.** `ScrollProgressRim` used to glide to every new value on the dock spring. A page that feeds it its scroll gives it a new value every frame, so the glide restarted every frame, and the ring ran behind the page and kept going after it stopped. On test pages 3000 to 9000 px tall, twelve quick wheel notches left it 3 to 13 % of its sweep behind and still moving 170 to 250 ms after the page stopped; a flick written frame by frame left it 31 to 38 % behind. Now the ring sorts what it is given:

- a scroll is drawn in the frame it arrives: anything that follows a wheel turn or a finger on the page within 100 ms, anything within 2 % of the sweep, and a step no more than four times the last one it drew in the last 100 ms;
- anything else is a jump, such as a new route or a re-measure, and glides there on the dock spring;
- a change that lands while a glide runs joins it, so the ring never cuts.

On the same pages the ring is now on the page through the notches and the flick, and stops when the page stops, in both test browsers (Chromium and WebKit). With Reduce Motion on, a jump used to cut; it now eases over 120 ms. Nothing to change in your code.

There are two cases the sorting reads the wrong way. A page dragged by its scrollbar very fast, or moved by Page Down or End with smooth scrolling off, takes big steps with no wheel or finger, so the ring glides behind it instead of drawing it. And a page that jumps while your finger is still turning the wheel is drawn in one frame.

- fourier: this is your dock's rim and the reading bar on a paper. Could you scroll a long paper on a phone and tell me whether the rim feels attached to your thumb? And if you have a page that resets its scroll on a route change, does the rim glide to the new place without a jump?
- atlas: your ring is the rail's beat progress, where a short beat takes a big share of the sweep. That was the case that went wrong in my first try at this; it reads clean now on a 3000 px page, but I'd love a scroll through a short beat on a desk.

**Under Reduce Motion, a dock fades instead of cutting.** A collapsing dock used to jump between its closed and open sizes in one frame with Reduce Motion on. Now it lands in its new size at once and fades over 140 ms:

- where the closed and open shapes overlap, the glass holds at full strength and its tint eases across, so nothing behind it shows through;
- outside the overlap, the old shape's glass fades out and the new one's fades in;
- the leaving face, the seats that stay on both faces (`#persistent`, `#persistent-end`), and anything you've placed in the dock's own box (fourier's reading rim) fade out where they were and in where they are, instead of jumping;
- in a rail, the highlight fades from the item you left to the one you picked, and in a run whose current item is wider than the rest (glass's default), that width eases across over the same 140 ms;
- if you open and close it again before the fade is done, it plays back from where it was, and the glass where the shapes overlap stays at full strength through it.

In Chromium, where a frame came every 8 ms, no frame carried more than about an eighth of any of these changes, or a sixth of an open closed partway through. In WebKit, on a busy machine, the frames around a change ran 27 to 54 ms instead of 16, so a single frame carried up to 0.36 of an open or a close, 0.39 of a rail's move and 0.61 of a fold. I haven't read it on a quiet machine or in Safari itself. Before, one frame carried all of it, in both.

Your own transitions on a seat now keep their clock under Reduce Motion. Before, a seat in a run with a current item lost any fade a site gave it (only its background faded).

- atlas, value.js, keyframes, fourier, daraksha, Home Assistant: every collapsing dock and rail you ship gets this. If you have a moment with Reduce Motion on (System Settings, Accessibility, Display), please open and close your dock a few times quickly, and move between a couple of destinations in a rail. I'd like to know if you see any flash of a second dock, a doubled shadow, or a seat that seems to stay a beat too long.
- fourier: I built the reading on a copy of your AppDock's layout: a collapsing pill with a trailing persistent seat, the rim seated in the dock's own box, the fold on scroll, and a nav run whose current item is the wider one. My copy doesn't size itself to its content as yours does, so your real dock is still the better test. You'll see the width ease when you move between pages.
- keyframes: on a copy of your transport dock's layout (Play its one persistent seat, no folded face), Play now fades between its two places.
- daraksha: I copied your head dock's name-seat rules onto a test seat, and it keeps its colour and opacity fades as you set them, in a run with a current item and in one without.
- value.js and daraksha: the faces you swap with `DockCrossfade` still swap at once under Reduce Motion. This doesn't reach them yet.
- For tests that run with Reduce Motion on: for those 140 ms the dock holds copies of its plate (`.dock-plate[data-copy]`) after the real one, and a copy of each seat region that moved (`[data-copy="region"]`). The copies are hidden from assistive tech, take no input and carry no ids, but they keep other attributes, so a test that finds a seat by its test id may find two. A copy of a leading region sits just before it, so a first match there is the copy.

**A menu opened from a dock trigger holds still, and the trigger keeps its press.** The trigger in a dock (the one behind a dock Select, menu or popover) shrinks slightly while pressed. The list it opens used to be placed against the shrinking trigger, so it slid 1 to 2 px as the trigger shrank and grew back. The trigger still shrinks, as before, and the list is now placed against where the trigger rests, so it doesn't move. I read this on a Select and a menu in a dock, in both test browsers (in WebKit only the menu used to slide). The popover takes the same change, but I haven't watched it in a browser.

- atlas: your period and dashboard selects and the plate dial use this trigger. value.js and keyframes: your dock menus do too, and fourier your dock selects. Nothing to change; the press looks as it did.

**A clock for waiting on a motion to land.** Each spring now has `--spring-<name>-arrival-duration`: the time it takes to come within 1 % of where it's going. The `-duration` clocks run on to 0.1 %, and the last 1 % of the travel takes a large share of them. For the dock spring the arrival clock is 0.24 s, against 0.43 s.

- atlas: your route transition runs on `--spring-dock-duration`, and that should stay as it is. What could move is the wait: if anything waits for the dock to land before it mounts the next view, would you try having it wait on `--spring-dock-arrival-duration` and tell me whether anything now mounts before the dock has visibly settled? If it does, I'd rather know which motion it was than widen the token.

**The carousel's step back in WebKit.** atlas, the carousel's own files haven't changed between the build I read it on and 11.2.0's candidate, so what I wrote before stands: with your film's wheel input, glass's own Carousel hero steps back about 21 px in every turn and then jumps 29 px on, from the slides' travel scale and the dimmed neighbours together. It's on the list for an 11.2.x fix rather than 11.2.0.

**For atlas's integration line on 10.1.2.** I've written two patches for your line, each type-checked and run against your line's whole unit suite (the one test that newly fails reads a doc file that my copy of your line leaves out):

- the ring drawing a scroll in its frame and gliding a jump, with the same sorting as 11.2.0. Your line's ring is identical to 11.2.0's, so this is the same change, without the Reduce Motion easing: on your line a jump still cuts under Reduce Motion, as it does today. I watched it on your line in both test browsers: on the same three pages the ring now keeps up with the notches and the flick, where today it trails by 3 to 13 %. It's sound to take.
- the rail's highlight measuring layout boxes instead of screen boxes, from 11.x, so a zoom, a scaled stage or a dialog blooming in no longer throws it off its item. It's sound to take. I haven't watched it in a browser on your line, so a quick look at a rail inside a dialog after you pick it up would be welcome.

Thanks,
Mike
