# Notes to the sites: the home deck's uneven scrolling

Three notes, ready to send. Each stands alone.

---

## To atlas

**What I saw.** On your home deck the preview pages jump while they scroll. I filmed the deck frame by frame in Playwright's Chromium on the Mac's GPU and in Playwright's WebKit, which is not Safari; no phone was measured. In Chromium, a one-slide swipe at 1440 throws the picture 316 px backwards in one frame (153 px at 390), the motion changes direction 29 times in one swipe, and a trackpad gesture ends with a 352 px jump. The source is in your glass line, `u/sp-integ-glass`: each time the strip reports the slide it is settling on, the Carousel calls its page turn for that slide, so an instant jump to that slide and a `translate` spring start while the browser's own snap is still running, and the two fight. The browser's snap on its own is smooth (no backward step at all in the same films), and so is your pager: presses already turn with no backward step.

**What glass will ship.**
- **11.1.2, the patch after 11.1.1**: the Carousel never scrolls the strip for a slide the strip itself reported; the neighbours' shrink is drawn by the browser with nothing written per frame (Firefox, and Safari before 26, draw no shrink); the picture no longer trails its slide; dots bound to `v-model:active` move the strip; presses read each slide's own offset and survive a resize; under reduced motion a press never slides: the new slide is put in place at once; a press made while the strip is still settling from a swipe waits until the strip stops and then goes to the slide pressed for, at once under reduced motion and on the browser's smooth scroll otherwise; after a trackpad gesture it waits the same way under reduced motion and goes at once with motion allowed (the dots and the caption change at the press); a Safari without `scrollend` is covered. While a press waits, a finger on the strip holds it: if the finger moves along the slides or lifts without moving, the press is dropped and the strip stays where the reader leaves it, and if it scrolls the page, the press waits on and lands. A trackpad gesture that turns back, or starts again after a pause, drops it too. One that carries on in the same direction keeps it waiting until the stroke carries the strip past the slide pressed for; then the press is dropped and the strip stays where the stroke leaves it. A press for a slide behind the stroke is never passed, so it lands once the stroke stops, under reduced motion in one step back. In Chromium every swipe, flick, carry, trackpad gesture and press then runs with no backward step and rests exactly on its slide. Two exceptions: a swipe made while a press's own smooth scroll is still running takes effect in one frame when that scroll ends, as it does on 11.1.1, and in Chromium a trackpad turned back during that scroll does not stop it, so the strip lands on the slide pressed for. The wait has a cost: a press made just after a swipe starts moving only once the swipe has settled, so the strip stands still on its slide for about 15 to 35 ms before the press's scroll starts, and at 1440, with motion allowed, it lands 0.9 to 1.2 s after the press, where 11.1.1's took 0.43 to 0.54 s.
- **11.3.0**: a `moving` flag on the Carousel and on each slide's slot (true from the strip's first scroll or a press until it stops). Also planned there, not yet built: the slide is chosen at the moment the finger lifts, not when it is 55 % in view.
- **A later release**: under reduced motion a press will fade the slides out over 100 ms, put the new one in place while they are hidden, and fade them back in over 100 ms.

