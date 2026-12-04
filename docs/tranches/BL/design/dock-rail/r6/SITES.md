# What the dock and rail changes in 11.2.0 mean for each site

Hi all,

Four changes to glass's dock, its scroll ring and the dock's menus are built for 11.2.0, and I checked one thing atlas asked about the carousel. Here is what each of you will see, and where I'd like your eyes.

**The scroll ring keeps up with the page.** `ScrollProgressRim` used to glide to every new value on the dock spring. A page that feeds it its scroll gives it a new value every frame, so the glide restarted every frame, and the ring ran behind the page and kept going after it stopped. On test pages 3000 to 9000 px tall, twelve quick wheel notches left it 3 to 12 % of its sweep behind and still moving 160 to 250 ms after the page stopped. A scroll the page drives itself (a back-to-top glide, an autoscroll) left it 34 to 50 % behind, and End 61 to 71 %. Now the ring sorts what it is given:

- a change that comes the frame after another, the same way, is part of a scroll and is drawn in its frame, whatever its size. So is anything that follows a wheel turn or a finger on the page within 100 ms, and any change within 2 % of the sweep;
- anything else is a jump, such as a new route or a re-measure, and glides there on the dock spring;
- a jump that lands while a glide runs adds to it, so the ring doesn't cut from one glide to the next.

The first frame of a scroll the page drives itself, or of the browser's own smooth scroll in WebKit, looks like a jump until the next frame arrives, so for that one frame the ring is behind by that frame's step: 2 to 4 % of the sweep in Chromium and up to 8 % in WebKit on my pages. From the second frame on it is on the page.

I read it in Chromium and WebKit, on 11.2.0's candidate and on atlas's line, for wheel notches, a back-to-top glide and an autoscroll the page drives, a smooth `scrollTo`, Page Down pressed three times, and End. From each scroll's second frame the ring sits on the page, and it stops in the frame the page stops. Each Page Down starts a scroll of its own, so its first frame can trail like any other; one of mine in WebKit did, by 2 %. A jump with no scroll around it glides in about the time it did before.

The glide now runs as an animation the ring starts itself, so a `transition` you set on the ring's element (atlas sets one for its fade) no longer reaches it. With Reduce Motion on, a jump used to cut; it now eases over 120 ms. Nothing to change in your code.

The dock spring's curve is a `linear()` easing, which Safari only reads from 17.2 (iOS 17.2). On Safari and iOS 16.4 to 17.1 the ring glides a jump on a plain ease-out over the same time instead, where today it cuts there; and if that browser won't run the glide at all, the ring draws the jump in one frame, as it does today. I have no Safari that old here, so that comes from reading the code, and a unit test covers it.

Four cases still read the wrong way:

- a key that moves the page in one step with smooth scrolling off (Page Down, End) is a jump to the ring, so it glides there over about 0.4 s instead of landing with the page;
- a jump that lands while a wheel or a trackpad is still moving the page is drawn in one frame. On a Mac trackpad that includes the coast after you lift your fingers, so a link pressed mid-coast that resets the scroll moves the ring at once;
- a jump followed the very next frame by a further move the same way, of a quarter of the jump or more, counts as a scroll, so the whole move is drawn in that frame. A list that scrolls to an item and corrects its estimate a frame later does this, as does a route that restores its place in two writes. On a test page, a jump from 20 % to 50 % with a move on to 65 % the next frame landed in one frame in both test browsers; with the second write two frames later it glided;
- a page that updates the ring every other frame (a scroll handler held to 30 a second, or to 60 on a 120 Hz screen), with no wheel or finger moving, has none of its changes counted as a scroll, so each glides and the ring trails. Writing 3 % every other frame, it trailed by 17 % in Chromium and 14 % in WebKit, and moved on for about 210 ms after the page stopped. Today it trails by about twice that: 32 % and 28 %, for about 265 ms.

Both of those last two come from telling a scroll by changes on consecutive frames. Widening that to every other frame would fix the second and draw more jumps whole, so I've left it.

- fourier: this is your dock's rim and the reading bar on a paper. Could you scroll a long paper on a phone and tell me whether the rim feels attached to your thumb? And if you have a page that resets its scroll on a route change, does the rim glide to the new place without a jump?
- atlas: your ring is the rail's beat progress, where a short beat takes a big share of the sweep. I read it with your ring's own rules in place, and a jump glides there as it does with none. A scroll through a short beat on a desk would tell me more than my pages can. If anything feeds your ring from a throttled handler, that's the every-other-frame case above.

