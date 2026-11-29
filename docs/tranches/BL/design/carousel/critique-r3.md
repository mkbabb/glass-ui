# Carousel jitter: the third round of critique (O-421)

## Round 3, the third critic (2026-11-24): holds after fixes, two items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md` (round 2), `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch`, `tools/witness.mjs` and the third fold's diff against HEAD. No source was changed and nothing was staged.

What this seat ran:

- `git archive release/11.1.1` (b9b96cb76) into `trees/c3-base` and `trees/c3-green` (docs and tests-visual left out, `node_modules` linked to the repo's). `cure.patch` applies with `git apply --check` and `patch -p1`; `near-snap.patch` applies after it.
- vitest, two workers: 16 of 16 on the cure (snap-travel's 10 and the Carousel and deck contract files), 16 of 16 with near-snap on top; snap-travel on 11.1.1 fails 8 of 10, as §2.5 says. vue-tsc on `tsconfig.src.json` is clean with near-snap on top.
- Both demos built with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 1505 + 496 + 1458 = 3459 B on 11.1.1, 1175 + 590 + 1873 = 3638 B on the cure (+179), as §3 says.
- Chromium is Playwright's headless shell 149.0.7827.55 with the GPU lane flags; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`. The seat's own tools: `witness.mjs --cells reduce`, `scale-stage.mjs`, `snapback.mjs --travel --only travel,travel-flat --repeat 2`. Four probes of this seat's (scratchpad, not kept): each member's on-screen ink per frame around one press under reduced motion (ink is the share of the member inside the strip, times its opacity, times its content's); the second fold's `view(inline)` put back on the cured build; two dot presses 60 ms apart on glass's stage; the dots' boxes at 390 with a touch pointer.

### Verdict

The named view timeline holds in both engines and bites (below), and the PagerDots sentence is no longer false as a whole. The reduced-motion cure does not hold. Round 2's first item was "a press is a one-frame cut". After this fold the press is still a one-frame cut, now from the slide to nothing (B-1), and on a strip that shows more than one member the fade blinks a member that was already on screen (B-2). The witness cell cannot see either, because it reads only the pressed member on a page whose neighbours are never on screen.

### Blocking

**B-1. The slide being left still goes in one frame, and a full-width strip shows nothing in the seat frame.**

Claim: cause 9, §2.5 ("nothing travels and nothing arrives in one frame"), STUDY, and the note to atlas ("so nothing slides and nothing appears in one frame"). §1.1 records that the slide being left goes in the seat's frame and does not build the dip.

Evidence (the hero page, one press, `reducedMotion: "reduce"`):

| | frame before the seat | the seat frame | after |
|---|---|---|---|
| Chromium, 1440 and 390 | member 0 fully on screen at 1 (ink 1) | member 0 off screen, member 1 on screen at 0: ink 0 | member 1 at 0.09, 0.18, … 1 by about 150 ms |
| WebKit, 1440 and 390 | ink 1 | ink 0 | member 1 at 0.16 to 0.19 the next frame |

For one frame the strip shows what is behind it. On atlas's deck (full-width slides, a 2rem gutter), the caption beside the strip is still fading the old words out over 90 ms while the picture is already gone.

The laws: motion canon P0, "An exit is an animation too, never a cut", "No element changes … opacity or presence between two frames", and "Reduced motion shortens the travel to a fade (P6); it never makes a cut"; P0a, "a leg is at least five frames long. A cut given two frames is still a cut." The cut has moved from the arriving slide to the leaving one. Glass's own shortened swaps keep both legs under reduced motion (`transitions.css`: pane-swap and metric-swap at 0.15 s in and out), and daraksha fades 144 ms out and 144 ms in; the fold cites both for the in half only.

The cure: build the out leg. The canon's form is P6's dip, which §1.1 already names. On a press, fade what the strip shows out over about 90 ms (six tenths of the in, P0a), seat the strip at the end of it, and fade in over 150 ms; a press during the out leg retargets the pending seat instead of queueing a second. The fade-out starts in the press's frame, so the press still answers at once. Its cost is a seat about 90 ms behind the press and one pending target in the hold.

**B-2. On a strip that shows more than one member, the fade blinks a member that was already on screen.**

Claim: the same sentences. §11 lists "the reduced-motion fade on a strip whose neighbours show (glass's stage)" as not filmed, while STUDY and SITES say nothing appears in one frame.

Evidence:

- A strip shaped like fourier's featured row (`GalleryFeaturedCarousel.vue`: `projection="none"`, members `flex: 0 0 16rem`). Here it is the hero page with `projection=none` and 16rem members, the rule in place before the Carousel mounts, at 1440, and Next from member 0. Before the press, member 1 is fully on screen at opacity 1. In the seat frame the strip is at 288 px and member 1 is still fully on screen, at opacity 0. It climbs back over 150 ms. Chromium and WebKit read the same. On 11.1.1 the same press travels (28 offsets between) and nothing blinks; the second fold had no fade, so nothing there changed opacity. This fold adds the blink, and fourier (on 10.1.3) meets it when it moves to 11.1.2.
- Glass's stage (`?c=carousel`), dot 2. At 1440, slide 2 goes from a 0.7 sliver at the right edge (26 % on screen) to the centre at 0, and slide 3 appears at the right edge at 0.7 in the seat frame (ink 0 → 0.18). At 390 it is the same with 7 % slivers. Both engines. So "nothing appears in one frame" is false on glass's own Carousel page.

The cure: B-1's dip applied to what the strip shows (the strip's own opacity, or every member on screen) covers every shape. A fade of the target member alone cannot, because on a strip with neighbours the target is not the only thing that changes. The witness then needs cells that read every member's on-screen ink per frame, on the hero, on glass's stage and on a `projection="none"` strip of 16rem members, and that hold when no member's ink changes by more than two fifths between two frames, in both engines. The present cell's `holds` reads member 1 only; it records member 0 at 0.7 in the seat frame, which is off screen, and never reads what is on screen.

### Major

**M-1. The fade replaces the member's own opacity for 150 ms, then drops back to it in one frame.** The brief asked for the arriving slide's content; the patch animates the member (`members()[index]?.animate({ opacity: [0, 1] }, …)`). With no fill, that animation stands in for the member's state opacity until it ends. Two dot presses 60 ms apart on glass's stage under reduced motion (slide 2, then slide 3): slide 2, by then the dimmed left neighbour with 26 % on screen, climbs to 1, above its 0.7 dimming, and drops 1 → 0.7 in one frame at the fade's end (286 → 294 ms, Chromium). WebKit reads the same drop. If B's dip does not replace this code, fade the content node, whose own opacity is always 1, as the brief said.

**M-2. The note to daraksha names a tap-target change its dots will not see.** SITES (to value.js and daraksha) and STUDY say one of the two other 11.1.2 changes "sets each dot's tap target on a touch screen to 44 px". PagerDots already sets `--pager-hit-cell: var(--touch-target)` (2.75rem) under `pointer: coarse` at v10.1.4 (daraksha's pin), v11.1.0 and release/11.1.1 (`PagerDots.vue:588-590`). A ring-off rail, daraksha's and atlas's shape, at 390 with a touch pointer measures 44 × 44 per dot on 11.1.1 and on the cure, in both engines. LT-18's 32 × 32 is its reading of the stage's dots (`audit/last-ten/FINDINGS.md:30`), and what LT-18 will change is not built. ROOT §6 hedges ("that row reads how the two meet"), while the outward notes state it as fact. The end-dot change (3c24e5b4c, ruled in by O-372, not on release/11.1.1) carries the ask alone. A sentence for the note, with no ids:

> Daraksha does not use the Carousel, and the Carousel changes in this study do not touch PagerDots. One other change planned for 11.1.2 does: the active dot at either end of a rail without its ring stays whole instead of being cut to a half-moon (a fix from atlas). The portraits page renders PagerDots on just such a rail (`:ring="false"`), so its dots are worth a look on 11.1.2, on the first and last portrait.

STUDY's paragraph on the portraits page's dots and ROOT §6 change to match.

### Minor

1. The fade's curve and clock are literals. `easing: "ease-out"` is the CSS keyword, cubic-bezier(0, 0, 0.58, 1), not glass's `--ease-out`, cubic-bezier(0, 0, 0.2, 1) (`tokens/scheme-spring.css:154`), which the canon's P1 gives every effect; 150 is a number in TS. Read both from the tokens, or say in the comment why not.
2. Round 2's two other open notes are not in ROOT: a Carousel mounted hidden, and dot jumps in Chromium that grow with distance (0 to 7 in 1.4 s). One reading of the first here (Chromium, the hero with `start=2` mounted inside `display: none` and shown 600 ms later) rested at 2072 px with member 2 active and the caption on 3, so it did not reproduce in that shape. Record both in §11 or §1.1 with that reading.
3. `.carousel-strip[data-orientation="vertical"] .carousel-item { view-timeline-axis: block }` is a descendant selector, so a horizontal Carousel inside a vertical one takes the block axis. The members are the strip's children, so `>` scopes it. The second fold's rule had the same shape, and no page has a vertical strip.

### What stands

- **The patches.** `cure.patch` applies to release/11.1.1 (b9b96cb76) and `near-snap.patch` applies after it; the tests, the typecheck and the bytes read as above.
- **The reduce cell bites and holds as §2.5 says, for what it reads.** On 11.1.1 the press travels at 1440 (59 offsets between in Chromium, 11 in WebKit) and does not move the strip at 390. On the cure the strip seats in one frame, the pressed member reads 0 there and 1 after 145 to 151 ms, with the largest rise 0.10 a frame in Chromium and 0.18 in WebKit, and `scrollend` fires once. B-1 and B-2 are what it does not read.
- **The named timeline is the root cure the round 2 note asked for.** The cure's `hidden` rows equal its `built` rows to the fourth decimal in both engines at both widths: 0.965 / 1 / 0.965 at rest, and 0.9964 / 0.9929 / 0.99 / 0.9821 leaving at 1440. On the same build, the second fold's `view(inline)` put back on the content reads 1 / 1 / 1 with every member `overflow: hidden` and 0.965 / 1 / 0.965 without, in both engines, so the cell bites. `nopad`, `clip` and the hero read as §2.4.
- **WebKit's wheel on the cure** (2 runs per width): at 1440, 559 px when the last wheel event lands, with one 21 px step back at 59 to 60 ms; at 390, 192 px, with one 28 px step back at 100 to 123 ms. Without the dimming the strip keeps the hand at 602 and 234 px. That is §2.2 and §2.5 again: the timeline declared on the snap area adds no snap-back.
- **PagerDots.** SITES no longer says PagerDots does not change, and the end-dot commit is as described.
- **Consumers** (source, read-only). Fourier's `GalleryFeaturedCarousel` (`projection="none"`, 16rem cards, CarouselPager) and atlas's `HeroStage` on sci-report 83e3ab52 (`projection="travel"`, full width, `--carousel-gutter: 2rem`) are the only Carousels. No consumer uses DeckStage's snap register or `useDeckSnap` directly, declares a view timeline on a member, or clips a member with `overflow: hidden`. value.js, keyframes, gaggle and Home Assistant use no Carousel, and daraksha uses PagerDots only. Fourier and atlas meet B-1 and B-2 under reduced motion and nothing else from this fold.

### Files

- `critique-r3.md`: this section.
- The trees this seat built (`trees/c3-base`, `trees/c3-green`, and a near-snap copy) and the picture cache are deleted, and both servers are stopped. The probes lived in the session scratchpad.

## Round 4, the fourth critic (2026-11-27): holds after fixes, two items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, round 3 above, `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch` and `tools/witness.mjs` in full, the fourth fold's films (`witness/*fold4*`), the BM study's ruling on reduced motion (`BM/study/choices/CHOICES.md` choice 8, `BM/study/DESIGN.md` §5.3 and §14.2) and the consumers' Carousels, read-only. release/11.1.1 is at e12ad9f02 now; its `src`, `tests` and `demo` are ca61ce5b6's to the byte. No source was changed and nothing was staged.

What this seat ran:

- `git archive release/11.1.1` into `trees/c5-base` and `trees/c5-green` (docs and tests-visual left out, `node_modules` linked to the repo's). `cure.patch` applies, and `near-snap.patch` applies after it, with `git apply` (repo discovery stopped at `trees/`, minor 4) and with `patch -p1`.
- vitest, two workers, on the cure: 17 of 17 (snap-travel's 11 and the Carousel and deck contract files). vue-tsc on `tsconfig.src.json` is clean with near-snap on top.
- Both demos built with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 1505 + 496 + 1458 = 3459 B on 11.1.1, 1174 + 606 + 2067 = 3847 B on the cure (+388), as §3 says. The library diff is +248 −105 in seven files, the stage +7 −3, the test 269 lines, as §3 says.
- Chromium is Playwright's headless shell 149.0.7827.55 with the GPU lane flags; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`. The fold's `witness.mjs --cells reduce,retarget,turn,motion` on the cure in Chromium, and `reduce,retarget,turn` in WebKit. This seat's own probe (scratchpad, not kept), on the hero and the 16rem strip: a second press dispatched at the first press's `scrollend`; two presses 92 to 124 ms apart; a touch swipe toward member 1 (80 % to 20 % of the strip in 150 ms), then a press for member 2 at 0 to 300 ms after the lift (Chromium: Next at 1440, the dot at 390); a trackpad-like wheel of 60 % of the strip, then Next at 0 to 300 ms after its last event (both engines). Each reads where the strip rests, which member is active, every change of the active member, and every offset the strip takes.
- A trial tree (`trees/c5-proto`, the cure plus the two-line change in B-1's cure), built and filmed the same way, to see whether that cure holds and what it costs.

### Verdict

Round 3's two blocking items are cured as the fold says. Under reduced motion a press now dips the strip, and every ink cell holds in both engines: no member on screen moves more than 0.29 of its ink in a 60 Hz frame in Chromium and 0.31 in WebKit (0.35 once in the fold's own WebKit film), on the hero, glass's stage and the 16rem strip, and a press during the fade-out retargets the seat. Round 3's major and minor items are answered too: the fade is on the strip, the note to daraksha carries the end dot alone, the curves come from the tokens, and the vertical selector takes `>`.

Two items block. The dip takes the strip's hold at the seat, 90 ms after the press, so a press made while the strip still moves is undone: after a swipe in Chromium, a press 0, 60, 120, 200 or 300 ms after the lift is lost under reduced motion every time, where 11.1.1 keeps three of the five and the cure with motion allowed keeps all five (B-1). And the dip's figures and release contradict the BM study's ruling on this same press, which the record never names (B-2).

### Blocking

**B-1. Under reduced motion a press holds nothing until its seat, so a press made while the strip settles is undone, and one made at a seat can land on the wrong slide.**

Claim: cause 9 ("A press during the fade-out moves the pending seat"), §2.6 ("the pending seat goes to the last press"), STUDY ("A second press during the fade-out changes where the strip lands") and the note to atlas.

The mechanism, read from the patch: under reduced motion `scrollTo` sets `heading`, starts `hide()` and returns. The hold (`programmatic`) is taken only in `seat()`, when the fade-out ends. For those 90 ms `commit()` takes any report the strip makes, sets `heading` to it and calls `deck.go`, and the seat goes to that `heading`. The neighbour guard (cause 11) covers only a strip at rest on its heading; after a press the heading has moved and the strip has not. With motion allowed the same press takes the hold in its own frame.

Evidence (the press is for member 2; "lost" means the strip rests on member 1 with member 1 active, after the active member went to 2 and back; on the hero the dots and the caption follow it):

| Chromium, hero, a touch swipe to member 1, then Next | 0 ms after the lift | 60 | 120 | 200 | 300 |
|---|---|---|---|---|---|
| 11.1.1, reduced motion | lost | lost | member 2 | member 2 | member 2 |
| the cure, motion allowed | member 2 | member 2 | member 2 | member 2 | member 2 |
| **the cure, reduced motion** | **lost** | **lost** | **lost** | **lost** | **lost** |
| the trial (B-1's cure), reduced motion | member 2 | member 2 | member 2 | member 2 | member 2 |

- Two ways to lose it. At 0 and 60 ms the observer reports member 1 during the swipe's settle, inside the fade-out, and the active member goes back to 1 there (87 and 21 ms after the press). From 120 ms the seat does run, and fails: the offsets read every frame at 120 ms go 915, 920, **2072, 2077**, 936, 941 … 1036 (at 200 ms: 962, **2072, 2075**, 972 … 1036). The instant seat holds two frames, while the strip is at opacity 0, then the swipe's own snap animation, still running, carries the strip back onto its curve and on to member 1, and the reconcile commits member 1 about 20 ms after the seat's `scrollend`. A smooth scroll (the motion path, and 11.1.1's reduced press) replaces that animation; an instant seat does not.
- At 390 with the dot for member 2, 0, 40, 80 and 160 ms after the lift: the cure under reduced motion loses all four; with motion allowed it loses 0 to 80 and keeps 160 (M-1); 11.1.1's dot does not move the strip at 390 (cause 7). The trial keeps all four.
- WebKit, which cannot send a moving touch, a wheel of 60 % of the strip, then Next for member 2 (hero, 1440): 11.1.1 under reduced motion lands on member 2 at 0, 100, 200 and 300 ms; the cure under reduced motion loses 0 and 100 (the active member back to 1 within 25 ms of the press); at 300 ms the active member was already 2 before Next came (M-2), and Next went to member 3. In Chromium, where the wheel has not committed member 1 when Next comes, the same cell loses the press at 0 and 100 ms on the cure and at 100 ms on 11.1.1.
- At a seat: a press for member 2 dispatched inside the first press's `scrollend` (Chromium, reduced motion) is lost on the hero at 1440 and 390 and on the 16rem strip at 390 (the active member 1, 2, then 1 again about 4 ms later), and on the 16rem strip at 1440 the strip rests on **member 3** with member 3 active (the active member went 1, 2, 3): a neighbour's late report, the one cause 11 names, lands inside the second press's fade-out, where the guard does not reach. With motion allowed all four land on member 2. Presses timed 92 to 124 ms apart all landed (16 of 16), the nearest 3.8 ms after a seat's `scrollend`, so this window is a few ms wide in Chromium. In WebKit all eight land; there `scrollend` comes 10 to 15 ms after the seat (§2.6).

The laws: the press moves the dots and the caption at once and then takes them back, so the reader's intent is shown and withdrawn, and the press at a seat can carry the reader to a slide nobody chose. Fourier's and atlas's Carousels both meet it under reduced motion.

The cure, at the root: the dip is a programmatic scroll that has not moved yet, so it holds the strip's reports from the press, not from the seat; and it seats only once the strip is still, waiting at opacity 0 for the strip's `scrollend` (or the idle floor) when a scroll is in flight as the fade-out ends. The trial is two lines on the cure: `commit()` returns while `dip` runs, and the fade-out's end waits for `scrollend` when the strip scrolled in the last 50 ms. On it, every row above lands on member 2 in Chromium (the swipe at 1440 and 390, the seat cell 8 of 8), and in WebKit the seat cell lands 8 of 8 (the trial's wheel cells there are confounded by M-2), the fold's ink cells still hold (Chromium, 0.28 to 0.29, out 93 to 100 ms, in 149 to 150 ms), and 17 of 17 unit tests pass. Its cost: after a swipe the strip stays hidden until the swipe's settle ends, 390 to 690 ms after the press at 1440 against 90 ms, and after the WebKit wheel 0.9 to 1.1 s, while the strip keeps moving (M-2). A seat that stops the settle instead was not tried. Add a unit test that a report during the fade-out commits nothing, and the swipe-then-press and seat cells to the witness (Chromium touch, WebKit wheel), holding when the strip rests on the member last pressed for and the active member never steps back.

**B-2. The dip's figures and release are not the ones the BM study ruled for this press, and the record does not say so.**

Claim: cause 9 calls the dip "the motion canon's dip (P6), the out leg six tenths of the in (P0a)", and the patch's comment says the same.

Evidence:

- The owner ratified the BM study's choices on 2026-11-23. Choice 8 A: "the mark fades out where it was and in where it goes (100 ms each way); the Switch's thumb dips out, lands hidden, and returns (200 ms)" (`BM/study/choices/CHOICES.md:196`).
- The study's final fold, run on those choices and committed 2026-11-24 at 04:16, before this fold, applies it to this press by name: "A transform that is a state's only sign of place dips. It fades out where it is, lands while hidden, and fades in, 100 ms each way. The switch thumb and the Carousel's press do this. BL's 11.1.2 Carousel press "arrives at once" under reduced motion, so it goes to BL as an 11.3.0 row at these figures, not daraksha's 144 ms and 144 ms" (`BM/study/DESIGN.md:156`; §14.2 at `:788`).
- The only P6 that names a dip is BM's unjudged precept amendment (precepts `bm/precepts-wip` at 8e54c07, and the precepts working copy today), and it says 100 ms each way. Glass's pinned canon (precepts 75822358c) has no dip in P6.
- The fold ships 90 ms out and 150 ms in, in 11.1.2, and names none of this. So two tranches now carry a dip for the same press, at different figures, for different releases.

The fold's reason for 150 ms holds on the numbers. Computed from glass's tokens, a whole 0-to-1 fade over 100 ms lands at most 0.42 of its travel in one 60 Hz frame on `--ease-standard` and 0.44 on `--ease-out`, past P0a's two fifths; over 150 ms on `--ease-standard` it lands 0.29 (the films read 0.27 to 0.30). The out leg on `--ease-in` lands 0.28 at 90 ms and 0.25 at 100 ms. So 100 ms each way meets P0a only on `linear` (0.17), which P1 does not give an effect, and 90/150 meets P0a and P1 but not choice 8 A's figure. That is a conflict between two of the owner's rulings, so it is his to settle.

The cure: state it in ROOT (cause 9 and §10, as a question with 90/150 as the default if that is the recommendation) and in STUDY, with the numbers above; tell BM that its 11.3.0 row for this press is built in 11.1.2, so BM's parts minor does not ship a second dip; and keep SITES's figures in step with what the owner settles.

### Major

**M-1. §1.1's "a press just after a lift" is wider than its one reading.** It says the reconcile commits the right member and "the active member never steps back", from the second critic's Next at 1440. At 390 with the dot, motion allowed, a press 0, 40 or 80 ms after a swipe's lift is lost: the swipe's settle wins over the smooth scroll, the strip rests on member 1, and the active member goes to 2 and back to 1 (Chromium, 3 of 4; 160 ms lands). 11.1.1's dot does not move the strip at 390, so it is not a regression, but the sentence is false on the phone, which is atlas's case. Put the cell in §1.1 and §11, and in B-1's witness with motion allowed.

**M-2. The WebKit wheel under reduced motion was never filmed, and on the cure the strip does not stay where it lands.** §11 keeps §2.5's wheel rows because "the fold changes no rule that runs with motion allowed". It does change one that runs under reduced motion: the dimming's `transition: none` becomes a 0.15 s fade, and §2.2 ties WebKit's wheel faults to exactly that dimming. This seat's wheel on the cure (60 % of the strip, hero, 1440, reduced motion, WebKit, offsets every frame): the strip follows the wheel to 586 px, reaches member 1 (1036) in one frame at 481 ms, runs 12 px past and comes back at 596 ms. In the traced run with Next at 300 ms it then moves on by itself from 690 ms (1087, 1153 … 1813 px by 973 ms), so the observer commits member 2 with no press, and the Next goes to member 3; the untraced run on the cure and the trial's run show the same order (member 2 active 2 ms before the press, then member 3). 11.1.1's one run of the same cell committed nothing between the wheel and the press, and its Next landed on member 2; its offsets were not traced. The trial does what the cure does, so it is not the dip. The cause is not traced, and whether the one-frame arrival is WebKit's own snap under reduced motion or glass's is unread. Film the reduced-motion wheel in WebKit on 11.1.1 and the cure, with offsets, before 11.1.2 says that nothing slides under reduced motion; whether Safari does it is unread.

### Minor

1. **"Stays that size."** SITES (to value.js and daraksha) says the dots' tap target "is already 44 px, and stays that size", and STUDY says "that does not change for daraksha". The first half is measured. The second is about LT-18, which is placed in 11.1.2 and not built (no commit names it). Say "is already 44 px on 11.1.1".
2. **A press back during the fade-out runs the whole dip.** A press for the member on show while the strip fades out moves `heading` back, so the strip goes to 0, seats nowhere and fades in, a 240 ms blink for no change. P0a rule 6 turns a change undone inside a tenth of a second round from the value on screen. When the pending seat comes back to the member on show, cancel the fade-out and fade in from the opacity on screen.
3. **The easing fallbacks.** `ease("--ease-in", "ease-in")` and `ease("--ease-standard", "ease-in-out")` fall back to CSS keywords when a token is missing, a masking ladder under the owner's no-masking-fallback rule. The stylesheet beside it reads `var(--ease-out)` and `var(--spring-dock)` with none. Drop them, or say in the comment why the script differs.
4. **How the patch was checked.** `git apply` run inside `trees/`, which sits in glass-ui's own checkout, takes its paths from the repository's root, skips every one outside the current directory, and still exits 0. This seat's first check did exactly that. The patches do apply, with repo discovery stopped at `trees/` (`GIT_CEILING_DIRECTORIES`) and with `patch -p1`; §2.6's "both patches apply … with `git apply`" should say how.
5. **The fourth fold's trees are still on disk**: `trees/c4-base`, `c4-green`, `c4-near`, `c4-patchcheck` and three `tsc-*.txt` (2026-11-24 22:23 to 22:26). The brief's law deletes them; this seat leaves them, since they are not its own.
6. **Atlas's caption cuts under reduced motion** (`HeroStage.vue:304-307` at 83e3ab52, `transition: none`), so on atlas the strip now dips while the caption beside it swaps at once. The note to atlas could ask for the caption's fade to stay, shortened, under reduced motion, as the strip's does.

### Notes left open

- For the dip's 240 ms the strip's opacity makes it a backdrop root in Chromium, so a slide that holds a backdrop-filtered surface over a see-through slide would sample only the strip during the dip and the page again at its end. Neither consumer's slides do that as far as read (fourier's cards are opaque plates, `GalleryCard.vue:96-97`; atlas's previews are pictures). Not filmed.

### What stands

- **The patches**: as above. ROOT, STUDY and SITES pass register-lint.
- **The ink cells**, re-run on the cure: Chromium, every cell holds as §2.6 says: reduce on the hero, stage and 16rem strip at 0.283 to 0.285 at both widths, the seat 95 to 98 ms after the press and the fade-in 148 to 150 ms; retarget seats once, on member 2; turn seats twice and rests on member 2; motion rests on member 1 on both pages. WebKit, every cell holds too: 0.26 to 0.31 at the worst frame, the seat 101 to 119 ms after the press, the fade-in 146 to 149 ms. The fold's own films (`witness.green-fold4.*.json`) match its tables.
- **The named timeline** is unchanged by the fourth fold apart from `>`, and round 3's reading of it stands.
- **The neighbour guard** holds in the cells it was built for (the 16rem strip rests with the pressed member active in every reduce and motion cell, in this seat's runs and the fold's films, both engines); B-1 is the window it does not cover.
- **PagerDots**: the end-dot commit (3c24e5b4c) is on `u/glass-fixes-on-11.1.0` and not on release/11.1.1, and `PagerDots.vue:588-590` sets the coarse hit cell on release/11.1.1, as ROOT §6 says.
- **Consumers** (source, read-only): fourier's `GalleryFeaturedCarousel` (on its current branch) and atlas's `HeroStage` (sci-report 83e3ab52) put no opacity, transition or animation on the strip, so the dip's Web Animation replaces nothing of theirs; neither uses `useDeckSnap`, DeckStage's snap register or a member that clips. value.js, keyframes, gaggle and Home Assistant use no Carousel; daraksha (61b36f0) uses PagerDots only. Fourier and atlas meet B-1 under reduced motion.

### Files

- `critique-r3.md`: this section.
- This seat's trees (`trees/c5-base`, `c5-green`, `c5-near`, `c5-proto`, `trees/w`, its build and serve logs) are deleted and its three servers stopped. The probe lived in the session scratchpad.

## Round 5, the fifth critic (2026-11-28): holds after fixes, two items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, `critique-r3.md` (rounds 3 and 4), `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch`, `dip-trial.patch` and `tools/witness.mjs` in full, the fifth fold's films (`witness/*fold5*`), BM's row for this press (`BM/BM.md:171`, `BM/study/DESIGN.md:156`, `BM/study/pass-10/DESIGN.before-pass10.md:1728`), the canon's P0, P0a and P1 (`docs/precepts/motion-canon.md`), and the consumers' Carousels, read-only. release/11.1.1 is at f4a6ccaca now; its `src`, `tests` and `demo` are ca61ce5b6's to the byte. No source was changed and nothing was staged.

What this seat ran:

- `git archive release/11.1.1` into `trees/c6-base`, `c6-green`, `c6-near` and `c6-dip` (`node_modules` linked to the repo's). `cure.patch` applies with `git apply --check` (repository discovery stopped at `trees/`) and with `patch -p1`; `near-snap.patch` and `dip-trial.patch` each apply after it.
- vitest, two workers: 19 of 19 on the cure (snap-travel's 13 and the Carousel and deck contract files); the cure's snap-travel on 11.1.1 fails 12 of 13, as §2.7 says. vue-tsc on `tsconfig.src.json` is clean on the cure, on the cure with `near-snap.patch` and on the cure with `dip-trial.patch`.
- All four demos built with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 3459 B on 11.1.1, 1176 + 606 + 1997 = 3779 B on the cure (+320), as §3 says; 3801 B with `near-snap.patch` (minor 1); 4032 B with `dip-trial.patch`. The library diff is +251 −105 in seven files, the stage +7 −3, the test +294, as §3 says.
- Chromium is Playwright's headless shell 149.0.7827.55 with the GPU lane flags; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`. The guard admitted builds and browser runs again from about 11:57 (75 GB free).
- **GREEN, filmed** (the films the fold could not take): `witness.mjs --cells swipe,wheel,wheelbare,seatend` and `--cells reduce,retarget,turn,motion,model,start` on the cure in Chromium (`witness/witness.c6-green-b1.chromium.json`, `witness.c6-green-ink.chromium.json`); in WebKit, the same cells less `swipe` (`witness/witness.c6-green-wk.webkit.json`).
- This seat's probe (the witness tool with three more cells, in the session scratchpad; its films beside it, not kept): `regrab`, a touch swipe toward member 1, the press for member 2 60 ms after the lift, then 200 ms after the lift either a swipe back (20 % to 80 % of the strip in 150 ms) or a finger held still on the strip for 600 ms, under reduced motion and with motion allowed (Chromium); `wheelback`, a 60 % wheel, the press for member 2 at once, then 100 ms later a 60 % wheel back, under reduced motion (both engines); `turnearly`, the dip trial's turn with the second press 110, 120 and 130 ms after the first (Chromium). Each on the cure and on 11.1.1 where it applies.

### Verdict

The orchestrator's ruling is carried out. The dip is out of 11.1.2, a press at rest under reduced motion seats in the frame after it, and every cell the brief named now lands on the cure. In Chromium, filmed here on GREEN: a press 0 to 300 ms after a swipe's lift lands 8 of 8 at 1440 (Next) and 8 of 8 at 390 (the dot), where 11.1.1 lands 4 of 8 and its dot does not move the strip; a press 0 to 300 ms after a 60 % wheel lands 4 of 4 at each width, where 11.1.1 lands 2 of 4 and 0 of 4; a second press inside a seat's `scrollend` lands 4 of 4. The wheel rule makes Chromium's wheel presses at 0 and 100 ms seat 139 and 149 ms later than hold 1 did (796 and 811 ms into the film, against 657 and 662), as §2.7 predicted. Every ink, model and start cell holds. In WebKit, filmed here on GREEN: a press 0 to 300 ms after a 60 % wheel lands 4 of 4 at 1440 and 4 of 4 at 390, including the 390 press at 0 ms that hold 1 lost to member 3 (the cell the wheel rule is for; 11.1.1's dot does not move the strip at 390); a second press inside a seat's `scrollend` lands 4 of 4; a press at rest seats 5 to 14 ms after it with no offset between; every ink, model and start cell holds. §13 is the section the brief asked for, its frame shares are right, and SITES and STUDY say what 11.1.2 does under reduced motion.

Two items block. The hold that cures B-1 outlives the reader's next gesture: under reduced motion a swipe or a wheel made after a waiting press is undone by a cut to the pressed slide 0.18 to 0.95 s after the gesture ends, and a finger resting on the strip takes a whole slide's jump under it (B-1). And with motion allowed, at 390, a dot press 0 to 120 ms after a lift slides the strip to the pressed slide and then cuts it a whole slide back in one frame, which the record calls "lost" and "no regression" (B-2).

### Blocking

**B-1. Under reduced motion a waiting press overrides the reader's next gesture with a cut.**

Claim: cause 9 ("the press holds the strip's reports from its own frame and seats once the strip rests ... on the last member pressed for"), §1.1, STUDY ("now it holds back the strip's own reports, lets the strip stop, and then puts the slide pressed for in place") and the note to atlas.

The mechanism, read from the patch: a reduced press made while `moving` sets `waiting` and takes the hold (`programmatic`). From then on `commit()` drops every report, and `go` runs at the next `scrollend` (or 150 ms with no scroll event) and seats `heading`, instant. Nothing in that path asks whether the reader has touched or wheeled the strip since the press. With motion allowed the same press releases its hold at `scrollend` and commits `restingOn()`, so there the reader's later gesture wins.

Evidence (Chromium, the hero; the press is for member 2, 60 ms after a swipe's lift; offsets in px):

| | 11.1.1, reduced motion | the cure, reduced motion | the cure, motion allowed |
|---|---|---|---|
| a swipe back 200 ms after the lift, 1440 | the press travels on under the backward drag and takes it in one frame at its end (2072 → 1165, the note below); rests on member 1, member 1 active (the active member 2, then 1) | the strip follows the swipe back to member 0 (0 px by 1175 ms), then **cuts 0 → 2072 in one frame at 1187 ms**, 636 ms after the reader's lift; member 2 active throughout | rests on member 1, member 1 active |
| the same, 390 | no step over 75 px; rests on member 0, member 0 active | to 0 px by 1059 ms, then **cuts 0 → 844 at 1067 ms**, 531 ms after the lift | rests on member 1, member 1 active |
| a finger held still on the strip from 200 ms after the lift for 600 ms, 1440 | the press travels to 2072, then the strip jumps 2072 → 1036 under the finger (852 → 886 ms) | the swipe settles on 1036, then **1036 → 2072 in one frame at 833 ms, with the finger down** (it is down 376 to 984 ms) | travels on to 2072 under the finger |
| the same, 390 | the dot does not move the strip; no step over 52 px | **422 → 844 in one frame at 729 ms, with the finger down** (373 to 983 ms) | 844 → 418 in one frame (B-2) |

| a 60 % wheel, the press at once, a 60 % wheel back 100 ms later (reduced motion) | 11.1.1 | the cure |
|---|---|---|
| Chromium, 1440 | no step over 40 px; rests on member 1, member 1 active (the active member 2, then 1) | the wheel takes the strip back to 0 px by 1312 ms, then **0 → 2072 in one frame at 1465 ms**; member 2 active throughout |
| Chromium, 390 | the dot does not move the strip; rests on member 1 | back to 0 px by 755 ms, then **0 → 844 at 763 ms** |
| WebKit, 1440 | rests on member 0, member 0 active (the active member 2, 1, then 0); no step over 192 px (WebKit's own smooth scroll) | the wheel takes the strip back to 79 px by 1610 ms, then **0 → 2072 in one frame at 2143 ms**, about 0.95 s after the reader's last wheel event |
| WebKit, 390 | the dot does not move the strip; rests on member 0 | back to 79 px by 1434 ms, then **0 → 844 at 1970 ms**, about 0.79 s after the last wheel event |

So the reader's own swipe or wheel, made after the press, runs to rest and is then thrown away by a two-slide cut that no input made at that moment, while the dots and the caption showed the pressed slide the whole time. The hold also invites it: for the 0.4 to 0.7 s it waits, the press shows on the strip only as the slide on screen dimming to 0.7, so a reader who thinks the press missed swipes again. On 11.1.1 the reader's later gesture decides where the strip rests (at 1440 after its own one-frame catch-up when the gesture came during the press's travel), and on the cure it decides with motion allowed. The finger held on the strip is the same fault: at 390 the cut lands under a resting finger, where 11.1.1 did nothing. The laws: P0 ("Nothing teleports ... a cut"), the ratified row (it rules that the press arrives at once, not that a cut arrives half a second after the reader's next gesture), and the record's own carry law (a held finger keeps the picture 1:1).

The cure, at the root: the hold belongs to the press only until the reader takes the strip back. While a reduced press waits, a touch or pen `pointerdown` on the strip, or a wheel event against the direction the press goes, drops it: `waiting` and its timers go, the hold is released, and at the strip's next `scrollend` it commits `restingOn()`, as the motion path's release does. A wheel event in the press's own direction is the coast of the gesture the press was made in, and keeps the wait (the WebKit rule stands). A few lines in `scrollTo`, with a unit test that a pointerdown or a reversed wheel during the wait seats nothing and commits where the strip rests. Add `regrab` (back and hold) and `wheelback` to the witness, under reduced motion in both engines (Chromium only for touch), holding when the strip rests where the reader's last gesture leaves it, with that member active, and no offset step over a smooth scroll's own after the reader's lift.

**B-2. With motion allowed, at 390, a dot press made just after a lift slides to its slide and then cuts a whole slide back in one frame.**

Claim: §1.1 ("At 390 with the dot it does not hold: a press 0 to 120 ms after the lift is lost, the swipe's settle winning over the smooth scroll, so the strip rests on member 1 ... so this is no regression"), §2.7's M-1 paragraph, and the outward sentences: STUDY ("After it, in Chromium, every swipe, flick, carry, trackpad gesture and press runs with no backward step and rests exactly on its slide") and the note to atlas ("In Chromium every swipe, flick, carry, trackpad gesture and press then runs with no backward step and rests exactly on its slide").

Evidence: the largest one-frame step of the strip's offset in the `swipe` cells at 390 with motion allowed (Chromium, the dot for member 2, 0 to 300 ms after the lift):

| build | 0 ms | 40 | 60 | 80 | 120 | 160 to 300 |
|---|---|---|---|---|---|---|
| 11.1.1 (`witness.v1111-fold5`) | 38 | 38 | 38 | 38 | 38 | 36 to 38 (the dot does not move the strip) |
| plain (`witness.plain-fold5`) | **430** | **428** | **427** | **425** | **423** | 46 to 50 |
| hold 1 (`witness.hold1-fold5`) | **430** | **428** | **427** | **426** | **423** | 45 to 47 |
| GREEN (`witness.c6-green-b1`, this seat) | **431** (844 → 413, 568 → 602 ms) | **429** | **427** | **425** | **425** | 47 to 54 |

In every lost cell the smooth scroll reaches member 2 (844 px), the first `scrollend` fires, and in the next frame the strip is back at 413 to 421 px, where the swipe's own snap was going; the observer then commits member 1. The fold's own films hold the same cut in all five cells; §2.7's table reads only where the strip rests. So the dot that did nothing on 11.1.1 now carries the slide over and cuts it back, a 426 px backward jump on atlas's phone shape: the fault this study exists to cure, brought back by the cure. The regrab cell with a held finger shows the same cut at 390 (844 → 418, 609 → 647 ms).

The cure, at the root: the reduced path already knows how. A press made while the strip still settles from a touch (it has scrolled since it last rested and no programmatic scroll is running) holds the strip's reports from its frame and sends its smooth scroll once the strip rests. §1.1 names this and defers it to 11.3.0; with the cut on record it belongs in 11.1.2, or the outward sentences above go and the owner is told the phone case cuts. Its cost is a press whose travel starts after the settle, 249 to 566 ms after the press at 390 on hold 1's reduced films. Witness: the 390 `swipe` cells with motion allowed hold when the press lands and no one-frame step exceeds the smooth scroll's own (about 50 px at 390 here), and the 1440 cells keep 8 of 8.

### Major

**M-1. The reduced-motion wheel's moves in WebKit are glass's, not the engine's alone.** §2.7 (round 4's M-2): "So both moves after the commit are WebKit's own snap ... that is the engine's snap, not a press"; STUDY: "That is WebKit's own snap, and Safari is unread." The bare-strip control the guard refused is filmed here (`wheelbare`, WebKit, the hero's strip and member classes with no Carousel, reduced motion, the same 60 % wheel). At 1440 the bare strip follows the wheel to 586 px and settles onto member 1 over about 870 ms (686, 784, 874, 957 … 1036 px), with no step over 58 px, and rests there. The cure on the same wheel (`none`, and `none-nofade` with the dimming's transition off) jumps 586 → 1036 in one frame at the commit (421 → 437 ms; 435 → 453 without the fade), then travels on by itself from 674 ms to member 2 (2072 px by 1.5 s). At 390 all three rest on member 1 the same way. So the engine moves the strip, but what sets it off is in the Carousel, and with the fade ruled out the commit's other changes to the members (`inert`, `aria-hidden`, `data-state`) are the ones left to try; §2.2's own variant table found that WebKit snaps a wheel on when the members are restyled at the commit. 11.1.1 travels on too, so the second slide is not new, but its first move was 11.1.1's smooth echo over about 180 ms, and on the cure it is a 450 px cut on a reader's own wheel under reduced motion. Change the two sentences, name the trigger by removing the commit's member changes one at a time, as §2.2 did, and say in STUDY and the note to atlas that in Playwright's WebKit a 60 % wheel at 1440 cuts to the next slide and then slides one further under reduced motion (Safari unread).

**M-2. The dip trial does not turn round from the opacity on screen when a press comes during its in leg.** §13: "A press during the in leg fades out from the opacity on screen over the whole 100 ms." `dip-trial.patch` calls `shown?.cancel()` and then reads `getComputedStyle(el).opacity`, which by then is the strip's own 1, so the out leg starts from 1. The fold's own `turn` film shows it (1440: 0.786 at 217.6 ms, the press at 224, then 0.99 at 234.8 ms), under the cap only because that press came late in the leg. This seat's `turnearly` on the dip build, Chromium: a second press 15 to 20 ms into the in leg takes the strip from 0.09 to 0.37 to 0.92 to 1 within one 60 Hz frame (0.57 to 0.85 of its ink, 1440 and 390, four of four), past P0a's two fifths, and then fades it out. Read the opacity before the cancel, as `reveal()` already does.

**M-3. §13's hold keeps the strip invisible for as long as the settle takes, and carries B-1.** In the trial, after a swipe the strip sits at opacity 0 from about 100 ms after the press until the settle ends: it seats 358 to 665 ms after the press at 1440 (§13's own figures), so the strip is gone for longer than the whole dip. A reader who swipes in that time drags a strip that is not drawn, and the seat then overrides that swipe as in B-1. A design that keeps both laws: hold the reports from the press, let the strip finish the reader's settle in sight, start the out leg only once it rests, and drop the press on the reader's next gesture (B-1). State the choice in §13 for BM's parts minor.

### Minor

1. **`near-snap.patch` adds 22 B now, not 32.** On the cure it measures 1186 + 606 + 2009 = 3801 B against 3779. STUDY says "It adds 32 bytes" and ROOT §4 says "+32 B gzip over the fourth fold ... not rebuilt on the fifth". Say 22 B.
2. **§13's in-leg curve and P1.** P1 names `--ease-standard` and `--ease-out` as the effects curves. §13 rides `--ease-apple` in and `--ease-in` out, and checks only P0a. Say in §13 that P1 admits any `--ease-*` bezier for an effect, or put the curve to the owner with linear.
3. **GREEN is now filmed.** ROOT's fifth-fold paragraph, §2.7 ("Not filmed: GREEN in a browser"), §3 (near-snap not rebuilt), §11's first bullet, §12 ("GREEN has no film yet"), STUDY ("That last rule is tested in code but not yet filmed in a browser") and the reasoning built on hold 1 can cite this seat's films (`witness/witness.c6-green-*.json`) and say what they show. In Chromium the predictions in §2.7 held to the cell.

### Notes left open

- **A swipe during a press's travel, with motion allowed, is applied in one frame at the travel's end, on 11.1.1 as on the cure (Chromium, 1440).** During the regrab cell's swipe back the strip keeps travelling forward under the backward drag (1184 → 2071 px), then takes the drag in one frame when the smooth scroll's `scrollend` fires: 2072 → 1177 on the cure, and on 11.1.1 2090 → 1213 with motion allowed and 2072 → 1165 under reduced motion (11.1.1's reduced press travels too). Not a regression, and not jitter the study filmed before. If a programmatic smooth scroll can be stopped from script when the reader takes the strip (an instant scroll to the offset on screen at `pointerdown`, untried), B-1's rule would cover it too.
- The wheel listener also hears vertical wheels over the strip, so a page scroll that passes over the Carousel arms the 150 ms wait. A reduced press made within 150 ms of one seats up to 150 ms late. Reasoned from the code, not filmed.

### What stands

- **The patches, tests, typecheck, bytes and line counts**, as above. ROOT, STUDY, SITES and this section pass register-lint, and no comment the patches add to `src` carries an id.
- **B-1 of round 4, re-read on GREEN.** Every cell lands, in both engines (the verdict above). The hold is the root cure the brief named for a press that comes while the strip settles, and the wheel rule is the one WebKit's early `scrollend` needs.
- **The at-rest seat**: in Chromium the seat comes 2 to 12 ms after the press, with no offset between, on the hero, the stage and the 16rem strip at both widths; `retarget` and `turn` seat once a press and rest on member 2; `motion` rests on member 1 on both pages; `model` and `start` hold. The seat frame is a cut by the ratified row.
- **§13's numbers.** Computed here from release/11.1.1's tokens, a 100 ms 0-to-1 fade lands at most 0.254 (`--ease-in`), 0.361 (`--ease-apple`), 0.416 (`--ease-standard`), 0.442 (`--ease-out`) and 0.167 (linear) of its travel in one 60 Hz frame at the worst phase, and 0.315, 0.442, 0.501, 0.516 and 0.210 over one 21 ms frame, as §13's table says. `--exit-curve` reads 0.190 on release/11.1.1, and master aliases it to `--ease-out`.
- **BM's side**: `BM/BM.md:171` already books the dip as BL's row in BM's parts minor and points to §13, so two tranches no longer carry two dips.
- **Consumers** (source, read-only): atlas's `HeroStage` (sci-report 83e3ab52) pages with `deck.next()` and `deck.prev()` on a full-width strip with `--carousel-gutter: 2rem`; its glass line's autoplay (9235d026c) never plays under reduced motion, so it cannot set off the hold. Fourier's `GalleryFeaturedCarousel` (`projection="none"`, on its current HEAD) sets no opacity, transition, wheel or touch handling of its own. value.js mentions the Carousel only in docs, and keyframes, gaggle, daraksha and Home Assistant import none (daraksha uses PagerDots). DeckStage rides the same arm (`DeckStage.vue:57`), so B-1 and B-2 reach it too; no consumer uses it. Fourier and atlas meet B-1 under reduced motion and B-2 at a phone width.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c6-green-b1.chromium.json`, `witness.c6-green-ink.chromium.json`, `witness.c6-green-wk.webkit.json` and their `run-c6-*.log`: GREEN's films (gitignored, kept for the next fold).
- This seat's trees (`trees/c6-base`, `c6-green`, `c6-near`, `c6-dip`), their build and serve logs and the picture cache are deleted and its three servers stopped. The probe and its own films lived in the session scratchpad.

## Round 6, the sixth critic (2026-11-28): holds after fixes, two items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, rounds 3 to 5 above, `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch`, `dip-trial.patch` and `tools/witness.mjs` in full, the sixth fold's films (`witness/witness.c7-*.json`), the canon's P0a and P6 (`docs/precepts/motion-canon.md`) and the consumers' Carousels, read-only. release/11.1.1 is at 82d8691c8; its `src`, `tests` and `demo` are ca61ce5b6's to the byte. No source was changed and nothing was staged.

What this seat ran:

- `git archive release/11.1.1` into `trees/c8-base`, `c8-green`, `c8-f5` and two trial trees (`node_modules` linked to the repo's). `cure.patch` applies with `git apply --check` (repository discovery stopped at `trees/`) and with `patch -p1`, and the patched files equal the fix seat's GREEN; `near-snap.patch` and `dip-trial.patch` each apply after it, both ways. `c8-f5` is the fifth fold: the cure with the fifth fold's `useDeckSnap.ts`, the one library file the sixth fold changes.
- vitest, two workers: 22 of 22 on the cure (snap-travel's 16 and the Carousel and deck contract files). The cure's snap-travel fails 15 of 16 on 11.1.1 and its three new tests on the fifth fold, as §2.8 says. vue-tsc on `tsconfig.src.json` is clean on the cure.
- Builds with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 3459 B on 11.1.1, 1172 + 606 + 2118 = 3896 B on the cure (+437), 3779 B on the fifth fold, as §3 says.
- Chromium is Playwright's headless shell 149.0.7827.55 with the GPU lane flags; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`, servers on 5581 to 5586.
- The fold's cells on this seat's builds: `motion,swipe,regrab,wheelback` in Chromium on 11.1.1, the fifth fold and the cure; `motion,wheelback` in WebKit on all three, and `wheel` on the cure.
- This seat's probe: the witness tool with seven more cells, in the session scratchpad with its films, not kept. `wheelM` is the `wheel` cell with motion allowed (both engines). `vtouch` is the regrab cell's swipe and press, then 200 ms after the lift a touch on the strip that moves 250 px up and none sideways (Chromium, both modes). `wheelsame` is a 60 % wheel, the press at once, and 250 ms later a second 60 % wheel the same way (both engines, both modes). `cont` is one continuous wheel of 2.6 strip widths in 16 ms steps, with the press made a third of the way through (WebKit, both modes). `diag` is six vertical wheel steps over the strip at rest, with no sideways delta or with ±1 px, then Next at once (both engines, both modes). `wheelpv` is the reduced `wheel` cell's presses at 0 and 100 ms with the neighbours' dimming held at 1 (WebKit). `resizelag` is a press after a resize at rest, timed to the strip's first move (WebKit).

### Verdict

Round 5's two blocking items are cured in Chromium as the fold says, and the witness bites. On this seat's builds the regrab cells hold 8 of 8 on the cure, where the fifth fold fails 8 of 8 (seven cuts of 207 to 2072 px, and one press that travels on under a held finger) and 11.1.1 fails 4 of 4 at 1440 (three cuts of 898 to 1036 px, one travel under the finger). The wheel back holds at both widths in both engines on the cure, where the fifth fold cuts 2072 px at 1440 in both engines and 844 px at 390 in WebKit; so the WebKit wheel back now has a RED beside its GREEN, which §11 says the fold could not film. The dot pressed 0 to 300 ms after a lift at 390 with motion allowed lands 8 of 8 with no step over 54 px, where the fifth fold slides to it and cuts 424 to 431 px back in five cells.

Two items block, both from the sixth fold's own new rules. The wait with motion allowed also covers a wheel's coast, and no cell filmed that: in WebKit a press made just after a trackpad gesture now cuts, 507 px forward at 1440 (then a slide on and a slide back) and 192 px back to the first slide at 390, where the fifth fold, which sent its smooth scroll at once, had no cut (B-1). And the drop takes any touch on the strip as the reader taking it back, including one that only moves up or down, a page scroll begun on the strip: the press is lost and the dots step back, where 11.1.1 lands it at 1440 and the fifth fold at both widths (B-2).

### Blocking

**B-1. With motion allowed, in WebKit, a press made just after a trackpad gesture cuts.**

Claim: §2.8 ("The wait covers both modes"), §11 ("A press with motion allowed made just after a wheel, in either engine: the wait covers it, but no cell films it"), STUDY ("A press made 0 to 300 ms after a trackpad gesture's last step lands every time, in both engines and at both widths"; "every swipe, flick, carry, trackpad gesture and press runs with no backward step") and the note to atlas.

Evidence (`wheelM`: a 60 % wheel on the hero, then the press 0 to 300 ms after its last event, Next at 1440 for the member after the one then active, the dot for member 2 at 390; offsets in px, times from the film's start):

| WebKit 26.5, motion allowed | 11.1.1 | fifth fold | GREEN |
|---|---|---|---|
| 1440, 0 ms (Next for member 1) | its wheel snaps back after each step (§2.2), so the strip is at 0 at the press; it travels to member 1 with two steps back of about 30 px, the active member 1, 0, 1 | travels 559 → 1036 over 570 ms, no step over 80 | **529 → 1036 in one frame** (546 → 560 ms, the press at 552); WebKit then slides it on by itself to 2072 (651 to 1509 ms), and the waiting press, released by its idle floor after that slide, slides it back to 1036 (1679 to 1859 ms, one frame of 194 px) |
| 1440, 100 to 300 ms | lands | lands | lands; at 200 and 300 ms the strip stops on member 1 and starts again |
| 390, 0 ms | the dot does not move the strip (cause 7) | travels 192 → 844 (589 to 1268 ms); the active member 2, 1, 2 | **192 → 0 in one frame** (535 → 554 ms, the press at 548), WebKit's snap takes it to member 1 (640 to 1290 ms), then the press's travel to member 2; the active member 2, 1, 2 |
| 390, 100 ms | the dot does not move the strip | travels 192 → 844 (651 to 843 ms) | **192 → 0 in one frame**, 5 ms after the press, then travels 0 → 844 |
| 390, 200 and 300 ms | the dot does not move the strip | lands | lands |

The fold's WebKit film has no motion-allowed wheel cell, so its cut test never ran on this case.

The mechanism, read from the patch and the films. The fifth fold sent a motion-allowed press's smooth scroll in the press's own task. The sixth fold holds a press made within 150 ms of a wheel event and sends nothing, so in the frame after the press no scroll of this arm's is running on a strip the wheel has left between two members, and the press's commit changes two members' dimming. In every GREEN cell above the cut comes in that frame, and in none of the fifth fold's. That WebKit answers the dimming's change mid-gesture with a one-frame snap is §2.8's M-1 finding under reduced motion; with motion allowed it is inferred from the timing and not filmed with the dimming held.

The laws: P0 (no cut), the study's own aim (no backward step and no jump in any gesture), and the brief's test (a press lands where 11.1.1 lands it or better): here the fifth fold landed every cell without a cut.

The cure, at the root: the wait with motion allowed exists for a touch's settle, which a smooth scroll sent into it resumes at its `scrollend` (round 5, B-2). A wheel's coast does not need it: send the smooth scroll at once, as the fifth fold did, and keep the hold past the wheel's own early `scrollend`. Two trials, built and filmed the same way:

- Trial 1 is the cure with one change: with motion allowed a press waits only when a finger or pen has been on the strip since it last rested (a flag set at a touch `pointerdown`, cleared in `rest()`). In WebKit the 1440 press at 0 ms travels 559 → 1036 with no step over 81 px, and the 390 presses at 0 and 100 ms travel 192 → 844, as on the fifth fold: no cut. In Chromium the swipe cells hold 32 of 32 and the regrab cells 8 of 8, as on GREEN, but the wheel presses at 0 and 100 ms bring back the fifth fold's step back of the active member (2, 1, 2) at both widths, with no offset cut.
- Trial 2 is trial 1 with a seat whose release ignores a `scrollend` that comes while a wheel is still armed (the wheel's own scroll ending, not the seat's). In WebKit the wheel presses travel with no cut at both widths (the bound's flags at 390, and one at 1440, are WebKit's own smooth frames; minor 4), and the 390 press at 0 ms no longer steps the active member back. In Chromium the wheel presses at 1440 land 4 of 4 with no step back, the swipe and regrab cells hold 32 of 32 and 8 of 8, and at 390 the presses at 0 and 100 ms still step back once (2, 1, 2): the wheel's `scrollend` there comes just after the 150 ms window.

So the cure needs both halves: no wait for a wheel with motion allowed, and a hold that outlasts the wheel's own `scrollend` (keyed to the wheel's pause and the strip's offset, for instance, not to the first `scrollend`). Trial 2 also leaves a gap of its own: a release that falls to the 900 ms floor makes no reconcile. Witness: `wheelM` in both engines at both widths, holding when the press lands, the active member never steps back, and no one-frame step goes over the cut bound.

**B-2. A touch that only moves across the strip's axis, a page scroll begun on the strip, drops a waiting press.**

Claim: the drop's comment ("The reader takes the strip back while a press waits"), cause 12 and §2.8 ("a `pointerdown` on the strip that is not a mouse's ... releases the hold"), set beside the rule the fold adds for the wheel: "A wheel across the strip's axis (a page scroll passing over it) no longer arms the wait". The notes to atlas and daraksha say a touch on the slides drops the press; they do not say a page scroll does.

Evidence (`vtouch`, Chromium, the hero: a touch swipe toward member 1, the press for member 2 60 ms after the lift, then 200 ms after the lift a touch that moves 250 px up the strip in 150 ms):

| Chromium 149, GPU lane | 11.1.1 | fifth fold | GREEN |
|---|---|---|---|
| reduced motion, 1440 | lands on member 2 (its press travels) | lands | **lost**: the active member 1, 2, then 1 at the touch-down (385 ms); the strip finishes the swipe's settle on member 1 (916 → 1036 px through the touch; 353 → 422 px at 390) |
| motion allowed, 1440 | rests 18 px past member 2 (cause 2), member 2 active | lands | **lost**, the same way |
| reduced motion, 390 | the dot does not move the strip | lands | **lost** |
| motion allowed, 390 | the dot does not move the strip | lands | **lost** |

The touch never moved the strip: the swipe's settle runs on through it at both widths. On a phone the strip covers much of the screen, so a page scroll begun on it just after a dot press is an ordinary gesture, and the dots then show the slide pressed for and take it back, the fault round 4's B-1 named.

The cure: drop on a touch that takes the strip, not on every touch. While a press waits, a touch on the strip pauses the wait, so nothing seats under a finger (the held-finger cell still holds), and its first move decides: along the strip's axis the press drops, as now; across it the press keeps waiting and seats when the strip rests; a lift with no move (a resting or held finger) drops it. Read the touch from `touchstart` and `touchmove` (passive), since a page pan cancels the pointer. Witness: `vtouch` at both widths in both modes, holding when the press lands with the pressed member active and no step back, and the regrab cells still holding. Not tried here.

### Major

**M-1. Under reduced motion, in WebKit, a press made just after a trackpad gesture reaches its slide by WebKit's own slide, and at 390 by a jump first.** Claim: cause 9 ("Under reduced motion a press never scrolls in sight"), STUDY and the note to atlas ("under reduced motion a press never slides: the new slide is put in place at once"), and §2.8 ("At 390 the wheel neither jumps nor slides on, as shipped"). The fold's GREEN WebKit film and this seat's agree. At 1440 the strip is already on member 1 when the press comes (the commit's one-frame jump, round 5's M-1), and WebKit then slides it on to member 2 over about 0.85 s (651 to 1509 ms for the press at 0 ms); the press's instant seat finds it there and never runs. At 390 the press at 0 ms is followed 13 ms later by a jump 234 → 422 in one frame, then a slide 436 → 844 over 650 ms; the press at 100 ms jumps 234 → 422 in the frame after it and seats 422 → 844 154 ms later, two cuts for one press. With no press, 390 does neither, so the press's own commit sets it off there. With the dimming held at 1 (`wheelpv`), neither width jumps or slides on: the strip finishes the reader's own settle on WebKit's snap and the press then seats once (1036 → 2072 at 1440, 422 → 844 at 390), as the ratified row has it. The witness passes the shipped cells because under reduced motion it judges only steps back. Put this in cause 9, STUDY and the note to atlas, and in question 5, whose B is then also the cure for the press; and judge any forward step after a reduced press other than its one seat.

**M-2. The coast keeps a waiting press through a reader's wheel that runs past it, then takes the strip back.** Claim: §11 ("Reasoned, not filmed") and the release note ("A swipe, a touch on the slides or a trackpad gesture made while it waits cancels it"). Filmed (`cont`, WebKit): under reduced motion, at 1440, the reader's wheel carries the strip to member 3 (3108 px by 2270 ms) and the press for member 1 then cuts it back two slides (3108 → 1036 at 2340 ms), 0.87 s after the last wheel event; at 390, 1266 → 844 in one frame. With motion allowed, which is new in the sixth fold, the 1440 press slides the strip back from 3108 to 1036 after the wheel (2435 to 2625 ms, frames of up to 365 px). 11.1.1 rests on member 3 under reduced motion at both widths, with no cut. The fifth fold rests on member 3 or 4 with motion allowed and cuts back as GREEN does under reduced motion. Under `scroll-snap-stop: always` one flick passes at most one slide, so a real trackpad meets this with a long drag; it is still the reader's later movement undone, the fault round 5's B-1 named. Drop a waiting press once the strip passes the member pressed for in the reader's direction, or make the release note and STUDY say what the rule does.

### Minor

1. **A page scroll with any sideways component still arms the wait** (`diag`). After six vertical wheel steps over the strip with a ±1 px sideways delta, a press at rest first moves the strip 158 to 183 ms after the press, in both engines and both modes, against 13 to 34 ms with no sideways delta. §2.8's sentence holds only for a wheel with none, and a trackpad's page scroll usually carries a little. Compare the two deltas (the strip's axis must dominate), or qualify the sentence.
2. **The fresh wheel the same way has no unit test.** It drops the press in WebKit as §2.8 says (`wheelsame`: GREEN rests where the second wheel leaves it, member 3, no step over 59 px; the fifth fold cut 1036 px back at 1440 and 422 px at 390 under reduced motion), but the test only turns the wheel back. In Chromium the press seated before the second wheel came, so the cell does not reach the drop there.
3. **The stop before the travel.** With motion allowed, a press made just after a swipe lets the strip come to rest on the slide it was settling on for 22 to 32 ms before its smooth scroll starts, in every GREEN swipe cell at both widths. §1.1, STUDY and SITES give the time it costs but not that the strip stops and starts again; say so, since the weight law reads it as momentum lost.
4. **The cut bound in WebKit at 390.** The bound is 1.25 times a one-slide smooth press at rest. A smooth scroll that travels a longer way (192 → 844 px after a wheel) takes frames of 98 to 123 px in WebKit, over the 91 px bound, so the fifth fold's and the trials' clean travels read as cuts there. Read a cut against the smooth scroll's own frames for its distance, or read the offsets.
5. **The fix seat's trees** (`trees/c7-base`, `c7-check`, `c7-dip`, `c7-f5`, `c7-green`, `c7-near`, `smoke`) are still on disk; the brief's law deletes them. This seat leaves them, since they are not its own.

### Notes left open

- In this seat's run the fifth fold lost one motion-allowed swipe cell at 1440 (40 ms after the lift: 2072 → 1035 in one frame at its smooth scroll's `scrollend`), where §2.8 records 8 of 8. So the settle comes back at 1440 too, and waiting for a touch's settle at both widths stands on it.
- `resizelag`: a press after a resize starts moving as soon as one with no resize, 8 to 37 ms after it in WebKit, so the wait does not mistake the engine's re-snap for a reader's gesture there. Chromium not run.
- §13 and `dip-trial.patch` were read and not refilmed. The trial rides the same wait and drop, so it carries B-1 and B-2.

### What stands

- **The patches, tests, typecheck and bytes**, as above. ROOT, STUDY and SITES pass register-lint, and no comment the patches add to `src` carries an id.
- **Round 5's B-1 and B-2 in Chromium**, as the verdict says. Under reduced motion every swipe cell lands 8 of 8 at both widths; 11.1.1 loses 5 of 8 at 1440 with 1036 px cuts back, and its dot does not move the strip at 390.
- **A press after a wheel with motion allowed, in Chromium.** GREEN lands 4 of 4 at each width with no step back (largest step 65 to 77 px at 1440, 41 to 47 at 390), where the fifth fold's active member steps back (2, 1, 2) at 0 ms at 1440 and at 0 and 100 ms at 390, and 11.1.1 loses the 0 ms press at 1440. STUDY's trackpad sentence holds in Chromium with motion allowed; B-1 is WebKit's.
- **The wheel back, the fresh wheel (WebKit) and the seat-end cells** hold on GREEN.
- **Consumers** (source, read-only). Atlas's `HeroStage` (sci-report 83e3ab52) pages with `deck.next()` and `deck.prev()` from a dock beside or under the strip, and its slides are links (`DashboardPreview`), so a tap on a slide while a press waits drops the press and then navigates. Fourier's `GalleryFeaturedCarousel` (`projection="none"`, `CarouselPager` in its header, glass 10.1.3) has card clicks and no pointer, wheel or touch handling of its own. Neither puts a control inside the strip, so no press is dropped by its own `pointerdown`. value.js, keyframes, gaggle, daraksha and Home Assistant import no Carousel (daraksha uses PagerDots). Atlas and fourier meet B-1 in Safari's engine with a trackpad and B-2 on a touch screen when they move to 11.1.2.

### Files

- `critique-r3.md`: this section.
- This seat's trees (`trees/c8-base`, `c8-green`, `c8-f5`, `c8-trial`, `c8-trial2`), their build and serve logs and PID files are deleted, and its six servers are stopped. The probe, the trials' diffs and the films lived in the session scratchpad.

## Round 7, the seventh critic (2026-11-28): holds after fixes, two items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, rounds 3 to 6 above, `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch` and `tools/witness.mjs` in full, the sixth fold's `cure.patch` as committed at e6c0bd7f6, the seventh fold's films (`witness/witness.c9-*.json`) and the consumers' Carousels, read-only. v11.1.1 is the tag (82d8691c8, published 2026-11-28). No source was changed and nothing was staged.

What this seat ran:

- `git archive v11.1.1`, `docs/` left out, into `trees/c10-base`, `c10-f6` and `c10-green`, each made its own git root with `node_modules` linked to the main checkout. `cure.patch` applies there with `git apply --check` and with `patch -p1`, and `near-snap.patch` applies after it. `c10-f6` is the tag with the sixth fold's `cure.patch`; its `useDeckSnap.ts` equals the fix seat's `c9-f6`, and `c10-green`'s `src` equals the fix seat's `c9-g2` (GREEN).
- vitest, two workers: 26 of 26 on GREEN (snap-travel's 20 and the Carousel and deck contract files). GREEN's snap-travel fails 19 of 20 on 11.1.1 and 4 of 20 on the sixth fold (minor 1). vue-tsc on `tsconfig.src.json` is clean on GREEN.
- Builds with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 3459 B on 11.1.1, 3896 B on the sixth fold, 1174 + 606 + 2237 = 4017 B on GREEN. The library diff is +288 −106 in seven files against the sixth fold's +283 −105, the stage +7 −3, the test +491, as §3 says.
- Three probes in the unit test's own harness (happy-dom, fake timers, the test file's stand-ins; scratchpad, not kept): a press under a finger that has held a still strip for 200 ms; a touch whose first 13 px run more up than sideways and which then drags the strip; and, with motion allowed, a press whose own `scrollend` lands inside the wheel's 150 ms window, followed by a swipe.
- Chromium is Playwright's headless shell with the GPU lane flags. One browser per run, a context per cell, every run under `guarded`, servers on 5601 to 5603. On GREEN: the fold's `motion`, `wheelM`, `vtouch`, `regrab` and `wheelback`, and two cells of this seat's, `diag` (the regrab cell's swipe and press, then 200 ms after the lift a touch that first moves 8 px sideways and 11 px up and then carries on 60 % of the strip sideways, a swipe back begun at a slant) and `wheelsame` (a 60 % wheel, the press at once, and 250 or 450 ms after the press a second 60 % wheel the same way), both modes, both widths. On the sixth fold and 11.1.1: `vtouch` and `diag`. The films are `witness/witness.c10-{green-a,f6-v,base-v}.chromium.json`.
- WebKit: one run of GREEN's wheel cells, three repeats of the 390 `wheelM` press at 0 ms, a shorter continuous wheel and a trial (below) was queued under `guarded --exclusive webkit` at 20:33. Other sessions' runs held the lock throughout, with about eight waiting, and the kernel zone rose from 15.45M to 15.80M by 20:50 (about 20,000 a minute; the guard refuses at 16M), so the run was stopped unrun at 20:50 (`witness/run-c10-green-webkit-stopped.log`). This seat has no WebKit film.
- The fix seat's films, read again: every one-frame step of every row, not only each cell's judged window, with each WebKit jump timed against the last change of the active member.

### Verdict

The fold carries out the ruling. In `useDeckSnap.ts` a press during a settle follows the three rules and nothing else: `scrollTo` waits only on rule 1's touch settle or rule 2's moving strip or armed wheel, `settle` seats once the strip rests with no wheel armed and no finger down, and `onTouch` and `onWheel` are rule 3. The sixth fold's closure, timer and listener per press and its pointer handler are gone. The patch is larger than the sixth fold's, as §3 says, and no branch the rules make redundant is left: each of the three readers, the idle rest in every engine and the release's wait is needed by a unit test or a film, so the brief's "smaller" is unmet for the reason §3 gives.

The films bear the fold out where it says they do. In Chromium, on this seat's builds: `vtouch` holds 4 of 4 on GREEN, where the sixth fold loses 4 of 4 at the touch-down (the active member 2, then 1, 385 to 397 ms) and 11.1.1 lands only reduced at 1440; `wheelM` lands 8 of 8 with no step over 77 px; `regrab` holds 8 of 8; the wheel back holds under reduced motion and rests on member 2 with motion allowed, as §2.9's table says. The slanted touch holds too, in both modes at both widths (the strip rests on member 0 with member 0 active), as on the sixth fold, where 11.1.1 cuts 853 and 829 px back at 1440. In WebKit, the fix seat's films match §2.9's table: `wheelM` on GREEN lands 8 of 8 with no cut, where the sixth fold cuts 477 and 478 px forward at 1440 and 192 px back at 390. Round 6's B-1 and B-2 are cured.

Two items block. The remedy the record offers the owner for the WebKit cuts left (question 5's B, no dimming) rests on a cause no film isolates, and the timing in the fix seat's own films points at a change the cure itself made (B-1). And the continuous-wheel cell cuts a slide back under the rules as ruled, which the fix seat may not change; it is the orchestrator's to rule (B-2).

### Blocking

**B-1. Every one-frame jump left in WebKit comes when a member's opacity leaves 1 or comes back to it, and the cure is what made that change a member's stacking context.**

Claim: §2.9, M-1 ("So question 5's B, no dimming under reduced motion, is still needed for a reduced press after a trackpad gesture to arrive in one frame in WebKit", and "Rule 2 cannot hold this back without holding the press's own commit, and with it the dots"); §2.9's wheel-back paragraph ("it is the dimming's snap of §2.2 and §2.8, met where the reader's wheel back crosses a commit"); question 5 ("So B is also the cure for that press").

Evidence: each one-frame jump of 150 px or more (and one of 130 px at 390, over that width's bound) in the fix seat's WebKit films that is not a press's own seat, timed against the last change of the active member before it.

| film, cell | the jump | rows (ms) | the last change of the active member | after it |
|---|---|---|---|---|
| GREEN, `wheel`, 1440, reduced, all six rows | 586 → 1036 | 422 to 450 | member 1, at 429 to 442 | 6 to 10 ms |
| GREEN, `wheel`, 390, reduced, the presses at 0 and 100 ms (M-1) | 234 → 422 | 538 → 556, 541 → 635 | member 2, the press, at 554 and 635 | 0 to 2 ms |
| GREEN, `wheelback`, 1440, reduced | 805 → 1036 | 800 → 815 | member 1, the drop, at 663 | 152 ms |
| GREEN, `wheelback`, 1440, motion allowed | 675 → 1036 | 766 → 780 | member 1, the press, at 555 | 225 ms |
| GREEN, `wheelback`, 390, reduced | 234 → 422 | 543 → 559 | member 2, the press, at 555 | 4 ms |
| GREEN, `wheelback`, 390, motion allowed | 552 → 422 (130 px) | 757 → 772 | member 2, the press, at 551 | 221 ms |
| GREEN, `cont`, 1440, reduced | 1232 → 1036, 1260 → 1036 | 478 → 497, 642 → 671 | member 1 at 353, member 2 at 507 | 144 and 164 ms |
| GREEN, `cont`, 390, reduced | 614 → 422 | 615 → 629 | member 2 at 460 | 169 ms |
| sixth fold, `wheelM`, 1440, motion allowed, 0 and 100 ms (round 6, B-1) | 558 and 559 → 1036 | 532 → 550, 561 → 652 | member 1, the press, at 549 and 652 | 0 and 1 ms |
| sixth fold, `wheelM`, 390, motion allowed, 0 and 100 ms (round 6, B-1) | 192 → 0 | 538 → 555, 541 → 639 | member 2, the press, at 551 and 629 | 4 and 10 ms |
| sixth fold, `cont`, 1440, motion allowed | 1288 → 1036, 2352 → 2072 | 590 → 605, 1137 → 1152 | member 1 at 386, member 2 at 935 | 219 and 217 ms |

The dimming fades over 0.15 s under reduced motion and 0.21 s with motion allowed (`--spring-dock-settle`). So every jump comes within 10 ms of a commit, when the member being dimmed leaves opacity 1, or within 20 ms of the fade's end, when the member being brightened reaches 1. 11.1.1 dims the same members at the same commits (§1.1: its reduced rule never applied), and its WebKit film (`witness.c9-v1111.webkit.json`) has no such jump: every one-frame step there of 150 px or more is a frame of a press's own smooth scroll.

What differs is the member's stacking context. v11.1.1's `.carousel-item` carries `scale: var(--member-scale, 1)`, and `scale: 1` under reduced motion, so every member always is one. The cure moves the scale to the content node and keeps it there (§1.1, "No stacking context under `projection="none"` or reduced motion"), so a member is a stacking context only while its opacity is below 1. Each commit now gives the dimmed member one at once and takes the brightened member's away only when its fade ends: the two moments in the table. §2.8's `wheelvar` fits: with `inert` or `aria-hidden` held the jump stays, with the opacity held at 1 it goes, and with the fade off (`none-nofade`) both changes come at the commit and so does the jump. §2.2's `travel-opc` fits too: the dimming moved onto the content node kept the forward snap, and there the content node changes the same way inside the snap area.

In the wheel-back cells with motion allowed no commit comes near the jump: at 1440 the active member changes at 555 ms and next at 1492, at 390 at 551 and next at 1459, and each jump comes at the end of the press's own fade. So "met where the reader's wheel back crosses a commit" does not describe them. Its control is not like for like either: in `wheelbackpv` with motion allowed the wheel's own commit came at 429 ms, so the press went for member 2 and the strip was travelling toward 2072, and the claim that "with the dimming held at 1 neither mode snaps" is read for reduced motion only.

This is inferred from the timing and the two stylesheets; no trial isolates it, since this seat's WebKit run did not start. So the record tells the owner that losing the dimming is needed while a one-rule cure that keeps it is untried, and the cause the films point at is a change the cure made.

The cure, at the root: give every member back the stacking context v11.1.1's members always had, `isolation: isolate` on `.carousel-item` (no layer, no paint change). If WebKit still re-snaps at a fade's start or end, add `will-change: opacity`, which also keeps a layer per member through the fade (about 19 MB of texture for a 1440 by 810 px member at 2x, so name the cost). Film `wheel`, `wheelM`, `wheelback`, `cont` and `wheelvar` in WebKit at both widths in both modes, and the ink, swipe, regrab and stage cells in Chromium. If the jumps go, the reduced press after a trackpad gesture arrives in one frame with the dimming kept, the wheel back keeps the hand in both modes, the reader's own 60 % wheel at 1440 no longer jumps (round 5, M-1), question 5 goes back to being about the look alone, and the release note's stacking-context line changes with it. If they stay, say so from the film. Until then, the sentences above say what the films show, that the jumps come when a member's opacity starts or stops changing, and not that B is needed.

**B-2. The continuous-wheel cell cuts a slide back under the rules as ruled.**

Claim: §2.9, M-2 ("The return under reduced motion is the rule as ruled"), STUDY ("is put back on that slide in one frame when the stroke stops") and the note to atlas, set beside the brief's bar: "no step back over 54 px in any cell, and no cut".

Evidence (`cont`, the fix seat's GREEN film, WebKit, reduced motion): at 1440 the reader's one stroke carries the strip to member 3 (3108 px), and the press for member 2, made a third of the way through it, then seats 3108 → 2072 in one frame at 2334 → 2481 ms, 0.85 s after the stroke's last event at 1483 ms. At 390, 1266 → 844 at 2054 → 2203 ms, 0.70 s after its last event. With motion allowed the strip rests where the reader leaves it (member 4) at both widths.

Rule 3 keeps the press through a wheel that carries on the same way, and rule 2 seats it in one frame once the strip rests, so the cut is what the ruling decides, and the fix seat may not add a fourth rule. The bar and the rules cannot both hold in this cell. The orchestrator rules one of two: the fourth rule §11 names (a waiting press drops once the strip passes the member pressed for in the reader's direction, a few lines in `onScroll`), or the bar excepts this cell and the outward notes keep saying what it does, as they now do.

### Major

**M-1. STUDY says the press after a trackpad gesture, with motion allowed, "lands every time" in WebKit, from one film that the fold says cannot tell GREEN from the build that lost it.** STUDY: "In WebKit, with motion allowed, it travels with no jump at both widths and lands every time", then "A build one change earlier lost the press made at once at 390 to WebKit's own snap ... that is a race in WebKit's timing, so one film of each does not tell the two builds apart." §11 says the same of the two WebKit films. The two builds differ only in the release, and the release does not decide where the strip rests: if WebKit's snap takes the strip to member 1 over the press's smooth scroll, GREEN's release waits 150 ms, finds it still and commits member 1, the dots 2 then 1, as the first build's did. So GREEN can lose that press too, by the fold's own reasoning. Say "landed in each cell of one film; the build before it lost the press made at once at 390 to WebKit's snap, and the two differ there only in WebKit's timing", or film repeats (this seat's three were in the stopped run). B-1's trial may end the race as well, since the snap that wins it starts at the press's commit.

**M-2. A hold that falls to the 900 ms floor while the strip moves makes no reconcile.** With motion allowed, rule 1 sends a press made just after a wheel at once, and its hold ignores every `scrollend` while the wheel is armed. If the press's own scroll ends inside that window, its hold lasts to the 900 ms floor, and if the strip is moving then, `release` returns before the reconcile and nothing reconciles later. In the unit harness on GREEN: a wheel, the press for member 2 at once, its `scrollend` inside the wheel's window, then a swipe that the strip reports as member 3 during the hold and that comes to rest after the floor: the strip rests on member 3 (1200 px) with member 2 active, and nothing corrects it, the disagreement cause 6 exists to cure. §2.9 says the floor's release "now reconciles as well, when the strip is still"; when it is moving, it does not. The fix seat's `cont` film with motion allowed sits on the edge of it: at 390 the observer committed member 3 at 1354 ms, 4 ms after the floor (the press at 450). A shorter continuous wheel, whose last member is crossed inside the hold, should show it in WebKit (this seat's `contshort` was in the stopped run). The cure: a floor release that finds the strip moving reconciles at the strip's next rest, as the drop does with one `scrollend` listener.

### Minor

1. **The sixth fold fails 4 of GREEN's 20 tests, not 3** (§2.9). The fourth is "commits where the strip rests when the page took it elsewhere during a press", whose 150 ms wait is new in GREEN.
2. **§11's held finger.** "A finger that came down before the press already holds it: the press waits under the finger." That holds only within 150 ms of the strip's last scroll event. After that the idle rest clears `moving`, and the press seats at once under the finger: in the unit harness, a finger held 200 ms on a still strip, then the press, sends `instant` under reduced motion and `smooth` with motion allowed, with the finger still down. 11.1.1 does the same, so it is no regression; the bullet should say what the code does.
3. **Two of §11's bullets are stale.** "A `scrollend` lost in a hidden document mid-scroll: not covered by the idle floor (it arms only where the engine has no `scrollend`)": the idle rest now runs in every engine (§2.9). "The wheel and pointer listeners are passive": the pointer handler is gone; the touch listeners are passive.
4. **The WebKit wheel-back row reads "4 of 4"** while each GREEN film in it holds a jump before its judged window, which opens at the last wheel event: 231 and 361 px forward at 1440, and at 390 188 px forward under reduced motion and 130 px back with motion allowed (B-1's table). The prose below the table names them; the table cell should too, or the cell should open its window at the press, as `wheelM` does, with the forward-step test that already spares the seat.
5. **"The only step over 54 px in any GREEN cell"** (§2.9, Chromium) is true of the judged windows. The reader's own swipe back runs 87 to 100 px a frame at 1440 before the window opens (the regrab cells, both builds).
6. **"About a third of a slide"** (STUDY, the note to atlas) fits the wheel back with motion allowed (361 of 1036 px). Under reduced motion the jump is 231 px, about a fifth.
7. **A slanted touch in an engine that delivers every move.** Rule 3 decides on the first move past 10 px, by its larger delta. In the unit harness, a touch that first moves 8 px sideways and 11 px up and then drags the strip from 300 to 0 px is read as a page pan, the press waits on through the reader's drag and then seats `instant` on member 2. In Chromium the film holds, since the engine does not deliver the first small moves and the first move the page sees is the sideways one. Whether Safari delivers them is unread. A drop on a scroll of the strip while a finger whose first move read across is still down would make the reading independent of the engine's slop.

### Notes left open

- `wheelsame`, Chromium, GREEN: a second wheel the same way 250 or 450 ms after a press made just after a wheel. Under reduced motion it drops or follows the press and the strip rests where the second wheel leaves it, member 3, at both widths. With motion allowed the press has already gone (rule 1) and the second wheel leaves no mark at 1440 (both gaps) and at 390 after 250 ms, the strip resting on member 2; at 390 after 450 ms it follows the second wheel to member 3. No cut, no step back over 53 px. It is §1.1's last bullet for a fresh wheel.
- Rule 1's touch flag outlives the touch: after any touch on the strip, until the next wheel, a press made while the strip moves from a keyboard or a scrollbar drag waits for rest too. It costs only a later start.

### What stands

- **The patches, tests, typecheck, bytes and line counts**, as above. ROOT, STUDY, SITES and this section pass register-lint. No comment the patch adds to `src` carries an id; "LAW 1" and "LAW 3" are 11.1.1's own words.
- **The three rules in the code**, as the verdict says, and the unit test's twenty cases for them.
- **Round 6's B-1 and B-2**: cured, in the fix seat's WebKit films and this seat's Chromium films.
- **Round 6's M-1 and M-2**: answered as the brief asked, M-1 said and filmed (`wheelpv`) and M-2 placed under rule 3. B-1 and B-2 above are about what each concludes.
- **The fix seat's tables**: re-read against its films, they match, apart from minors 1, 4 and 5.
- **Consumers** (read-only). sci-report's origin/master (bbcbd503, 2026-09-23) has no Carousel; HeroStage is read at 83e3ab52, as rounds 3 to 6 read it: `projection="travel"`, full-width slides, `--carousel-gutter: 2rem`, `deck.next()` and `deck.prev()` from the dock, slides that are links, and a caption with `transition: none` under reduced motion. The dimming applies only under `projection="travel"`, so atlas meets B-1's jumps in Safari's engine. Fourier's `GalleryFeaturedCarousel` on origin/master (89337ad, glass 11.1.0) uses `projection="none"` with 16rem cards and a `CarouselPager` in its header, so its members never dim and B-1 does not reach it; a tap on a card while a press waits drops the press (rule 3) and opens the card. Neither handles a wheel or a touch of its own. value.js, keyframes, gaggle, daraksha and Home Assistant were not read again this round.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c10-{green-a,f6-v,base-v}.chromium.json` and `witness/run-c10-*.log`: this seat's Chromium films and logs, and the stopped WebKit run's log (gitignored).
- This seat's trees (`trees/c10-base`, `c10-f6`, `c10-green`), their build, serve and typecheck logs and PID files are deleted, each tree logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and its three servers are stopped. The probe (the witness tool with `diag`, `wheelsame`, a shorter `cont` and the `will-change` trial) and the unit probes lived in the session scratchpad. The fix seat's `trees/c9-*` are still on disk; this seat leaves them, since they are not its own.

## Round 8, the eighth critic (2026-11-29): holds after fixes, three items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, rounds 3 to 7 above, `ROOT.md`, `STUDY.md`, `SITES.md` and `cure.patch` in full, the eighth and seventh folds' films (`witness/witness.c11-*.json`, `witness.c9-*.json`), the release train's carousel lines (`driver/RELEASE-TRAIN.md`, D2 and B2) and the consumers' Carousels, read-only. No source was changed and nothing was staged.

What this seat ran:

- `git archive v11.1.1` (82d8691c8), `docs/` left out, into `trees/c12-base`, `c12-f6`, `c12-g7` and `c12-green`, each made its own git root with `node_modules` linked to the main checkout. `cure.patch` applies with `git apply --check` (repository discovery stopped at `trees/`) and with `patch -p1`, and `near-snap.patch` applies after it. `c12-f6` is the tag with the sixth fold's `cure.patch` as committed at e6c0bd7f6. `c12-g7` is GREEN with the floor's reconcile taken back out (`if (programmatic > 0 || moving) return;` ahead of the reconcile, the release as §2.9 and round 7 describe the seventh fold's): it fails the eighth fold's new unit test and passes the other 20, as §2.10 says of the seventh fold.
- vitest, two workers: 27 of 27 on GREEN (snap-travel's 21 and the Carousel and deck contract files). vue-tsc on `tsconfig.src.json` is clean on GREEN.
- Builds with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 1175 + 606 + 2253 = 4034 B on GREEN. The library diff is +292 −106 in seven files against the sixth fold's +283 −105, the stage +7 −3, the test +516, as §3 says.
- Chromium is Playwright's headless shell with the GPU lane flags; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`, servers on 5631 to 5635.
- The witness on 11.1.1, the sixth fold and GREEN. Chromium: `model`, `reduce`, `retarget`, `turn`, `motion`, `start`, `seatend`, `wheel`, `wheelM`, `wheelback`, `swipe`, `regrab` and `vtouch` on all three (`witness/witness.c12-{base,f6,green}.chromium.json`). WebKit: the same less the touch cells, plus `cont` and `contshort`, on GREEN; `motion`, `seatend`, `wheel`, `wheelM`, `wheelback` and `cont` on 11.1.1 and the sixth fold (`witness/witness.c12-{green,base,f6}.webkit.json`).
- This seat's probe: the witness tool with three options (in the session scratchpad, not kept; its films are in `witness/`). `--s16` runs the wheel and continuous-wheel cells on the 16rem strip, fourier's row shape, instead of the hero; `--frac` sets the wheel's length as a share of the strip; `--css` adds a stylesheet to the page. With them: `wheelN` (a wheel and no press, both modes), `wheel` and `wheelM` on the 16rem strip with a wheel of 0.15 of the strip (about 150 px at 1440, 50 px at 390), on 11.1.1, the seventh fold and GREEN in WebKit and on 11.1.1 and GREEN in Chromium; `cont` and `contshort` on the 16rem strip at 390 on the seventh fold and GREEN in WebKit; and two trials in both engines, B-2's (a stylesheet, `witness.c12-op999*.json`) and B-3's (a tree, `trees/c12-io`, `witness.c12-io.*.json` and `witness.c12-s16-io.*.json`).
- Two probes in the unit test's own harness (M-1), deleted with the tree.
- The fix seat's films, read again with every one-frame step of every traced row.

### Verdict

The eighth fold does what it says. Its one change to the code, the floor's reconcile, is in, and the unit test for it bites: it fails on the seventh fold as rebuilt here and holds on GREEN. A film now bites it too. On fourier's row shape at 390 in WebKit with motion allowed, the seventh fold leaves the strip on member 5 with member 3 active after `cont`, and on member 4 with member 2 active after `contshort`. GREEN rests on 5 with 5 active and on 4 with 4 active. §2.10 says this case is not filmed.

Round 7's B-1 is answered from the films. This seat re-read the isolate and will-change films against §2.10's table, row by row, and they match. Neither trial moves a jump. In WebKit, round 6's cut after a trackpad gesture is gone: the sixth fold cuts 478 px forward at 1440 and 192 px back at 390 in this seat's film, and GREEN lands 8 of 8 with no cut. The wheel back, `seatend`, the ink, model and start cells and every Chromium cell read as §2.9 and §2.10 say, to within a run's spread (below).

Three items block.

- B-1. The continuous wheel's cut back under reduced motion is still in GREEN. This is round 7's B-2. It is the orchestrator's (D2), and this seat filmed it on fourier's row shape as well.
- B-2. The WebKit jumps the record lays to the dimming have a cure that keeps the dimming. With the active member resting at opacity 0.999, so that no member's opacity ever reaches 1, every one of those jumps is gone in this seat's film. The record says no such cure is known, puts question 5 to the owner on that basis, and the release train's round 9 would take `isolation: isolate` instead, which §2.10 showed does nothing.
- B-3. On a strip that shows several members whole, fourier's row, the strip's own reports commit the wrong member. After a reader's small wheel in WebKit, the strip rests on member 1 with member 4 active, and Next then goes four cards on. In Chromium the active member runs 0, 3, 4 and then 1 through the same wheel, and a press in the first 100 ms goes four cards on. The patch's comment on the observer says it commits "the member that holds 55 % of the strip". It commits the member with the highest share of its own box in view, and on this shape that is the card at the far edge. A one-line trial cures it in both engines and leaves the hero's films as they were.

### Blocking

**B-1. The continuous wheel under reduced motion still cuts a slide back (round 7's B-2, the orchestrator's D2).**

Claim: §2.10 ("B-2, the orchestrator's to rule"), STUDY, the release note and the note to atlas, which say what the rules do. The bar is "no step back over 54 px in any cell, and no cut".

Evidence (WebKit, `cont`, reduced motion):

| | 11.1.1 | sixth fold | GREEN |
|---|---|---|---|
| hero, 1440 | rests on member 3, where the stroke leaves it; no step over 78 px | 3108 → 2072 px in one frame, about 0.83 s after the stroke's last event | 3108 → 2072 px in one frame at 2557 ms, 1.0 s after the stroke's last event (1557 ms) |
| hero, 390 | rests on member 3; no step over 36 px | 1266 → 844 px | 1266 → 844 px, 0.83 s after the last event |
| 16rem strip, 390 (this seat's probe) | not run | not run | rests on member 3 by a one-card cut back (272 px) after the stroke; the seventh fold the same |

So the cut is on fourier's shape too. The release train's D2 default, a waiting press dropped once the strip passes the member pressed for in the reader's direction, is what round 9 builds. This seat has nothing to add to the ruling, apart from this: that rule's test in the witness should include the 16rem strip, where one stroke passes several cards.

**B-2. The dimming's WebKit jumps go when no member's opacity reaches 1, and the dimming stays.**

Claim: §2.10 ("So the stacking context is not the cause ... No cure that keeps the dimming is known"), cause 9, §1.1, question 5 ("no other is known. So in these films B is what lets that press arrive in one frame"), STUDY ("No change that keeps the dimming has done that in the films") and the note to atlas. The release train (B2) has round 9 take "B-1's `isolation: isolate` on `.carousel-item` if round 8 has not taken it".

Evidence. Round 7 timed every jump at the moment a member's opacity leaves 1 or comes back to it. §2.10 then ruled out the stacking context and the compositing layer. What is left in that reading is the crossing of 1 itself. The trial holds the active member at 0.999 and leaves everything else as it is: `.carousel-strip[data-projection="travel"] .carousel-item[data-state="active"] { opacity: 0.999 }`, added to GREEN's page as an unlayered sheet. The neighbours still dim to 0.7 on the same transition, and the ink cells read the member pressed for climbing 0.78, 0.975, 0.999. Every one-frame step over the cell's bound that is not a reduced press's own seat, WebKit 26.5:

| cell | GREEN, the fix seat's two films and this seat's | the trial (this seat, one film) |
|---|---|---|
| `wheel`, no press, reduced, 1440 | 586 → 1036 at the commit, then a slide on to member 2, in all three | none; rests on member 1, where the wheel leaves it |
| the reduced press 0 to 300 ms after a wheel, 1440 | the commit's 586 → 1036, then WebKit's slide to member 2, in all three | none; each press seats once, 1036 → 2072, 616 to 915 ms after it |
| the same, 390, presses at 0 and 100 ms | 234 → 422 at the press's commit, in 5 of 6 rows | none; each seats once, 422 → 844 |
| `wheelback`, reduced, 1440 | 796 or 805 → 1036 in two films of three | none |
| `wheelback`, motion allowed, 1440 | 698 to 765 → 1036 in all three | none |
| `wheelback`, reduced, 390 | 234 → 422 in all three | none |
| `cont`, motion allowed | 1253 → 1582 → 1833 and two more (first film, slow); 3304 → 3108 (retake); none over the bound (this seat) | none; rests on member 4 at both widths |
| `cont`, reduced | 588 → 1036 at the first commit, 590 → 422 inside the stroke, and the cut back (B-1) | the cut back (B-1) only |

The 108 and 127 px frames left in the 390 wheel back with motion allowed are the press's own smooth scroll over two pitches before the wheel back starts. The fix seat's `wheelbackpv` film, with the dimming held at 1, has the same frames.

In Chromium the trial changes nothing: every cell on the hero, the stage and the 16rem strip reads as GREEN's to within a run's spread, and the stage's dimmed neighbours read as GREEN's (`witness.c12-op999.chromium.json`). A second WebKit film (`witness.c12-op999b.webkit.json`, with `wheelM`, `contshort` and `seatend` added) reads as the first: no one-frame step over the bound in any `wheel`, `wheelM` or `wheelback` row at either width, 16 of 16 presses after a wheel holding, 8 of 8 `seatend`, and in `cont` only the cut back (B-1). The 101 px frame in its 390 `cont` with motion allowed is one frame of the press's own smooth scroll (389, 478, 579, 655 px), where GREEN's film at that moment takes 252 → 422 in one frame.

So the root the films point at is WebKit's handling of a snap area whose opacity crosses 1 while the strip is between snap points. With the trial, the reader's own 60 % wheel at 1440 under reduced motion settles where the hand leaves it (round 5's M-1). A reduced press after a trackpad gesture seats once at both widths, which is what the ratified row asks of it. The wheel back keeps the hand in both modes. Question 5 goes back to being about the look alone, and the outward sentences that say "nothing slides" under reduced motion become true in Playwright's WebKit. It is one declaration. It costs this: under `projection="travel"` every member, the active one at rest included, is then a stacking context, and in Chromium a backdrop root. So a `backdrop-filter` inside the active slide samples only the slide, not the page behind the strip. The dimmed neighbours already are both today. Neither consumer's slides hold such a surface as far as read (round 4's note). Whether 0.999 reads as 1 on screen is a question for the owner's eye. The cure for round 9: take this declaration, or say from a film why not, and do not take `isolation: isolate`, which §2.10's films show moves nothing (M-2 below). Film it with `wheel`, `wheelM`, `wheelback`, `wheelpv`, `cont` and `contshort` in WebKit at both widths, both modes, with repeats, and the ink cells in both engines.

**B-3. On fourier's row shape the strip's own reports commit a member three cards from the one it rests on.**

Claim: the patch's comment in `useDeckSnap.ts` ("an IntersectionObserver commits the member that holds 55 % of the strip, in every engine"), cause 11, and STUDY and SITES, which give the dots and the slides as agreeing after the cure. The witness reads the 16rem strip only for presses made at rest (`reduce`, `motion`, `seatend`), never for a reader's gesture.

The mechanism, read from the code (11.1.1's and GREEN's are the same here): the observer's root is the strip, so `intersectionRatio` is the share of the member's own box in view, not the share of the strip it holds. Each callback carries only the members that crossed 0.55, 0.75 or 1 since the last one, and it commits the one with the highest ratio. On a full-width strip that is the member coming in. On a strip that shows several members whole it is the card coming wholly into view at the far edge. On the 16rem strip at 1440 that card is member 3 as soon as the strip moves at all, since member 3 rests 73 % in view and crosses 0.75 on the first pixel, and then member 4.

Evidence (this seat's probe; a wheel of 0.15 of the strip, about 150 px at 1440, half a card):

| 16rem strip, 1440 | 11.1.1 | seventh fold and GREEN | the trial |
|---|---|---|---|
| WebKit, the wheel alone, both modes | the commit echo follows each report: the strip runs to its end (1156 px) with member 6 or 7 active | rests on member 1 (272 px) with **member 4 active** (0, then 3 at about 50 ms, then 4 at about 780 ms) | rests on member 1 with member 1 active; one commit, at rest |
| WebKit, then Next 0 to 200 ms after the wheel | runs to the end | goes to **member 4 (1088 px)**; at 300 ms to member 5, the strip's end. Under reduced motion that is one 938 px seat | member 1, where the wheel was taking the strip; at 300 ms member 2 |
| Chromium, the wheel alone | runs to its end, member 6 active | the active member goes 0, 3, 4 during the wheel, and 1 at rest (`scrollsnapchange`) | 0, then 1; rests on member 1 |
| Chromium, then Next 0 or 100 ms after the wheel | runs to the end | goes to **member 4 (1088 px)** | goes to member 1, where the wheel was taking the strip |
| Chromium, Next 200 or 300 ms after | runs to the end | member 2 | member 2 |

At 390 one card is whole, so the strip commits the member it rests on. Even there the active member steps 1, 0, 1 in the first 100 px of a wheel, in both engines and on every build (the `cont` probe's acts, the `wheel` probe's 0, 1, 0).

On fourier's page this is the featured row: `projection="none"`, 16rem cards, a `CarouselPager` in the header. The counter reads "5 / 8" after a half-card scroll, and Next jumps four cards. Every card but the active one is `inert` (`CarouselItem.vue`), so the card a reader can click is not the one they see first. 11.1.1 hides this behind the echo, which drags the strip to the wrong member and so keeps the two together. The cure removes the echo, so the disagreement now shows. That is the same way cause 11 came out of the instant seat. In WebKit it lasts at rest.

The cure, at the root: the observer is a fine trigger and a poor reader of which member. The trial (`trees/c12-io`) keeps the observer and its 0.55 gate and commits the member the strip is at, `commit(restingOn())`, in place of the entry with the highest ratio (−1 line). On a full-width strip a member 55 % in view is the nearest one, so the hero's commits do not move. All 27 unit tests pass on it. On the hero and the stage it changes nothing in either engine: every cell reads as GREEN's to within a run's spread (`witness.c12-io.{chromium,webkit}.json`). The one difference is B-2's: at 390 in WebKit the reduced press 0 and 100 ms after a wheel takes the 234 → 422 jump in both rows, where GREEN's film here took it in one; the fix seat's films have it in one and in two. On the 16rem strip at 390 the 1, 0, 1 flicker is gone in both engines. The patch's comment then says what the code does. Film `wheelN`, `wheel` and `wheelM` on the 16rem strip at both widths in both engines, holding when the strip rests on the member it is at with that member active and the active member never steps back. The witness's Next cells judge a press against the member committed when it comes, so they read GREEN's four-card Next as holding; the new cells have to judge against the member the strip is at. Fourier meets this on 11.1.2 in Safari's engine at rest, and in Chromium during a gesture.

### Major

**M-1. Three readings of "the strip rests" in one file, and the two new ones take a wheel's early `scrollend` for rest.** Rule 2, as cause 12 words it: "A `scrollend` while a wheel is armed is the wheel's, not rest". `settle()` reads rest that way (no `moving`, no `wheeling`, no finger), and `release` sets aside a `scrollend` while a wheel is armed. The drop (`settle(true)`) and the eighth fold's floor reconcile instead commit at the strip's next `scrollend`, whatever made it. In the unit harness:

- U1, with motion allowed: a wheel, the press for member 2, its `scrollend` inside the wheel's window. The reader keeps wheeling past the floor, to 1300 px. The wheel's own `scrollend` comes there, and then the engine's snap carries the strip to 1600 px (member 4) with no report. GREEN commits member 3 at the wheel's `scrollend` and rests on 4 with 3 active.
- U2, under reduced motion: the press waits, and a wheel back drops it at 300 px. The wheel's `scrollend` comes at 260 px, and the snap then carries the strip to 0 with no report. GREEN rests on 0 with 1 active.

In the browsers filmed, the observer's next crossing has corrected both so far. On the hero it reports the member coming to rest, and after B-3's trial it would report the member at the offset. So this is a reading, not a film. It is also where the patch can get smaller, as the ruling asked. One `atRest(fn)`, run from where `settle()` runs and on the same test, would serve the wait, the drop's two commits, the floor's reconcile and the release's 150 ms retry.

**M-2. Round 9 should not take `isolation: isolate`.** The release train's B2 builds "B-1's `isolation: isolate` on `.carousel-item` if round 8 has not taken it". §2.10 filmed it and it moves no jump. This seat read the isolate (`witness.c11-iso.webkit.json`) and will-change (`witness.c11-wc.webkit.json`) films row by row against GREEN's, and each jump of §2.10's table is there in each, within a frame of the same moment. A declaration with no job breaks the parsimony law. B-2 is the declaration round 9 should take in its place.

### Minor

1. **The note to value.js and daraksha** says "in 11.1.2, a press under reduced motion puts the new slide in place at once, with nothing sliding". In Playwright's WebKit, after a trackpad gesture, it arrives by WebKit's slide at 1440, and at 390 after a half-slide jump. The note to atlas and STUDY qualify this; this note does not. STUDY's bullet "Under reduced motion a press never slides (9)" and the release note's "nothing slides" sit next to their own exception. B-2's cure would make all three true as written.
2. **The patch's header comment** also says "One commit reads the scroll position". The eighth fold has three: the release's reconcile and the drop's two.
3. **Spread between films.** In this seat's WebKit film, GREEN's reduced wheel back at 1440 takes no jump, where the fix seat's two films take 796 or 805 → 1036. The 390 press at 100 ms seats once, where the retake jumped. 11.1.1's motion-allowed wheel back at 1440 ends its press's smooth scroll with a 393 px frame (650 → 1043 at 677 → 692 ms), where §2.9 and §2.10 read none in that cell. The tables read each WebKit cell from one or two films, so a row such as "11.1.1 shows none in this cell" is a reading of one film.
4. **The stop before the travel** reads 24 to 34 ms at 1440 and 17 to 34 ms at 390 in this seat's film, against "21 to 32 ms" in §1.1, STUDY and the note to atlas. That is within a run's spread, so "about 20 to 35 ms" would cover both.

### Notes left open

- The `inert` on every member but the active one (`CarouselItem.vue`, 11.1.1 and GREEN) makes all of fourier's featured cards but one unclickable, on any strip that shows several. That predates this study. It is fourier's and the accessibility wave's, and worth a line to fourier when 11.1.2's note goes out.
- B-2's trial was filmed twice in WebKit and once in Chromium. Safari is unread, and so is the owner's eye on 0.999.
- With B-3's trial, a Next pressed while a reader's wheel carries the 16rem strip past half a card counts from the member committed, so it lands on the card the strip was going to anyway. On the hero the 55 % commit makes such a press count from the member coming in. Which one the reader means is a question for round 9's fourth rule, not a cut or a step back.

### What stands

- **The patches, tests, typecheck, bytes and line counts**, as above. ROOT, STUDY, SITES and this section pass register-lint, and no comment the patch adds to `src` carries an id.
- **The three rules in the code** and the twenty-one unit tests, as round 7 read them, with the floor's reconcile added.
- **The witness bites and holds where §2.9 and §2.10 say**, in this seat's own films:

| Chromium | 11.1.1 | sixth fold | GREEN |
|---|---|---|---|
| swipe, then Next, reduced, 1440 | 4 of 8; four cuts of up to 1038 px back | 8 of 8 | 8 of 8, no step back; 394 to 684 ms |
| the same, motion allowed | 0 of 8; one 1037 px cut back | 8 of 8 | 8 of 8; 910 to 1217 ms |
| swipe, then the dot, 390, both modes | 0 of 16 | 16 of 16 | 16 of 16; largest step 50 px with motion allowed |
| wheel, then the press, reduced | 2 of 4 (1440), 0 of 4 (390) | 4 and 4 | 4 and 4; seats 4 to 148 ms after the press |
| `wheelM` | 0 of 8 | 8 of 8 | 8 of 8; largest step 87 px (1440), 53 px (390) |
| `vtouch` | lands reduced at 1440 only | 0 of 4 | 4 of 4 |
| `regrab` | 3 of 8; cuts of 901 and 1036 px | 8 of 8 | 8 of 8; steps back of 33 px (1440) and 16 to 20 px (390), the reader's own |
| `wheelback`, reduced | holds | holds | holds; member 1 at 1440 (largest step back 59 px, the reader's wheel), member 0 at 390 |
| `wheelback`, motion allowed | 0 of 2 | 2 of 2 | 0 of 2: lands on member 2, as §2.9 says |
| `seatend` | 3 of 8 | 8 of 8 | 8 of 8 |
| ink, model, start | | | 18 of 18 |

| WebKit 26.5 | 11.1.1 | sixth fold | GREEN |
|---|---|---|---|
| `wheelM`, 1440 | 3 of 4 | 2 of 4: cuts of 478 and 477 px forward | 4 of 4, no cut |
| `wheelM`, 390 | 0 of 4 | 2 of 4: a 192 px cut back | 4 of 4, no cut |
| wheel, the press, reduced, 1440 | 4 of 4 (it slides) | 4 of 4 by WebKit's slide | 4 of 4 by WebKit's slide; 767 to 966 ms (B-2) |
| the same, 390 | 0 of 4 | 2 of 4 | 3 of 4: the press at 0 ms jumps 234 → 422 (B-2) |
| `cont`, reduced | rests where the stroke leaves it | cut back | cut back (B-1) |
| `cont`, motion allowed | rests on member 1 | rests on member 2 | member 3 (1440), member 4 (390) |
| `seatend` | 3 of 8 | 8 of 8 | 8 of 8 |
| ink, model, start | | | 18 of 18 |

- **Round 7's minors** and its M-1 and M-2 are taken as §2.10 says. M-2's cure is now filmed (the verdict).
- **Consumers** (read-only). sci-report's origin/master (bbcbd503, 2026-09-23) still has no Carousel. HeroStage's newest form, on atlas's `u/` branches (7b19b42e), is the shape rounds 3 to 7 read: `projection="travel"`, full-width slides, `--carousel-gutter: 2rem`, `deck.next()` and `deck.prev()` from the dock, slides that are links, and a caption with `transition: none` under reduced motion. So atlas meets B-1 and B-2, and not B-3. Fourier's `GalleryFeaturedCarousel` on origin/master (8fa4188, glass 11.1.0) is the 16rem row of B-3, with `projection="none"`, so it never dims and B-2 does not reach it. It meets B-1 on a long stroke and B-3 on any scroll.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c12-{base,f6,green}.{chromium,webkit}.json` and `witness/run-c12-*.log`: this seat's witness films (gitignored) and their run logs (untracked, as the other seats' are).
- `witness/witness.c12-s16-{base,g7,green,io}.*.json` and `witness/witness.c12-s16c-{g7,green}.webkit.json`: the 16rem strip (B-1, B-3). `witness/witness.c12-op999.{chromium,webkit}.json`, `witness/witness.c12-op999b.webkit.json`: B-2's trial. `witness/witness.c12-io.{chromium,webkit}.json`: B-3's trial on the hero. All gitignored.
- This seat's trees (`trees/c12-base`, `c12-f6`, `c12-g7`, `c12-green`, `c12-io`) and their build and serve logs are deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and the servers are stopped. The probe lived in the session scratchpad and is not kept.

## Round 9, the ninth critic (2026-11-29): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `critique.md`, rounds 3 to 8 above, `ROOT.md`, `STUDY.md`, `SITES.md`, `cure.patch` and `near-snap.patch` in full, `tools/witness.mjs`, `film.sh` and `build-tree.sh`, the ninth fold's films (`witness/witness.c13-*.json`), and the consumers' Carousels, read-only. No source was changed and nothing was staged.

What this seat ran:

- `git archive v11.1.1`, `docs/` left out, into `trees/c14-base`, `c14-f8` (the eighth fold's `cure.patch` as committed in the record (HEAD, e522dc11a)), `c14-green`, `c14-p1` and `c14-rel` (release/11.1.2's head, 5269259a0, archived read only), each made its own git root with `node_modules` linked to the main checkout. `cure.patch` applies with `git apply --check` and with `patch -p1` to v11.1.1 and over release/11.1.2's head, and `near-snap.patch` applies after it on both. The `patch -p1` tree's files equal `c14-green`'s. release/11.1.2's head changes no file under `src/components/carousel` or `src/components/deck`.
- vitest, two workers: 23 of 23 in snap-travel on GREEN, 29 of 29 with the deck and Carousel contract files. The eighth fold fails the two new tests and passes the other 21. vue-tsc on `tsconfig.src.json` is clean on GREEN.
- Builds with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 3459 B on 11.1.1, 4034 B on the eighth fold, 1173 + 616 + 2252 = 4041 B on GREEN, as §3 says.
- Chromium is Playwright's headless shell on the GPU lane; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`, servers on 5651 to 5684.
- The witness on GREEN in Chromium, the fifteen cells of §2.11's Chromium table (`witness/witness.c14-green.chromium.json`).
- This seat's probe (scratchpad, not kept; its films are in `witness/`), three cells. `hole`: the 16rem strip, a forward wheel of 170 px (WebKit's bare steps; Chromium's own gesture) or, at a phone width in Chromium, a touch swipe of 170 px, no press, then Next 1.6 s later; it reads where the strip rests, the active member, which members take a click, and where Next goes. It ran at strip widths of 400, 408 and 946 px (the page's viewport at 400, 408 and 1182) and at 390 and 1004 (390 and 1440) as controls, in WebKit, in Chromium as shipped, and in Chromium with `onscrollsnapchange` deleted by an init script, so the Carousel installs no `scrollsnapchange` listener, as in Safari and Firefox. `stagecarry`: Chromium, glass's Carousel page, a touch carry of 0.6 of a pitch, held 400 ms or lifted at once. `contprev`: WebKit, the hero, the `cont` stroke with the dot for the member before the active one pressed a third of the way through.
- A trial tree, `c14-trial`: GREEN with two lines (B-1's cure), built and filmed with the probe in both engines and with the witness in Chromium.
- WebKit: one run under the lock held this seat's probe films and the witness on GREEN (`wheel`, `wheelM`, `wheelback`, `cont`, `contshort`, `wheelvar` and the 16rem cells) and on the trial. The guard stopped it at its 60-minute limit (`witness/run-c14-wk-all.log`, exit 124): it waited 16 minutes for headroom at load 36 inside the limit, and the witness on GREEN had not finished. It was not retried. So this seat's WebKit reading of B-2 is the fold's films, read again row by row, and its own `contprev` films; the hole films finished.

### Verdict

The orchestrator's three rulings are in, and two of them hold where the fold says. Rule 4 is four lines, and it bites: on the eighth fold's film the continuous wheel cuts back under reduced motion (3108 → 2072 px at 1440, 1266 → 844 at 390, a card back on the 16rem strip at 390); on GREEN's the strip rests where the stroke leaves it, with no step back. With motion allowed nothing changes. The 0.999 rest holds in the fold's WebKit films. The eighth fold's film has the 586 → 1036 px jump at the wheel's commit and WebKit's slide on in every reduced `wheel` row at 1440, and 234 → 422 px at 390. GREEN's has neither. In `wheelvar` the eighth fold's shipped, `inert`-held and `aria-hidden`-held variants take the 450 px jump at 1440 under reduced motion in both repeats, and all 30 of GREEN's variants rest on member 1 with no step over 100 px. This seat's `contprev` films on the hero under reduced motion take no one-frame step over 38 px at five widths, apart from the press's own seat. Every Chromium cell reads as §2.11 says. The owed edits (§7's last row, SITES item 1, §8) are made.

One item blocks. The observer's new reading (B-3's cure) commits the member the strip is nearest at a crossing. That leaves a band of strip widths where a forward scroll has no crossing after the midpoint. In an engine without `scrollsnapchange` the strip then rests on a card with the card before it active, the one card that takes a click. That is Playwright's WebKit here, and Safari and Firefox by the same code path. On fourier's row this band is the large iPhones' width (B-1). Two lines cure it in both engines, and they change no Chromium verdict.

### Blocking

**B-1. On a strip that shows a partial card, some widths commit nothing past the midpoint, and without `scrollsnapchange` the strip rests one card ahead of the active member.**

Claim: the patch's header comment (the observer "says when a member crosses 55 % of its own box in view ... so the commit is the member whose snap position the strip is nearest"), cause 11's cure, §2.11 ("GREEN holds every row at both widths in both engines"), STUDY ("On a strip that shows several slides whole (fourier's row shape), the current slide is the one the strip is at"), the release note, and the note to fourier ("the current card is the one the row is at, the card at its start. After a small scroll the counter and Next go from the card the reader sees first").

The mechanism, read from the patch. The callback commits `restingOn()` only when an entry in its batch has a ratio of 0.55 or more, and an entry comes only when a member crosses 0.55, 0.75 or 1 of its own box. On a forward scroll from card k to k+1 the crossings that pass that test are card k leaving 1 and 0.75, early in the pitch, and the far card's 0.55, 0.75 and 1. Take 16rem cards with a 1rem gap (a 272 px pitch), and let r be what the strip shows of its last partial card at rest (the strip's width modulo 272). Then the far card reaches 1 at 256 − r px into the pitch, and the card after it reaches 0.55 at about 413 − r. When r lies between about 120 and 141 px, every crossing falls before the midpoint (136 px). Each commit there is card k, the member the strip is still nearest, and nothing commits after it. Chromium's `scrollsnapchange` commits at rest (not filmed at a band width here). WebKit has no such event, so the strip rests on k+1 with k active. The eighth fold's highest-ratio reading committed the far card, which on a one-card-wide strip is k+1, so it landed there.

Evidence (the 16rem strip, a 170 px forward wheel, no press; "click" is the member without `inert`):

| | 11.1.1 | eighth fold | GREEN | the trial |
|---|---|---|---|---|
| WebKit, strip 400 and 408 px, both modes | not run | rests on 1, member 1 active, 4 of 4 (at 408 the active member goes 1, 0, 1 first) | **rests on 1 with member 0 active, 4 of 4**. Member 0, off screen, is the only card that takes a click, and the card on screen is inert. Next moves nothing, and the counter goes to 2 | rests on 1, member 1 active, 4 of 4, committed at the strip's `scrollend` (1196 to 1225 ms) |
| WebKit, strip 946 px (viewport 1182), both modes | not run | rests on 1 with member 3 active (the far edge, round 8's B-3) | **rests on 1 with member 0 active**, 2 of 2; Next moves nothing | rests on 1, member 1 active |
| WebKit, strip 390 and 1004 px | | | rests on 1, member 1 active, 4 of 4 | at 390, the same |
| Chromium without `scrollsnapchange`, strip 400 and 408 px, wheel and touch, both modes | rests on 1, member 1 active, 8 of 8 | the same, 8 of 8 | **member 0 active in 6 of 8** (the touch swipes at 400 commit, crossing in a fast frame) | 8 of 8; at 408 the touch commits at the `scrollend`, 455 ms after the lift |
| the same, strip 946 px | runs on to member 3 (the echo) | member 3 active | **member 0 active**, 2 of 2 | 2 of 2 |
| the same, strip 390 and 1004 px | | | 6 of 6 | 6 of 6 |
| the same, strip 450, 458 and 994 px, outside the band | | | 10 of 10 | |

Films: `witness.c14-{green,f8,trial}-p.webkit.json`, `witness.c14-{green,f8,base,trial}-ns2.chromium.json`, `witness.c14-green-ns.chromium.json`.

Fourier's strip is the viewport less 32 px (`--page-gutter: 1rem` either side), up to 1120 px, so the band is viewports of about 424 to 445 px, 696 to 717 and 968 to 989. The iPhone Pro Max and Plus widths are 428, 430 and 440. A model of a slow forward scroll on fourier's row fails 6 of 7 forward steps at each of those three widths, and none at 360 to 414, 744 to 834, or 1152 and wider. Since the crossing is read at the next frame, a fast frame can carry the strip past the midpoint first; that is the one touch swipe at 400 that committed. So on fourier's featured row in Safari on those phones, a swipe to the next card can leave the counter one behind, the card on screen inert, and the first Next doing nothing. The eighth fold and 11.1.1 commit the right card there.

The cure, at the root: the observer is a trigger mid-gesture, and the strip's rest is where the member it rests on is known. Commit `restingOn()` when the strip rests, as `scrollsnapchange` does in Chromium. The trial is two lines in `useDeckSnap.ts`:

```ts
// in rest(), after settle():
if (!wheeling) commit(restingOn());
// in the wheel's pause timer, after settle():
if (!moving) commit(restingOn());
```

`commit` already returns during a hold or a wait, and the neighbour guard covers the strip's end. On the trial the table's rows land in both engines. All 116 rows of the Chromium witness keep GREEN's verdict (`witness.c14-trial.chromium.json`). The 29 unit tests pass, and it costs 8 B. The trial's WebKit witness cells were in the stopped run, so its `wheel`, `wheelM`, `wheelback` and `cont` rows in WebKit are unread. Film them, holding as now. Add a unit test: a crossing report before the midpoint, then a `scrollend` at the next member's offset, commits that member. Add the `hole` cell to the witness: the 16rem strip at a strip width in the band (400 or 408, and 946) in WebKit and in Chromium without `scrollsnapchange`, holding when the strip rests on a member with that member active and the card on screen taking a click. This is a fifth reading of rest beside the ones the eighth critic's M-1 named, so if the fix seat builds `atRest(fn)` again, this commit belongs in it.

### Major

**M-1. Rule 4 does not reach a press against the stroke: a Previous pressed during a continuous forward stroke seats back across the whole stroke when it stops.** `contprev`, WebKit, the hero, reduced motion: the dot for member 0 is pressed a third of the way into the stroke. The stroke carries the strip on for another second, and the press then seats 0 from where the strip came to rest. At 1440 that is 3108 → 0 px in one frame, seen at 2498 ms, 0.95 s after the stroke's last event (1547 ms). It is 2934 px at a 946 px strip, 1296 and 1320 at 400 and 408, and 1266 at 390. The strip never passes member 0 in the reader's direction, so rule 4 as ruled keeps the press. With motion allowed the press goes at once, the stroke takes the strip back over it, and it rests on member 2 with the active member 0, 1, 2. The seat lands on the member pressed for, in the direction pressed, the ratified press arriving once the strip rests (rule 2), and on a trackpad it is a reader pressing back during a flick's coast. So this seat does not block on it. It is round 7's B-2 mirrored, and the two modes end three slides apart. Whether a press made against a stroke that runs on drops is the orchestrator's to rule. STUDY's and SITES's sentences say what rule 4 does with the stroke's own direction and are silent on this case.

**M-2. The 0.999 rest's cost leaves out the slide that holds a composited child.** The ruling asked for its cost, and §1.1, STUDY and the release note give a stacking context and, in Chromium, a backdrop root. Opacity below 1 also groups the slide's paint. In WebKit an element with opacity below 1 over a composited descendant is composited itself. In Chromium such an effect over more than one layer draws through its own render surface. Today the dimmed neighbours pay this. With the rest, so does the slide on show, which is the one whose live figure runs on atlas's plan (§4, 11.3.0; a canvas, a video or a WebGL figure is such a child). This is reasoning from the engines; nothing here filmed it. §4's and STUDY's "already smooth" readings are an SVG figure on an earlier build. Name it beside the other two costs, or film §4's canvas figure (`content=canvas`) on GREEN and the eighth fold. Also unfilmed: Chromium on Windows and Linux draws text inside a layer with opacity below 1 without subpixel antialiasing, as it already does in the dimmed neighbours.

### Minor

1. **Lines.** The library diff is +308 −114 in seven files (the patch's own counts and `git diff --numstat` on GREEN), not +309 −114 (ROOT's verdict, §3, STUDY).
2. **The witness fails four of GREEN's own 16rem rows.** In `witness.c13-green-a.webkit.json` the `s16cont` and `s16contshort` rows at 1440 read `rests on -1, member 5 active`, `holds: false`, at the strip's end (1156 px), where the eighth fold's film finds member 5 at the same offset. §2.11 reads them by hand as resting at the end with member 5 active. Find why `traceEnd` misses the clamped offset there before rule 4's 16rem cells are judged by the tool.
3. **The row's end.** On the 16rem strip at its end several cards share one offset, and `restingOn` picks the first: member 5 of 8 on the hero's 1004 px strip, member 4 on fourier's 1120 px one. So at the end the counter reads 6 of 8 (or 5 of 8 on fourier's) with every remaining card on screen, and on an eight-card row the next two or three Nexts move the count and the clickable card without moving the row. The eighth fold committed a later card there (member 6 in its `contshort` film at 1440). The note to fourier could say so in a clause.

### Notes left open

- Safari is unread. B-1 is filmed in Playwright's WebKit and in Chromium with the event removed, and computed for fourier's layout. Whether Safari delivers the crossing a frame later than Playwright's WebKit does is unread.
- With the trial, at a band width the commit comes at rest rather than mid-gesture (WebKit, about 1.2 s into the film; Chromium's touch swipe at 408, 455 ms after the lift).
- On glass's Carousel page GREEN's reading commits later in a carry than the eighth fold's, and only once. At 1440 the eighth fold's active member goes 1, 0, 1 under the finger (0.52, 0.58, 0.73 of a pitch), and GREEN's goes to 1 once, at 0.52. At 390 a carry held at 0.6 of a pitch commits after the lift on GREEN (0.67) and under the finger on the eighth fold (0.49). Both rest on member 1 (`witness.c14-{green,f8}-sc.chromium.json`).
- M-1's `atRest` stays a measured trial (§2.11). Its tree was deleted, so its 9 lines and 16 B are the fold's reading.

### What stands

- **The patches, tests, typecheck and bytes**, as above. ROOT, STUDY and SITES pass register-lint, and no comment the patch adds to `src` carries an id.
- **Rule 4**, in the fold's WebKit films read row by row (the verdict), and the unit test that pins it.
- **The 0.999 rest in WebKit**, in the fold's films (the verdict). This seat's own witness run of those cells was stopped by its time limit, and its `contprev` films agree under reduced motion.
- **The resting commit on the hero and the stage**: on a full-width strip the incoming member crosses 0.55 past the midpoint at any width, so §2.11's "on the hero nothing moves" holds by the geometry as well as by the films.
- **GREEN in Chromium** (`witness.c14-green.chromium.json`): the swipe cells 32 of 32, the reduced wheel presses 8 of 8, `wheelM` 8 of 8, `vtouch` 4 of 4, regrab 8 of 8, `seatend` 8 of 8, the 16rem strip 20 of 20, `reduce`, `retarget`, `turn`, `motion`, `model` and `start` 18 of 18. The wheel back holds under reduced motion and lands on member 2 with motion allowed at both widths, as before.
- **Fourier's other line.** In Vue 3 a page's own attributes on a component's root are merged after the component's, so `:inert="false"` and `aria-hidden="false"` on `CarouselItem` win, as §2.11 and SITES say. B-1 is what makes the one clickable card the wrong one at the band widths.
- **Consumers** (read-only). sci-report's origin/master (bbcbd503) still has no Carousel. HeroStage on atlas's `u/` branches (7b19b42e) uses `projection="travel"` on full-width slides with `--carousel-gutter: 2rem`, and its slides are `DashboardPreview` cards, a picture alone (atlas 66b07489's spec), so no `backdrop-filter`. Atlas meets the 0.999 rest and M-2's cost, and not B-1. Fourier's `GalleryFeaturedCarousel` (origin/master 8fa4188) uses `projection="none"`, 16rem cards, a 1rem gap and a `CarouselPager` in its header, inside `padding: 0 var(--page-gutter)` (1rem) in a column of at most 72rem. It meets B-1 at the widths above, and rule 4 on a long trackpad stroke.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c14-*.json` and `witness/run-c14-*.log`: this seat's films and run logs (gitignored, untracked), including the stopped WebKit run's log. `witness/run-c14-chain.log` records a first chain this seat stopped while it waited for the lock, to reorder its runs.
- This seat's trees (`trees/c14-base`, `c14-f8`, `c14-green`, `c14-trial`, `c14-rel`, `c14-p1`), their build, serve and typecheck logs and the eighth fold's patch copy are deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and the servers are stopped. The probe and its scripts lived in the session scratchpad. The fix seat's `trees/c13-*` are still on disk; this seat leaves them, since they are not its own.

## Round 10, the tenth critic (2026-11-29): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read the round 2 critique's head and rounds 3 to 9 above. It read `ROOT.md` in full for the head, §1, §2.11, §2.12 and §3 to §13; §2.1 to §2.10 it took as the earlier rounds read them. It also read `STUDY.md`, `SITES.md`, `cure.patch`, `near-snap.patch`, `tools/witness.mjs`, `film.sh` and `build-tree.sh`, the tenth fold's films (`witness/witness.c15-*.json`), and the consumers' Carousels, read-only. No source was changed and nothing was staged.

What this seat ran:

- `git archive v11.1.1`, `docs/` left out, into `trees/c16-base`, `c16-f9` (the ninth fold, `trees/cure9.patch`), `c16-green` and two trial trees, each made its own git root with `node_modules` linked to the main checkout, and an archive of release/11.1.2's head. `cure.patch` applies with `git apply --check` and with `patch -p1` to v11.1.1 and over release/11.1.2's head, which is c61bad04b now (minor 2). The patched files equal `c16-green`'s, and `near-snap.patch` applies after it on both.
- vitest, two workers: 24 of 24 in snap-travel on GREEN, 30 of 30 with the deck and Carousel contract files, and 30 of 30 with `near-snap.patch` on top. The ninth fold fails the new test and passes the other 23; v11.1.1 fails 23 of 24. vue-tsc on `tsconfig.src.json` is clean on GREEN and with `near-snap.patch`.
- Scratch tests in the unit harness, not in the patch: the eighth critic's U1 and U2; E1, a finger held still 0.525 of a pitch into the strip for 200 ms (M-1); K, under reduced motion a press for member 1 made with the strip 4 px past it during a stroke that carries on to 1200 px, and K2, the same with the press for a member a pitch behind (B-1).
- Builds with `tools/build-tree.sh`. CarouselItem js + css + slideContext js, gzip -9: 3459 B on 11.1.1, 1173 + 616 + 2252 = 4041 B on the ninth fold, 1173 + 616 + 2223 = 4012 B on GREEN, and 1186 + 616 + 2242 = 4044 B with `near-snap.patch` (+32), as §3 says. The library diff is +306 −114 in seven files against the ninth fold's +308 −114, and `useDeckSnap.ts` is 382 lines against 385.
- Chromium is Playwright's headless shell 149.0.7827.55 on the GPU lane; WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari. One browser per run, a context per cell, every run under `guarded`, one run of this seat's at a time, servers on 5711 to 5741.
- Chromium: the witness on GREEN in four films, the fifteen cells of §2.11 and `hole` at 390 and 1440 (`witness/witness.c16-green-c{1,2,3,4}.chromium.json`); `hole` without `scrollsnapchange` at viewports of 400, 408, 1182, 390 and 1440 on GREEN and the ninth fold (`witness.c16-{green,f9}-hns.chromium.json`).
- WebKit, one run under the lock (it waited 58 minutes for it): on GREEN, `hole`, `s16wheel`, `s16wheelM`, `s16cont` and `s16contshort` at the same five viewports (`witness.c16-green-h.webkit.json`), and `wheel`, `wheelM`, `wheelback`, `cont` and `contshort` at 1440 and 390 (`witness.c16-green-a.webkit.json`); `hole` on the ninth fold at the five viewports (`witness.c16-f9-h.webkit.json`); `s16cont` and `s16contshort` at 408 and 1182 again on GREEN, twice, and once on the ninth fold (`witness.c16-{green,f9}-s.webkit.json`).
- This seat's probe: the witness with three more cells, in the session scratchpad; its films are in `witness/`. `hold52`: on the hero, a finger carries the strip 0.52 or 0.6 of the strip's width, holds still 400 ms, carries it back to 0.3 and lifts (Chromium, both modes, 1440 and 390). `endrow`: on the 16rem strip, Next until it is disabled, then the viewport turned, 1440 to 390 or 390 to 1440 (both engines). `endwheel`: on the 16rem strip at 1440, six wheel gestures of 0.4 of the strip to its end, then Previous (Chromium as shipped).
- Two trial trees on GREEN, each built, unit-tested, typechecked and filmed. Trial A takes M-1's one-token change and trial B takes B-1's change.

### Verdict

The tenth fold does what §2.12 says. `rest()` commits `restingOn()` unless a wheel is armed, and the wheel's pause calls `rest()` on a still strip. The drop's second commit and the hold's `reconcile` closure are gone with their listeners, and the release commits `restingOn()` itself when it ends the last hold on a still strip. The patch is 2 library lines and 29 B smaller than the ninth fold's.

Round 9's B-1 is cured, and the cell bites. In Chromium without `scrollsnapchange`, the ninth fold fails 7 of the 10 rows at the three band widths in this seat's film. All seven rest on member 1 with member 0 active, member 0 the only card that takes a click, and Next then moves nothing. Three touch swipes at 400 and 408 px hold there, from a fast frame past the midpoint (the fold's film had two). GREEN holds all 16 rows. The wheels at the band widths commit at the strip's rest, 387 to 404 ms into the film, and the touch at 408 px at its `scrollend` after the lift, 622 to 641 ms in. In WebKit the ninth fold fails all six band rows and GREEN holds all ten, committing at the strip's `scrollend` 1207 to 1229 ms in. The eighth critic's U1 and U2 now rest with the member they rest on active in the unit harness (members 4 and 0), where the ninth fold commits members 3 and 1. This seat's GREEN films read as the fold's film of each row: 134 of 134 rows in Chromium and 38 of 38 hero rows in WebKit.

One item blocks, and it is not this fold's. Rule 4, as the ninth fold built it, reads which side of the member pressed for the strip is on. On fourier's row shape at the band widths, the dot or Next for the member after the active one names the member a stroke is just reaching. One wheel step later the strip is past it, so the press counts as a press against the stroke. Under reduced motion it then seats back across the whole stroke when the stroke stops: 816 px, three cards, at a 408 px strip, and 398 px at a 946 px strip. That happens in every film of both builds that has those cells. No fold's witness ran the stroke cells at those widths. Trial B, one more line and 13 B, cures it in WebKit and changes no Chromium row (B-1).

One major item belongs to this fold. The new commit at rest also runs at the idle rest under a finger held still, so GREEN commits the next member under the finger from the midpoint on, where the ninth fold and 11.1.1 wait for the observer's 55 %. One token cures it (M-1).

### Blocking

**B-1. A press for the member a stroke is just reaching counts as a press against the stroke, and under reduced motion seats back across it.**

Claim: rule 4's comment in `onScroll` ("Under reduced motion a waiting press drops once the reader's gesture carries the strip past the member pressed for, so the press never takes the strip back"), cause 12's rule 4, §2.11 ("so a long trackpad stroke is no longer cut back to the member pressed for when it stops"), STUDY ("under reduced motion a long stroke is no longer put back on the slide pressed for when it stops"), the release note, and the notes to atlas and fourier. The brief's bar is no step back over 54 px and no cut in any cell.

Evidence (WebKit 26.5, the 16rem strip, reduced motion; `s16cont` and `s16contshort` press the dot for the member after the active one a third of the way into the stroke):

| cell, strip | ninth fold | GREEN, three films | trial B |
|---|---|---|---|
| `s16contshort`, 408 px (viewport 408) | the dot for member 1 at 374 ms, the strip at 264 px in the frame before it (member 1 at 272); the stroke carries the strip to member 4 (1088 px), the active member stays 1, and the press then seats **1088 → 272 px in one frame** (1768 → 1915 ms), 0.83 s after the stroke's last event | the same in all three: **1088 → 272 px** at 1758 to 1774 → 1907 to 1913 ms; rests on member 1 | rests on member 4, where the stroke leaves it, with no step back; the active member 1, 2, 3, 4 |
| `s16cont`, 946 px (viewport 1182) | the dot for member 3 at 514 ms, the strip at 806 px in the frame before it (member 3 at 816); the strip at its end (1214 px) from 761 ms; **1214 → 816 px in one frame** at 1692 ms, 0.16 s after the stroke's last event | the same in all three: **1214 → 816 px** at 1660 to 1676 ms; rests on member 3 | rests on member 5 at the strip's end, member 5 active, no step back |

With motion allowed these rows hold on every build: the press goes at once (rule 1), and the stroke takes the strip on. On GREEN the other band rows hold (`s16cont` at 400 and 408 px, `s16contshort` at 400 and 946 px), and so do 390 and 1440, where in each the press came with the strip still short of its member. The 408 and 946 px cuts came in every film that has those cells, three of three on GREEN and one of one on the ninth fold (`witness.c16-{green-h,green-s,f9-s}.webkit.json`).

The mechanism. At these widths, during a forward stroke, the observer commits member k+1 only once the strip reaches its offset. That is round 9's band geometry, and the tenth fold's commit at rest covers rest, not a gesture. So "the member after the active one" is the member the strip is just reaching. `scrollTo` sets `side = Math.sign(offsetOf(index) - offset())` when the deck's watcher runs, after the click. In the frame before the click the strip was 8 and 10 px short of the member, and WebKit's wheel steps there are 12 and 26 px. So when `side` is read, the strip is a step past the member, `side` is −1, and the press counts as a press for a member behind the stroke. Rule 4 never drops such a press (round 9's M-1). It waits through the stroke, and once the strip rests, rule 2 seats it back in one frame. In the unit harness (K), with the strip 4 px past member 1 and the index on 0, GREEN seats `{ left: 400, behavior: "instant" }` from 1200 px when the stroke stops.

The laws: P0 (no cut), the bar, and rule 4's own sentence. The reader pressed for the next card during a stroke that then carried the strip three cards past it, and the press took the strip back. On fourier's row the band widths are viewports of about 696 to 717 and 968 to 989 px with a trackpad (round 9). The large iPhones' band is touch, where rule 3 decides a press during a drag, and a flick passes at most one card (`scroll-snap-stop: always`).

The cure, at the root: read the side from the member the strip is nearest, not from a few pixels of offset. Trial B is that change in `useDeckSnap.ts`:

```ts
// in scrollTo:
side = Math.sign(index - restingOn());
// in onScroll:
const off = offset() - offsetOf(heading);
if (waiting && reduced.value && (side ? off * side > 1 : Math.abs(off) > extent / 2)) settle(true);
```

A press for a member ahead of or behind the nearest one reads as before. A press for the member the strip is nearest drops once the strip is more than half a pitch from it, in either direction. It costs 13 B (`slideContext` 2236 B against 2223) and one more line. It passes 30 of 30 unit tests and K, and K2 (a press a pitch behind) still waits and seats, as round 9's open M-1 has it. vue-tsc is clean. WebKit: all 20 stroke rows at the five widths hold in both modes with no step back (`witness.c16-trial2-s.webkit.json`). Chromium: the swipe, wheel, wheel-back, regrab, `vtouch`, 16rem wheel and `hole` cells read as the fold's GREEN film, 80 of 80 rows (`witness.c16-trial2-g.chromium.json`). `extent` is the continuous channel's pitch, and its doc comment says so, so the fix seat may want its own reading of half a pitch. Add `s16cont` and `s16contshort` at the band viewports (400, 408 and 1182) to the witness, and K and K2 to the unit test. The other root, a commit that follows the strip past the midpoint during a gesture at these widths, would also end it. It needs the observer's 0.55 gate changed, which moves the hero's commit, and it was not tried.

### Major

**M-1. A finger held still past the midpoint commits the next member under the finger.**

Claim: §2.12 ("the strip commits the member it rests on each time it rests, in every engine: at its `scrollend`, after 150 ms with no scroll event, and at a wheel's pause") and cause 11's cure, which give "150 ms with no scroll event" as rest. §2.12's Chromium paragraph says every row reads as the ninth fold's. §11's bullet "The idle rest under a still finger" says that the velocity reads 0 and `moving` falls there, and not that the strip commits there.

The mechanism, read from the patch. While a finger holds the strip still, no scroll event comes, so 150 ms later `onScroll`'s idle timer calls `rest()`. `settle()` returns on `start`, but the new `if (!wheeling) commit(restingOn())` still runs. It commits whichever member the strip is nearer, though the finger has not lifted and the strip is not at rest.

Evidence (`hold52`, Chromium, the hero; times from the film's start, the finger still from about 210 ms to 615 ms):

| | ninth fold | GREEN | trial A |
|---|---|---|---|
| 390, held at 219 px (0.519 of a 422 px pitch), motion allowed | no change of the active member | member 1 at 352 ms, under the still finger; member 0 at 700 ms, on the carry back | no change |
| the same, reduced motion | no change | member 1 at 354 ms; member 0 at 691 ms | no change |
| 1440, held at 583 px (member 1 0.549 of its box in view), reduced motion | not filmed at that offset (its run held at 587 px, past 55 %, and committed at the crossing, 197 ms) | member 1 at 357 ms under the finger; member 0 at 718 ms | its run held at 587 px and committed at the crossing, 195 ms |
| 1440, held at 449 to 507 px, short of the midpoint, both modes | no change | no change | no change |

In the unit harness (E1) the same: GREEN commits member 1 under a finger held 200 ms at 0.525 of a pitch, and the ninth fold and trial A commit nothing.

So on GREEN the dots and the caption go to the next slide while the reader's finger rests just past the middle of a slide, and come back if the finger carries back. On 11.1.1 and every earlier fold that needs the observer's 55 % crossing. It is no cut and no step back of a press. It is a commit the reader did not make, and it moves further from law 3 (§1.2: a drag commits what the finger lifts over). On atlas's deck the caption swaps under a resting finger.

The cure, at the root: a finger on the strip is not rest. In `rest()`, `if (!wheeling && !start) commit(restingOn())`. The lift's own settle ends at a `scrollend`, and that rest commits. Trial A is that one change. It costs 4 B (`slideContext` 2227 B) and passes 30 of 30 unit tests, U1 and U2 included; E1 commits nothing there, and vue-tsc is clean. In Chromium, `hold52` at 390 commits nothing under the finger in either mode. Without `scrollsnapchange`, `hole` holds 16 of 16, the touch at 408 px committing at the strip's `scrollend` (641 to 645 ms). As shipped, swipe holds 32 of 32, `vtouch` 4 of 4, regrab 8 of 8 and `hole` 6 of 6, every row as the fold's film reads it (`witness.c16-trial-{hns,t}.chromium.json`, `witness.c16p-trial-cp.chromium.json`). Add E1 to the unit test. WebKit cannot send a moving touch, so no WebKit film can read it. Trials A and B were built apart, and the two changes do not touch the same lines. If the fold keeps the commit under a still finger instead, §2.12, cause 11 and §11's bullet should say that it commits there.

### Minor

1. **The note to fourier on a press during a settle.** It says "A press made while the row still settles waits until it stops, then goes (at once under reduced motion)." With motion allowed, a press made just after a trackpad gesture goes at once (rule 1). It waits only after a swipe, and under reduced motion after either. Fourier's row is mostly scrolled with a trackpad on a desktop. The note to atlas and STUDY say this right. A sentence for the note: "A press made while the row still settles from a swipe waits until it stops, then goes; after a trackpad gesture it goes at once, unless reduced motion is on, when it waits too."
2. **release/11.1.2's head.** §2.12 checks the patch over 952126cf2. The head is c61bad04b now (ports round 1). It changes no file under `src/components/carousel` or `src/components/deck`, and both patches still apply there, both ways. Name the new head, or the date of the check.

### Notes left open

- **A turn at the row's end loses the card.** On the 16rem strip, Next to the last card (member 7, the strip at its end), then the viewport turned. In Chromium from 1440 to 390, the engine re-snaps from 1156 px to the nearest snap position, member 4's (1088 px), and the strip commits member 4. The counter goes from 8 to 5 and the row shows card 5, on 11.1.1, the ninth fold and GREEN alike, in both modes, with and without `scrollsnapchange`. From 390 to 1440 the end clamps the strip and the guard keeps member 7. WebKit differs. From 1440 to 390, GREEN rests on member 6 with member 6 active, while the ninth fold rests on member 5 with member 7 active under reduced motion and on member 7 with motion allowed. From 390 to 1440 both rest on member 3 with member 3 active (`witness.c16p-{base,f9,green}-end*.json`). So the commit at rest keeps the strip and the counter together after a turn in WebKit, where the ninth fold could leave them apart. In both engines the card the reader chose is lost. That predates the study and is not jitter. On fourier's row it would come with a window narrowed or widened at the row's end. The release note's "A press after a resize or a rotation lands on the right slide" stays true.
- **The row's end after a reader's own scroll, in Chromium.** Six wheel gestures to the end of the 16rem strip at 1440 leave member 5 active, the first member the end clamps, in both modes (`witness.c16p-green-ew.chromium.json`). So the note to fourier's sentence on the row's end holds in Chromium as shipped, not only in WebKit's `s16cont` rows.
- **Round 9's M-1, a press for a member behind the stroke**, is unchanged by this fold and still the orchestrator's (§11). B-1's cure keeps it as it is (K2).
- Safari is unread, and so is a touch in any WebKit (M-1).

### What stands

- **The patches, tests, typecheck, bytes and line counts**, as above. ROOT, STUDY, SITES and this section pass register-lint, and no comment the patch adds to `src` carries an id.
- **The tenth fold's comments** say what the code does: the header comment, `rest()`'s and `settle()`'s doc comments and the release's comment, apart from M-1's case under a still finger. Rule 4's comment is B-1's.
- **Round 9's B-1** (the verdict). The `hole` cell bites on the ninth fold and holds on GREEN, in both engines, in this seat's films as in the fold's (`witness.c15-*-h*.json`, read row by row against §2.12's table).
- **The eighth critic's U1 and U2**, in the unit harness, as §2.12 says.
- **GREEN in Chromium** (`witness.c16-green-c{1..4}.chromium.json`). The swipe cells hold 32 of 32 with no step back; with motion allowed their largest step is 64 to 84 px at 1440 and 40 to 50 px at 390. The reduced wheel presses hold 8 of 8, `wheelM` 8 of 8, `vtouch` 4 of 4, regrab 8 of 8, `seatend` 8 of 8, the 16rem wheel cells 20 of 20 and `hole` 6 of 6, and `reduce`, `retarget`, `turn`, `motion`, `model` and `start` hold 18 of 18. The wheel back holds under reduced motion and lands on member 2 with motion allowed at both widths. Every row matches the fold's film of it (`witness.c15-green.chromium.json`).
- **GREEN in WebKit** (`witness.c16-green-{a,h}.webkit.json`). The hero's `wheel`, `wheelM`, `wheelback`, `cont` and `contshort` rows read as the fold's film (`witness.c15-green-a.webkit.json`), 38 of 38. Each reduced press after a wheel seats once, 1036 → 2072 or 422 → 844 px, and no other one-frame step exceeds its bound. The 0.999 rest holds as §2.11 and §2.12 read it. On the 16rem strip at the five viewports, `s16wheel` and `s16wheelM` hold 50 of 50, `hole` 10 of 10, and the stroke cells 18 of 20, the two being B-1's.
- **STUDY's "eight films (64 presses)"**, for a press after a trackpad gesture with motion allowed in WebKit. The hero GREEN films `c11-green`, `c11-green-w2`, `c11-green-rep` (three repeats), `c12-green`, `c13-green-a` and `c15-green-a` hold 64 of 64, and this seat's `c16-green-a` holds 8 of 8 more. The ninth critic's `c14-green-w` is not among them. Its 1440 half lands 4 of 4, and its one flagged frame (238 px) is Next's own smooth scroll, against a bound of 207 px that no `motion` cell scaled. Its 390 half errored when the guard stopped that run.
- **Consumers** (read-only). sci-report's origin/master (bbcbd503) still has no Carousel. HeroStage on atlas's `u/` branches (7b19b42e) uses `projection="travel"` on full-width slides with `--carousel-gutter: 2rem`, pages with `deck.next()` and `deck.prev()` from the dock, and swaps its caption with `transition: none` under reduced motion. Its slides take touches, so M-1 reaches it on a phone, and B-1 does not (on a full-width strip the commit comes at 55 %, so Next names a member ahead of the strip). Fourier's `GalleryFeaturedCarousel` (origin/master 8fa4188, glass 11.1.0) uses `projection="none"`, 16rem cards, a 1rem gap, a `CarouselPager` in its header and card clicks, with no wheel or touch handling of its own. It meets B-1 with a trackpad under reduced motion at the band widths, M-1 on a touch screen, and minor 1's sentence.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c16-*.json`, `witness/witness.c16p-*.json` and their `run-c16-*.log` and `run-c16p-*.log`: this seat's films and run logs (gitignored, untracked), with `run-c16-chain.log`, the order they ran in, and `run-c16-wk.log`, the WebKit run's guard log.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/c16-near` (the near-snap build) and `trees/c16-rel` (release/11.1.2's head). This session's permission check refused `rm -rf` on the rest once their readings were taken, twice, and it was not tried again: `trees/c16-base`, `c16-f9`, `c16-green`, `c16-trial` (trial A) and `c16-trial2` (trial B), 37 MB each with `node_modules` a link, with `trees/build-c16-*.log` and `trees/c16-tsc-*.txt`. They are this seat's and can go. The servers are stopped. The probe, its film wrapper, the chains and the comparison script lived in the session scratchpad.

## Round 11, the eleventh critic (2026-11-29): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read rounds 3 to 10 above, round 10 in full. In `ROOT.md` it read the head, §1, §2.12, §2.13, §3, §10, §11 and §12 in full, and §2.1 to §2.11 as the earlier rounds read them. It also read `STUDY.md`, `SITES.md`, `cure.patch` and `near-snap.patch` in full, the patched `useDeckSnap.ts` whole, and the cells, helpers and judge of `tools/witness.mjs`, with `film.sh`, `build-tree.sh` and `serve.sh`. It read the fold's films that §2.13 cites (`witness.c17-*`, `witness.c16-{green,trial2}-e.webkit.json`) and the consumers' Carousels, read-only. No source was changed and nothing was staged.

What this seat ran:

- `git archive v11.1.1`, `docs/` left out, into `trees/c18-base`, `c18-f6` (the sixth fold's `cure.patch` as committed at e6c0bd7f6), `c18-f10` (the tenth fold, `trees/cure10.patch`), `c18-green` and `c18-trial` (below), each made its own git root with `node_modules` linked to the main checkout. Two more archives of v11.1.1 and two of release/11.1.2's head were made for the patch checks, the head read only (c61bad04b, read on 2026-11-29). `cure.patch` applies with `git apply --check` and with `patch -p1` to v11.1.1 and over c61bad04b, and in all four the patched files equal `c18-green`'s. `near-snap.patch` applies after it both ways on both.
- The study's build. `tools/build-tree.sh` copies the animation harness's `app/` folder into each tree, and that folder is gone. It was untracked, and it went with the main checkout's reset at 16:00:50 that §2.13 records. This seat built each tree with a stand-in entry, which mounts the study's own pages from `tools/app-extra/mounts/` on the demo's `demo.css`, and was otherwise `build-tree.sh` as it stands. The stand-in lived in the session scratchpad. It gives the geometry the fold's films read: strips of 400 and 946 px at viewports of 400 and 1182, with ends at 1760 and 1214 px. On GREEN its WebKit film of the 16rem cells reads as the fold's, 40 of 40 rows. The stand-in has no `?c=carousel` page, so `race`, `held`, `retarget` and the stage page of `reduce` were not run.
- vitest, two workers: 28 of 28 in snap-travel on GREEN, 34 of 34 with the deck and Carousel contract files, and 34 of 34 with `near-snap.patch` on top. The tenth fold fails K, the end of the strip and E1, and passes the other 25. v11.1.1 fails 27 of 28. vue-tsc on `tsconfig.src.json` is clean on GREEN, with `near-snap.patch`, and on the trial.
- Scratch tests in the unit harness, not in the patch (`critic11.test.ts` in this seat's trees). C1: a touch carries the strip to 150 px, where a crossing commits member 0, and lifts. While the strip settles a finger comes down and stays still, the settle reaches member 1 and its `scrollend` fires under the finger, and the finger lifts with no move. C2: under reduced motion a finger carries the strip 230 px (member 1 the nearest, member 0 active) and lifts with the strip moving back. Next for member 1 comes at 220 px, and the settle carries the strip back to 0. C3: the same, with the settle carrying the strip on to member 1.
- Bytes. `CarouselItem` js + css + `slideContext` js, gzip -9: 3459 B on 11.1.1, 4012 B on the tenth fold, 1175 + 616 + 2232 = 4023 B on GREEN, and 1182 + 616 + 2250 = 4048 B with `near-snap.patch`, as §3 says. The library diff is +308 −114 in seven files, and `useDeckSnap.ts` is 384 lines.
- Chromium is Playwright's headless shell 149.0.7827.55 on the GPU lane. WebKit is Playwright's WebKit 26.5 under the exclusive lock, not Safari, and it waited 46 minutes for the lock. One browser per run, a context per cell, every run under `guarded`, one run of this seat's at a time, servers on 5801 to 5838.
- This seat's probe (`catch.mjs`, in the session scratchpad; its films are in `witness/`). `catch` runs in Chromium with a real touch. On the 16rem strip it makes the `hole` cell's touch swipe of 170 px. Then, 60 or 160 ms after the lift, a finger comes down on the strip and stays still for 900 ms, so the strip's settle ends under it, and the finger lifts with no move. Nothing is pressed until Next, 1.4 s later. `catchsyn` is the same in the page, for WebKit. The touch events are dispatched on the strip and the carry is script with the strip's snap off. A smooth scroll to the nearest member stands in for the settle. The finger comes down 40 ms into it and lifts 500 ms after its `scrollend`. `backpress` runs in Chromium with a real touch, in both modes. A finger carries the 16rem strip 220 px, then carries it back 40 or 60 px and lifts while moving back, and Next is clicked at the lift.
- The witness. In WebKit: `s16cont`, `s16contshort`, `s16contend` and `hole` on GREEN at viewports of 400, 408, 1182, 390 and 1440. The stroke cells and `s16contend` on the tenth fold at 400, 408, 1182 and 1440. `s16cont` and `s16contshort` on 11.1.1 and the sixth fold at 408 and 1182. `holdsyn` on GREEN, the tenth fold and the trial, and `wheel`, `wheelM`, `wheelback`, `cont` and `contshort` on GREEN, all at 1440 and 390. In Chromium: `hold` on GREEN and the trial at 390 and 1440, and with `--fracs 0.57` at 390. On the trial, `hole` without `scrollsnapchange` at the five widths, and `swipe`, `regrab` and `vtouch` at 1440 and 390.
- One trial tree, `c18-trial`: GREEN with one line added (B-1's cure, below), built, unit-tested, typechecked and filmed.

### Verdict

The two changes do what §2.13 says in the cells it filmed. Round 10's B-1 is cured, and its cells bite. In WebKit under reduced motion, the tenth fold seats `s16contshort` back 1088 → 272 px in one frame at the 408 px strip, and `s16cont` 1214 → 816 px at the 946 px strip. The sixth fold cuts back at 408 px in both cells (1088 → 816 and 1088 → 544). GREEN holds the 40 rows of the four 16rem cells at the five widths, with no step back, and every row reads as the fold's films. Round 10's M-1 is cured where the fold films it. In WebKit, `holdsyn` on the tenth fold commits member 1 under the finger in 8 of 8 rows past the midpoint, and GREEN holds 16 of 16. In Chromium, `hold` on GREEN holds 20 of 20 in this seat's film, with nothing committed under a still finger. The fold's reading of the nearest member's drop (`restingOn() !== heading` where trial B read half a pitch) holds where trial B cut back at the strip's end. Its films read as §2.13 says.

One item blocks, and the fold's M-1 change brings it. `rest()` now skips the commit at every rest that comes while a finger is down. That includes the platform's own `scrollend` when a settle ends under a finger that came down during it, not only the idle rest under a finger held still. The lift that follows has no settle, so nothing commits. On the 16rem strip at 408 px, in Chromium without `scrollsnapchange`, GREEN then rests on member 1 with member 0 active, the only member that takes a click. That is round 9's B-1 again, 4 of 4, where the tenth fold and 11.1.1 hold 4 of 4. WebKit's in-page form fails the same way at both band strips. One line, a commit at the lift when the strip is still, cures it in both engines. It is also the brief's own wording: "the commit comes at the lift" (B-1).

One major item belongs to the change the orchestrator ruled. Under reduced motion, a press for the member the strip is nearest is dropped when the settle carries the strip back from that member, not past it. After a swipe flicked back, Next is lost where the tenth fold lands it. The record's prose says that such a press waits and goes (M-1).

### Blocking

**B-1. A settle that ends under a resting finger commits nothing, and on fourier's row at the band widths the strip rests one card ahead of the active member.**

Claim: `rest()`'s doc comment ("While a wheel is armed or a finger is down, the wheel's pause or the lift's settle commits instead"). Cause 11 ("A finger held still on the strip is not rest: there the strip commits nothing, and the lift's settle commits"). §2.13 ("the lift's settle commits, at the observer's crossing during it and at its rest"). §11's "A rest under a finger with no scroll after the lift" ("An engine with `scrollend` fires one when the reader's gesture ends, since the gesture moved the strip ... it needs a finger held to the pixel on a snap position"). The brief's M-1: "the commit comes at the lift".

The mechanism. A finger that comes down on the strip while the strip settles from a swipe does not stop the settle in Chromium. The settle runs on to its snap position under the finger, and its `scrollend` fires there. The fold's own `regrab` films show it in all four held-finger rows (`witness.c17-green-c4.chromium.json`): the `scrollend` comes at 727 to 906 ms, the lift at 994 to 1040 ms, and no `scrollend` follows the lift. On GREEN that `scrollend` runs `rest()` with `start` set, so it commits nothing. The lift then calls `settle(along === null)`, which returns when no press waits, and the strip makes no scroll after the lift, so nothing commits. On a strip in round 9's band, the observer's last crossing came while the strip was still nearer member 0, so member 0 stays active. Chromium as shipped commits there anyway through `scrollsnapchange`, which `start` does not gate. An engine without it does not.

Evidence. `catch` films the 16rem strip with no press, then Next 1.4 s later. A row holds when the strip rests on a member with that member active and taking a click, and Next goes on.

| `catch` | 11.1.1 | tenth fold | GREEN | trial |
|---|---|---|---|---|
| Chromium without `scrollsnapchange`, the 408 px strip, both modes, finger down 60 and 160 ms after the lift | 4 of 4; a crossing commits member 1 at 44 to 49 ms and the echo takes the strip there | 4 of 4; the settle's `scrollend` under the finger (626 to 633 ms) commits member 1 | **0 of 4**. The settle's `scrollend` comes under the finger at 622 to 630 ms (down at 239 to 347 ms, up at 1148 to 1256 ms), and the strip rests on member 1 (272 px) with member 0 active, the only member that takes a click. Next 1.4 s later makes member 1 active and does not move the strip | 4 of 4; member 1 commits at the lift, 3 ms after it |
| the same, strips of 400 and 390 px | 400: 4 of 4 | 400: 4 of 4 | 8 of 8; the observer's crossing during the swipe commits member 1 at 145 to 151 ms | 8 of 8 |
| Chromium as shipped, 400 and 408 px | | | 8 of 8; at 408 px `scrollsnapchange` commits member 1 at the settle's end, under the finger (626 to 631 ms) | |
| `catchsyn`, WebKit 26.5, strips of 408 and 400 px, both modes | 2 of 2 at 408, by its echo | 4 of 4, but by a commit at 130 to 138 ms, at the `scrollend` of a scripted step under the carrying finger, which the page's carry makes and a touch would not | **0 of 4**. The settle's `scrollend` comes under the finger at 259 to 265 ms (down at 184 to 189 ms, up at 759 to 765 ms). The strip rests on member 1 with member 0 active and taking the only click, and Next makes member 1 active and does not move the strip | 4 of 4; member 1 commits at the first lift (the scripted carry had already ended in a `scrollend`, so the strip was still) |
| `catchsyn`, WebKit, 390 px | | | 2 of 2; the crossing at 115 to 120 ms | |

In the unit harness C1 reads the same. GREEN leaves member 0 active, and the tenth fold and the trial commit member 1. Films: `witness.c18-{green,f10,base,trial}-x.chromium.json`, `witness.c18-green-xsc.chromium.json` and `witness.c18-{green,f10,base,trial}-cs.webkit.json`.

So the commit skipped under a finger is not always made up by the lift's settle. The settle can end before the lift, and then the strip never rests again. In WebKit, the engine with no `scrollsnapchange` that the study can film, GREEN fails both band strips in the page. Whether Safari's settle runs on under a finger that comes down during it is unread. On iOS a touch on a scroll view that is still decelerating usually stops it, and then the strip moves again after the lift. On fourier's row the band is a strip of about 400 to 408 px, a viewport of about 432 to 440 px inside its 1rem gutter, the large iPhones. A full-width strip like atlas's makes its last crossing past the midpoint, so there the crossing already names the member the strip rests on. The 16rem strip at 390 px holds 4 of 4 in Chromium and 2 of 2 in WebKit.

The laws: no masking fallback. Chromium passes only through `scrollsnapchange`, and the fold's own reading of rest fails in every engine without it. The brief asked for the commit at the lift.

The cure, at the root: a lift on a still strip is rest. In `onTouch`, after `settle(along === null)` on the lift, add:

```ts
if (!moving) commit(restingOn());
```

If the strip still moves at the lift, its settle commits at its rest, as now. If it rests already, under the finger or held there, the lift commits the member it rests on. `commit` returns during a hold or a wait, and the neighbour guard keeps a member pressed for at the strip's end. Trial (`c18-trial`). `slideContext` is 2236 B, 4 B over GREEN. The unit tests pass 34 of 34, with C1 and C3, and C2 fails as on GREEN (M-1). vue-tsc is clean, and `near-snap.patch` still applies over it. Chromium without `scrollsnapchange`: `catch` holds 12 of 12, and `hole` 16 of 16 at the five widths, every row as GREEN's reads. Chromium as shipped: `hold` holds 20 of 20, with nothing committed under the finger, and member 1 commits 3 to 4 ms after the lift, where GREEN commits 29 to 53 ms after it at the settle's crossing. `swipe` holds 32 of 32, `regrab` 8 of 8 and `vtouch` 4 of 4, all 44 rows as the fold's GREEN films read them, with steps back of 16 to 34 px only in `regrab` (the reader's swipe back). WebKit: `catchsyn` holds 4 of 4, and `holdsyn` 16 of 16, with nothing under the finger and member 1 committed 3 to 10 ms after the lift. Films: `witness.c18-trial-{x,hns,t,t2,g}.chromium.json` and `witness.c18-trial-{cs,y}.webkit.json`. It also ends §11's case of a finger held to the pixel on a snap position. With it, `rest()`'s doc comment, cause 11, §2.13 and §11's two bullets say that the lift commits on a still strip.

### Major

**M-1. Under reduced motion a press for the member the strip is nearest drops when the settle carries the strip back from it.**

Claim: STUDY ("A press made while the strip is still settling from a swipe waits for the strip to stop, then goes to the slide pressed for", and "waits through it until the stroke carries the strip past the slide pressed for. Then the press is dropped too"), the release note, the notes to atlas, daraksha and fourier, and rule 4's comment ("so the press never takes the strip back"). The brief: "a press for the nearest member drops once the strip is past it". Cause 12's rule 4 says what the code does ("a press for the nearest member itself drops once another member is nearer"), so the record disagrees with itself.

Evidence (`backpress`, the 16rem strip, reduced motion). The finger lifts at 145 px while moving back, with member 0 active and member 1 the nearest, and Next for member 1 comes at the lift, 270 ms in.

- In Chromium without `scrollsnapchange` at the 400 px strip, the tenth fold reads member 1 as ahead. The settle carries the strip back to 0 by 778 ms, and the press then seats it on member 1 in one frame at 787 ms (0 → 272), with member 1 active.
- GREEN reads side 0. At 290 ms the strip passes the midpoint, member 0 is nearer, and the press drops. The strip rests on member 0 with member 0 active, and the dots and the counter go back to the first card about 15 ms later.
- Chromium as shipped at the 408 px strip reads the same on GREEN: the press at 273 ms, dropped at 288 ms.
- When the finger lifts nearer member 0 (back 60 px, the strip at 120 to 130 px at the press), every build reads the member pressed for as ahead and seats the press on it.

C2 in the unit harness reads the same. GREEN seats nothing and leaves member 0 active, while the tenth fold seats `{ left: 400, behavior: "instant" }` and commits member 1. Films: `witness.c18-{green,f10}-x.chromium.json` and `witness.c18-green-xsc.chromium.json`.

It is no cut and no step back. A press is lost, under reduced motion, and only when a settle runs away from the member the press named. On fourier's row at the band widths the window is wide (from half a pitch to the member's own offset, since the next card's commit comes only there). On the hero it runs from 0.50 to 0.55 of a pitch. Trial B, as the orchestrator took it, has the same reading (`Math.abs(off) > extent / 2`), so this belongs to the ruled change and not to the fold's own reading. Two ways close it. Name it in STUDY, the release note and the three notes: "under reduced motion a press for the slide the strip is nearest is cancelled when the settle carries the strip away from it, as when the stroke passes it". Or drop that press only once the strip passes it in the direction of travel, which was not built.

### Minor

1. **The study cannot build a tree.** `tools/build-tree.sh` copies `audit/animation/harness/app/`, which the reset at 16:00:50 removed, and no copy is tracked. §12 and the harness README describe a build that now fails at its first copy. §2.13 should say so. The harness's entry and registry should be restored, or a stand-in committed beside the study's mounts, before the next round films.
2. **The fold's films and the bound.** This seat's WebKit run of the hero cells left out the `motion` cell, so the judge's bound fell to a fifth of a pitch. Six `wheelM` rows read as cut there, on frames of 220 to 256 px at 1440 and 94 to 123 px at 390, all forward. They are the press's own smooth scroll, and the fold's film has them at 246 to 248 and 93 to 133 px. Judged against that film's smooth reading (194 and 79 px), all ten hold. Every row rests with the member it rests on active. A note in `tools/witness.mjs` that a judged run needs `motion` would stop the next seat meeting this.

### Notes left open

- **Safari under a resting finger.** Whether its settle can end under a finger that came down during it is unread. Chromium's can, and so can WebKit 26.5's smooth scroll in the page.
- **A side-0 press reads every member per scroll event.** While a reduced press for the nearest member waits, `onScroll` calls `restingOn()`, which reads each member's offset and the strip's size on every scroll event, where trial B read one member. It runs only while such a press waits. Not measured.
- **Round 9's M-1, a press for a member behind the stroke,** is unchanged (K2) and still the orchestrator's (§11).
- **C2 in WebKit** is unread, since WebKit cannot send a moving touch.

### What stands

- **The patches, tests, typecheck, bytes and line counts**, as above. ROOT, STUDY, SITES and this section pass register-lint, and no comment the patch adds to `src` carries an id.
- **Round 10's B-1, in WebKit** (`witness.c18-{green,f10,base,f6}-h.webkit.json`). Under reduced motion the tenth fold seats `s16contshort` 1088 → 272 px in one frame at 1956 ms at the 408 px strip, and `s16cont` 1214 → 816 px at 1744 ms at the 946 px strip. Its other 22 rows hold, `s16contend` 8 of 8 among them. The sixth fold at 408 px cuts 1088 → 816 (`s16cont`) and 1088 → 544 (`s16contshort`) under reduced motion, and 972 → 870 px in `s16contshort` with motion allowed. At 946 px it rests at the end with member 6 active. 11.1.1 holds at 408 px on its echo, and at 946 px its echo runs the strip to the end with member 6 or 7 active. GREEN holds all 40 rows with no step back. In `s16contshort` at 408 px, the dot comes at 377 ms with the strip at 264 px, members 1 to 4 commit at 389, 601, 1253 and 1969 ms, and the strip rests on member 4 with member 4 active. In `s16cont` at 946 px, the dot comes at 531 ms with the strip at 806 px, and the strip rests on member 5 at the strip's end (1214 px) with member 5 active. With motion allowed every build holds these rows.
- **The members' drop at the strip's end** (`s16contend`). In the fold's films trial B steps back 1760 → 1632, 1752 → 1632 and 1156 → 1088 px, and GREEN and the tenth fold hold. This seat's film of GREEN holds 10 of 10 at the five widths.
- **Round 10's M-1** in this seat's films. WebKit `holdsyn`: GREEN holds 16 of 16, committing member 1 54 to 61 ms after the lift, and the tenth fold commits under the finger in 8 of 8 rows past the midpoint, at 151 to 158 ms. Chromium `hold`: GREEN holds 20 of 20, and the trial holds 20 of 20.
- **GREEN in WebKit, the hero.** `wheel`, `wheelM`, `wheelback`, `cont` and `contshort` at 1440 and 390 (`witness.c18-green-y.webkit.json`) read as the fold's film, 27 of 34 by the judge. Six of the others are minor 2's `wheelM` rows. In the seventh, `contshort` at 1440 with motion allowed rests on member 3 with member 3 active, where the fold's film rests on member 2 and the tenth critic's on member 3 (WebKit's spread, as §2.13 reads it).
- **GREEN in Chromium.** The fold's four films (`witness.c17-green-c{1,2,3,4}.chromium.json`) read as the tenth critic's films of the tenth fold row by row, 122 of 122 keyed rows.
- **The fold's reading of the nearest member's drop.** It is not the trial's line, and the brief asked for the trial. It holds at the end of the strip, where trial B cut back 120 to 128 px, and it reads as trial B wherever the members sit a pitch apart. It stands.
- **Consumers** (read-only). Fourier's `GalleryFeaturedCarousel` (origin/master 8fa4188, glass 11.1.0) uses `projection="none"`, 16rem cards, a 1rem gap and a `CarouselPager` in its header, inside a 1rem page gutter. Its `GalleryCard` has no touch handling of its own. B-1 reaches it at the band widths in an engine without `scrollsnapchange`, and M-1 under reduced motion. Atlas's `HeroStage` (7b19b42e on its `u/` branches; sci-report's origin/master, bbcbd503, has no Carousel) uses `projection="travel"` on full-width slides and pages with `deck.next()` and `deck.prev()` from its dock. B-1 does not reach it, since the crossing on a full-width strip names the member the strip rests on, and M-1 reaches it only between 0.50 and 0.55 of a pitch.

### Files

- `critique-r3.md`: this section.
- `witness/witness.c18-*.json`, with `run-c18-*.log`, `run-c18-chain.log` (the order this seat's films ran in) and `run-c18-wk.log` (the WebKit run's guard log): this seat's films and run logs, gitignored and untracked. `witness.c18-green-chk.chromium.json` is the first check of the stand-in harness.
- Not deleted. This session's permission check refused `rm -rf` on this seat's trees once their readings were taken, and it was not tried again: `trees/c18-base`, `c18-chk`, `c18-chk-p`, `c18-f10`, `c18-f6`, `c18-green`, `c18-rel`, `c18-rel-p` and `c18-trial` (16 to 36 MB each, 235 MB in all, with `node_modules` a link), `trees/c18-logs` (328 KB of build, serve and typecheck logs) and `trees/serve-58*.log` (14 files, 56 KB). They are this seat's and can go, so nothing is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The servers are stopped. The probe, the stand-in harness, the film wrapper and the chains lived in the session scratchpad.