**What I'd ask atlas to change.**
1. **Your glass line's carousel commits.** When you move your pin off the line, none of them needs carrying. Its own `useDeckSnap.ts` changes (the commits "suspend the strip's snap while a page turn travels" and "a page turn lands on its snap on the dock spring") are replaced by 11.1.2, which carries their live slide offsets, resize handling, rest without `scrollend`, single release and reduced-motion handling. The carousel autoplay commit retires with the line too: nothing of yours mounts the autoplay, and its two-way `v-model:active` is the same watch 11.1.2 adds. Your line branches from glass before 11.0.0, so the move also brings you 11.0.0's changes; plan it as one step.
2. **Presses will use the browser's smooth scroll** (about 0.5 s at 1440) until I decide whether your spring turn (0.22 to 0.28 s) should come back for presses. If I choose it, glass ships it for presses only, so a swipe never runs it.
3. **Live figures in the slides.** Run a figure only on the shown slide and only while the strip is still. On 11.1.2 the strip tells you when it moves: from its first `scroll` event to its `scrollend`, which 11.1.2 sends itself where Safari 26.0 and 26.1 have none. `<CarouselContent @scroll="moving = true" @scrollend="moving = false">` is enough. Don't read "still" from the deck's `position` being a whole number: when a slide's width is not a whole number of pixels, the position at rest sits a few thousandths off (7.0035 for the eighth slide at an 808.4 px pitch). On 11.3.0, use `active && !moving` from the slot, which is the same signal. With that rule, glass's film of a live figure on every slide runs with no backward step and no frame over 25 ms. Also pause a figure when the deck is off screen or the tab is hidden, and put `contain: paint` on the figure's box.
4. **Decode the neighbours ahead.** On the first swipe at 390, slide 2's preview was on screen and empty for 9 frames (lazy loading). Load the slides either side of the shown one eagerly, or decode them ahead as daraksha's portraits do.
5. **Your caption under reduced motion.** It swaps at once there (`transition: none` in `HeroStage.vue`), which matches 11.1.2's strip. When the strip's fade arrives, the caption could keep a short fade under reduced motion too, so the two change together.
6. **Tell me when your deck runs 11.1.2.** I'll count the jitter as fixed only then, once I've filmed your deck again.

**Two things I found that are not yet fixed.** Your previews are links: in a keyboard test in Chromium, the first arrow key turns the slide and then focus falls out of the strip, because the slide it was in becomes inert, so further presses do nothing. This predates 11.1.2 and is planned for a later release. In WebKit, with motion allowed, one trackpad snap-back of 8 to 28 px remains early in a wheel gesture; its cause is still being traced. That is Playwright's WebKit; I haven't read Safari.

The other WebKit jumps I found are gone in 11.1.2. Each came as a slide's opacity reached full strength or left it while the strip was between slides: under reduced motion a trackpad gesture of 60 % of a slide jumped to the next slide and then slid one further, a press made just after one arrived by WebKit's slide at 1440 and after a half-slide jump at 390, and a gesture turned back just after a press snapped forward partway through. The slide on show now rests at 99.9 % opacity, so no slide's opacity reaches full strength, and none of those jumps comes in the films, at either width or in either mode; the neighbours still dim. On screen that differs from full strength by at most one step in 255. It also makes the slide on show a stacking context; in Chromium a `backdrop-filter` inside it samples the slide rather than the page behind the strip; and a video or a canvas inside it is drawn as one group with the slide. A dimmed neighbour already works that way. I found no `backdrop-filter` in your slides, and I haven't filmed a live figure in the slide on show, which your plan for live figures would put there.

The rings on the map and making the slides interactive figures are yours; glass's part is the strip they sit in. I can send the full study, with every table, if you want it.

Thanks,
Mike

---

## To value.js and daraksha

**What I asked.** I found atlas's home deck jittery while scrolling between slides, and asked that the design of daraksha's slides and portraits be taken into account. I filmed the deck, glass's Carousel and daraksha's portraits frame by frame, in Playwright's Chromium on the Mac's GPU and in Playwright's WebKit, which is not Safari; no phone was measured.

**What I found about snap and glide.** HOME-DECK-REFS.md says a hand-carried glide like daraksha's "would replace snap-scroll's jitter". The films do not bear that out. The browser's snapping strip, with nothing of glass's around it, runs every swipe, flick and trackpad gesture with no backward step and keeps the picture 1:1 under a held finger. The jitter was glass's own code around the strip (it scrolled the strip again after the strip reported its slide, and rewrote the slides on every scroll frame). Please correct that line, so atlas is not steered toward replacing the snap.

**What glass will ship.** 11.1.2 cures the Carousel; 11.3.0 adds a `moving` flag for live content. Daraksha does not use the Carousel, and the Carousel changes in this study do not touch PagerDots. One other change planned for 11.1.2 does: the active dot at either end of a rail without its ring stays whole instead of being cut to a half-moon (a fix from atlas). The portraits page renders PagerDots on just such a rail (`:ring="false"`), so its dots are worth a look on 11.1.2, on the first and last portrait. Their tap target on a touch screen is already 44 px on 11.1.1.