**Under Reduce Motion, a dock fades instead of cutting.** A collapsing dock used to jump between its closed and open sizes in one frame with Reduce Motion on. Now it lands in its new size at once and fades over 140 ms:

- where the closed and open shapes overlap, the glass holds at full strength and its tint eases across, so nothing behind it shows through;
- outside the overlap, the old shape's glass fades out and the new one's fades in;
- the leaving face, the seats that stay on both faces (`#persistent`, `#persistent-end`), and anything you've placed in the dock's own box (fourier's reading rim) fade out where they were and in where they are, instead of jumping;
- in a rail, the highlight fades from the item you left to the one you picked. In a run whose current item is wider than the rest (glass's default), that width eases across over the same 140 ms, and so does a run that gains its current item or loses it, with the dock's own width;
- if you open and close it again before the fade is done, it plays back from where it was, and the glass where the shapes overlap stays at full strength through it;
- a dock closed from the keyboard hands focus where it did before (its folded face's button, or its first persistent seat);
- if your page hides the dock (daraksha's veil while a film plays), the fade stays hidden with it.

The fade keeps its own time, one frame at a time, from the first frame the dock changes, and every part of it keeps the same time: the glass, the seats, the rim, and the leaving face, which now disappears in the very frame its fade reaches nothing. A frame that comes late, as the one after a fold on scroll does while the page lays out, moves the fade on by no more than a 30-a-second frame, so no single frame carries more than about a quarter of it; and the first frame always shows the fade's start.

I read the fold on scroll with Reduce Motion on, on a copy of fourier's dock, in Chromium and in WebKit: ten times on a plain page, ten on a busy one (1,600 painted tiles behind the dock and script work in every scroll event and every frame), and eight with one 80 ms frame just after the fold, in each browser. I read the leaving face by what it paints, so it counts as gone the moment it's hidden, whatever its opacity. No part moved more than 21 % of its change in a frame on the plain and busy pages, and 26 % after the long frame, the leaving face included. Where the shapes overlap the glass never dropped below full strength, and in the first frame of every fold the seat was at its old place only. On the 11.2.0 branch today the same fold moves the seat 139 px in one frame, and in WebKit each face changes by 69 to 72 % in one frame. On a copy of keyframes' dock, opening and closing moved no part more than 10 % in a frame in WebKit (17 % on a close) and 9 % in Chromium, where today the box and its glass change size in one frame.

Earlier this week I read the rest in both browsers, on the fade as it stood before this last change, which only moves the frame the leaving face hides in: a rail with and without a run, upright and sideways; a run that gains or loses its current item, which eases with the dock's width, no frame more than a tenth of it; focus after a close from the keyboard; and daraksha's veil.

Your own transitions on a seat keep their clock under Reduce Motion, and so does glass's own in a seat: the chevron on a dock Select cross-fades its two faces as it does outside a dock. Before, a seat in a run with a current item lost any fade a site gave it (only its background faded), and the chevron cut there.

- atlas, value.js, keyframes, fourier, daraksha, Home Assistant: every collapsing dock and rail you ship gets this. If you have a moment with Reduce Motion on (System Settings, Accessibility, Display), please open and close your dock a few times quickly, and move between a couple of destinations in a rail. I'd like to know if you see any flash of a second dock, a doubled shadow, or a seat that seems to stay a beat too long. One I know of: in the first frame of a close and the last frame of an open, the outline where the two shapes overlap shows faintly for that one frame, on a plain page as well as a busy one, and a little more in dark.
- atlas, value.js, keyframes, fourier: open a dock Select with Reduce Motion on; its chevron should cross-fade, not cut.
- fourier: I built the reading on a copy of your AppDock's layout: a collapsing pill with a trailing persistent seat, the rim seated in the dock's own box, and the fold on scroll. My copy doesn't size itself to its content as yours does, so your real dock is still the better test. Your run has no current item (Home never claims one, and the page is marked in the Navigate menu), so the width ease doesn't reach it.
- keyframes: on a copy of your transport dock's layout (Play its one persistent seat, no folded face), Play now fades between its two places, and Escape from Back still hands focus to Play.
- daraksha: I copied your head dock's name-seat rules onto a test seat, and it keeps its colour and opacity fades as you set them, in a run with a current item and in one without. I also copied your veil's rules: while the veil hides the dock, the fade's copies stay hidden too.
- value.js and daraksha: the faces you swap with `DockCrossfade` still swap at once under Reduce Motion. This doesn't reach them yet.
- What fades out at its old place is a copy of the seat region, made with `cloneNode(true)`. None of your persistent seats holds anything that minds being copied today, but if one ever holds a `<canvas>`, it copies blank, so its picture leaves the old place at once; an `<iframe>` or `<video>` loads again in the copy; and a custom element runs its connected callback. The copies drop ids and `name`s, so a radio button's copy can't uncheck the real one.
- For tests that run with Reduce Motion on: for those 140 ms the dock holds copies of its plate (`.dock-plate[data-copy]`) after the real one, and a copy of each seat region that moved (`[data-copy="region"]`). The copies are hidden from assistive tech and take no input, but they keep attributes other than ids and names, so a test that finds a seat by its test id may find two. A copy of a leading region sits just before it, so a first match there is the copy. The fade now runs on the page's frames, so in a hidden tab, or a test that holds its frames, it waits for the next frame.

**A menu opened from a dock trigger holds still, and the trigger keeps its press.** The trigger in a dock (the one behind a dock Select, menu or popover) shrinks slightly while pressed. The list it opens used to be placed against the shrinking trigger, so it slid as the trigger shrank and grew back: 1.4 to 2.1 px in Chromium. The trigger still shrinks, as before, and the list is now placed against where the trigger rests, so it doesn't move. I read this on a Select and a menu in a dock, in both test browsers; in WebKit neither list slid before either. The popover takes the same change, but I haven't watched it in a browser.

- atlas: your period and dashboard selects and the plate dial use this trigger. value.js and keyframes: your dock menus do too, and fourier your dock selects. Nothing to change; the press looks as it did.

**A clock for waiting on a motion to land.** Each spring now has `--spring-<name>-arrival-duration`: the time it takes to come within 1 % of where it's going. The `-duration` clocks run on to 0.1 %, and the last 1 % of the travel takes a large share of them. For the dock spring the arrival clock is 0.24 s, against 0.43 s.

- atlas: your route transition runs on `--spring-dock-duration`, and that should stay as it is. What could move is the wait: if anything waits for the dock to land before it mounts the next view, would you try having it wait on `--spring-dock-arrival-duration` and tell me whether anything now mounts before the dock has visibly settled? If it does, I'd rather know which motion it was than widen the token.

**The carousel's step back in WebKit.** atlas, the carousel's own files haven't changed between the build I read it on and 11.2.0's candidate, so what I wrote before stands: with your film's wheel input, glass's own Carousel hero steps back about 21 px in every turn and then jumps 29 px on, from the slides' travel scale and the dimmed neighbours together. It's on the list for an 11.2.x fix rather than 11.2.0.

**For atlas's integration line on 10.1.2.** I've written two patches for your line, each type-checked and run against your line's whole unit suite. With them in, 38 tests fail on my copy of your line; 37 of those fail there without them too, and the other is a check that couldn't load, because it opens a doc file my copy leaves out:

- the ring drawing a scroll in its frame and gliding a jump. Your line's ring is identical to 11.2.0's candidate, so this is the same change, with the same ease-out fallback for Safari before 17.2, and without the Reduce Motion easing: on your line a jump still lands in one frame under Reduce Motion, as it does today. I watched it on your line in both test browsers: wheel notches, the page's own glides, smooth scrolling, Page Down and End all keep up from a scroll's second frame, where today the ring trails by 3 to 72 %, and a jump glides as it does today, with your ring's own rules in place as well. It's sound to take, with the two cases above: a jump followed the next frame by a further move the same way lands in one frame, and a ring fed every other frame trails, by about half what it trails today.
- the rail's highlight measuring layout boxes instead of screen boxes, from 11.x, so a zoom, a scaled stage or a dialog blooming in no longer throws it off its item. It's sound to take. I haven't watched it in a browser on your line, so a quick look at a rail inside a dialog after you pick it up would be welcome.

Thanks,
Mike