**What glass is taking from daraksha**, with thanks: frames that stand still while their contents move on transform and opacity; one live drawing at a time, paused off screen and in a hidden tab; neighbours decoded ahead; `contain: paint` on a live figure; and a turn that fades rather than cuts under reduced motion. Glass ships the signal for the second (`moving`, in 11.3.0) and the last in a later release: under reduced motion a press will fade the slides out over 100 ms and back in over 100 ms around the change, close to daraksha's 144 ms each way. Until then, in 11.1.2, a press under reduced motion puts the new slide in place at once, with nothing sliding. A press made while the slides still settle from a swipe waits until they stop (under reduced motion, after a trackpad gesture too). In the meantime a swipe on the slides, a finger that lifts without moving, a trackpad turned back, or, under reduced motion, a trackpad stroke that carries the slides past the slide pressed for cancels it, so the slides stay where the reader leaves them; a page scroll begun on the slides does not. The rest stays with each page, as it does in daraksha.

**What daraksha could change.**
1. **The hand-over jump.** At every hand-over the incoming drawing jumps in one frame by the distance it had already followed the hand: 189, 122 and 273 px for a swipe, a flick and a slow carry at 1440, and 175, 122 and 253 px at 390, the same in Chromium and WebKit. The size suggests the arriving drawing starts from its stand-in's resting place rather than from where the hand left the stand-in (`glide.ts`, where `glideIn` reads `from`). That is a reading of the numbers, not a traced cause.
2. **Two long frames on a first swipe.** In a fresh browser context at 1440, the first swipe had a 367 ms frame and the flick a 182 ms frame, with no script attributed; warm runs had none. A trace of a cold load would show what runs there.
3. **A horizontal trackpad does nothing on the portraits page.** That may be deliberate; if not, a sideways wheel could turn the portrait as the arrow keys do.

I can send the full study, with every table, if you want it.

Thanks,
Mike

---

## To fourier

**What I looked at.** Your featured row is glass's Carousel with 16rem cards, a 1rem gap and `projection="none"`, so at 1440 it shows four cards whole. While working on atlas's carousel I filmed a row of that shape frame by frame, in Playwright's Chromium on the Mac's GPU and in Playwright's WebKit, which is not Safari. I didn't film your page itself, and no phone was measured.

**What I found.** On 11.1.1, whose Carousel is the same as the 11.1.0 you pin, a trackpad scroll of half a card does not stay put. At 1440 it runs the row on to its end, in both engines, with the counter on the seventh card of eight, and Next then stays at the end. At 390, where one card shows whole, the row and the counter agree, though in WebKit the row is carried a card further than the browser's own snap takes it. The cause is in glass: the row reports the card coming wholly into view at its far edge as the current one, and the Carousel scrolls to the card it reports.

**What glass will ship in 11.1.2.** The Carousel no longer scrolls the row for a card the row reported, so the row stays where the reader leaves it, and the current card is the one the row is at, the card at its start. After a small scroll the counter and Next go from the card the reader sees first. At the row's end the last cards share one resting place, and the counter reads the first of them: with eight featured cards at 1440 the row stops with cards 5 to 8 on screen and the counter on 5, and the next three Nexts move the counter and the clickable card while the row stays put. A press made while the row still settles waits until it stops, then goes (at once under reduced motion). A swipe or a trackpad turned back in the meantime cancels it, and so, under reduced motion, does a trackpad stroke that carries the row past the card pressed for; the row then stays where the reader leaves it. Your row has no dimming, so 11.1.2's change to the neighbours' dimming doesn't reach it. The move from 11.1.0 brings 11.1.1's other changes too.

**One thing 11.1.2 keeps.** Every card but the current one is `inert` and `aria-hidden`. On your row that means one of the four cards on screen at 1440 takes a click and the other three do nothing, and a screen reader hears only the one. If you want every card to take a click, set `:inert="false"` and `aria-hidden="false"` on each `CarouselItem`: your attributes win over the Carousel's own. The cost is that cards out of view then join the Tab order and are read out too.

**What I'd ask.**
1. **Choose about the cards out of view**: keep one clickable card, or set the two attributes above.
2. **Tell me when the row runs 11.1.2**, and I'll film it on your page.

Thanks,
Mike
