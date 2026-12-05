# Dock and rail: critique

## Round 1

Written 2026-12-01 by an adversarial critic seat (claude-opus-5-5). It judges `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the four row patches and the two ports in this folder against the brief, atlas's census (`owner-1129/MOTION.md` sections 2, 3, 4.4, 6 and 7), the owner's laws, and the consumers.

**Base.** `release/11.2.0` moved during the build round. Its head was `101d6f95a` when this round began (12:55). Dock-frames landed as `0f76cef5b` on release/11.1.2 at 12:23 and was merged forward (`816751aab`), and M-2 landed as `101d6f95a` at 12:25. I worked on an archive of `101d6f95a`, docs/ left out, made its own git root (`trees/cr1-base`), with the cure applied in a second archive (`trees/cr1-cure`). Patch hashes this round: `cure.patch` `f654aed3…`, `rows/GM-12.patch` `c836d3a5…`, `rows/GM-4b.patch` `e17aa7c5…`, `rows/GM-5.patch` `7d214878…`, `rows/GM-8.patch` `0b1f3be8…`, `o29/GM-5.patch` `1840b4be…`, `o29/GM-6.patch` `26f03bc1…`. These are the same files LANDING.md names.

**Browser runs: none.** At 13:01 the guard refused this round's first heavy run with `REFUSED: disk low (free=39G (set below 40G; clears above 60G))`, and `~/.claude/guard/DISK-LOW` stayed set (39 to 40 GB free through 13:30). I did not retry. Every browser figure below comes from the build seat's own frames (`readings/*.json`), re-analysed, or from source and the CSS specification. None of them is my own capture. Dark, WebKit and Chromium pixels are therefore unread by this critic.

**What I ran** (readings in `readings/critic-r1/`):

- **Stack.** Every patch, `cure.patch` included, applies with `git apply --check` over `101d6f95a`. They also apply over `101d6f95a` with repin-leave's `cure-release-11.1.2.patch` (`2da5a406…`) applied first, and over `101d6f95a` with the phone lane's `cure.patch` (`6bc97806…`) applied first. Neither of those shares a file with this lane. Dock-frames' `cure-release-11.1.2.patch` (`b4e78f6f…`) reverse-applies cleanly on `101d6f95a`, so what landed is that patch. Repin-leave and the phone lane do not apply over each other (`DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue`). That conflict is theirs, under L3's rebase round.
- **What changed under the seat's readings.** Outside data-table, the seat's `trees/df` differs from `101d6f95a` in only three places: `exitClock.ts` (M-2's `readReducedClock`, an addition), and dock-frames' column stagger in `scroll-tokens.css` and `scroll-choreography.css`. No dock, rim, trigger, carousel or spring file differs. So the seat's browser frames stand for the new base.
- **Unit suites.** Both type-checks and the whole unit suite ran on the cure (two workers). src type-check: clean. Test type-check: the same 2 `FourierField.smoke.test.ts` errors. Tests: 2568 run, 39 failing. That is the same 39 by name as the seat's base run (`suites/df.vitest.json`), so nothing is new. The base's own whole-suite run was refused (disk; above).
- **Bite.** The cure's two test files run against the base source fail 5 of 22: 2 in the rim's file, 3 in the token mirror's (`bite-base.txt`).
- **Tokens.** `regen-spring-tokens.mjs` on the cure writes a `scheme-spring.css` whose hunk is byte-identical to the patch's.
- **Ports.** I archived atlas's line at `c51ee18a6`. It is still the head of `u/sp-integ-glass-o29`. On that archive:
  - The rim's `.vue`, `styles.css` and unit test are byte-identical to the release's.
  - Both ports apply.
  - Their tests fail on the line's source, 3 of 20 (`o29-bite.txt`).
  - With both ports applied, the line's whole dock and rim suites pass: 29 files, 262 tests (`o29-ports.txt`).
  - The src type-check is clean.
  - `o29/GM-6.patch` is `02d13a4c7`'s `layoutBoxOf` almost word for word. The line's run is `.dock-layer--full`, positioned `relative` or `absolute` (`layers.css` 324-331), so the offset chain reaches it.
- **Carousel.** I re-counted the seat's WebKit frames (`webkit-r3.json`, `webkit-r4.json`) the way atlas counts. Every turn reverses twice. The strip steps back 21 px at 55 to 66 ms, the largest step is 29 px, and turning off the dimming or the travel scale removes the reversals. The carousel is unchanged between `27a8330cf` and `101d6f95a`.
- **Trigger.** I re-read the seat's trigger frames. In Chromium the list moves 2.0 px (Select) and 1.0 px (DropdownMenu) on the base, mouse and touch, and 0 on the cure. In WebKit it moves 0 (Select) and 1.0 px (DropdownMenu) on the base, and 0 on the cure. The record is accurate.

## The verdict

GM-4b, GM-8's mechanism, the carousel reading and both ports hold as built. Two rows' central claims ("the ring never cuts" and "a dock never cuts") are contradicted by their own code or their own frames, in cases the brief names. Three things block.

## Blocking

### B1. GM-5: a change within 100 ms of a jump cancels the jump's glide, so the ring cuts on the brief's own "route" and "re-measure"

The cure classes a change by time alone. Any change within `FOLLOW_MS` (100 ms) of the previous one sets `data-follow`, and `data-follow` sets `transition: none`.

Under CSS Transitions §3, a running transition whose property loses its matching `transition-property` is cancelled, and the new value shows at once. So a jump's glide is cut by whatever change comes next, if that change comes within 100 ms of the jump or after its glide has started and is still running.

**The reading** (`critic-r1/rim-jump-then-change.txt`, from the test file kept beside it): a jump after a pause glides (`data-follow` absent), and a change 16.7 ms later is followed (`data-follow` set).

How much of the jump that cuts, on the dock spring (response 0.3 s, ζ 0.88; `--spring-dock` is that spring over its own clock), is the travel still left when the change arrives:

| a second change arrives | 16.7 ms after the jump | 50 ms | 110 ms | 150 ms | 200 ms |
| --- | --- | --- | --- | --- | --- |
| the jump left to travel, cut in one frame | 95 % | 70 % | 28 % | 12 % | 3 % |

The 110, 150 and 200 ms columns are for a stream that starts while the glide runs. Its first change retargets the glide, and its second cancels it.

This is the brief's "a route, a re-measure, a jump", arriving as more than one write:

- a route that resets the scroll and then measures its new page a frame later;
- a progress written twice in one task (the watcher is `flush: "sync"`, so the second write is 0 ms after the first);
- a reader who scrolls inside the 430 ms glide after a jump.

The base glides in every one of these cases. ROOT.md names only the mid-stream jump. `o29/GM-5.patch` carries the same code to atlas's production line, whose glide is 0.21 s.

**To clear it:**

- A change that lands while a glide runs retargets the glide (no `data-follow`). Only a change that comes after the last glide has landed, and within the follow window, is drawn in its frame. A size test ("larger than one frame's scroll", the brief's own words) against the stream's recent step is the other arm.
- Witness, in both engines and on the release and the port:
  - `scrollTo` instant, then a second write 16 ms and 50 ms later;
  - a wheel stream started 110 ms into a jump's glide.
- Each is RED on today's cure and GREEN on the fix, with the twelve-notch cells unchanged.

### B2. GM-12: the cross-fade sags the plate to 0.75 where both boxes overlap, and the witness excludes that region by construction

The seat's own frames show the sag. At the centre of the region that is plate in both postures, the composite alpha is 1 − (1 − a)(1 − b) over the copies covering it:

| | Chromium (`chromium-r3.json`) | WebKit (`webkit-r3.json`) |
| --- | --- | --- |
| base, all four cells | 1.00 | 1.00 |
| cure, vertical open / close | 0.751 / 0.751 | 0.754 / 0.751 |
| cure, horizontal open / close | 0.751 / 0.751 | 0.753 / 0.751 |

The low point is 146 to 170 ms into the cell, mid-fade.

That region is the disc and crest on atlas's rail, and most of a horizontal dock's closed pill. On the base it never changes. On the cure, for about 70 ms:

- the glass there loses a quarter of its strength, and each copy's `backdrop-filter` lets a quarter of the sharp page through;
- each copy's shadow, drawn at its own box, paints inside the other box;
- each copy's grain overlays the other's.

`dock.css` already names this composite (`a + b − ab`, the "−9.4 %" sag at t = 0.5) as the reason the plate lerps its ink instead of cross-fading two layers. The record's plate metric counts only "points whose alpha changes by more than half", so it cannot see the overlap. ROOT.md and SITES.md never mention it, although SITES asks sites to look for "a flash of a second dock, a doubled shadow".

**To clear it,** cure it or put it to the owner with the reading. One option: run the fades in turn on the same 140 ms clock (in over the first half, then out) so the shared region holds at 1. That costs about 0.25 of a change per 60 Hz frame, still under the third. Either way, the overlap goes into the witness as a pixel reading: a frame capture of the shared region, not boxes and computed opacities.

### B3. GM-12: the seat-change witness avoids the library's default run; there a seat change under Reduce Motion still cuts

The witness (`tools/slim/mounts/rail.vue`) puts the five seats inside `<div class="contents" role="group">`. That is the one arrangement where `run.css`'s open-seat exchange does not apply, because its selector is `.dock-run > [aria-current]` or a declared seat that is the run's direct child.

On the default run, a seat change exchanges extents:

- the current seat is `--dock-open-pitches` × pitch, 3 horizontally and 2 vertically;
- the seats between the two travel (m − 1) pitches.

Under Reduce Motion that exchange lands in one frame, on the base and on the cure. The fallback layer zeroes it, and the reduced block this row edits gives `.dock-run[data-marked] > *` an `!important` `background-color`-only transition, which drops `inline-size` and `block-size` from the list anyway.

Who it reaches:

- Glass's own default nav run.
- Any site with a navigation run of direct-child seats. fourier avoids `aria-current` on Home for the exchange's width (`AppDock.vue:131`), so the exchange is live there.
- Not atlas: its rail sets `--dock-open-pitches: 1` (`Dock.css:176`).

This is from source. It is unread in a browser by me and absent from the record's witness. The brief's witness is "a seat change … no frame carrying more than a third of any change", so the claim "a dock never cuts" is unread for the default run.

**To clear it,** read the seat change on a run of direct-child seats, in both engines. Then either cure the exchange under Reduce Motion (M-2's owner ruling lets a size ease on the control clock), or narrow the claim in ROOT.md and SITES.md and place the residual.

## Should fix

- **S1. The record's base is stale.**
  - ROOT.md says `27a8330cf` was "still its head at the end of the round", but `0f76cef5b` and `101d6f95a` landed at 12:23 and 12:25.
  - LANDING.md's "GM-12 and GM-4b … need [dock-frames] under them" is now moot.
  - Restate the base and the stack as above.
- **S2. A first-match `.dock-plate` query finds the leaving copy during a fade.** The copies are `.dock-plate[data-copy]`, inserted *before* the plate. A query that takes the first match therefore gets a copy for 140 ms:
  - glass's own `observeCross` (`dockMorphMeasure.ts:440`, on an axis change);
  - value.js `demo/shell/dock/Dock.vue:170` and `useContrastSafeColor.ts:223`;
  - Home Assistant's `blur_block` and `people_blur` tests, which count one `div.dock-plate`;
  - fourier's e2e plate reads.

  Daraksha's veil hides the plate with `opacity: 0` (`veil.css:39`), and the copies' WAAPI opacity outranks that rule. Insert the copies after the plate, or exclude `[data-copy]` in glass's own query.
- **S3. The leaving copy takes the root's new posture classes.** It carries `--dock-expand-t`, the radius and the shadow it painted, but a host rule keyed on `.collapsed` or `.expanded` no longer reaches it. An example is atlas's `.usf-dock--paged.collapsed` transparent borders (`Dock.css`). So the fade's first frame can differ from the frame before it.
- **S4. GM-8 drops the squish where the brief and atlas keep it.**
  - Atlas's row reads "the press scale is not part of the anchor", which keeps a press scale.
  - On a hover device in dark, the press is now 11 % foreground over hover's 8 % (`dark-arm.css:299-300`): a weak acknowledgement.
  - `sizing.css`'s comment says that darken is "read on `:active` alongside the scale-press".
  - Dark is unread.

  The cure is within the brief's parenthesis (b32eb36b8's removal, extended), so this is the owner's call, which SITES already asks for. The alternative that keeps the squish anchors the list to the rest box. reka 2.10.1's `SelectTrigger` and `PopperAnchor` take a `reference`.
- **S5. GM-4b's documentation is in one place.**
  - It is documented only in `scheme-spring.css`'s header. README's tokens line, `docs/design/tunable-anim.md`'s clock table and `docs/canon/motion-system.md` list the clocks without it. docs/ is outside the archive, so name who writes them.
  - SITES's ask to atlas ("try `--spring-dock-arrival-duration` there") can be read as making it the route transition's length, which would run the dock curve about 1.8 times as fast. The transition keeps `-duration`, and only the gate moves.
- **S6. SITES.md over-claims and leaves a site out.**
  - It tells value.js and daraksha "a dock fades instead of cutting". Both swap faces through `DockCrossfade`: value.js's `ActionBarLayer.vue` and daraksha's page groups (`docs/SPEC.md:309`). `DockCrossfade` still swaps at once under Reduce Motion (`DockCrossfade.vue`, "PRM — snap").
  - "No single frame carries more than a twelfth" is the 120 Hz figure. WebKit at 60 Hz read a fifth.
  - Home Assistant (`hassos/master`) is missing, although it uses `DockTrigger` and collapsing docks.
- **S7. The seat's trees are still on disk.** Its five trees (about 145 MB) remain under `trees/` while `DISK-LOW` is set. They hold nothing the record needs.

## Notes

- GM-4b holds:
  - The six tokens are generated by the script, and a second run writes nothing.
  - The unit test bites.
  - The grammar follows `-exit-duration`.
  - `springArrivalSeconds` is not on the public surface, because `springProjection.ts` is imported only by the script and the tests.
  - The only new public names are the six tokens, which the brief allows.
- GM-12's code handles a change during a running fade (each copy fades out from the strength it shows, and the last one in clears every copy). It also returns early where the plate is hidden (daraksha's `HeadDock` sets `.dock-plate { display: none }`, so `k` is NaN).
- The ports are sound to port as code. `o29/GM-5.patch` inherits B1.
- G-HF-CAR-1's deck row stands as written.
- No internal ids in any src comment of the patches. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.

### Trees

`trees/cr1-base`, `trees/cr1-cure` and `trees/cr1-o29` (27, 27 and 25 MB) are still on disk. The permission system refused their removal twice, once by a variable and once by literal path, and I did not try another way. Nothing was logged in `DELETED.tsv`. They hold nothing the record needs; the critic's unit reading is kept at `readings/critic-r1/rim-jump-then-change.test.ts`.

## Round 2

Written 2026-12-03 (00:10) by an adversarial critic seat (claude-opus-5-5). It judges round 2's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the four row patches and the two ports against the brief, atlas's census, the owner's laws and the consumers.

**Base.** `release/11.2.0` was at `d515ec44b` (rc.3's ratchet rebind, untagged) when this round began at 23:30, and it did not move during the round. I worked on an archive of it, docs/ left out, made its own git root (`trees/cr2-base`), with `cure.patch` applied in a second archive (`trees/cr2-cure`).

- Patch hashes this round: `cure.patch` `cb7490cf…`, `rows/GM-5.patch` `e9ad384d…`, `rows/GM-12.patch` `a99b5a04…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `0b1f3be8…`, `o29/GM-5.patch` `d571bae2…`, `o29/GM-6.patch` `26f03bc1…`. These are the files LANDING.md names. The four rows cover the cure's 18 files once each.
- Dock-frames is in the base: `0f76cef5b`, an ancestor of `d515ec44b`, has the patch-id of `cure-release-11.1.2.patch` (`b4e78f6f…`). `cure-11.1.2.patch` (`89d20ea8…`) is the same change cut against an older base; it differs only in context. Neither reverse-applies whole on rc.3, because later commits touched `layers.css`, `GlassDock.vue`, the button and the slider.

**Browser runs.** Both engines ran this round through the guard (`tools/critic-r2/probe.mjs`, `analyze.mjs`; frames and figures in `readings/critic-r2/`):

- Chromium: Playwright's headless shell 149.0.7827.55, 1440 × 900 at device scale 2;
- WebKit: Playwright's WebKit 26.5, through `guarded --exclusive webkit`, admitted at 23:57 after a lock wait.

The machine's load was 26 to 37. The witness page is the seat's slim build with my own mounts (`tools/critic-r2/slim`), built from each tree's own source.

**What I ran:**

- **Stack.** Over rc.3, `cure.patch` and each row apply alone. Each applies over repin-leave's `landing.patch` (`4e1fb13f…`, which applies on rc.3), and that patch applies over each of them. They share no file. Repin-leave's `cure.patch` (`cb71ba28…`) does not apply on rc.3 (`DialogContent.vue:18`); it is that lane's to rebase. The phone lane's `cure.patch` (`6bc97806…`) does not apply either way on rc.3, but its landed form `landing-1112.patch` reverse-applies, so it is in the base. Neither shares a file with this lane.
- **Type-check and unit tests on the cure.** The src type-check is clean. I ran the lane's test directories on base and cure, 89 files: the dock's two, the rim's, `tests/styles`, `tests/composables/motion`, the easing contract, the public surface, the route transition and the sortable battery.
  - Base: 10 failures. Cure: the same 10 and 5 more.
  - The 5 are `glass-subtlety.test.ts`'s four tests, which timed out at 5 to 9 s, and `useDragMorph.grab.test.ts`. Both files pass alone on the cure (42 of 42), and the grab test passes on the base.
  - So nothing is new.
- **Bite.** The cure's three test files against the base source: 6 of 53 fail (`readings/critic-r2/bite-base.txt`).
- **Tokens.** On rc.3 with the cure, `regen-spring-tokens.mjs` writes nothing. I sampled each shipped `--spring-<name>: linear(…)` (50 stops) for its last moment outside 1 %. Every arrival token is at or past it, by 0.3 ms (panel) to 8.3 ms (dock).
- **Ports.** Atlas's `u/sp-integ-glass-o29` is still at `c51ee18a6`. I archived it (`trees/cr2-o29`) on the line's own install. Its rim `.vue` and `styles.css` are byte-identical to rc.3's. Both ports apply. With both applied, the src type-check is clean, and the rim, seam and dock suites pass: 33 files, 304 tests, 1 expected fail.

## The verdict

GM-4b holds. GM-8's mechanism holds; its squish stays with the owner. The stacks, the unit suites and the GM-6 port hold. B1's jump-then-write cases hold, both on the seat's frames and on my re-read of the 9000 px page. Three things block:

- GM-5's size rule leaves the base's trail in place on any page shorter than about 6½ viewports, which takes in the brief's own RED case;
- GM-12 still cuts a dock's persistent seats and a rim in its box, now while the plate fades;
- GM-12's new reduced-motion rule takes a site's own transitions off every seat in every run.

## Blocking

### B1. GM-5: on a page whose wheel notch is over 2 % of the sweep, the ring trails as on the base, and in WebKit further

The rim glides any change over `max(2 %, 2 × the last drawn step)`, and a step that glided sets no stream size (`drawnStep = glides ? 0 : step`). So once one step of a stream glides, every later step over 2 % glides too, restarting the glide each time. That is the base's mechanism. The seat's witness page is 9000 px tall, so its 100 px notch is 1.23 % of the sweep and never reaches the floor.

The brief's witness, twelve wheel notches of 100 px 50 ms apart, read on pages of four heights:

| page (notch, % of the sweep) | Chromium base: behind / runs on | Chromium cure | WebKit base | WebKit cure |
| --- | --- | --- | --- | --- |
| 9000 px (1.23 %, the seat's page) | 2.83 % / 161 ms | 0 / 0 | 3.28 % / 191 ms | 0 / 0 |
| 5900 px (2.00 %) | 5.00 % / 195 ms | 0 / 0 | | |
| 3930 px (3.3 %) | **8.32 % / 200 ms** | **7.84 % / 208 ms** | | |
| 3000 px (4.76 %) | 11.21 % / 225 ms | **10.69 % / 215 ms** | 12.47 % / 253 ms | **18.40 % / 252 ms** |

The 3930 px row is the brief's own RED, "trails by up to 7.7 % … runs on for about 210 ms": there the cure is RED too.

A scroll whose per-frame step rises to 6.3 % of the sweep and falls back reads differently by engine. 6.3 % is the census's reading of atlas's ring, and here it was driven frame by frame on the 9000 px page.

- In Chromium it reads 0 behind on the cure, because no step quite doubled (3.00 against twice 1.51).
- In WebKit the third step, 3.00 against twice 1.49, glided, and the rest of the flick glided after it: 35.8 % behind and 192 ms on, against the base's 32.5 % and 280 ms.

So the rule depends on the page's height and on whether a step happens to double.

Atlas's ring is the rail's beat progress (`useScrollProgress.ts`, `beatFraction`), where a short beat takes a large share of the sweep. A desk page shorter than about 6½ viewports takes over 2 % a notch too. `o29/GM-5.patch` carries the same code to atlas's line, so "sound to take" in SITES and LANDING does not stand.

**To clear it:**

- The witness runs on a page where the base reads the brief's magnitude (the 3930 px page here) and on a short page (3000 px), in both engines, on the release and on the port. Keep the 9000 px page and the jump cells.
- Each new cell is RED on the base and GREEN on the fix.
- The sorting is the seat's to design. Two leads:
  - a glided step still sets the stream's size, so a stream of like notches is drawn after its first;
  - a change within a frame or two of the last one is a scroll unless it is far larger than the stream's step. The held lag already makes this safe for the jump-then-write cases, because no later change cancels a running glide.

### B2. GM-12: under Reduce Motion a dock's persistent seats and a rim in its box still cut, now while the plate fades

`fade()` holds the leaving face and cross-fades the plate. Persistent regions and a border rim placed in the dock's box (`edge="border"`, which draws at the root's padding edge) land on the new box in the frame of the change, at full opacity. ROOT.md names the persistent region as not cured, "none is on the witness page". The rim is not named.

My page has a centred collapsing horizontal dock with a `#persistent` seat, a `#persistent-end` seat and a `ScrollProgressRim edge="border"` teleported into the dock, as fourier's `AppDock.vue` does. I read it under `reducedMotion: "reduce"`, open then close. Both engines read the same:

| | base | cure |
| --- | --- | --- |
| leading and trailing persistent seat, largest one-frame move while shown | 100 px (of 100) | 100 px (of 100) |
| the rim's stroke box, largest one-frame move | 104 px (of 104) | 104 px (of 104) |
| plate copies | 0 | 2 |

On the cure, in the frame the copies are inserted (Chromium, 161.8 ms):

- the old copy shows at 0.95 over x = 646 to 794;
- the Home seat already stands at x = 554, the Account seat at x = 846, and the rim's violet outline traces the new 356 px box.

So the seats stand on bare page beside a plate that is still fading, and the ring outlines a box with no glass yet. On the base all of it cut together. The brief's row is "a dock never cuts".

Who sees it:

- fourier: `AppDock.vue` is a collapsing pill with `#persistent-end` and the teleported rim, and it folds on every scroll down;
- keyframes: `TransportDock.vue` is collapsing, with `#persistent` Play;
- daraksha: the collapsing seats with `#persistent-end`. `HeadDock` is `collapse=false`, so it is not affected.

SITES tells all of them "every collapsing dock and rail you ship gets this … nothing travels".

**To clear it,** do one of two things:

- carry persistent regions and a rim in the dock's box through the fade, by holding them and cross-fading them as the plate is, or by easing them on the reduced clock as the open seat now does, and witness it on such a dock in both engines;
- or narrow the claim in ROOT.md, SITES.md and the dock README to the plate, the faces and the run, name the persistent seats and the rim as still cutting, and place them as a row.

### B3. GM-12: the reduced-motion width rule takes a site's own transitions off every seat in every run

The cure adds this to `run.css`'s reduced-motion block:

```css
.glass-dock:not(.vertical) :where(.dock-layers) > .dock-run > :not(.dock-run-mark) {
    transition: inline-size …, background-color … !important;
}
```

with the vertical twin. It is in `@layer components` with `!important`, so it beats a site's unlayered rule and even a site's unlayered `!important`. It reaches every direct child of every run, marked or not, including runs with no destination: toolbars and transport docks.

`a11y-overrides.css` promises the opposite: "a site's own rule, such as `transition: opacity 144ms` in its own stylesheet, keeps its clock under reduced motion with no `!important`". The base already broke that promise for the direct children of marked runs, with the `background-color` rule this row edits. The cure widens it to every run, and to the declared seat itself.

The reading: a seat in an unmarked run, with a site's unlayered `transition: opacity 144ms linear`, faded to 0.2 under Reduce Motion.

| | Chromium | WebKit |
| --- | --- | --- |
| base: `transition-property` / the most of the fade in one frame | `opacity` / 0.067 | `opacity` / 0.125 |
| cure | `inline-size, background-color` / a cut (0.2 in the first frame) | the same |

Who sees it: daraksha's `HeadDock` puts `.hd-name`, a `DockControl`, straight in its run. Under Reduce Motion it gives that seat `transition: background-color 144ms, color 144ms, opacity 144ms`, and carves the duration back with an earlier layer's `!important` (its own note on glass's old zero clock). On the cure the property list is replaced, so the name's colour and opacity fades cut. A site's seat that fades in or out of a run under Reduce Motion, through Vue's fade classes or its own rule, cuts the same way.

**To clear it:**

- Put the reduced-motion seat fade and the width ease in the `reduced-motion` layer, as normal declarations more specific than the fallback. That is the pattern the layer already uses for the disclosure chevron and tw-animate's classes. A site's own transition then keeps its clock.
- Witness a site seat in an unmarked and in a marked run, in both engines, beside the seat change.

## Should fix

- **S1. A new global name outside the brief.** `@property --scroll-progress-rim-lag` is a registered, document-wide, un-underscored custom property, so it reads as a public knob in a minor where the brief allows only GM-4b's tokens. A page that sets it offsets the drawn ring. The same patch names its private value `--_scroll-progress-rim-cut`. Name it `--_scroll-progress-rim-lag`.
- **S2. `fade()` reads its clock as seconds only.** `Number.parseFloat("--dock-fade-reduced") * 1000` turns a host's `140ms` into a 140 s fade, with the plate at opacity 0 throughout. `GlassDock.vue` already has `cssSeconds`. No consumer sets the token today (atlas, fourier, daraksha, value.js, keyframes, Home Assistant).
- **S3. SITES over-claims beyond B1 and B2.** "The ring sits on the page and stops when it stops" holds on long pages only. The port is "sound to take", but it inherits B1. Both go with their blocks.
- **S4. The overlap is still an open choice.** Round 1's B2 was put to the owner as asked, with a pixel reading, and LANDING says "the owner's choice". No ruling is recorded, so GM-12 cannot land until there is one.
- **S5. GM-8 in dark, read this round.** Pressed, the trigger is foreground at 0.11 alpha against hover's 0.08, and at 0.20 against 0.14 in light. The scale is 1.00 on the cure and 0.96 on the base, in both engines. The squish stays the owner's call, as round 1 had it.
- **S6. WebKit's "no frame carries more than a third" for GM-12** is still unread on an unloaded machine (ROOT.md says so). My WebKit run read the persistent seats, the rim and the site fade, not the plate's per-frame share.

## Notes

- GM-4b holds:
  - six new tokens, generated, idempotent on rc.3;
  - each at or past its curve's 1 % moment, on the physical spring (the seat's test) and on the shipped `linear()` (mine);
  - the bite is three of the token file's tests;
  - no other new public name.
- B1 of round 1 holds where it was aimed. The held lag never cancels a running glide, so a jump followed by a write 16 or 50 ms later, or by a wheel stream, glides on.
- The ports are sound as code on atlas's line, with no new failure. `o29/GM-5.patch` inherits this round's B1. `o29/GM-6.patch` is unchanged and still unread in a browser on the line.
- The patches' src comments carry no internal ids. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.
- GM-12's plate copy keeps its frozen paint correctly. The plate's ink is `background` as one colour (`@utility glass-plate`), so freezing `background-color`, `border-color` and `backdrop-filter` holds the leaving copy's look.

### Trees

`trees/cr2-base`, `trees/cr2-cure` and `trees/cr2-o29` (28, 28 and 25 MB) are still on disk. The permission check refused their removal twice, once by variable and once by literal path, and I did not try another way. Nothing was logged in `DELETED.tsv`. Their slim pages, frames and figures are in `readings/critic-r2/` and `tools/critic-r2/`, and the trees hold nothing else the record needs.

## Round 3

Written 2026-12-03 (04:00 to 05:35) by an adversarial critic seat (claude-opus-5-5). It judges round 3's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the five row patches and the two ports against the brief, round 2's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` was at `d515ec44b` (rc.3's ratchet rebind, untagged) when this round began at 04:03, and it did not move during the round. `release/11.1.2` is at `7d760cd54` (11.1.4's ratchet rebind), not yet merged into 11.2.0. I worked on an archive of `d515ec44b`, docs/ left out, made its own git root (`trees/cr3-base`), with `cure.patch` applied in a second archive (`trees/cr3-cure`).

- Patch hashes this round: `cure.patch` `642c53a3…`, `rows/GM-5.patch` `23c28e1e…`, `rows/GM-12.patch` `3e675f9e…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `2abc2f5e…`, `rows/GM-8.over-leave.patch` `08ac83a6…`, `o29/GM-5.patch` `be9a2b1d…`, `o29/GM-6.patch` `26f03bc1…`. These are the files LANDING.md names.
- The four rows applied in turn give the same tree as `cure.patch` (tree `0d7b2d4f…` both ways).
- The seat's `trees/r4-base` and `trees/r4-cure` hold the same `src/` as mine (`diff -r`), so its built pages read the same source.

**Browser runs.** Every run went through the guard, and every WebKit run through its `webkit` lock (`tools/critic-r3/probe.mjs`, one browser per run and a context per tree and cell, all closed in `finally`; figures in `readings/critic-r3/summary.txt`):

- Chromium: Playwright's headless shell 149.0.7827.55, 1440 × 900 at device scale 2, frames every 7.7 ms at the median;
- WebKit: Playwright's WebKit 26.5, the same page, frames every 15 ms at the median.

The machine's load was 5 to 34 through my runs. The witness page is the seat's slim build with three mounts of my own (`tools/critic-r3/slim`), built from each tree's own source. No run was refused or stopped. In one WebKit run the `arim` and `kfocus` cells failed on my side (that run served a build without their mounts); I re-ran them on the right build (`webkit-3.json`).

**What I ran:**

- **Stack.** In one order, rc.3, then repin-leave's `landing.patch` (`4e1fb13f…`), the hover lane's `press-idle.patch` (`5d5173cf…`), then GM-5, GM-12, GM-4b and `GM-8.over-leave.patch`: all apply. With the three rows first, then `landing.patch`, then `GM-8.over-leave.patch`: all apply. `cure.patch` and `press-idle.patch` apply together. `rows/GM-8.patch` fails over `landing.patch`, as LANDING says. The phone lane's `landing-1112.patch` reverse-applies (it is in rc.3); its `cure.patch` does not apply on rc.3.
- **Type-check and unit tests on the cure.** The src type-check is clean. The lane's four test files (the rim's, the seam's, `restingAnchor`'s and the token mirror's) pass, 56 of 56. Against rc.3's source they fail 9 of 56: the rim's 2, the seam's 1, the token mirror's 3 and `restingAnchor`'s 3 (`readings/critic-r3/bite-base.txt`). I did not run the whole suite; the seat's run (43 names on both trees) and round 2's stand for it.
- **Tokens.** On the cure, `regen-spring-tokens.mjs` writes nothing (`scheme-spring.css` `f93e233f…` before and after).
- **Ports.** Atlas's `u/sp-integ-glass-o29` is still at `c51ee18a6`. I archived it (`trees/cr3-o29`) on the line's own install. Its rim `.vue` and `styles.css` are byte-identical to rc.3's. Both ports apply. With both applied, the src type-check is clean and the three test files they touch pass, 51 of 51. I read the rim on the line in Chromium (below).

## The verdict

GM-4b holds. GM-8 holds in its new form: the trigger keeps its squish and the list holds still (read by me in Chromium, light and dark). Both can land alone. The stacks hold. GM-5's wheel cells hold in both engines, and round 2's B3 (a site's own seat transitions) holds.

GM-5 and GM-12 do not hold. Five things block:

- GM-5 moved the glide onto the rim's root, where a host's own rule lands, and atlas's rule there takes it away: on atlas every jump is drawn in one frame, on the release and through the port;
- GM-5 still latches: a stream the page itself writes, with no wheel or touch, whose first step is over 2 % of the sweep, trails as on rc.3;
- in WebKit, GM-5 trails further than rc.3 when the page or the browser scrolls with no wheel: the page's own streams, smooth scrolling and End. During such a stream the ring stands still, then glides the whole way after the page stops;
- GM-12 loses keyboard focus under Reduce Motion: a collapse by Escape on keyframes' transport dock sends focus to `<body>`;
- GM-12 leaves a run that gains or loses its current seat to cut, the dock's own box included.

`o29/GM-5.patch` is not sound to port (B1, B2, B3). `o29/GM-6.patch` is unchanged and still sound as code.

## Blocking

### B1. GM-5: the glide moved to the rim's root, and a host's transition there takes it away (atlas)

On rc.3 the clip's glide is on `.scroll-progress-rim__fill` and `.scroll-progress-rim__stroke`, which only glass styles. The cure puts it on the root instead:

```css
.scroll-progress-rim {
    transition: --_scroll-progress-rim-lag var(--spring-dock-duration) var(--spring-dock);
}
```

That is the element a host's class lands on, and the rule is in `@layer components`. Atlas's `DockProgressRim.vue` (`u/lv-atlas`, the ring on the rail's disc and pager) gives that element an unlayered rule:

```css
.dock-progress-rim {
    transition: opacity var(--spring-present-duration) var(--ease-out);
}
```

An unlayered rule beats a layered one, so the root's `transition-property` is `opacity`. The script holds the lag and then sets it to 0 with no transition left to run it, and the jump is drawn in the next style pass.

The reading (`arim`: two border rims set from 20 % to 80 % at once, with no wheel or touch, one with atlas's rule as it ships and one with no host rule; the largest one-frame share of the change, and the time to land):

| | Chromium rc.3 | Chromium cure | Chromium, atlas's line with `o29/GM-5.patch` | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| atlas's rule | 0.094 / 278 ms | **1 / 2.4 ms** | **1 / 6.1 ms** | 0.132 / 437 ms | **1 / 4 ms** |
| no host rule | 0.094 / 278 ms | 0.076 / 274 ms | 0.073 / 219 ms | 0.132 / 437 ms | 0.125 / 433 ms |

Under Reduce Motion atlas's own rule sets `transition: none` on the same element, so its rim cuts a jump there on every tree. With no host rule the cure eases a jump over 130 ms (0.083 in Chromium, 0.162 in WebKit), and the line with the port cuts it, as LANDING says.

So on atlas, the site this row is for, the cure turns every jump (a route's reset, a re-measure) from a glide into a cut, and the port does the same on atlas's line, whose rim today is rc.3's. SITES tells atlas "Nothing to change in your code" and that the port is "sound to take". fourier's rim carries the class `dock-progress` with no rule of its own, so it keeps the glide.

**To clear it:** keep the glide on the elements that draw the clip, as rc.3 did, so that no host rule on the root can reach it (the lag is inherited, so the fill and the stroke can each transition their own value of it, or the script can set it on them). Witness `arim` in both engines, on the release and on the port.

### B2. GM-5: a stream with no wheel or touch whose first step is over 2 % still latches

The rule draws a change when the reader's wheel or finger moved within 100 ms, when it is within 2 % of the sweep, or when it is within four times the last step drawn. A step that glides still sets no stream size (`if (!glides) drawnStep = step`), so with no wheel or touch, once the first step of a stream is over 2 % and glides, every later step over 2 % glides too. That is round 2's latch, kept for every stream the page writes itself. The code's comment ("A scroll is drawn whatever the size of its steps") and the unit test's title say otherwise; the test's own page-driven stream starts at 0.5 %.

The reading, on the 3000 and 9000 px pages, each scrolled through once first; "behind" and "on" as the record's:

| page, stream | Chromium rc.3 | Chromium cure | Chromium, atlas's line with the port | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| 3000 px, the page writes +3 % a frame for 15 frames (`lin`) | 41.19 % / 265 ms | **41.17 % / 260 ms** | **41.64 % / 215 ms** | 33.97 % / 281 ms | **45.00 % / 278 ms** |
| 9000 px, `lin` | 41.26 % / 268 ms | **41.23 % / 260 ms** | **41.62 % / 215 ms** | 33.42 % / 280 ms | **45.00 % / 278 ms** |
| 3000 px, the page writes an ease-out from 80 % to 10 % over 450 ms (`eo`) | 48.74 % / 263 ms | **30.75 % / 0 ms** | **25.10 % / 0 ms** | 42.78 % / 266 ms | **59.00 % / 206 ms** |
| 9000 px, `eo` | 49.08 % / 266 ms | **28.02 % / 0 ms** | **26.25 % / 0 ms** | 42.25 % / 269 ms | **59.64 % / 206 ms** |
| 3000 px, twelve wheel notches | 10.95 % / 223 ms | 0 / 0 | 0 / 0 | 12.59 % / 245 ms | 0 / 0 |
| 9000 px, twelve wheel notches | 3.10 % / 170 ms | 0 / 0 | 0 / 0 | 3.32 % / 198 ms | 0 / 0 |

So with the wheel the ring holds in both engines, as the record says, and a stream the page writes trails as on rc.3 when its first step is over 2 %: a constant one (an autoscroll, a page's follow) all the way, and an ease-out (a back-to-top or anchor glide a page drives, the common JS shape) by a quarter to a third of the sweep in Chromium and by more than rc.3 in WebKit (B3). ROOT names the class ("a page moved in big steps with no wheel or finger and no run of small steps"), with the scrollbar drag and Page Down without smooth scrolling as its examples. The brief asked for the root without the latch ("a stream is a run of changes on consecutive frames, whatever their size"). A scrollbar drag is the common case of the class on a desk; both headless engines draw overlay scrollbars here, so I could not read one (`drag`: no bar).

**To clear it:** sort by the stream, not the input: a change on the frame after a change belongs to the run, whatever its size, and a glide that a run's change lands in is retargeted rather than restarted (round 2's two leads stand). Witness `lin` and `eo` beside the record's cells, in both engines, on the release and the port.

### B3. GM-5 in WebKit: the browser's own smooth scroll and End latch, and a gliding stream holds the ring still

In Chromium the browser's own scrolls start small (`scrollTo` smooth from 5 % to 70 % ran 79 frames from a first step of 0.1 %), so they are drawn, and the cure reads 0 behind and 0 ms on for smooth scrolling, Page Down and End on both pages. In WebKit they start over 2 %: the same smooth scroll ran 14 frames from a first step of 3.95 % (3.74 % on the 9000 px page), and End ran 13 frames from 3.81 %. With no wheel or touch the first step glides, and B2's latch takes the rest of the stream.

A second fault makes WebKit's glide trail further than rc.3's. Each gliding step sets the lag to the lag held now plus the step, reading the held lag back with `getComputedStyle` in the scroll handler, and restarts the transition from there. A trace of every frame (`RAW=1`, `readings/critic-r3/webkit-2.json` and `chromium-lin-trace.json`) shows the difference on `lin`:

- in Chromium the lag runs down a little each frame (-3, -5.96, -8.87 … -40.47 at the stream's last frame), so the ring creeps from 10 % to 14.5 % while the page goes to 55 %;
- in WebKit the lag is the exact sum of the steps (-3, -6, -9 … -45), so the ring stands at 10 % through all 15 frames, and glides the whole 45 % in the 280 ms after the page has stopped. The smooth scroll is the same: the ring stood at 5 % for its first 11 frames while the page went to 67 %.

So in WebKit the value read back is the transition's start, not where it stands. My reading of why, not traced in the engine: the read runs in the scroll handler, and WebKit runs the scroll steps before it updates the frame's animations, so the transition started the frame before has not yet moved.

The reading, WebKit, behind / on:

| page, stream | rc.3 | cure |
| --- | --- | --- |
| 3000 px, `scrollTo` smooth, 5 % to 70 % | 49.83 % / 283 ms | **62.19 % / 370 ms** |
| 9000 px, the same | 49.89 % / 282 ms | **62.40 % / 236 ms** |
| 3000 px, End from 20 % | 60.51 % / 287 ms | **76.38 % / 389 ms** |
| 9000 px, End | 60.83 % / 431 ms | **78.21 % / 384 ms** |
| 3000 px, Page Down three times | 31.72 % / 248 ms | **36.76 % / 0 ms** |
| 9000 px, Page Down three times | 8.38 % / 231 ms | 0 / 0 |

So in WebKit the cure trails further than rc.3 on the page's own streams (B2), on the browser's smooth scroll and End on both pages, and on Page Down on the shorter one; the wheel reads clean. A second WebKit run read the same within 4 % of the sweep. SITES tells every site the ring "stops when the page stops, in both test browsers". Playwright's WebKit is not Safari, and Safari is unread.

**To clear it:** B2's stream sort clears the latch. The glide's running value must be read where it is drawn, in both engines: the script can keep the glide's start and clock itself rather than read a transitioning value back from style, or the glide can be retargeted rather than restarted. Witness `lin`, `eo`, `smooth` and `end` in both engines.

### B4. GM-12: under Reduce Motion a keyboard collapse sends focus to `<body>`

GlassDock's collapse hands focus to the first focusable in a persistent region when focus was in the face that leaves (`GlassDock.vue`, the `visualExpanded` watcher: `dockEl.querySelector('.dock-persistent :is(…)')`, after `await nextTick()`). The fade's arm runs post-flush, so by then a moved leading region's copy is in the root, and the copy sits just before the region. The query's first match is the copy's button; the guard reads `hasAttribute("inert")` on the button, which is false, because the attribute is on the copy. `focus()` on a button in an inert subtree does nothing, and focus falls to `<body>`.

The reading, on keyframes' TransportDock shape (Play its one `#persistent` seat, no `#collapsed` face): open, focus Back, Escape (`kfocus`; `readings/critic-r3/kfocus-trace.txt`):

| | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| Reduce Motion: where focus lands | Play | **`<body>`** (the first `.dock-persistent` focusable is in the copy) | Play | **`<body>`** |
| motion allowed | Play | Play | Play | Play |

On fourier's shape, which has a `#collapsed` face, focus goes to that face's button (Tools) on both trees, in both settings. So the row breaks the keyboard path on the setting it is written for, on any dock whose leading persistent region moves and that has no folded face. SITES warns that a test's first match lands on the copy; glass's own hand-off is one.

**To clear it:** keep the copies out of the library's own queries (a copy that does not carry the region's classes, or the hand-off skipping `[data-copy]` and testing `closest("[inert]")`), and witness the keyboard collapse under Reduce Motion in both engines.

### B5. GM-12: a run that gains or loses its current seat still cuts, the dock's box with it

`run.css`'s reduced width ease runs only between two lengths. In a run with no `aria-current`, the seats' widths are their content's, so when a seat becomes current (a route from a page with no current item into a section) the run gains `data-marked` and its new current seat goes from its own width to `--dock-open-pitches` pitches in one frame. The dock's box follows in that frame. The same happens when the current seat leaves.

The reading, on an open horizontal dock of five direct-child seats whose current seat appears, moves and leaves, 500 ms apart (`mdock`, Reduce Motion), largest one-frame share:

| | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| none to the second: the dock's width (256 to 352 px) / the seat's | 1 / 1 | **1 / 1** | 1 / 1 | **1 / 1** |
| the second to the fourth: the seat's | 1 | 0.069 | 1 | 0.124 |
| the fourth to none: the dock's width (352 to 256 px) / the seat's | 1 / 1 | **1 / 1** | 1 / 1 | **1 / 1** |

With motion allowed both trees ease all three in both engines (at most 0.078 a frame in Chromium and 0.165 in WebKit). This is not new in the cure, but it is the brief's row ("a dock never cuts") on glass's default run, and SITES tells every site "in a run whose current item is wider than the rest (glass's default), that width eases across over the same 140 ms", and tells fourier "You'll see the width ease when you move between pages". fourier's run never gains a current seat: Home claims no `aria-current` (`AppDock.vue:124-134`), and the current page is marked in the Navigate menu, not the run.

**To clear it:** cure the gain and the loss under Reduce Motion (the dock's box and the seat fade or ease, never jump), or narrow ROOT, SITES and the dock README to a move between two seats and place the rest as a row. Either way, correct the line to fourier.

## Should fix

- **S1. The fade's first and last frames step at the overlap's outline.** The pixel cell paused every animation in the frame the copies were placed and at its end, and compared each with the rest it should equal (fourier's shape, Reduce Motion, light, on a plain page and on a page of blue and cream stripes; `edge`, PNGs in `readings/critic-r3/pix/`):
  - On a close, the first frame draws the overlap as a second pill over the open dock. On the plain page the plate inside it is 3 to 4 levels darker than around it (luma 215 against 219), with the hold copy's own grain lattice and an edge at the overlap's outline, and the leaving face's glyphs re-raster at the held box, up to 76 levels at their edges (`chromium-close-first-vs-rest.png`). On the striped page the overlap's right-hand cap differs by up to 58 levels, 1,214 device px of it by more than 24 (`chromium-stripes-close-first.png`).
  - On an open, the last frame differs from the rest that follows at the overlap's two caps and at the open box's ends: up to 21 levels (8 of luma) on the plain page, over about 665 CSS px², and up to 30 on the striped page, where the closed pill's outline shows inside the open dock (`chromium-stripes-open-last.png`). The hold and entering copies' backdrops are blurred inside their clips and the plate's own is not; this reads the record's "unverified" lead. When the copies go, the outline lifts in one frame (`chromium-diffs-open-and-last.png`).
  - WebKit shows the same two places, smaller: up to 12 levels in the overlap on a close's first frame, and up to 19 at the open box's ends on an open's last frame.
  - Each is a one-frame change that draws the other box's outline, which SITES asks sites to watch for. The record read the first frame over the overlap (8.76 in Chromium, a ninth of the page's own difference) and left it untraced; it did not compare the fade's last frame with the rest after it.
- **S2. SITES claims beyond the readings.** To atlas: "Nothing to change in your code" (B1) and "It's sound to take" (B1 to B3). To fourier: the width ease between pages (B5). To keyframes: "Play now fades between its two places", where a keyboard collapse now drops focus (B4). To every site: the ring "stops when the page stops, in both test browsers" holds for the wheel in both and the keyboard and smooth scrolling in Chromium, not for a stream the page writes (B2) or WebKit's smooth scroll and keys (B3).
- **S3. A jump while the wheel turns.** On a Mac trackpad the wheel events run on through the momentum, so the 100 ms window that draws a jump in its frame lasts as long as the coast, not only "while your finger is still turning the wheel". A link pressed mid-coast resets the scroll and is drawn in one frame. From source; unread.
- **S4. daraksha's veil and the copies.** daraksha hides its page dock while a film plays (`src/veil/veil.css:39`, origin/master `2ae018b`): `opacity: 0` on `.glass-dock > .dock-plate` and on `.glass-dock > .dock-controls > :is(.dock-persistent, .dock-layers)`. The fade's copies match both selectors, but their opacity runs on Web Animations, which override a normal declaration, and the glass copies run from 1 and to 1 whatever the real plate showed. A posture or run change under Reduce Motion while the veil plays would show the glass, and the leaving regions' ink, for the 140 ms. From source; unread. SITES' line to daraksha does not name it.
- **S5. In WebKit the fold once showed its seats twice at full strength.** In the same re-read, the frame after the fold on scroll (`pfold`) showed the persistent seat and the rim at full strength at both places: the real ones at their new places at opacity 1 and their copies at the old places at 1. The next frame, 32 ms later, read 0.35 and 0.64. The record's own WebKit read of the cell had the real seat at 0 in that frame, and an open and a close by script in my re-read had it at 0.005 to 0.14, so it comes in a change driven by the scroll, and not every time. The seat's analyzer reads it as a 139 px move while shown. That is a one-frame second seat, which SITES asks sites to watch for. One reading; not traced. Read the fold in WebKit several times, and find where its fades are not yet drawn.

## Notes

- **GM-8 holds.** A mouse press held 160 ms, then Escape (`trig`): in Chromium the Select's list moves 2.06 px and the DropdownMenu's 1.41 px on rc.3, and 0 on the cure, light and dark, with the trigger at 0.96 on both trees. WebKit is the seat's reading. The Popover is unread in a browser, as ROOT says.
- **GM-4b holds**, byte-identical to round 2's: generated, idempotent, and the bite is three of the token mirror's tests.
- **Round 2's B3 holds** on the seat's reading and in source: the reduced rules are normal declarations in `@layer reduced-motion`, reaching only a marked run.
- **WebKit's per-frame share for GM-12.** I re-ran the seat's own dock cells in WebKit at a load of 9 to 11 (`readings/critic-r3/webkit-seatprobe-dock.txt`). The largest one-frame share outside the overlap fell from the record's 0.13 to 0.36 to 0.13 to 0.21 for an open or a close, and a rail's seat change from 0.39 to 0.20 to 0.21, so most of the record's WebKit figure was the machine's load. The fold still read 0.354 (the record's 0.606); see S5.
- The jump-then-write cases and the twelve notches on 3000, 3930 and 9000 px are as the record has them; I re-read the notches on 3000 and 9000 px in both engines (0 behind, 0 on).
- `o29/GM-6.patch` is round 1's, still sound as code, unread in a browser on the line.
- No internal ids in any src comment of the patches. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.
- In LANDING's per-row column, GM-4b and GM-8 (in either form) can land on their own; GM-5 and GM-12 should be held.

### Trees

- `trees/cr3-base` (29 MB, its `node_modules` a link to the main checkout's): deleted once its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/cr3-cure` (29 MB) and `trees/cr3-o29` (26 MB, its `node_modules` a link to the line's install): the permission check refused `rm -rf` of each, so they stay. Each refusal is logged there, and I did not try another way. They hold archives with the patches applied and my witness builds (`slim-dist`, `slim-dist2`), nothing of any branch, and can be removed with no loss.
- My tools stay in `tools/critic-r3/` and my readings in `readings/critic-r3/` (PNGs in `readings/critic-r3/pix/`).

## Round 4

Written 2026-12-03 (08:32 to 11:45) by an adversarial critic seat (claude-opus-5-5). It judges round 4's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the five row patches and the two ports against the brief, round 3's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` was at `d515ec44b` (`v11.2.0-rc.3`) when this round began, and it did not move during the round. `release/11.1.2` is at `7d760cd54` (11.1.4), not merged into 11.2.0. I worked on an archive of `d515ec44b`, docs/ left out, made its own git root (`trees/cr4-base`), with `cure.patch` applied and committed in a second archive (`trees/cr4-cure`).

- Patch hashes this round: `cure.patch` `fd120d33…`, `rows/GM-5.patch` `5af556b9…`, `rows/GM-12.patch` `afa5d2e9…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `2abc2f5e…`, `rows/GM-8.over-leave.patch` `08ac83a6…`, `o29/GM-5.patch` `563e0fd8…`, `o29/GM-6.patch` `26f03bc1…`. These are the files LANDING.md names.
- The four rows applied in turn give the same tree as `cure.patch` (`049825d3…` both ways).

**Browser runs.** Every run went through the guard, and every WebKit run through its `webkit` lock (`tools/critic-r4/probe.mjs` and `probe-edge.mjs`, chained one at a time by `chain.sh`; one browser per run, a context per tree and cell, all closed in `finally`; frames and figures in `readings/critic-r4/`):

- Chromium: Playwright's headless shell 149.0.7827.55;
- WebKit: Playwright's WebKit 26.5;
- 1440 × 900 at device scale 2. The witness page is my own slim build (`tools/critic-r4/slim`): the round-3 critic's rim page and fourier's dock shape as the seat kept them (`crim`, `pdock`), the trigger page (`trig`), and a new page of two static docks, each with a Select on the dock's trigger, one run unmarked and one marked (`chev`).

The machine's load was 10 to 47 through my runs, and the WebKit lock was held by other sessions for most of an hour before mine was admitted. No run was refused or stopped. Playwright's WebKit is not Safari.

**What I ran:**

- **Stack.** I re-ran the seat's stack checks over my archive (`tools/critic-r4/stack.sh`, a copy of `tools/r4/stack.sh`; `readings/critic-r4/stack.txt`) with the other lanes' patches as they stand now (repin-leave `landing.patch` `4e1fb13f…` and `cure.patch` `cb71ba28…`, the phone-register `cure.patch` `ae79b66d…`, `press-idle.patch` `5d5173cf…`, the hover lane's merge files as they stand at 08:34). The results are line for line the seat's. A `git merge-tree` of `release/11.1.2` into `release/11.2.0` gives tree `d9338c70…` with the same five conflicts; with the hover lane's four resolved files in place, GM-5, GM-12, GM-4b and `GM-8.over-leave.patch` apply alone and in turn with `press-idle.patch`, and `rows/GM-8.patch` and `cure.patch` fail at `PopoverContent.vue:12` (`merge-1114.txt`), as LANDING says.
- **Type-check and unit tests.** The src type-check is clean on the cure. The lane's four test files (the rim's, the seam's, `restingAnchor`'s and the token mirror's) pass 56 of 56 on the cure (`green.txt`); against rc.3's source they fail 9 of 56: the rim's 2, the seam's 1, `restingAnchor`'s 3 and the token mirror's 3 (`bite-base.txt`). I did not run the whole suite; the seat's run stands for it.
- **Tokens.** On the cure, `regen-spring-tokens.mjs` writes nothing (`scheme-spring.css` `f93e233f…` before and after).
- **Ports.** Atlas's `u/sp-integ-glass-o29` is still at `c51ee18a6`. I archived it (`trees/cr4-o29`) on the line's own install. Its rim `.vue`, `styles.css` and unit test are byte-identical to rc.3's. Both ports apply. With both applied, the src type-check is clean, and the rim's, the seam's and the run mark's test files pass, 14, 31 and 6 (`o29.txt`). `o29/GM-5.patch` differs from `rows/GM-5.patch` only in its reduced-motion clock (`0s`, in `@layer components`). I did not read the ports in a browser.

## The verdict

GM-4b holds. GM-8 holds in both engines, light and dark. GM-5 holds on every cell I read but two, which are the brief's own stream rule at work and need naming, not a new rule (S1, S2). The stacks hold. Each of those three can land on its own.

GM-12 does not hold. Two things block:

- the round's widened reduced-motion rule takes the disclosure chevron's cross-fade off every dock Select, so the chevron now cuts under Reduce Motion in every toolbar dock where rc.3 faded it;
- in WebKit the fold on scroll paints its first frame at full strength at both places in 3 of my 8 reads, then drops the new place to between 0.27 and 0.79 in the next frame, and 5 of the 8 have a frame carrying more than a third of the fade.

`o29/GM-5.patch` is sound to port, with GM-5's S1 and S2 named to atlas. `o29/GM-6.patch` is unchanged and still sound as code.

## Blocking

### B1. GM-12: the reduced-motion seat rule cuts the chevron of every dock Select

The cure puts this in `run.css`'s new `@layer reduced-motion` block:

```css
.glass-dock :where(.dock-layers) > .dock-run [data-glass-dock-seat],
.glass-dock :where(.dock-layers) > .dock-run [data-glass-dock-seat] * {
    transition: background-color var(--dock-fade-reduced) var(--exit-curve);
}
```

Its weight is three classes. The disclosure chevron's own reduced-motion rule sits in the same layer, `a11y-overrides.css`'s `[data-slot="disclosure-chevron"] > [data-face] { transition: opacity var(--duration-control) var(--ease-standard); }`, at two. The heavier rule wins, so the chevron's faces lose `opacity` from their transition list. `DockTrigger for="select"` is a declared seat, its built-in `DisclosureChevron` is inside it, and every dock's full face is a `.dock-run`, so this reaches the chevron of every dock Select in every dock. On rc.3 the same rule was `!important` and reached only a marked run; round 4 widened it to every run.

The reading (`chev`, Reduce Motion: the Select opened by a click, then Escape; the turned face's opacity every frame):

| run | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| unmarked: the faces' transition | `opacity 0.12s` | `background-color 0.14s` | `opacity 0.12s` | `background-color 0.14s` |
| unmarked: largest one-frame share, open / close | 0.181 / 0.192 over 14 frames | **1 / 1** | 0.302 / 0.389 over 8 frames | **1 / 1** |
| marked: largest one-frame share, open / close | 1 / 1 | 1 / 1 | 1 / 1 | 1 / 1 |

With motion allowed the glyph turns on both trees and the faces do not change. So in a toolbar dock (no current seat), where rc.3 cross-fades the chevron under Reduce Motion, the cure cuts it. A marked run cut it on rc.3 and still does.

Who sees it, each from its live line: atlas's `DockSectionSelect`, `DockDashboardSelectLive`, `DockSavedViewsLive` and `PlateDial` (`u/lv-atlas`); value.js's `DockViewSelect` (origin/master); keyframes' channel select in `TransportDock.vue` and scene select in `ChromeDock.vue` (origin/master). Each keeps the built-in chevron. fourier's dock triggers are dropdowns and popovers, which carry no chevron.

The brief's B3 asked that the reduced rule reach "only the seat the dock itself sizes (the open seat), not every run child". The record explains why the width ease must reach every direct child (a transition reads the style after the change, and the seat that leaves its current state is not known before). That holds for the `inline-size` rule on `.dock-run > :not(.dock-run-mark)`, which is what eases a run's gain and loss. It does not hold for the descendant rule above, which B5's cure did not need. ROOT and SITES do not name the chevron; SITES tells every site "Under Reduce Motion, a dock fades instead of cutting".

**To clear it:** keep the seat's background fade off what the seat holds, or weigh the descendant part under the chevron's own rule (inside `:where()`, say), so a glass carve in the layer keeps its clock. Witness `chev` in both engines, in an unmarked and a marked run.

### B2. GM-12 in WebKit: the fold's first frame shows both places at full strength, and frames carry more than a third

`pdock` with `fold=1` (fourier's shape): opened, then one 120 px wheel notch folds it, Reduce Motion. Every frame, read with `getComputedStyle` in an animation frame: the trailing persistent seat's opacity at its new place, its copy's opacity at the old place, and the two glass copies' opacity. Eight reads in WebKit (`webkit-1.json` reads 1 to 3, `webkit-fold5.json` reads 1 to 5), three in Chromium (`chromium-2.json`), and three on rc.3 in each engine.

| WebKit read | change's first frame: seat at new place / copy at old / glass copies | next frame: how much later, seat at new place |
| --- | --- | --- |
| 1-1 | 0 / 1 / 0, 1 | 25 ms, 0.31 |
| 1-2 | **1 / 1 / 1, 1** | 25 ms, **0.27** |
| 1-3 | 0 / 1 / 0, 1 | 24 ms, 0.29 |
| 5-1 | **1 / 1 / 1, 1** | 38 ms, **0.43** |
| 5-2 | 0 / 1 / 0, 1 | 70 ms, **0.92** |
| 5-3 | 0 / 1 / 0, 1 | 26 ms, 0.31 |
| 5-4 | 0 / 1 / 0, 1 | 36 ms, **0.48** |
| 5-5 | **1 / 1 / 1, 1** | 66 ms, **0.79** |

So in 3 of 8 reads the change's first frame has the moved seat at full strength at both places, and both boxes' glass at full, then the next frame drops the new place to 0.27 to 0.79 and fades it back in: a seat and a box that flash on, dip and return. That is round 3's S5. ROOT says it "did not come back in four reads" and SITES says "I read the fold four times there and never saw a seat at full strength in both places at once"; it came back here. In 5 of 8 reads one frame carries more than a third of the fade (0.43 to 0.92), against the brief's "no frame carrying more than a third of any change, in both engines". The record's own WebKit reads say the same (the fold 0.41 to 0.54, the quick reopen 0.374) and put it down to long frames.

The long frame is the fold's own work, not the fade's. On rc.3 the fold's frame in WebKit came 55 to 82 ms after the one before (58, 82, 55), and on the cure 33 to 35 ms in the same run (35 to 65 ms in the five-read run, which had no rc.3 beside it). In Chromium the fold's frame was 28 to 33 ms on rc.3 and 27 to 29 ms on the cure, and all three cure reads are clean (first frame 0 and 1, then at most 0.137 a frame). But the fade starts its clock in that frame, so whatever the frame's length is drawn as fade at once, and in WebKit the new animations are sometimes not yet applied when that first frame is read. My reading of why it reads full, not traced in the engine: the fold is set off by a scroll event, and WebKit has not yet put the animations made in that handler into the frame's style.

**To clear it:** the fade must not rely on WebKit applying a just-made animation in the change's first frame, nor on that frame being short. Two leads: start each faded element at its first keyframe in its own style (the region and the entering copies at 0, inline, until their animation runs), so that frame paints the start whatever the engine does; and start the fade's clock at the first frame it is drawn in (started paused and played from the next animation frame), so a long first frame carries none of it. Read the fold in WebKit many times; the brief's bar is no frame over a third.

## Should fix

- **S1. GM-5: a jump followed in the next frame by a move the same way of a quarter of it or more is drawn whole in one frame.** `jj1`: the page jumps from 20 % to 50 %, and the next frame writes on to 65 %, with no wheel or touch (3000 px page). rc.3 glides it (largest one-frame share 0.076 in Chromium, 0.142 in WebKit; it lands 266 to 283 ms on). The cure draws the whole 45 % in one frame in both engines (a share of 1). With the second write two frames later (`jj2`) the cure glides, as rc.3 does (0.132 in WebKit; in Chromium my first run's `jj1`, which by mistake wrote two frames apart, read 0.074). This is the brief's own rule ("a run of changes on consecutive frames, whatever their size"), so it is not a block, but SITES' "a change that lands while a glide runs adds to it, so the ring never cuts" does not hold for it, and ROOT's "What the rule reads the wrong way" leaves it out. A two-write jump is what a virtualized list's scroll to an item does when it corrects its estimate a frame later, or a route that restores a place in two writes. Name it in ROOT, SITES and the port's note to atlas.
- **S2. GM-5: a stream written every other frame trails.** `half`: the page writes +3 % every second frame, 15 writes. rc.3: 32.05 % behind and 258 ms on in Chromium, 17.17 % and 266 ms in WebKit. Cure: 16.9 % and 208 ms in Chromium, 9.17 % and 217 ms in WebKit. No step comes the frame after another, so every step over 2 % glides, added up. A page whose progress handler is throttled (to 30 Hz, or to 60 Hz on a 120 Hz screen) gets this whenever no wheel or finger is moving. With one frame skipped mid-stream (`gap`) the cure trails 3 % for that frame and lands with the page, in both engines. Not named in the record.
- **S3. The overlap's outline at the fade's first and last frames, now read in dark.** `probe-edge.mjs` is round 3's paused-capture cell, in light and dark, on a plain and a striped page (PNGs in `readings/critic-r4/pix/`):
  - Chromium: a close's first frame differs from the open rest by up to 26 levels in the overlap's core (192 device px past 8) in light and in dark, and by up to 76 (light) and 80 (dark) at the leaving face's glyphs; an open's last frame differs from the rest after by up to 21 (light) and 24 (dark) at the open box's ends, over 2,400 to 3,200 device px; 47 to 61 on stripes. The dark diff (`chromium-cr4-cure-dark-close-first-diff.png`) shows the overlap's outline and the hold copy's grain lattice.
  - WebKit: a close's first frame up to 18 (light) and 26 (dark) levels at the open box's top and bottom edges, over 2,200 and 4,200 device px; an open's last frame 19 and 26.
  - Each is a one-frame step at each end of the fade. SITES names it for a busy page; it shows on a plain one too, a little more in dark.
- **S4. The copies are deep clones of whatever a host puts in a persistent region or the dock's box.** From source and the HTML specification, unread: a checked native radio's clone, once connected, unchecks its original in the same group (and the original stays unchecked after the clone goes); a `<canvas>` clones blank, so its picture leaves the old place at once; an `<iframe>` loads again; a custom element runs its connected callback. None of the consumers' persistent slots holds one today (fourier's pane seat, keyframes' Play, daraksha's seats). Name it in the dock README, or copy only what the fade paints.
- **S5. GM-5 hands a token's `linear()` curve to `Element.animate`.** Glass's CSS target includes Safari 16.4 and iOS 16.4 (`vite.targets.ts`); `linear()` easing arrived in Safari 17.2. There `animate()` throws a `TypeError` in the rim's synchronous watcher on every jump, where rc.3's transition simply went invalid and cut. From source; unread (no such engine here). Guard the curve or name the floor.
- **S6. The record.**
  - LANDING names the phone-register `cure.patch` as `1538beb4…`; the file is `ae79b66d…`, as the seat's own `stack.txt` reads it.
  - ROOT's S5 line and SITES' "never saw a seat at full strength in both places at once" (B2).
  - SITES: "in WebKit only the menu used to slide". On my WebKit read of rc.3 neither list moved (0 px for the Select and the menu, light and dark). GM-8's RED is read in Chromium (rc.3: the Select 1.58 px light and 2.06 dark, the menu 1.41; the cure 0).
  - SITES to every site: "Under Reduce Motion, a dock fades instead of cutting" and "Your own transitions on a seat now keep their clock" go with B1: glass's own chevron loses its clock.

## Notes

- **GM-8 holds.** A mouse press held 160 ms, then Escape: on the cure the Select's and the menu's lists move 0 px in both engines, light and dark, with the trigger at 0.96 on every tree. In Chromium rc.3 moves them 1.41 to 2.06 px. The Popover is unread in a browser, as ROOT says.
- **GM-4b holds**, byte-identical to rounds 2 and 3: generated, idempotent, and the bite is three of the token mirror's tests.
- **GM-5's cells I read.** A jump with no scroll around it glides on the cure (largest share 0.079 in Chromium and 0.147 in WebKit, landing in 283 and 433 ms; rc.3 0.074 and 0.139). I did not re-read the seat's stream tables, its `arim` cell or its jump-then-write cells; they are the seat's, in both engines, and the mechanism (a Web Animation no host `transition` reaches) is sound by the specification. The first frame of a page-driven stream trails by its step, as ROOT names.
- **Round 3's B4, B5 and S4** (focus after a keyboard collapse, a run that gains or loses its current seat, daraksha's veil) are the seat's readings; I did not re-read them.
- **The ports.** `o29/GM-5.patch` carries S1 and S2 to atlas's line as they are on the release, and keeps the line's cut under Reduce Motion. Sound to port with those named. `o29/GM-6.patch` is round 1's, sound as code, unread in a browser on the line.
- No internal ids in any src comment of the patches. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.
- Per row, for LANDING's column: GM-4b, GM-8 (in either form) and GM-5 can land on their own, GM-5 with S1 and S2 named; GM-12 should be held.

### Deviations

- While my WebKit run held the lock I ran the lane's unit test files and the two type-checks, each one file at a time under `guarded --light`.

### Trees

`trees/cr4-base` (29 MB), `trees/cr4-cure` (28 MB), `trees/cr4-o29` (25 MB) and `trees/cr4-merge.git` (660 KB, a bare clone sharing the release checkout's objects): the permission check refused their removal, once by variable and once by literal path, and I did not try another way. Each refusal is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their `node_modules` are links (to the main checkout's, and to the port line's install). They hold archives with the patches applied and my witness builds (`slim-cr4`, `slim-dist-cr4`), nothing of any branch, and can be removed with no loss. My tools are in `tools/critic-r4/` and my readings in `readings/critic-r4/`.

## Round 5

Written 2026-12-03 (12:46 to 13:30) by an adversarial critic seat (claude-opus-5-5). It judges round 5's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the five row patches and the two ports against the brief, round 4's critique, the six items the orchestrator set at 12:08, the owner's laws and the consumers.

**Base.** `release/11.2.0` was at `d515ec44b` (`v11.2.0-rc.3`) when this round began at 12:47. I worked on an archive of it, docs/ left out, made its own git root (`trees/cr5-base`), with `cure.patch` applied and committed in a second archive (`trees/cr5-cure`). At 13:14 the release moved to `8c2edbd54`: `release/11.1.2` (11.1.4) merged in at `8a6228b55`, then 14 fixes. I archived that head as well (`trees/cr5-head`) and ran the stacks on it (below). The move leaves `a11y-overrides.css`, `dockMorphMeasure.ts`, `useDockMorph.ts`, `layers.css`, the rim's files, the spring tokens and their generator byte-identical. It changes `run.css` outside this lane's reduced-motion block, and the Select trigger's chevron class (`data-[turned]`), not the chevron's reduced-motion rule. So my browser reads on `d515ec44b` stand for these mechanisms. I did not run a browser on `8c2edbd54`.

- Patch hashes this round: `cure.patch` `0d62166c…`, `rows/GM-5.patch` `0b05682d…`, `rows/GM-12.patch` `ac394743…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `2abc2f5e…`, `rows/GM-8.over-leave.patch` `08ac83a6…`, `o29/GM-5.patch` `8fd076aa…`, `o29/GM-6.patch` `26f03bc1…`. These are the files LANDING.md names.
- The four rows applied in turn give the same tree as `cure.patch` (`c3527dd0…` both ways).

**Browser runs.** Every run went through the guard, and every WebKit run through its `webkit` lock, which admitted mine at 13:11 after 21 minutes behind other sessions. Each engine's reads were chained in one run (`tools/critic-r5/engine.sh`): one browser at a time, a context per tree and read, all closed in `finally`. Frames and figures are in `readings/critic-r5/` (`<engine>-sums.txt`).

- Chromium: Playwright's headless shell 149.0.7827.55;
- WebKit: Playwright's WebKit 26.5;
- 1440 × 900 at device scale 2.

The witness page is the round-4 critic's slim page (`tools/critic-r5/slim`), built from each tree's own source. The probe (`tools/critic-r5/probe.mjs`) is round 4's, with three changes:

- the fold now reads every part it fades each frame: the seat and its copy, the rim and its copy, each glass and edge copy, the held overlap and each face. A face reads as its painted strength: 0 when its `visibility` is `hidden`, else its opacity;
- `BUSY=1` puts 1,600 painted tiles behind the dock, with 16 ms of script in every scroll event and 6 ms in every animation frame;
- `LONG=80` burns 80 ms of script once, in the second frame after the fold.

Round 4's seat cells (`tools/r4/probe-c.mjs`: `kfocus`, `focus`, `veil`, `run`) ran on my cure's own build of their page. No run was refused or stopped. Playwright's WebKit is not Safari.

**What I ran:**

- **Stack on rc.3** (`tools/critic-r5/stack.sh`, `readings/critic-r5/stack.txt`), each check `git apply --cached` into a scratch index. The other lanes' patches are unchanged since round 4's critic read them: repin-leave `landing.patch` `4e1fb13f…` and `cure.patch` `cb71ba28…`; phone-register `cure.patch` `ae79b66d…`; the phone lane's `cure.patch` `6bc97806…` and `landing-1112.patch` `15da2298…`; `press-idle.patch` `5d5173cf…`; dock-frames `cure-11.1.2.patch` `89d20ea8…`. Every result is LANDING's:
  - GM-5, GM-12 and GM-4b apply alone, over and under `landing.patch`, the phone-register cure and `press-idle.patch`;
  - `rows/GM-8.patch` and `cure.patch` fail over and under `landing.patch` at `PopoverContent.vue`;
  - `landing.patch` with `press-idle.patch`, then GM-5, GM-12, GM-4b and `GM-8.over-leave.patch`, all apply.
- **Stack on `8c2edbd54`** (`readings/critic-r5/stack-head.txt`):
  - `landing.patch` reverse-applies (the 11.1.4 merge brought it);
  - GM-5, GM-12, GM-4b and `GM-8.over-leave.patch` apply alone and in turn, and with the phone-register cure;
  - `rows/GM-8.patch` and `cure.patch` fail at `PopoverContent.vue:12`, as LANDING says they would over the 11.1.4 merge;
  - `press-idle.patch` no longer applies on the new head by itself (`useDockState.ts:454`). That is the hover lane's patch, not this lane's.
- **Type-check and unit tests.** On the cure the src type-check is clean, and the lane's four test files pass 57 of 57 (`green.txt`). The new fallback test fails on round 4's rim and passes on this one (`bite-s5.txt`). I did not run the whole suite; the seat's run stands for it.
- **Tokens.** On the cure, `regen-spring-tokens.mjs` writes nothing (`scheme-spring.css` `f93e233f…` before and after; `regen.txt`).
- **Ports.** Atlas's `u/sp-integ-glass-o29` is still at `c51ee18a6`. I archived it (`trees/cr5-o29`) on the line's own install. Both ports apply. With both applied, the src type-check is clean and the rim's, the seam's and the run mark's test files pass 52 of 52 (`o29-green.txt`). The seat's whole-suite runs on the line (`readings/suites/o29-base` and `b5-o29-ports`) show no failing name on the ports that does not fail on the line's own run.

## The verdict

GM-4b, GM-5 and GM-8 hold, and each can land on its own: GM-5 with its two named cases, and GM-8 as `GM-8.over-leave.patch` on the release as it now stands. The stacks hold on rc.3 and on `8c2edbd54`. Round 4's two blocks are cleared in both engines:

- the dock Select's chevron cross-fades in a marked and an unmarked run;
- in 22 reads of the fold per engine, the change's first frame never shows a seat or the glass at full strength at both places.

The frame clock holds every part it steps to at most 0.21 of a fade per frame, and 0.26 after an 80 ms frame.

GM-12 does not hold. One thing blocks: the face that leaves is hidden on the page's clock while its fade runs on the frame clock. In WebKit's fold on scroll, the leaving face is cut from 0.34 to 0.49 in one frame in 12 of 18 reads, plain and busy. After one long frame it is cut whole, in WebKit from 1.0 and in Chromium from 0.41 to 0.48. That is over the brief's third, and fails the orchestrator's item 2 in WebKit.

`o29/GM-5.patch` is sound to port, with the two named cases told to atlas. `o29/GM-6.patch` is unchanged and still sound as code.

## Blocking

### B1. GM-12: the leaving face hides on the page's clock, not the fade's, and is cut in WebKit

`fade()` adopts the faces' running CSS transitions into its clock: `pane.getAnimations()`, paused and stepped by `frameStep`. They are the transitions that exist when `fade()` runs. But the morph's arm runs post-flush and calls `settle()` and then `fade()` in the same task. `settle()` sets `leavingLayer = null`, and the patch that removes `is-leaving` from the leaving face comes after `fade()` returns. That patch takes the face to `:not(.is-active):not(.is-leaving)`: `visibility: hidden` under the reduced-motion rule `visibility 0s linear var(--dock-fade-reduced)` (`layers.css`). This starts a new `visibility` transition, a 140 ms hold on the document's clock, which `fade()` never sees. So the face is hidden 140 ms after the change by the wall clock, whatever its opacity on the fade's clock then stands at. A frame longer than the 33 ms cap leaves the fade's clock behind the wall clock by the excess, and the face is cut from where its fade then stands.

The reading: `fold`, fourier's shape, opened, then one 120 px wheel notch folds it, Reduce Motion. The largest one-frame step of the leaving face's painted strength (0 when hidden), and of every other part the fade carries:

| engine, page | reads | leaving face: largest step, each read | every other part, largest step | first frame: seat new / old, glass new / old |
| --- | --- | --- | --- | --- |
| Chromium, plain | 10 | 0.139 to 0.158 | 0.138 to 0.158 | 0 / 1, 0 / 1 in all 10 |
| Chromium, busy | 8 | 0.254, 0.21, 0.21, 0.21, 0.21, 0.267, 0.252, 0.21 | 0.21 | 0 / 1, 0 / 1 in all 8 |
| Chromium, one 80 ms frame | 4 | **0.406, 0.471, 0.465, 0.482** | 0.253 to 0.255 | 0 / 1, 0 / 1 in all 4 |
| WebKit, plain | 10 | 0.32, 0.258, 0.21, 0.227, 0.312, 0.265, **0.384, 0.384, 0.336, 0.4** | 0.21 | 0 / 1, 0 / 1 in all 10 |
| WebKit, busy | 8 | **0.489, 0.375, 0.432, 0.489, 0.489, 0.481, 0.489, 0.473** | 0.21 | 0 / 1, 0 / 1 in all 8 |
| WebKit, one 80 ms frame | 4 | **1, 1, 1, 1** | 0.263 | 0 / 1, 0 / 1 in all 4 |
| WebKit, rc.3 | 3 | 0.557, 0.686, 0.598 (both faces; the seats jump 139 px) | - | 1 / -, - |

In every read the step is the frame in which the face's `visibility` turns `hidden`, and its opacity is the fade clock's value the frame before. The traces show it (`webkit-fold*.json`, the `faces` and `vis` columns):

- WebKit, plain, read 10: the face reads 0.399 at 164 ms and is hidden at 176 ms;
- WebKit, busy, read 1: 0.489 at 165 ms, hidden at 175 ms;
- WebKit, one long frame, read 1: the face reads 1 at 96 ms and is hidden at 189 ms, one 93 ms frame later, when the fade's clock had moved 33 ms; it never shows a step of its fade.

In WebKit the fold's own frames run 28 to 48 ms twice over, so this happens on a plain page with no script of mine. Every other part steps together on the clock, as ROOT says.

What it is: the leaving face is the run of seats the fold takes away (fourier's tools), held at its painted box. In WebKit, in 4 of 10 plain folds and in every busy one, those seats vanish from a third to a half strength in one frame. After one long frame, the case the clock was built for, they vanish whole. That is a cut under Reduce Motion, which the row exists to remove, and it fails the brief's bar and item 2 in WebKit.

Round 4's fade ran both on the page's clock, so the two ended together. The fault comes with this round's clock, which takes the opacity onto it and leaves the hide on the page's. The seat's reader, and round 4's, read each face's opacity alone, and `visibility` does not change opacity. So the seat's eight Chromium folds read clean, and nobody had read WebKit.

**To clear it:** put the face's hide on the fade's clock:

- adopt the pane transitions that start in the change's own patch on the clock's first tick, not only those alive when `fade()` runs;
- or, under reduced motion, hold `is-leaving` until the clock's end and let `done()` hide the face.

Read the face's painted strength (`visibility` as well as opacity). Witness the fold in WebKit, plain, busy and after one long frame, at least 8 reads each, beside Chromium's.

## Should fix

- **S1. The record claims the faces step on the clock.**
  - ROOT: "Every copy and both faces step together", and "the faces' own reduced fades … are taken onto the same clock".
  - SITES: "a frame that comes late … moves it on by no more than a 30-a-second frame, so no single frame carries more than about a quarter of it".
  - Neither holds for the leaving face's hide (B1).
- **S2. SITES to atlas, stale since round 3.** "the one test that newly fails reads a doc file that my copy of your line leaves out". ROOT and the readings say no failing name is new on the ports against the line's own run (`readings/suites/o29-base` and `b5-o29-ports`; I read the two name sets the same way).
- **S3. LANDING is cut for rc.3, and the release has moved.** On `8c2edbd54`:
  - `rows/GM-8.patch` and `cure.patch` no longer apply. GM-8 lands there only as `GM-8.over-leave.patch`, which applies;
  - `landing.patch` is in the release;
  - the "on rc.3 without `landing.patch`" column describes a base the release has left.
  
  Re-cut `cure.patch` over the new head, or name `GM-8.over-leave.patch` as GM-8's landing form.
- **S4. GM-5's two named cases, read again.** `jj1` (a jump, then the next frame on the same way) is drawn in one frame in both engines on the cure (a share of 1); rc.3 glides it (0.079 Chromium, 0.094 WebKit). `half` (3 % every other frame) trails by:

  | | rc.3 | cure |
  | --- | --- | --- |
  | Chromium | 32.08 % / 266 ms | 16.7 % / 208 ms |
  | WebKit | 28.01 % / 264 ms | 14.11 % / 216 ms |

  SITES' "9 % in WebKit" is the round-4 critic's read; mine is 14 %. "About half of today's" holds in both engines.
- **S5. Parsimony.** GM-12 is +529 −30 lines, 425 of them in `dockMorphMeasure.ts`, for a fade that a reduced-motion user sees for 140 ms. B1's cure should not add another mechanism beside the clock. It should finish the one there.

## Notes

- **Item 1, the chevron (round 4's B1): cleared in both engines.** The faces' transition reads `opacity 0.12s` on the cure in an unmarked and a marked run. Largest one-frame share, open / close:

  | run | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
  | --- | --- | --- | --- | --- |
  | unmarked | 0.194 / 0.201 | 0.193 / 0.226 over 14 frames | 0.219 / 0.212 | 0.218 / 0.237 over 12 |
  | marked | **1 / 1** | 0.191 / 0.166 over 14 | **1 / 1** | 0.254 / 0.233 over 13 |

  In source, `reduced-motion` holds three rule groups in `a11y-overrides.css`: the zero clock (no weight), the `animate-in` caps (no `transition`), and the chevron's rules. The seat rule's one attribute loses only to the chevron's two, as ROOT says.
- **Item 2, the first frame (round 4's B2): cleared in both engines.** The seat at 0 at its new place and its copy at 1 at the old, the glass 0 new and 1 old, the overlap held at 1: in all 22 cure reads per engine, plain, busy and long. The held overlap's opacity never moves. The rest of item 2 fails on the leaving face (B1).
- **Item 3, `linear()`: cleared.** The rim tries the curve, then `ease-out`, then draws the change; the unit test bites round 4's rim. In the engines here the first curve is taken: a jump glides 0.083 / 275 ms in Chromium and 0.094 / 430 ms in WebKit, against rc.3's 0.081 / 275 and 0.095 / 428. GM-12's fade hands `Element.animate` `--exit-curve`, a `cubic-bezier`, so it cannot throw there either. Safari 16.4 to 17.1 are unread.
- **Items 4 and 5.**
  - S1 and S2 (round 4's) are named in ROOT, SITES and the note to atlas.
  - S3 (the outline at the fade's ends) is named, not re-read.
  - S4 (deep clones): a copy now drops `name` before it is connected, so a radio's copy joins no group. The README and SITES name a canvas, an iframe or video, and a custom element.
- **Item 6, the record.** LANDING names the phone-register cure as `ae79b66d…`, which is the file. SITES' GM-8 line on WebKit is corrected. The ROOT and SITES fold lines are rewritten, but they claim the faces' clock (S1).
- **Round 4's seat cells on this cure, both engines** (`<engine>-c.json`):
  - a keyboard collapse hands focus to Play (keyframes' shape) and Tools (fourier's), never to a copy;
  - daraksha's veil keeps the plate, every copy and every region at 0;
  - a run that gains, moves and loses its current seat eases, the dock's width with it: largest frame 0.075, 0.072, 0.069 in Chromium and 0.09, 0.089, 0.093 in WebKit.
- **GM-4b holds**, byte-identical to rounds 2 to 4: generated, idempotent, its tests pass.
- **GM-8 holds**, byte-identical to rounds 3 and 4, its tests pass. I did not re-read it in a browser; round 4's critic read it in both engines, light and dark.
- **The ports.** `o29/GM-5.patch` is the release row with the line's `0s` clock under Reduce Motion and this round's fallback. Its `.vue` is byte-identical to the row's. Sound to port with S1 and S2 named; not re-read in a browser (the rule is round 4's, which round 4 read on the line). `o29/GM-6.patch` is round 1's, sound as code, unread in a browser on the line.
- No internal ids in any src comment of the patches. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.
- Per row, for LANDING's column:
  - GM-4b can land on its own, and first;
  - GM-5 on its own, with its two cases named;
  - GM-8 on its own, as `GM-8.over-leave.patch` on the release as it now stands;
  - GM-12 should be held (B1).

### Trees

`trees/cr5-base` (28 MB), `trees/cr5-cure` (29 MB), `trees/cr5-o29` (25 MB) and `trees/cr5-head` (28 MB):

- the permission check refused the removal of `cr5-base`, and I did not try the others or another way;
- each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted;
- their `node_modules` are links, to the main checkout's and to the port line's install;
- they hold archives with the patches applied and my witness builds, nothing of any branch, and can be removed with no loss.

My tools are in `tools/critic-r5/` and my readings in `readings/critic-r5/`.

## Round 6

Written 2026-12-03 23:00 to 2026-12-04 00:55 by an adversarial critic seat (claude-opus-5-5). It judges round 6's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the four row patches and the two ports against the brief, round 5's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `88bb811f3`, where it stood when this round began and at midnight. I worked on an archive of it, docs/ left out, made its own git root (`trees/cr6-base`), with `cure.patch` applied and committed in a second archive (`trees/cr6-cure`). The record's browser reads are on `8c2edbd54`; the one commit between touches two demo stories and `vite.config.ts`, no file of this lane. Atlas's line is still at `c51ee18a6`. I archived it with both ports applied (`trees/cr6-o29`), on the line's own install.

- Patch hashes this round: `cure.patch` `eaccfb28…`, `rows/GM-5.patch` `0b05682d…`, `rows/GM-12.patch` `5a13215a…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `8fd076aa…`, `o29/GM-6.patch` `26f03bc1…`. These are the files LANDING names. GM-5, GM-4b, GM-8 (round 5's `GM-8.over-leave.patch`) and both ports are byte-identical to round 5's. GM-12 differs from round 5's in the faces' adoption (`adopt`, run at `fade()` and again on the clock's first frame) and its comments.
- The four rows applied over `88bb811f3` in turn, and in reverse, give `cure.patch`'s tree (`2e431b6e…`). LANDING's `d5e934eb…` is the same check over `8c2edbd54`.

**Browser runs.** Every run went through the guard, every WebKit run through its `webkit` lock. My reads ran as five guarded runs, one after another, each engine's cells chained in one run (`tools/critic-r6/engine.sh`), and a last WebKit run for B2 (`rimflash.sh`): one browser at a time, a context per tree and read, all closed in `finally`.

- The lock admitted WebKit's first run at 23:29, after 15 minutes behind other sessions. Its second waited from 23:33. At 23:56 I stopped my chain while it waited, ran Chromium's second run first (`chain-b.sh`), and queued WebKit's again at 00:00. It was admitted at 00:30, and the run for B2 at 00:48 after a minute's wait.
- Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5. 1440 × 900 at device scale 2. Playwright's WebKit is not Safari.
- The guard refused or stopped no run.

The pages: round 5's slim page (`tools/critic-r6/slim`), built from each tree's own source; round 4's seat page (`tools/r4/slim-c`) for its cells; and the seat's round-4 page, built from my cure, for the rail and the rim tables (`tools/critic-r6/probe-r4.mjs` is the seat's probe with its GPU flags taken out). The probe (`tools/critic-r6/probe.mjs`) is round 5's, with these added:

- `SCHEME=dark` for the fold and the keyboard fade;
- `LONG0=150`: 150 ms of script in the scroll event that folds, after the change's patch and before its first frame;
- `REFOLD=2`: the dock opened again two frames into the fold;
- per place: the trailing seat and every copy of it, composited where each stands (1 − Π(1 − opacity)), each frame;
- `rjump`: the rim's value jumps, by an instant `scrollTo`, in the scroll that folds the dock. Each frame it reads what the rim's old box and its new box draw (the stroke's drawn fraction) and at what opacity.

**What I ran:**

- **Stack on `88bb811f3`** (`tools/critic-r6/stack.sh`, `readings/critic-r6/stack.txt`), each check `git apply --cached` into a scratch index:
  - each row and `cure.patch` apply alone, and over and under the phone-register cure (`ae79b66d…`), with one tree either way;
  - repin-leave's `landing.patch` reverse-applies (it is in the release). Its `cure.patch` and dock-frames' two 11.1.2 forms apply neither way. Dock-frames' release form is `0f76cef5b`, an ancestor of the base, with the same patch-id as `cure-release-11.1.2.patch` (`d362ac1f…`);
  - the surfaces lane's `r85.patch`, `r203.patch` and `r68.patch` apply with `cure.patch` in either order;
  - the hover lane's `cure.patch` and `press-idle.patch` apply neither way on this base. That is the hover lane's matter.
- **Type-check and unit tests** (`tools/critic-r6/units.sh`, each under `guarded --light`):
  - on the cure the src type-check is clean;
  - the lane's four test files with the dock's, the overlay's and the rim's directories pass: 40 files, 381 tests, 1 expected fail, 1 skipped (`green.txt`);
  - the cure's four test files over the base's source fail 10 of 57 (`bite-base.txt`): the rim's 3, the seam's 1, the token mirror's 3 and `restingAnchor`'s 3. GM-12 has no unit test; the browser is its witness.
- **Tokens.** On the cure `regen-spring-tokens.mjs` writes nothing (`scheme-spring.css` `f93e233f…` before and after; `regen.txt`).
- **Semver.** Against the base, the cure's only new custom properties are GM-4b's six `--spring-<name>-arrival-duration`. `restingAnchor` is exported from `_shared/overlay/index.ts`, which neither `src/index.ts` nor the package's exports reach.
- **Ports.** Both apply on `c51ee18a6`. With both in, the src type-check is clean, and the rim's, the seam's and the run mark's test files pass 52 of 52 (`o29-green.txt`).

## The verdict

GM-4b and GM-8 hold, and each can land on its own: GM-8 as `rows/GM-8.patch`. The stacks hold on `88bb811f3`.

Round 5's block is cleared in both engines. The leaving face now hides in the frame its fade reaches nothing, from 0.003 to 0.139 the frame before. In 34 folds of the cure per engine (plain, busy, one long frame, a long first frame, dark), no face or copy steps more than 0.21 of its fade in a frame, or 0.263 after one 80 ms frame, and every first frame shows the seat and the glass at the old place only.

GM-12 does not hold, on one new case (B1). The rim's copy is `cloneNode(true)`, which takes the rim's value and not its glide. When the value jumps in the change that folds the dock, the copy at the old box draws the whole jump, at full strength, in the fold's first frame: 3 of 3 reads in each engine. The real rim at its new box glides the same jump. Base cuts the value and the box together, so the cure is no worse than base here. But this is the cut GM-12 exists to take away under Reduce Motion, and the record says the rim fades.

GM-5 does not hold in WebKit (B2). In 7 of 64 jump cells the frame the jump comes in draws the whole jump, and the next frame draws the ring back where it was before it glides. Chromium shows none in 24. The record had not read GM-5 in a browser since round 5, and round 4's WebKit jump cells showed none.

`o29/GM-5.patch` is sound as written for the line's own `0s` clock under Reduce Motion. With motion allowed it carries B2's glide, so it waits on B2's cure. `o29/GM-6.patch` is sound as code, unread in a browser on the line.

## Blocking

### B1. GM-12 with GM-5: the rim's copy draws a jump whole at the old box

`fade()` carries each region the change moved, the rim among them, by a copy at its old box: `region.cloneNode(true)`, placed, and faded out from the strength it showed (the region loop in `dockMorphMeasure.ts`). A clone takes attributes, inline style and children. It takes no Web Animation and no running CSS transition. GM-5 draws a jump as a Web Animation on the rim's root, `--_scroll-progress-rim-lag` from the step to 0, added to the value the inline style already holds. So the copy draws the value the rim is going to, with none of the lag the real rim still paints.

It shows when the rim's value changes in the same flush as the posture, or while the glide of an earlier jump is still running (120 ms under Reduce Motion). A host that passes the rim its `value` from the scroll handler that also folds the dock does the first. The slim page does, folding on scroll as fourier's AppDock does. A jump is any change over 2 % with no wheel or touch in the last 100 ms: an anchor link, a `scrollTo` from the page, a route that resets its scroll.

The reading: `rjump`, fourier's shape opened at the top of the page, then one instant `scrollTo` halfway down, which folds it, Reduce Motion. The slim page's ring stands at 0.6 before any scroll, so the jump is 10 % of the ring:

| engine, tree | reads | old box, the frame before | old box, the fold's first frame | real rim, its first frame | real rim, largest stroke step |
| --- | --- | --- | --- | --- | --- |
| Chromium, base | 3 | stroke 0.6 at 1 | nothing there | stroke 0.5 at 1, at the new box | 0.1, the whole jump |
| Chromium, cure | 3 | stroke 0.6 at 1 | **the copy: stroke 0.5 at 1** | stroke 0.6 at 0, at the new box | 0.014 to 0.017 |
| WebKit, base | 3 | stroke 0.6 at 1 | nothing there | stroke 0.5 at 1, at the new box | 0.1, the whole jump |
| WebKit, cure | 3 | stroke 0.6 at 1 | **the copy: stroke 0.5 at 1** | stroke 0.6 at 0, at the new box | 0.037 to 0.041 |

In every cure read the copy draws 0.5 from its first frame while its opacity falls over the 140 ms (Chromium, read 1: 1, 0.952, 0.912, 0.846 … 0.196), and the real rim fades in at the new box gliding from 0.6 to 0.5 (`<engine>-rjump.json`, the trace). So the ring cuts at the old box by the whole jump, then fades, while at the new box it glides. From a ring at 30 %, End would cut 70 % of it in one frame.

The record's reads could not see it: they read each copy's opacity, and the copy's opacity keeps its fade. Neither the seat's reader nor round 5's read what a copy draws.

Fourier's paper writes the rim from an animation frame (`PaperView.vue`), after the fold's patch, so a fold's first frame there keeps the old value; the 120 ms case still reaches it. Atlas's line takes GM-5 and not GM-12, and its port draws in frame under Reduce Motion, so it has no copy and no glide to lose.

**To clear it:** a copy should show what its region painted, and go on as the region goes on. In the region loop, carry each animation running in the region's subtree (`region.getAnimations({ subtree: true })`) onto the copy's matching node, with the same keyframes, timing and composite, at the same `currentTime`; for a running CSS transition, write its computed value inline. Witness `rjump` in both engines from a ring at 30 % or less: the old box's drawn value should move no more than a third of the jump in a frame.

### B2. GM-5 in WebKit: a jump is sometimes drawn whole for a frame, then drawn back and glided

The rim writes the new value in its own style and starts the glide: a Web Animation of `--_scroll-progress-rim-lag` from the step to 0, added to it. The frame the jump comes in draws where the ring was only if the engine has applied the glide by then. In Playwright's WebKit it sometimes has not. That frame computes the lag as 0, on the root and on the fill, with the glide already `running`, so the ring draws the whole jump. The next frame computes the lag near its start, and the ring goes back and glides.

The reading: the seat's round-4 jump cells (a jump to 80 %, then a 40 px write 16 to 150 ms later, `jw16` to `jw150`; a jump to 80 % and another to 20 % 50 ms later, `jj`; a jump then wheel notches, `jn`, in the first run only), on pages 3000, 3930 and 9000 px tall with motion allowed and 3000 px under Reduce Motion, on the cure. My second and third WebKit runs read, each frame, the lag the root and the fill compute and the glide's state (`tools/critic-r6/rimflash.sh`):

| engine, run | jump cells | drawn whole in the jump's first frame |
| --- | --- | --- |
| Chromium (`chromium-rim-r4.json`) | 24 | none |
| WebKit (`webkit-rim-r4.json`) | 24 | **5**: 3930 px `jw16` and `jw50`, 9000 px `jw150` and `jj`, Reduce Motion `jw50` |
| WebKit (`webkit-rimflash-1.json`) | 20 | **1**: Reduce Motion `jj` |
| WebKit (`webkit-rimflash-2.json`) | 20 | **1**: 3000 px `jw16` |

In the two flashes the lag was read in, the jump's first frame (18 and 19 ms on) computes the lag as 0 with the glide `running`, and draws the fill at 0.8. The next frame computes −72.6 and −76.6 and draws 0.07 and 0.05. In the other 38 cells of those runs the first frame computes −80 with the glide still pending, and draws 0. The other cells glide with a largest share of 0.131 to 0.216.

What it is: a jump to 80 % fills the ring to 80 % for one frame, empties it, then fills it over 275 ms (120 ms under Reduce Motion). That is a cut out and back. With motion allowed base glides every jump on a CSS transition, which starts from what was drawn (round 4's WebKit cells on rc.3: 0.141 to 0.15), so this is new in WebKit. Under Reduce Motion base cuts every jump. Playwright's WebKit is not Safari, and the reads are computed style, as every read in this record is; Safari is unread.

**To clear it:** the frame a jump comes in should draw where the ring was whether or not the engine has applied the glide. One way is to hold the step's lag in the rim's own style until the glide has drawn its first frame, so a frame the glide misses draws the old value; that would also give B1's copy the old value in the fold's first frame, though not the glide after it. Another is to start the glide with a resolved start time, so it is never pending; whether WebKit then applies it in the first frame is unread. Witness the jump cells in WebKit at least 60 times, none drawn whole, reading the computed lag in the jump's first frame.

## Should fix

- **S1. SITES says the rail was read in both browsers on round 5's fade.** "Earlier this week I read the rest in both browsers, on the fade as it stood before this last change … a rail with and without a run, upright and sideways". Round 5's record reads the rail in Chromium only (`r5/ROOT.md`, "not read" in WebKit's columns); WebKit's last rail read was round 4's, on the page-clock fade. This round I read it in both (Notes). Cite those reads or narrow the line.
- **S2. SITES on the rim and on copies.**
  - "anything you've placed in the dock's own box (fourier's reading rim) fade out where they were and in where they are" holds for the rim's strength, not for its value (B1).
  - The list of what a copy loses names a canvas, an iframe or video and a custom element. It should name a running animation or transition, which the copy shows at its end.
  - The rim's section says a jump glides, read in Chromium and WebKit, and eases over 120 ms under Reduce Motion. In WebKit about one jump in ten is drawn whole for a frame first (B2).
- **S3. A reopen dims the seat where it already stands.** Open the dock again two frames into a fold. The plate's copies play back from where they stand, but the trailing seat is faded out and in again as two copies at the one place (the rim's copy is made the same way). At the seat's own place its strength falls to 0.684 to 0.706 in Chromium and 0.684 to 0.686 in WebKit (4 reads each) and comes back over 140 ms, no frame over 0.21. No frame cuts, but a seat that ends where it began dims by about a third. Play the region copies back as the plate's are, or name it. My per-part read shows this as a step of 0.79 to 0.91 in `seatCopy` in both engines; that is `querySelector` finding the reopen's new copy before the fold's, not a step at any place (`<engine>-fold-refold-places.json`, the per-place figures).
- **S4. Parsimony.** GM-12 is +537 −30, 454 of them in `dockMorphMeasure.ts`. This round's change is 8 lines inside the clock, as round 5 asked. B1's cure belongs in the region loop, not beside it.

## Notes

- **Round 5's block, cleared.** The fold on scroll, Reduce Motion, cure (`<engine>-fold*.json`). Per page: the reads; the largest one-frame step of the faces' painted strength; of every other part the fade carries (the seat's and the rim's copies, each glass and edge copy, the held overlap); the leaving face's strength in the frame before it hides; the first frame.

  | engine, page | reads | faces | every other part | before the hide | first frame: seat new / old, glass new / old |
  | --- | --- | --- | --- | --- | --- |
  | Chromium, plain | 8 | 0.138 to 0.21 | 0.21 | 0.028 to 0.089 (one read hides past the trace) | 0 / 1, 0 / 1 in all |
  | Chromium, busy | 8 | 0.21 | 0.21 | 0.033 to 0.085 | 0 / 1, 0 / 1 in all |
  | Chromium, one 80 ms frame | 8 | 0.254 to 0.256 | 0.256 | 0.026 to 0.049 | 0 / 1, 0 / 1 in all |
  | Chromium, a 150 ms first frame | 6 | 0.21 | 0.21 | 0.026 to 0.092 | 0 / 1, 0 / 1 in all |
  | Chromium, dark | 4 | 0.151 to 0.21 | 0.21 | 0.035 to 0.139 (one past the trace) | 0 / 1, 0 / 1 in all |
  | WebKit, plain | 8 | 0.21 | 0.21 | 0.018 to 0.057 | 0 / 1, 0 / 1 in all |
  | WebKit, busy | 8 | 0.21 | 0.21 | 0.013 to 0.088 | 0 / 1, 0 / 1 in all |
  | WebKit, one 80 ms frame | 8 | 0.263 | 0.263 | 0.038 to 0.073 | 0 / 1, 0 / 1 in all |
  | WebKit, a 150 ms first frame | 6 | 0.21 | 0.21 | 0.008 to 0.029 | 0 / 1, 0 / 1 in all |
  | WebKit, dark | 4 | 0.21 | 0.21 | 0.003 to 0.094 | 0 / 1, 0 / 1 in all |
  | Chromium, base | 2 | 0.071, 0.072 (the seats jump 139 px) | - | - | 1 / -, - |
  | WebKit, base | 2 | 0.443, 0.451 (the seats jump 139 px) | - | - | 1 / -, - |

  The held overlap stays at 1 in every read. A reopen two frames in (6 reads per engine): the faces step at most 0.157 in Chromium and 0.21 in WebKit, the face that leaves hides at 0, and per place nothing steps more than 0.21 (S3).
- **Keyboard fade (`kfade`, keyframes' shape), open and close, cure.** Largest step of any copy or face: Chromium 0.069 to 0.087 light, 0.068 to 0.076 dark; WebKit 0.138 to 0.157 light, 0.139 to 0.147 dark. The overlap at 1 throughout; the box changes width in one frame and the copies carry it.
- **The chevron (round 4's B1).** `opacity 0.12s` on the cure's faces in an unmarked and a marked run. Largest one-frame share, open / close:

  | run | Chromium base | Chromium cure | WebKit base | WebKit cure |
  | --- | --- | --- | --- | --- |
  | unmarked | 0.176 / 0.226 | 0.196 / 0.224 over 14 frames | 0.36 / 0.33 | 0.309 / 0.357 over 8 |
  | marked | **1 / 1** | 0.189 / 0.187 over 14 | **1 / 1** | 0.36 / 0.35 over 8 to 9 |

  In WebKit one frame carries a little over a third of the 120 ms fade, on base's unmarked run as on the cure; round 5 read 0.25 there over 12 to 13 frames. It is a CSS transition on the page's clock, so a long frame (the list's opening) carries more of it. Not this lane's to cure, but the release notes should not say the chevron moves no more than a third in a frame in WebKit.
- **GM-8 (`trig`).** The open list moves 0 px on the cure while the trigger squishes to 0.96, light and dark, in both engines. Base's list moves 2.06 px (Select) and 1.41 px (menu) in Chromium, and 0 px in WebKit, as SITES says. ROOT's WebKit column reads base's menu at 1.41 px in dark; I read 0 in both schemes.
- **Round 4's seat cells on this cure** (`<engine>-c.json`), which ROOT left unread this round:
  - a keyboard collapse hands focus to Play (keyframes' shape) and to Tools (fourier's), never to a copy;
  - daraksha's veil keeps the plate, every copy and every region at 0;
  - a run that gains and loses its current seat eases, the dock's width with it: largest frame 0.082 and 0.078 over 17 frames in Chromium, 0.154 and 0.15 over 9 in WebKit.
- **The rail** (the seat's round-4 page, `rail-direct` and `rail-group`, upright and sideways, open, close and a seat change, Reduce Motion): the overlap's lowest alpha 1, never more than one backdrop, the largest one-frame share 0.146 in Chromium and 0.21 in WebKit, a seat change 0.083 and 0.201.
- **The rim (GM-5), the rest.** On the cure:
  - wheel notches and a flick are drawn with the page in both engines (0 % behind, 0 ms on);
  - a page's own smooth scroll, Page Down and End trail only in their first frame: 0 % in Chromium; in WebKit 3.8 to 5.5 % for one frame, and 2 to 2.5 % at each Page Down's start, as SITES says;
  - jumps glide and land, with a largest one-frame share of 0.069 to 0.137 with motion allowed and up to 0.15 under Reduce Motion in Chromium, 0.131 to 0.216 in WebKit, outside B2's flashes;
  - the two named cases (`rimx`): `jj1` is drawn in one frame (share 1 in Chromium, 0.667 in WebKit, 0 % behind); `half` trails 16.63 % for 208 ms in Chromium and 9.24 % for 218 ms in WebKit, against base's 32.1 % for 258 ms and 17.22 % for 265 ms. "About half" holds.
- **One more case GM-5 sorts the wrong way**, from the source, not read in a browser. The rim counts frames with its own animation-frame callback, asked for at a change. A page that writes the value from its own animation-frame loop, asking for its next frame before it writes, runs ahead of that callback in every frame. Its second step then reads as the same frame as its first, so the first step's glide is not dropped and runs its length, and the ring trails by that step for up to 275 ms. From the third step on it reads as a stream. No consumer here writes that way: fourier's paper writes from one animation frame per scroll event, and atlas in its scroll listener. It belongs with the two named cases in the release notes.
- **GM-4b holds**, byte-identical to rounds 2 to 5: generated, idempotent, its tests bite and pass.
- **GM-8 holds**, byte-identical to round 5's over-leave form; its tests bite and pass, and the list holds still in both engines, light and dark.
- **The ports.** `o29/GM-5.patch` is the release row with the line's `0s` clock under Reduce Motion. Under Reduce Motion it draws every change in its frame, as the line does today, so B2 cannot reach it there; with motion allowed it glides as the release row does, and B2 applies. It should take B2's cure before it goes to atlas. `o29/GM-6.patch` is round 1's, sound as code, unread in a browser on the line.
- No internal ids in any src comment of the patches. ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`.
- Per row, for LANDING's column:
  - GM-4b can land on its own, and first;
  - GM-8 on its own, as `rows/GM-8.patch`;
  - GM-5 should be held (B2);
  - GM-12 should be held (B1). Without GM-5 the rim has no glide under Reduce Motion to lose (on base a jump cuts it, copy or no copy), so B1 shows only with both in, and it is GM-12's to cure.

### Trees

`trees/cr6-base` (29 MB), `trees/cr6-cure` (30 MB) and `trees/cr6-o29` (25 MB):

- the permission check refused the removal of `cr6-base`, and I did not try the others or another way;
- each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted;
- their `node_modules` are links, to the main checkout's and to the port line's install;
- they hold archives with the patches applied and my witness builds, nothing of any branch, and can be removed with no loss.

My tools are in `tools/critic-r6/` and my readings in `readings/critic-r6/`.

## Round 7

Written 2026-12-04 03:45 to 04:50 by an adversarial critic seat (claude-opus-5-5). It judges round 7's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the four row patches and the two ports against the brief, round 6's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `1520836d4`, where it stood when this round began (read with `git log` in `~/Programming/.glass-release-1120` at 03:45). At 03:51 it moved to `b3939cbb8`: five commits on the sheet, the root scroll lock, three token files and their tests, no file of this lane. My reads are on `1520836d4`; the stack check below is on both heads.

- My trees: `trees/cr7-base` (an archive of `1520836d4`, docs/ left out, its own git root), `trees/cr7-cure` (the same with `cure.patch` committed) and `trees/cr7-o29` (atlas's line at `c51ee18a6` with both ports, on the line's own install). An earlier start of this seat made them at 02:55 and stopped after its unit reads. Before using them I checked each against its source: `cr7-base`'s blobs are `1520836d4`'s outside docs/; `cr7-cure`'s one commit is byte for byte `cure.patch`; `cr7-o29`'s root is `c51ee18a6`'s outside docs/, and both ports reverse-apply on it. For the line's suite I made `trees/cr7-o29b`, the same archive without the ports.
- Patch hashes: `cure.patch` `997e1da4…`, `rows/GM-5.patch` `6372b3b2…`, `rows/GM-12.patch` `f5b8b78c…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`, as LANDING names them. Against round 6: GM-5 adds `fill: "backwards"` to the glide and its test; GM-12 holds each animation of a region on its copy, hands a region its copy's strength on a change back, and cancels only the fade's own animations on a running copy; `o29/GM-5.patch` takes the same fill; `o29/GM-6.patch` is unchanged. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`), its release form `0f76cef5b` an ancestor of both heads.

**Browser runs.** Four guarded runs, one after another (`tools/critic-r7/chain.sh`, `engine.sh`): Chromium A and B (03:56 to 04:03), then WebKit A and B under the machine's WebKit lock. WebKit A waited behind two other sessions' runs and was admitted at 04:09; B waited again and was admitted at 04:24. One browser per run, one context per tree and variant (the seat's round-4 probe opens a page per cell in it) or per cell (the round-6 probe), each closed in `finally`. The guard refused or stopped no run. The chain's first start stopped at its first line on a shell error (an empty array under `set -u` in bash 3.2) before any run began. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

The pages, built from each tree's own source (`tools/critic-r7/build-all.sh`): round 7's copies of the round-6 critic's page (`tools/critic-r7/slim`) and of the seat's round-4 page (`slim-r4`). The probes are round 7's (`probe.mjs`, `probe-r4.mjs`), with two cells added:

- `RJ_REFOLD=n` in `rjump`: the jump that folds the dock, then the dock opened again by script n animation frames later, while the rim's glide runs. Each frame, what the old box draws and at what strength.
- `rimx rafv`: the page writes the ring's value (not its scroll) +3 % a frame from its own animation-frame loop, asking for its next frame before it writes, 15 writes. This is the case ROOT, SITES and the release notes name from the source.

**What I ran:**

- **Stack** (`tools/critic-r7/stack.sh`, `readings/critic-r7/stack.txt`, each check `git apply --cached` into a scratch index over `cr7-base`):
  - GM-4b, GM-8 and dock-safari's `landing-11.1.3.patch` reverse-apply (in the release);
  - `cure.patch` and the two rows apply alone, and over and under each patch that applies forward: the phone-register cure, the surfaces lane's `r85`, `r203`, `r68`, `r167` and the sheet lane's `cure.patch`, with no file shared;
  - the two rows in turn and in reverse give `cure.patch`'s tree (`6b76ebd5…`).
  - On `b3939cbb8` (`stack-head.txt`, `git apply --check` over the files the patches touch, from `git archive`): `cure.patch` and both rows apply, GM-4b and GM-8 reverse-apply. The phone-register cure no longer applies alone there (`README.md:181`, `root-scroll-lock.ts:1`, after `a40a378e9`). It shares no file with this lane.
- **Type-check and unit tests** (`tools/critic-r7/units.sh`, each under `guarded --light`):
  - on the cure the src type-check is clean, and the lane's test files with the dock's, the overlay's and the rim's directories and the token mirror pass: 40 files, 381 tests, 1 expected fail, 1 skipped (`green.txt`);
  - the backwards fill's assertion bites: the cure's `.vue` with the fill taken out fails it, and the file went back by `git -C` (`bite-fill.txt`);
  - the cure's rim and seam tests over the release's source fail 4 of 46 (`bite-base.txt`).
- **Tokens.** On `1520836d4`, `regen-spring-tokens.mjs` writes nothing. GM-4b holds as landed.
- **Semver.** The cure's new custom properties are all private (`--_scroll-progress-rim-lag`, `-glide`, `-ease`, `-cut`). `fade` joins `UseDockExpandedSizeReturn`, which the package does not export. `[data-copy]` is named in the README and SITES for tests.
- **Ports.** On `cr7-o29` the src type-check is clean and the rim's, the seam's and the run mark's test files pass 52 of 52. The line's whole suite on the same archive with and without the ports (`tools/critic-r7/suites.sh`, `readings/critic-r7/suites/suite-diff.txt`): 2680 and 2677 tests, the same 38 failing names in both. The 3 more tests are the ports'.
- **Consumers**, each read-only from the line it ships on:
  - atlas's `DockProgressRim` (`u/lv-atlas`, `d581ebb`) passes its beat progress to the rim and sets `transition: opacity` on the rim's element (none under Reduce Motion), which the glide, a Web Animation of a private property, does not meet;
  - fourier (`origin/master`, `8fa4188`): the paper writes the ring from one animation frame per scroll event (`PaperView.vue`); `f-w14u-paper.spec.ts` reads the stroke's `--scroll-progress-rim-fill`, which the cure still writes at once, and `canon-restraint.spec.ts` counts the dock's `.scroll-progress-rim` with `toHaveCount(1)`, which retries past the fade's 140 ms copy;
  - daraksha (`origin/master`, `2ae018b`): MotionPage teleports into `#dock-persistent-end`, an id the region copy drops, so the target stays on the real region.

## The verdict

Round 6's two blocks are cleared in both engines. One new case blocks GM-12 (B1), with a cure in the same hand-off.

- **GM-5 holds.** In 66 jump cells per engine on the cure (54 with motion allowed, 12 under Reduce Motion), no jump is drawn whole in its first frame, and each first frame draws where the ring stood (a share of 0). In WebKit 4 of the 54 hit the case B2 named, the glide running 1 ms before its start in the jump's first frame. All 4 compute the lag at the step (−80, −80, −80, −50) and draw where the ring stood. The streams trail on the release and not on the cure, in both engines.
- **GM-12 holds after one fix.** Round 6's B1 is cured: a rim that jumps in the scroll that folds the dock keeps, at its old box, the value it showed, and moves 0 there, in both engines, light and dark, from a ring at 60 % and at 30 %. Round 6's S3 is cured: a reopen two frames into the fold only rises at the seat's place. The fix is B1 below.
- **GM-4b and GM-8** have landed and hold on the release.
- **The ports.** `o29/GM-5.patch` is sound to port, with the three cases named to atlas: on the line, no jump cell is drawn whole in either engine and its streams are drawn with the page. `o29/GM-6.patch` is sound as code and not read in a browser on the line.

## Blocking

### B1. GM-12 with GM-5: a reopen while the rim glides steps the ring at its old box by as far as the glide ran

ROOT names this residual from the source: "the ring at that place steps on by as far as the glide ran since the fold. Not read". I read it.

**What happens.** On a change back, the region takes its copy's strength (round 7's cure of round 6's S3), but not what the copy drew. The copy held each of the region's animations where it stood at the fold, and the real rim's glide ran on at the new box. So the real rim comes back to the old box at its live value, and that place shows the glide's progress since the fold in one frame.

**The reading**, per painted frame (`tools/critic-r7/handoff.mjs`; `<engine>-rjump-refold<n>.json`; a ring at 30 % jumps to the end in the scroll that folds the dock, under Reduce Motion, and the dock is opened again n frames into the fold):

| engine | reopen | reads | the hand-off frame's step, share of the jump | drawn at | the next frame's step |
| --- | --- | --- | --- | --- | --- |
| Chromium | 2 frames in | 4 | 0.049 to 0.052 | 0.96 | 0.059 to 0.127 |
| Chromium | 3 frames in | 2 | 0.112 to 0.175 | 0.85 to 0.91 | 0.067 to 0.162 |
| WebKit | 2 frames in | 4 | **0.349 to 0.377** | 0.79 | 0.32 to 0.33 |
| WebKit | 3 frames in | 2 | **0.443 to 0.452** | 0.71 | 0.28 to 0.29 |

`probe.mjs`'s own figure (0.67 to 0.74 in WebKit) merges the reopen's frame with the next, because its sampler reads before the reopen in that frame. `handoff.mjs` splits the two. In each WebKit read the place holds still for two or three frames, then carries over a third of the jump in one frame at 0.71 to 0.79 strength, and close to a third again in the next.

**Why it blocks.** It is over the brief's third ("no frame carrying more than a third of any change") in WebKit, in each of the 6 reads, on the dock's own rim. Round 5 blocked GM-12 on a WebKit step of 0.34 to 0.49 under Reduce Motion, and round 6 blocked it on this same rim's jump drawn at its old box. Two things weigh against it. The cure is better than the release here: on the release the old box empties at the fold and the whole jump is drawn at the new box in one frame. And the case needs a dock opened again within three frames of a jump that folds it. Neither makes the step pass the brief.

**To clear it:** at the root, in the same hand-off. When a copy gives its region its strength, also give the region's matching animations the copy's held times (`currentTime`, by the same index the copy's animations were made from), so the place goes on from what the copy drew. The rim's glide then resumes two or three frames late; in these reads the new box drew those frames at 0 strength. Read it again with `RJ_REFOLD=2` and `3` in WebKit.

## Should fix

- **S1. The rim's glide in WebKit's late frame, as SITES puts it.** SITES says the fold's late frame moves the rim at its new box "up to about two fifths of its jump in WebKit". I read 0.349 to 0.471 over the 7 WebKit reads without a reopen (`webkit-rjump.json`, `-low`, `-dark`; the real rim's largest one-frame step). In each of the 7 the rim there is at 0 strength on both sides of that step, so the step is not seen. Only the figure is off: say "up to about half".
- **S2. The line's suite, as SITES tells atlas.** SITES says 37 of the 38 failing names fail without the ports and that the other is a check that could not load a doc. On the same archive with and without the ports, all 38 fail in both. ROOT's comparison crosses round 5's tree, which had docs/ (so that check loaded) and failed the comment-ratio gate. Cite the like-for-like pair, or say all 38.
- **S3. LANDING on the head.** LANDING names `1520836d4` as the head at the round's end. The release is at `b3939cbb8`. This lane's patches apply there, and GM-4b and GM-8 reverse-apply. The phone-register cure no longer applies alone there, so "applies before and after GM-5 and GM-12" is stale for that head. That is the phone-register lane's re-cut.

## Notes

- **The rim (GM-5), on the cure** (`<engine>-rim-*.json`, the seat's round-4 cells on pages 3000, 3930 and 9000 px tall; `sums.txt`):

  | engine | jump cells | drawn whole | first frame's share | glide's largest one-frame share | glide before its start in the first frame |
  | --- | --- | --- | --- | --- | --- |
  | Chromium, motion allowed | 54 | none | 0 | 0.086 | none (all pending) |
  | Chromium, Reduce Motion | 12 | none | 0 | 0.097 | none |
  | WebKit, motion allowed | 54 | none | 0 | 0.203 | 4, each drawn at the step |
  | WebKit, Reduce Motion | 12 | none | 0 | 0.174 | none |

  The streams (twelve 100 px notches 50 ms apart; the flick at up to 6.3 % a frame), behind at most / moving on after the page stops:

  | | Chromium release | Chromium cure | WebKit release | WebKit cure |
  | --- | --- | --- | --- | --- |
  | notches, 3000 / 3930 / 9000 px | 10.93 / 7.58 / 2.87 %, 168 to 225 ms | 0 %, 0 ms | 11.06 / 7.67 / 2.86 %, 200 to 249 ms | 0 %, 0 ms |
  | flick | 37.8 to 38.0 %, 258 to 275 ms | 0 %, 0 ms | 31.06 to 31.12 %, 267 to 283 ms | 0 %, 0 ms |

- **The named cases** (`<engine>-rimx.json`, 3000 px, motion allowed, no wheel or touch; release / cure):
  - `rafv`, the page writing the value from its own animation-frame loop. Chromium 40.12 % behind for 258 ms / 5.81 %; WebKit 30.46 % for 267 ms / 5.35 %. On the cure the ring trails by the first two steps in the second frame (the second step glides for that frame, then is dropped), then by what is left of the first step's glide: under 1 % from about 100 ms in WebKit and 130 ms in Chromium, landed by 250 to 270 ms. SITES' and the release notes' "glides out its full length, about 0.4 s" is the clock; the eye sees about a quarter second.
  - `half`: Chromium 32.06 % / 258 ms against 16.75 % / 208 ms; WebKit 17.09 % / 266 ms against 9.18 % / 216 ms. "About half" holds.
  - `jj1` is drawn in one frame on the cure (a share of 1) in both engines, as named.
  - `jump` glides at 0.071 in Chromium and 0.138 in WebKit, as on the release (0.07, 0.131).
- **The rim's copy (round 6's B1)** (`<engine>-rjump*.json`, Reduce Motion): the old box's first frame and largest one-frame step, and the real rim's largest step at the new box:

  | cell | engine | reads | old box, first frame | old box, largest step | real rim, largest step |
  | --- | --- | --- | --- | --- | --- |
  | 0.6 to 0.5 | Chromium | 2 | the copy, 0.6 at 1 | 0 | 0.116 to 0.119 |
  | | WebKit | 2 | the copy, 0.6 at 1 | 0 | 0.367 to 0.471 (S1) |
  | 0.3 to the end | Chromium release | 3 | nothing; the rim draws 1 at 1 at its new box | - | 1 |
  | | Chromium cure | 3 | the copy, 0.3 at 1 | 0 | 0.119 to 0.147 |
  | | WebKit release | 3 | nothing; 1 at 1 at the new box | - | 1 |
  | | WebKit cure | 3 | the copy, 0.3 at 1 | 0 | 0.367 to 0.462 (S1) |
  | 0.3 to the end, dark | Chromium | 2 | the copy, 0.3 at 1 | 0 | 0.08 to 0.133 |
  | | WebKit | 2 | the copy, 0.3 at 1 | 0 | 0.349 to 0.358 (S1) |

- **A reopen two frames into the fold (round 6's S3)** (`<engine>-fold-refold.json`, 3 reads each): per place, Chromium's largest step is 0.14 to 0.15 and WebKit's 0.21. The seat's place falls only in the fold's own late frame (to 0.85 to 0.86 in Chromium, 0.79 in WebKit) and only rises from the reopen. The overlap holds at 1. SITES' "0.9 in Chromium" is near the top of that; ROOT's own reads for the cure as cut go from 0.85 to 0.904. The per-part `seatCopy` and `rimCopy` columns step 0.79 to 0.86, but only because the reader picks up the reopen's new copy where the fold's copy was. Per place, nothing steps.
- **The fold in dark** (`<engine>-fold-dark.json`, 2 reads each): the largest step 0.094 to 0.108 in Chromium and 0.21 in WebKit, the overlap at 1, the first frame the seat 0 at its new place and 1 at its old and the glass 0 new and 1 old; in WebKit the leaving face hides from 0.003 and 0.082.
- **Not re-read by me this round:** the rail, keyframes' shape, the chevron and GM-8's trigger. Round 7 changes none of the rail's, keyframes' or the trigger's code, and round 6 read each in both engines. The chevron is reached by the region loop's held animations when its seat moves; the builder read it on round 7's code in both engines (ROOT, `readings/r7/webkit-chev.json`), and I did not. GM-8 is in the release byte for byte as the patch round 6 read.
- **From the source, not read.**
  - A region that moved in a fade's first change but not in a second, to a third box: `letGo()` ends its fade-in at once, so it steps from where its fade stood to full. This sits inside ROOT's named third-box residual.
  - If `animate()` threw in the region loop, `fade()` would stop after the plate's stand-down, leaving the plate at 0. No engine here throws on what the loop passes.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`, and no src comment in the patches carries an internal id.
- **Per row, for LANDING's column:**
  - GM-4b and GM-8 have landed;
  - GM-5 can land on its own, with its three cases named;
  - GM-12 lands once B1 is cured and read again in WebKit;
  - `cure.patch` is the two together, so it waits on B1.

### Trees

`trees/cr7-base` (29 MB), `trees/cr7-cure` (30 MB), `trees/cr7-o29` (26 MB) and `trees/cr7-o29b` (25 MB):

- the permission check refused the removal of `cr7-o29b`, and I did not try the others or another way;
- each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted;
- their `node_modules` are links, to the main checkout's and to the port line's install;
- they hold archives with the patches applied and my witness builds, nothing of any branch, and can be removed with no loss.

The scratch archive of `b3939cbb8`'s files is deleted and logged. My tools are in `tools/critic-r7/` and my readings in `readings/critic-r7/` (`sums.txt` holds every figure above).

## Round 8

Written 2026-12-04 05:17 to 06:10 by an adversarial critic seat (claude-opus-5-5). It judges round 8's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch`, the four row patches and the two ports against the brief, round 7's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b3939cbb8`, where round 7's critic left it and round 8's builder cut. At 05:49 it moved to `f9115f69a`: five commits on the blob, the Fourier field, the WebGL visibility hold and `viz-reveal.css`, nine files, none of them a file any patch of this lane touches (`git diff --name-only`), so the stack check below holds on that head too.

- My trees: `trees/cr8-base` (an archive of `b3939cbb8`, docs/ left out, its own git root), `trees/cr8-cure` (the same with `cure.patch` committed; its src and tests are the builder's `b8-cure` by `diff -r`) and `trees/cr8-r7` (the same with round 7's `cure.patch`, `997e1da4…`, to read before and after; its diff is the builder's `b8-r7`). Against round 7, round 8 changes one file, `dockMorphMeasure.ts`, and no test.
- Patch hashes, as LANDING names them: `cure.patch` `a1fb0e9e…` (+903 −65, 12 files), `rows/GM-12.patch` `faf525ae…`, and unchanged since round 7 `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…`.

**Browser runs.** Four guarded runs, one after another (`tools/critic-r8/chain.sh`, `engine.sh`), WebKit's under `--exclusive webkit`. WebKit A was queued first at 05:26 and waited on the machine's WebKit lock behind other sessions' runs; at 05:31, while it still waited and before any browser of it had started, I stopped it, ran Chromium A (05:31 to 05:33) and queued WebKit A again after it (`chain.log`). WebKit A ran 05:33 to 05:41, Chromium B 05:41 to 05:44 and WebKit B 05:44 to 05:56, each rc=0. The guard refused or stopped no run. One browser per run, each context and the browser closed in `finally`. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

The pages are built from each tree's own source (`tools/critic-r8/build-all.sh`): the round-6 critic's page (`slim`) and the seat's round-4 page (`slim-r4`). `probe.mjs` is the builder's `tools/r8/probe.mjs` with a cell `rj8` added. It reads every rim and copy by an id it gives each element, and at each scripted change takes two reads of that frame: the builder's (`post`, a microtask after the change) and an independent one (`ro`, a ResizeObserver on the dock registered in the change's animation frame, which fires after that frame's style and layout). The variants, under Reduce Motion, with a ring at 30 % that jumps to the end in the scroll that folds the dock:

- `RJ_REFOLD=n`: the dock opened again n frames into the fold; `RJ_REREFOLD`: folded again two frames after that;
- `RJ_JUMP2`: a second jump, back to 30 %, before the reopen, from a 30 ms timer (`probe.mjs`) or two frames after the fold (`probe-j.mjs`);
- `probe-p.mjs` (`RJ_PAUSED=1`): before the jump, the page gives the dock's trailing persistent seat two animations of its own: its icon's opacity from 1 to 0.2 over 1000 ms with `fill: both`, which the page pauses at 300 ms, and a 600 ms translate on the seat, started with the jump. It records each one's state and time at 1.2 s, when the 600 ms one's `finished` resolves, and the last frame in which any `[data-copy]` is in the dock.

**What I ran:**

- **Stack** (`tools/critic-r8/stack.sh`, `readings/critic-r8/stack.txt`, each check `git apply --cached` into a scratch index over `cr8-base`):
  - GM-4b, GM-8, the phone-register cure and dock-safari's `landing-11.1.3.patch` reverse-apply (in the release);
  - `cure.patch` and the two rows apply alone, and over and under the surfaces lane's `r85`, `r203`, `r68` and `r167` and the sheet lane's `cure.patch`, with no file shared;
  - the two rows in turn and in reverse give `cure.patch`'s tree (`4cbf5e7e…`);
  - dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) shares 7 files with `cure.patch`, with the hunks within 3 lines that LANDING lists; its release form `0f76cef5b` is an ancestor of `b3939cbb8`.
- **Type-check and unit tests** (`tools/critic-r8/units.sh`, under `guarded --light`): on the cure the src type-check is clean (`cure.tsc-src.txt`), and the lane's test files with the dock's, the overlay's and the rim's directories and the token mirror pass: 40 files, 381 tests, 1 expected fail, 1 skipped. The same files on the release: 379, 1, 1. No test covers the hand-off round 8 adds.
- **Semver.** As round 7: the new custom properties are private (`--_scroll-progress-rim-lag`, `-glide`, `-ease`, `-cut`); `fade` joins `UseDockExpandedSizeReturn`, which the package does not export; `[data-copy]` is named in the README and SITES.
- **Ports.** Unchanged byte for byte since round 7. Round 7's critic's reads stand (type-check clean on the line, 52 of 52 in the rim's, the seam's and the run mark's files, the line's whole suite 2680 against 2677 tests with the same 38 failing names). I did not read them again in a browser.
- **Consumers**, read-only from each `origin/master`: no persistent seat in fourier's `AppDock`, keyframes' `TransportDock`, daraksha's `PhraseTray` and `HeadDock`, or value.js's `SiteDock` and `ControlsSeat` holds a Web Animation of its own or a paused one. daraksha's veil gives `.dock-persistent` a 233 ms opacity transition while a film plays or settles; B1 below reaches it only if the dock opens and closes again within the fade while that transition runs.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`, and no src comment in the patches carries an internal id.

## The verdict

Round 7's block is cured in both engines. The cure brings a new case that blocks GM-12 (B1), with a small fix in the same hand-off.

- **GM-5 holds**, unchanged since round 7 and read again on `b3939cbb8`. In 39 jump cells per engine on the cure (36 with motion allowed, 3 under Reduce Motion), no jump is drawn whole, and each first frame draws where the ring stood. The glide's largest one-frame share is 0.08 with motion and 0.076 under Reduce Motion in Chromium, 0.156 and 0.175 in WebKit. Wheel notches and a flick on pages 3000, 3930 and 9000 px tall trail by 0 % for 0 ms on the cure in both engines, against 2.85 to 38.0 % for 166 to 285 ms on the release.
- **GM-12 holds after one fix.** Round 7's B1 is cured: a reopen two or three frames into a fold, while the rim glides, hands off at a step of 0 in both engines, light and dark, and in a reopen followed by a second fold. The fix is B1 below.
- **GM-4b and GM-8** have landed and reverse-apply on the release.
- **The ports** are as round 7's critic held them.

## Blocking

### B1. GM-12: a change back takes a site's own animations in a persistent seat onto the fade's clock, plays a paused one to its end and holds the fade until it gets there

ROOT names part of this from the source: "a handed animation longer than what is left of the fade holds the fade's copies (at 0 strength by then) until it ends". Not read there. I read it.

**What happens.** On a change back, the hand-off takes every animation the copy held that is not idle and ends (`dockMorphMeasure.ts`, the region loop): it pauses it, gives it the copy's held time and puts it on the fade's clock. `step()` runs every paused animation in `runs` forward and waits until each reaches its end. `done()` then calls `finish()` on each one still paused. The hand-off does not ask what state a site left an animation in, so an animation the site paused is played to its end, and the whole fade (its copies of the plate and the regions, and the real plate's restore) waits for the longest one.

**The reading** (`<engine>-rj8-site.json` and `-rj8-site-noreopen.json`, `tools/critic-r8/sitesum.mjs`; times from the jump):

| engine | tree | the reopen | the site's paused animation (paused at 300 of 1000 ms) | the 600 ms one's `finished` | the fade's copies last seen |
| --- | --- | --- | --- | --- | --- |
| Chromium | round 7 | 2 frames in, 2 reads | still paused at 300 | 621, 632 ms | 180, 183 ms |
| Chromium | the cure | none, 1 read | still paused at 300 | 622 ms | 149 ms |
| Chromium | the cure | 2 frames in, 2 reads | **finished at 1000** | **741, 747 ms** | **741, 747 ms** |
| WebKit | round 7 | 2 frames in, 2 reads | still paused at 300 | 609, 609 ms | 241, 242 ms |
| WebKit | the cure | none, 1 read | still paused at 300 | 625 ms | 173 ms |
| WebKit | the cure | 2 frames in, 2 reads | **finished at 1000** | **790, 800 ms** | **786, 796 ms** |

The paused one runs from 300 to 1000 ms on the fade's clock, so the icon fades from 0.76 to 0.2 over 0.7 s on a seat whose animation the site had stopped, and stays there (`fill: both`). The fade, 140 ms on its own, lasts until 0.72 to 0.73 s after the reopen, so the 600 ms animation, which reaches its end on the fade's clock, sits paused there until the fade ends, and its `finished` comes 110 to 190 ms later than on round 7. The rim in the same cell hands off at 0 and moves at most 0.079 to 0.087 of its jump a frame in Chromium and 0.166 to 0.167 in WebKit, so the rim is not what the fade waits on.

From the source, not read: an animation that has finished since the copy was made (`playState` "finished") is not idle, so it is taken back to its held time and run to its end again.

**Why it blocks.** The brief's rule is that the reduced rule never overrides a site's own transition, the promise `a11y-overrides.css` makes. LANDING's release-note line says "A site's own transition on a seat keeps its clock", and SITES tells the consumers "Your own transitions on a seat keep their clock under Reduce Motion". In this case neither holds: the site's paused animation is played and finished, and a running one has its `finished` held back by the fade. No consumer's dock is known to reach it today (daraksha's veil only as above). It is new in round 8 (round 7 leaves both as the site set them), and the fix is small.

**To clear it**, in the same hand-off:

- hand a held time only to an animation that is running (`playState === "running"`), so a site's paused or finished one stays as the site left it;
- keep the handed ones out of `runs`: step them in the same tick for the fade's own length, and let `letGo()` play them on from there on the page's clock, so neither `step()` nor `done()` waits on them and `finish()` never reaches them. The rim's glide (0.12 s under Reduce Motion, inside the 0.14 s fade) is handled as now;
- a unit test: a paused animation in a carried region is still paused at its own time after a change back, and the fade ends at its own length with a running one longer than it;
- read `RJ_PAUSED=1` with `RJ_REFOLD=2`, and `RJ_REFOLD=2` and `3`, again in both engines.

## Should fix

- **S1. SITES calls unreleased rounds "before".** The consumers have the release, where a jump of the rim cuts under Reduce Motion and the dock has no fade. Two passages describe this lane's earlier rounds as what they had:
  - line 13: "WebKit can draw a frame a moment before the glide has started; the glide now holds where the ring stood until then, so that frame no longer shows the jump whole";
  - line 44: "Before, it came back at wherever its glide had got to at the other place, up to nearly half of its jump in one frame in WebKit", and "letting the rim's glide run on the page's own time instead would have moved it more than half its jump there".

  Say what the consumer sees against the release, or leave these out.
- **S2. The release note names three of the five wrong-way cases.** SITES names five; LANDING's note and its landing order name three. The two left out reach users: Page Down or End with smooth scrolling off glides about 0.4 s instead of landing with the page, and a jump that lands while a wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame. I did not read either in a browser (my `jw` cells are a jump followed by a write, not a wheel); both come from SITES. Name all five in the note, or say why two are left out.
- **S3. A second jump back before the reopen, not named.** The copy holds the animations the region had when it was made. A glide the rim starts after that (a second jump, back to 30 %, before the reopen) is not held, so on the change back the first glide is set back to its held time while the second keeps the page's clock, and the two lags no longer cancel. The ring at the old place, whose value is 30 % before and after, empties and fills again:

  | engine | cell | round 7 | the cure: the ring at the old place | the cure: hand-off step, share of the sweep | the cure: largest step in the 9 frames after |
  | --- | --- | --- | --- | --- | --- |
  | Chromium | `jump2f` (2 frames after the fold), 3 reads | 0.3 to about 0.41 and back; hand-off 0.081 to 0.095 | 0.3 down to 0.02 to 0.072, and back | 0.029 to 0.041 | 0.089 to 0.146 |
  | WebKit | `jump2` (30 ms timer), 3 reads | 0.3 to 0.64 to 0.65 and back; hand-off 0.341 to 0.352 | 0.3 down to −0.076 to −0.098 (drawn empty), back over about 200 ms | 0.044 to 0.064 | 0.177 to 0.18 |
  | WebKit | `jump2f`, 3 reads | 0.3 to 0.64 to 0.66 and back; hand-off 0.337 to 0.346 | 0.3 down to −0.054 to −0.086, and back | 0.044 to 0.059 | 0.161 to 0.172 |

  No frame carries a third of the second jump, and it needs two jumps and a reopen within about 100 ms. But the ring shows a value it never had. Either give a region's animations that started after its copy their start time at the hand-off, so the two glides stay in step, or name the case in ROOT and SITES.

## Notes

- **Round 7's B1, cured** (`<engine>-rj8-refold2.json`, `-refold3`, `-dark`, `-reclose`; `tools/critic-r8/rj8sum.mjs`, `brief.mjs`; per painted frame per place, with the `ro` read standing in for the change's frame). The step at the hand-off, share of the 0.7 jump, at the strength drawn, and the largest step in the 9 frames after, on the cure:

  | engine | cell | reads | round 7's hand-off | the cure's hand-off | the cure, 9 frames after |
  | --- | --- | --- | --- | --- | --- |
  | Chromium | reopen 2 frames in | 3 | 0.051 to 0.052 | 0, at 0.906 to 0.956 | 0.079 to 0.08 |
  | Chromium | reopen 3 frames in | 3 | 0.109 to 0.18 | 0, at 0.849 to 0.906 | 0.079 to 0.088 |
  | Chromium | reopen 2 frames in, dark | 2 | – | 0, at 0.955 to 0.956 | 0.078 to 0.092 |
  | Chromium | reopen, then fold again 2 frames later | 3 | 0.051 to 0.063, then 0.2 to 0.203 at about 0.05 | 0, then 0 | 0, then 0.08 to 0.157 |
  | WebKit | reopen 2 frames in | 3 | 0.377 to 0.396, at 0.79 | 0, at 0.79 | 0.171 to 0.18 |
  | WebKit | reopen 3 frames in | 3 | 0.443 to 0.49 | 0, at 0.714 to 0.722 | 0.161 to 0.18 |
  | WebKit | reopen 2 frames in, dark | 2 | – | 0, at 0.79 | 0.163 to 0.168 |
  | WebKit | reopen, then fold again 2 frames later | 3 | 0.34 to 0.405, then 0.367 to 0.464 at 0.21 | 0, then 0 | 0, then 0.155 to 0.173 |

  On the release the old box holds nothing and the rim draws the whole jump at its new box in one frame (1 at 1). The `ro` read and the builder's `post` read agree in all 168 place-reads, so ROOT's reads of the change's frame stand.
- **SITES' figure after the hand-off.** SITES says no frame after the hand-off "carries more than about a sixth of the jump in WebKit or a tenth in Chromium". I read up to 0.18 in WebKit (a little over a sixth) and up to 0.092 in Chromium, not counting a second fold or a second jump.
- **Regressions on the cure** (`<engine>-fold-refold.json`, `-fold-kfade.json`, 2 reads each):
  - a reopen two frames into a fold: per place, the largest step 0.149 to 0.152 in Chromium and 0.21 in WebKit; the seat's place falls only in the fold's late frame (to 0.848 to 0.851 and 0.79) and only rises from the reopen; the overlap's ink holds at 1;
  - the fold: the largest step 0.151 and 0.21; the first frame shows the seat 0 at its new place and 1 at its old, and the glass 0 new and 1 old; the overlap at 1;
  - keyframes' shape (`kfade`), open and close: the largest step 0.068 to 0.075 in Chromium and 0.139 to 0.153 in WebKit; the overlap at 1; the box changes width in one frame and the copies carry it, as in round 6.
- **The brief's standing items.** The reduced rule leaves a site's own animation alone through a fade with no change back, in both engines (the `noreopen` rows above), and not on a change back (B1). The plate's ink holds at 1 in the overlap in every fold, reopen and `kfade` read. GM-8's squish is in the release byte for byte as round 6 read it; I did not read it again.
- **Not re-read by me this round:** the rail, the chevron and GM-8's trigger. Round 8 changes none of their code.
- **Per row, for LANDING's column:**
  - GM-4b and GM-8 have landed;
  - GM-5 is ready to land on its own now, with all five of its cases named (S2);
  - GM-12 is not ready on its own until B1 is cured and `RJ_PAUSED=1` with `RJ_REFOLD=2`, and `RJ_REFOLD=2` and `3`, are read again in both engines;
  - `cure.patch` is the two together, so it waits on GM-12.

### Trees

`trees/cr8-base` (29 MB), `trees/cr8-cure` (29 MB) and `trees/cr8-r7` (28 MB) hold archives of the release with the patches applied and my witness builds, nothing of any branch. Their `node_modules` were links to the main checkout's install. I deleted all three at 06:02, after their readings were taken, and logged each in `~/.dev-logs/disk-reclaim/DELETED.tsv`. My tools are in `tools/critic-r8/` and my readings in `readings/critic-r8/` (the `sums-*.txt` files hold every figure above).

## Round 9

Written 2026-12-04 07:37 to 07:58 by an adversarial critic seat (claude-opus-5-5). It judges round 9's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch` (GM-12), the three landed rows and the two ports against the brief, round 8's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `49cc730ea` (GM-5), read with `git log` in `~/Programming/.glass-release-1120` at 07:37 and again at 07:52: unchanged. My trees: `trees/cr9-base` (an archive of `49cc730ea`, docs/ left out, its own git root), `trees/cr9-cure` (the same with `cure.patch` committed; its src and tests are the builder's `b9-cure` by `diff -r`) and `trees/cr9-r8` (the same with round 8's `rows/GM-12.patch`, `faf525ae…`).

- Patch hashes, as LANDING names them: `cure.patch` and `rows/GM-12.patch` `68aabc97…` (+903 −30, 9 files); unchanged since round 7, `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…`.
- Each landed row has the patch-id of its commit outside docs/: GM-5 `49cc730ea`, GM-4b `2f2050b53`, GM-8 `64ba4a8df`.

**Browser runs.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per run, each context and the browser closed in `finally`. A first Chromium try of my site cell (07:44, `readings/critic-r9/try/`); then `tools/critic-r9/chain.sh`: Chromium 07:45 to 07:47, WebKit 07:47 to 07:51 (the lock admitted it at once); then `chain2.sh`: Chromium 07:51, WebKit 07:51. The guard refused or stopped no run. One deviation, below. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

The page is the one round 8's critic and the builder used (`tools/critic-r9/slim`, a copy of `tools/critic-r8/slim`), built from each tree's own source under `guarded --light` (each bundle carries its tree's hand-off, checked by a string from it). The probes are the round-8 critic's `probe.mjs`, `probe-p.mjs` and `probe-j.mjs` and the builder's `probe-jb.mjs`, unchanged, and two of mine:

- `probe-s.mjs` (`RJ_SITE`): `probe-p.mjs` with three cells of a site's own animations in the dock's persistent seats. Reduce Motion, fourier's shape, a ring at 30 % that jumps to the end in the scroll that folds the dock, the dock opened again n frames in:
  - `css`: an unlayered stylesheet gives the trailing seat's icon a CSS loop (1000 ms, infinite) and the leading seat's icon a CSS animation that runs once (3000 ms). 400 ms after a reopen two frames in, the page sets `animation-play-state: paused` on both. Each one's state 700 and 800 ms after the reopen;
  - `fin`: a 60 ms Web Animation on the trailing seat's icon, begun with the jump, its `finish` events counted; the reopen after it has ended (6 frames in WebKit, 12 in Chromium);
  - `pause`: a 600 ms Web Animation on the trailing seat, begun with the jump, which the page pauses 2 to 21 ms after a reopen two frames in, while the fade runs. Its state at 1.6 s;
- `playstate.mjs`: a plain page with no glass. Four CSS loops: one given `pause()` then `play()`, one its `currentTime`, one its `startTime`, one left alone; then `animation-play-state: paused` on all four.

Summed with `sum9.mjs` (the builder's), `sum.mjs` (the round-6 critic's) and `sitesum9.mjs` (mine). Readings in `readings/critic-r9/`.

**What I ran:**

- **Stack** (`tools/critic-r9/stack.sh`, a copy of the builder's; `readings/critic-r9/stack.txt`), each check `git apply --cached` into a scratch index over `cr9-base`: line for line LANDING's. GM-4b, GM-8, GM-5, the phone-register cure and dock-safari's `landing-11.1.3.patch` reverse-apply; `cure.patch` applies alone and over and under the surfaces lane's `r85`, `r203`, `r68` and `r167` and the sheet lane's `cure.patch` (the same hashes LANDING names), sharing no file; in one order only the sheet lane's patch fails, over the surfaces lane's; dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) shares the hunks LANDING lists, and its release form `0f76cef5b` is an ancestor of the base.
- **Type-check and unit tests** (`tools/critic-r9/units.sh`, each under `guarded --light`): on the cure the src type-check is clean and the test type-check has the base's 2 `FourierField.smoke.test.ts` errors, none in the new file. The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror): the cure 41 files, 386 passed, 1 expected fail, 1 skipped; round 8's row and the base 40 files, 381, 1, 1. The fade test on round 8's row fails 5 of 5 with ROOT's figures (604 for 300, 60 frames for 11, `paused` for `finished`, 16 and 48 for 0).
- **Tokens.** On the base, `regen-spring-tokens.mjs` writes nothing.
- **Semver.** Every custom property the cure names is on the base already; it adds no export. `fade` is on `UseDockExpandedSizeReturn`, which the package does not export, and `[data-copy]` is in the README.
- **Ports.** Atlas's line is still at `c51ee18a6`. Both ports apply on it, alone and together, in a scratch index of the line (no tree written). Unchanged since round 7, whose critic read them on the line.
- **Consumers**, read-only from each `origin/master` (fourier `8fa4188`, keyframes `64535530`, daraksha `2ae018b`, value.js `b447e4304`): what their persistent seats and rims run under Reduce Motion (B1, S2).
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no src comment in the patch carries an internal id.

## The verdict

Round 8's block and its S3 are cured in both engines, as ROOT says (Notes): a page's paused animation stays paused at 300 through a reopen, the fade's copies go at its own length (171 to 174 ms after the jump in Chromium, 240 to 243 in WebKit, against 729 to 807 on round 8), the rim hands off at 0 from two to seven frames in, and a second jump back before the reopen holds the old place at 30 % throughout, on the busy page too.

GM-12 does not hold, on one block (B1). The hand-off holds a page's animation with `pause()` and lets it go with `play()`. For a CSS animation those two calls take it off its `animation-play-state` for the rest of its life, so after one change back a site can no longer pause it from its stylesheet. And a pause the page makes while the fade still runs is undone at the fade's end. Both read in both engines.

GM-5, GM-4b and GM-8 are in the release byte for byte and hold. The ports are as round 7's critic held them.

## Blocking

### B1. GM-12: the hand-off takes a site's animation by `pause()` and `play()`, so its stylesheet can no longer pause a CSS animation, and a pause the page makes during the fade is undone

**What happens.** On a change back, the hand-off (`dockMorphMeasure.ts`, the region loop) calls `pause()` on each animation it takes up and sets its time. `step()` moves it on the fade's clock and calls `play()` on one about to reach its end, and `letGo()` calls `play()` on the rest at the fade's end. Two things follow.

- A script call to `pause()` or `play()` on a CSS animation overrides `animation-play-state` from then on (CSS Animations Level 2). My plain page reads it in both engines: a loop given `pause()` then `play()` keeps running when its play state is set to `paused`; a loop whose `currentTime` or `startTime` is set pauses, as one left alone does (`<engine>-playstate.json`). So after one change back, a site's CSS animation in a persistent seat or a rim no longer answers its own `animation-play-state`, for as long as it lives. A loop is new this round ("An animation that never ends (a loop) is now taken up as any other running one"); a CSS animation that runs once was taken in round 8 too.
- While the fade runs, the animation is already paused by glass, so a `pause()` the page makes then changes nothing, and at the fade's end glass plays it on. ROOT names this from the source ("the fade's tick still steps it and lets it go"); not read there.

**The reading** (`<engine>-site-css.json`, `-site-pause.json`; `tools/critic-r9/sitesum9.mjs`; 2 reads per tree):

| cell | engine | release | round 8 | the cure |
| --- | --- | --- | --- | --- |
| `css`, the loop, paused by the page's stylesheet 400 ms after a reopen two frames in: 700 → 800 ms after the reopen | Chromium | paused, 742 → 742 | paused, 750 → 750 and 760 → 760 | **running, 998 → 1100 and 1000 → 1100** |
| | WebKit | paused, 784 → 784 and 794 → 794 | paused, 780 → 780 and 786 → 786 | **running, 965 → 1065 and 972 → 1070** |
| `css`, the once-through (3000 ms), the same | Chromium | paused, 742 → 742 | held paused by the fade and stepped, 1017 → 1116 and 1025 → 1126, its copies kept to 1.6 s (round 8's block) | **running, 998 → 1100** |
| | WebKit | paused, 784 → 784 | held and stepped, 968 → 1067 and 975 → 1075, copies to 1.6 s | **running, 965 → 1065** |
| `pause`, a 600 ms animation the page pauses 2 to 21 ms after a reopen two frames in: its state at 1.6 s | Chromium | paused at 16.7 and 16.8 | finished at 600 | **finished at 600** (the copies gone at 176 and 181 ms) |
| | WebKit | paused at 99 and 100 | finished at 600 | **finished at 600** (the copies gone at 225 and 226 ms) |

**Why it blocks.** It is round 8's block in another form: the reduced-motion fade overrides a site's own animation (the brief's rule, `a11y-overrides.css`'s promise), playing one the site has paused. Here the override outlasts the fade. The record says the opposite: the README's new sentence ("one the page has paused is left as it is"), LANDING's release-note line ("one the page paused is left as it is"), and SITES ("Your own transitions and animations on a seat keep their clock under Reduce Motion … Anything you'd paused … stays as you left it"). No line names the CSS play state. No consumer reaches it today: daraksha's one play-state loop (the SiteDock stir) runs only with motion allowed and in a face; MotionPage's Play and Throw in `#dock-persistent-end` run a once-through fade with no play-state switch (S2); fourier's, keyframes' and value.js's persistent seats and rims run no CSS animation. As round 8's critic weighed its block: new this round for loops, against the record's own lines, and a small fix in the same hand-off.

**To clear it,** at the root, in the hand-off: take a page's animation by its time, not its play state. Leave it running, and each frame set its `currentTime` to the copy's time plus what the fade's clock has carried (kept by glass, not read back); stop as soon as its `playState` is no longer `running` (the page paused, finished or cancelled it), and at the fade's end; call neither `pause()` nor `play()` on it. In both engines a seek leaves a CSS animation on its play state (`playstate.mjs`), and by the Web Animations specification a finished animation set before its end runs again, so the ended-since case needs no `play()`. That replaces the pause-and-play hold in `step()`, `letGo()` and the region loop rather than adding beside it. Witness `probe-s.mjs` `css` and `pause` in both engines beside round 8's cells (`RJ_PAUSED=1` with `RJ_REFOLD=2`; `RJ_REFOLD=2`, `3` and `7`; the second jumps; the busy page), and have the unit model count `pause()` and `play()` on the page's animations (none).

## Should fix

- **S1. A second jump just after the reopen, as SITES and ROOT put it.** SITES: "the ring there can dip by up to 5 % of the sweep below its value and come back"; ROOT: "dips the old place by up to 0.045 of the sweep … in Chromium's reads". That is read only in Chromium, with the second jump about 15 ms after the reopen. With it one or two frames later (`-rj8-j2after3`, `-j2after4`, `probe-j.mjs` with `RJ_REFOLD=2` and `RJ_JUMP2F=3` and `4`, 3 reads each), the old place, whose value is 30 % before and after, draws:

  | engine | second jump after the reopen | round 8 | the cure | the cure, largest step after the hand-off, share of the jump |
  | --- | --- | --- | --- | --- |
  | Chromium | 14 to 19 ms | 0.289 to 0.309 | 0.287 to 0.312 | 0.001 to 0.024 |
  | | 24 to 25 ms | 0.3 up to 0.356 to 0.365 | 0.3 up to 0.358 to 0.366 | 0.036 to 0.037 |
  | WebKit | 30 to 31 ms | 0.3 down to 0.207 to 0.269 | 0.3 down to 0.209 to 0.253 | 0.036 to 0.064 |
  | | 34 to 38 ms | 0.3 up to 0.333 to 0.413 | 0.3 up to 0.325 to 0.373 | 0.012 to 0.044 |

  No frame carries a third, and the cure is no worse than round 8. But the ring there moves up to about 9 % of the sweep below its value in WebKit and 7 % above it, either way. Correct the figure and the direction in SITES and ROOT.
- **S2. SITES to daraksha.** "Your veil's 233 ms fade on the persistent seats is the one thing of yours I found that the exception above could reach". MotionPage teleports Play and Throw into SiteDock's `#dock-persistent-end` (`src/pages/MotionPage.vue`): under Reduce Motion each face that comes in runs `kf-fade`, a 144 ms CSS animation, and the fill under Play fades on a 144 ms transition. Both are in the region the hand-off reaches. SiteDock lingers about 6 s before it folds, so a change back within 140 ms is unlikely there, but the line should name them.

## Notes

- **Round 8's block, cured** (`<engine>-rj8-site.json`, the round-8 critic's `probe-p.mjs` with `RJ_PAUSED=1` and `RJ_REFOLD=2`, 2 reads each; times from the jump):

  | engine | tree | the paused one | the 600 ms one's `finished` | the fade's copies last seen |
  | --- | --- | --- | --- | --- |
  | Chromium | round 8 | finished at 1000 | 730, 749 ms | 729, 748 ms |
  | | the cure | paused at 300 | 647, 647 ms | 174, 171 ms |
  | WebKit | round 8 | finished at 1000 | 807, 798 ms | 803, 792 ms |
  | | the cure | paused at 300 | 688, 694 ms | 240, 243 ms |

- **The rim's hand-off** (`-rj8-refold2.json`, `-refold7.json`; `sum9.mjs`; per painted frame at the open box, a share of the 0.7 jump): Chromium, two frames in, 0 at 0.947 to 0.958, then at most 0.08 to 0.091; seven frames in, 0 at 0.65 to 0.662 (round 8 0 at 0.604 to 0.661), then 0.08. WebKit, two frames in, 0 at 0.79, then 0.161 to 0.167; seven frames in (128 and 129 ms after the jump, at the end of the rim's 120 ms glide), 0 at 0.198, then 0.158 to 0.169 (round 8 0 at 0.227 to 0.25).
- **Round 8's S3, cured** (`-rj8-jump2f.json`, `-rj8-busy.json`): a second jump back to 30 % two frames after the fold, a reopen four frames in: the hand-off 0, every step after 0, the old place at 0.3 throughout, in both engines. The busy page (40 ms of script a frame, the second jump one frame after the fold, a reopen four frames in, 234 to 243 ms after the jump in WebKit): round 8 hands off at 0.503 to 0.58 of the jump and draws the old place down to −0.4; the cure 0, 0, and 0.3 throughout, in both engines.
- **The finish event, read** (`-site-fin.json`, `chromium-site-fin12.json`): a 60 ms animation that ended before the reopen (the reopen 106 to 134 ms after the jump in Chromium, 110 to 139 ms in WebKit) fires `finish` once on the release and twice on round 8 and the cure, in both engines. ROOT and SITES name it; SITES' "the finished case I've only checked in a unit test" can cite this.
- **What the change could reach** (`-fold-refold.json`, `-fold-kfade.json`; `sum.mjs`; 2 reads each, the cure): the fold, largest step per place 0.15 to 0.21 in Chromium and 0.21 in WebKit, the overlap at 1, the first frame the seat 0 at its new place and 1 at its old and the glass 0 new and 1 old; a reopen two frames in, per place 0.21 in both, the seat's place lowest 0.79, the overlap at 1; keyframes' shape, open and close, 0.068 to 0.079 in Chromium and 0.138 to 0.14 in WebKit, the overlap at 1, the box's width in one frame with the copies carrying it.
- **Parsimony.** GM-12 is +903 −30: 531 lines in `dockMorphMeasure.ts`, 286 in the new test. This round changes 60 lines of `dockMorphMeasure.ts` against round 8. B1's cure should swap the hold, not add one.
- **Not re-read by me this round:** the rail, the chevron, GM-8's trigger and GM-5's cells. GM-5, GM-8 and GM-4b are in the base, and round 9 changes none of the rail's, the chevron's or the trigger's code.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is not ready on its own until B1 is cured and `probe-s.mjs` `css` and `pause` read in both engines beside round 8's cells;
  - `cure.patch` is GM-12.

### Deviations

- My Chromium `playstate.mjs` run (a plain page, one browser, about 3 s, under `guarded`) ran while my chain's Chromium run was going, between 07:45 and 07:48, so two browser runs of this seat overlapped for those seconds.

### Trees

`trees/cr9-base` (29 MB), `trees/cr9-cure` (29 MB) and `trees/cr9-r8` (28 MB) hold archives of the release, with GM-12 or round 8's row or neither, and my witness builds, nothing of any branch; their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal (once by variable, once by literal path), and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r9/` and my readings in `readings/critic-r9/`.

## Round 10

Written 2026-12-04 08:39 to 09:15 by an adversarial critic seat (claude-opus-5-5). It judges round 10's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch` (GM-12), the three landed rows and the two ports against the brief, round 9's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `908a3d985`, read with `git log` in `~/Programming/.glass-release-1120` at 08:39 and again at 09:03: unchanged. The builder cut on `49cc730ea` and read its browser cells there. The eight commits between touch none of GM-12's nine files, and the patch's CSS and orchestration hunks (`run.css`, `layers.css`, `GlassDock.vue`, `useDockMorph.ts`) are byte for byte round 5's. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r10/tree.sh`):

- `trees/cr10-base`: `908a3d985`;
- `trees/cr10-cure`: the same with `cure.patch` committed;
- `trees/cr10-r9`: the same with round 9's `rows/GM-12.patch` (`68aabc97…`) committed.

Patch hashes, as LANDING names them: `cure.patch` and `rows/GM-12.patch` `e13f30fb…` (+944 −30, 9 files), and unchanged `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…`. Against round 9 the change is 17 lines of the hand-off in `dockMorphMeasure.ts`, a README sentence and the fade's test.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`. One Chromium trial of my new cell (08:43, `readings/critic-r10/try/`), then `tools/critic-r10/chain.sh`: Chromium 08:44 to 08:49, WebKit 08:49 to 08:55 (the lock admitted it at once); then `chain2.sh`: Chromium 08:55 to 08:56, WebKit 08:56 to 08:59. The guard refused or stopped no run, and no two of my browser runs overlapped. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

The page is the builder's (`tools/r10/slim`), built from each tree's own source under `guarded --light` with its Vite cache inside the tree; each bundle carries its tree's hand-off, checked by a string from it. The probes are the builder's painted probes (`tools/r10/painted/probe-s.mjs`, `probe-p.mjs`, `probe.mjs`, `probe-j.mjs`) and `tools/r10/probe.mjs`, unchanged, and one of mine:

- `probe-x.mjs`: the builder's painted `probe-s.mjs` with three more modes. A Web Animation on the trailing persistent seat (translate 0 to 6 px, `fill: both`); a ring at 30 % jumps to the end in the scroll that folds the dock; the dock is opened again two frames in; two frames after that, while the fade runs, the page:
  - `rev`: calls `reverse()` on its animation;
  - `seek`: sets its `currentTime` to 0;
  - `restart`: calls `cancel()` then `play()`, the common restart.

  Each painted frame reads the animation's play state, time and rate. With `RJ_DUR=3000 RJ_LEAD=800` (the `-lead` cells) the animation is 3000 ms long and has run 800 ms before the jump; without them it is 600 ms long, begun with the jump.

Summed with `sumx.mjs` (mine) and the builder's `sitesum10.mjs`, `sum9.mjs` and `sum.mjs`. Every figure below is in `readings/critic-r10/sums.txt` (`tools/critic-r10/sums.sh`).

**What I ran:**

- **Stack** (`tools/critic-r10/stack.sh`, the builder's over `cr10-base`; `readings/critic-r10/stack.txt`), each check `git apply --cached` into a scratch index:
  - GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of its commit outside docs/ (`2f2050b53`, `64ba4a8df`, `49cc730ea`); so do the phone-register cure and dock-safari's `landing-11.1.3.patch`;
  - `cure.patch` (= `rows/GM-12.patch`) applies alone, and over and under the surfaces lane's `r85`, `r203`, `r68` and `r167` and the sheet lane's `cure.patch`, sharing no file with any. The sheet lane's patch is now `bad1cb25…` (LANDING's table names `48d8f424…`, its `stack-head.txt` the new one); it stacks either way;
  - the slider lane's `149-touch-intent.1120.patch` is in the release in an amended form and applies neither way, as LANDING says;
  - in one order only the sheet lane's patch fails, over the surfaces lane's, as LANDING says;
  - `cure.patch`, `rows/GM-12.patch` and `cr10-cure`'s src and tests give one tree (`b2d0e848…`);
  - dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) shares the hunks LANDING lists; its release form `0f76cef5b` is an ancestor of `908a3d985`.
- **Type-checks and units** (`tools/critic-r10/units.sh`, each under `guarded --light`):
  - the src type-check on the cure is clean, and the test type-check has the base's 2 `FourierField.smoke.test.ts` errors;
  - the lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror): the cure 41 files, 387 passed, 1 expected fail, 1 skipped; round 9's row 41, 386, 1, 1; the base 40, 381, 1, 1;
  - the cure's fade test over round 9's source fails 3 of 6, as ROOT says (`bite-r9.txt`).
- **Whole suite** (`tools/suites.sh` under `guarded`, two workers, 08:59 to 09:02; `readings/suites/critic-r10-*`, `readings/critic-r10/suite-diff.txt`): the base 2841 tests, 39 failed, 42 failing names; the cure 2847, 39, the same 42. The 6 more are the fade's.
- **Semver.** The cure names no custom property the base lacks and adds no export. `fade` is on `UseDockExpandedSizeReturn`, which the package does not export; `[data-copy]` is in the README.
- **Ports.** Atlas's line is still at `c51ee18a6`. Both ports apply on it, alone and in turn, in a scratch index (no tree written). Unchanged since round 7, whose critic read them on the line.
- **Consumers**, read-only from each `origin/master` (fourier `8fa4188`, keyframes `64535530`, daraksha `2ae018b`, value.js `b447e4304`, atlas `bbcbd503`, gaggle `648b2b05`, Home Assistant `a820751bb`): where a page seeks, restarts or reverses an animation of its own (B1). daraksha's veil reverses its film (`src/veil/index.ts`) and keyframes' channel controls reverse a keyframes.js animation (`usePlaybackToggle.ts`); neither is a Web Animation in a dock region. I found none that is.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id.

## The verdict

Round 9's block is cured in both engines, as ROOT says: after a change back a site's CSS animation in a seat pauses from the page's stylesheet, inside the fade and after it, and a Web Animation the page pauses while the fade runs stays where the page paused it (Notes). The rim's hand-off, the second jumps, the fold, keyframes' shape, dark and the chevron read as round 9 did.

GM-12 does not hold, on one block (B1), new this round. The hand-off now keeps its own clock for each animation it takes and writes it each frame, so a page's own seek, restart or `reverse()` of that animation while the fade runs is written over: the page's restart shows for one frame and the next frame cuts the animation forward by the 810 to 830 ms it had already run, and it never restarts; a reverse runs on forward for 133 ms first. Round 9 and the release leave all three as the page set them. Both engines.

GM-5, GM-4b and GM-8 are in the release byte for byte and hold. The ports are as round 7's critic held them.

## Blocking

### B1. GM-12: a page's seek, restart or reverse of a taken animation during the fade is written over, and a seek or restart is lost for good

**What happens.** On a change back the hand-off keeps, beside each animation it takes, the time the fade's clock has carried it to (`handed: Array<[animation, at]>`). Each frame, `step()` adds the fade's step to that kept time and, while the animation's `playState` is `running` and the time is short of its end, sets `currentTime` to it. It never reads the animation back. A page's seek (`currentTime = 0`), its restart (`cancel()` then `play()` in one task) and its `reverse()` all leave the animation `running`, so the next frame puts it back on the fade's clock, and when the fade ends it runs on from there. Round 9 read the time back each frame (`currentTime + by`) and stepped only what it had paused, so a seek moved on from where the page put it and a restart or a reverse (each one running, not paused) was left alone. ROOT names the seek from the source ("the next frame sets it back to the fade's"). It does not say the seek is lost after the fade, and it does not name a restart or a reverse. SITES and LANDING name none of them.

**The reading** (`probe-x.mjs`, the `-lead` cells: a 3000 ms animation that has run 800 ms before the jump; the page writes 3 to 22 ms after a reopen two frames into the fold, while the fade runs; painted read, 2 reads per tree; `readings/critic-r10/<engine>-x-*-lead.json`):

| cell | engine | the release | round 9 | the cure |
| --- | --- | --- | --- | --- |
| `seek`: the animation's time in the frame of the write → the next frame; 150 ms after the write; at 1.6 s | Chromium | 0 → 9 and 8; 151 and 150; 1551 and 1558 | 0 → 8 and 8; 150 and 150; 1551 and 1541 | **0 → 827 and 826; 977 and 976; 2368 and 2376** |
| | WebKit | 0 → 19 and 17; 150; 1467 and 1502 | 0 → 19 and 18; 168; 1486 and 1499 | **0 → 821 and 811; 956 and 947; 2304 and 2293** |
| `restart`: the same | Chromium | 0 → 0; 141 and 142; 1550 and 1558 | 0 → 0; 150 and 152; 1550 and 1552 | **0 → 825 and 825; 967 and 967; 2366 and 2367** |
| | WebKit | 0 → 17 and 19; 150; 1466 and 1484 | 0 → 17 and 15; 168 and 151; 1500 and 1499 | **0 → 828 and 812; 978 and 962; 2326 and 2295** |
| `rev`: frames that still move forward after `reverse()`, and how far past the point of the reverse | Chromium | 0 | 0 | **16 frames, 133 and 132 ms** |
| | WebKit | 0 | 0 | **8 frames, 133 ms** |

In each of the 8 cure reads of `seek` and `restart`, the frame the page writes in draws its 0, and the next frame draws the animation 811 to 828 ms on (the traces in `sums.txt`). So glass cuts a site's own animation forward by most of a second in one frame, and the restart the page asked for never happens: at 1.6 s the animation stands about 800 ms further on than the page put it. A reverse is held off for the fade's length and runs on 133 ms of the animation's own time first. The 600 ms cells (begun with the jump, so the copy held only 4 to 17 ms of it) show the same at that size: `seek` and `restart` read 17 to 25 ms in Chromium and 22 to 24 ms in WebKit the frame after the page wrote 0, and `rev` in Chromium 16 frames forward, 133 ms past. In WebKit that reverse reached 0 in one frame and ended, so it read clean.

The unit model reads the same: a seek and a `cancel()` with `play()` two frames after the change back, then 20 frames, read 1136 on the cure where the page's restart gives 320 (`readings/critic-r10/page-writes.test.ts`, `page-writes-cr10-cure.txt`).

**Why it blocks.** It is round 9's block in its last form: the reduced-motion fade overrides a site's own animation (the brief's rule, `a11y-overrides.css`'s promise), here a write the page makes while the fade runs, and the override outlasts the fade. Round 9's B1 counted "a pause the page makes during the fade is undone" in the same class; this round cured the pause and opened the seek, the restart and the reverse, which round 9 left alone. In both engines the restart is drawn as a cut, against the owner's law that nothing changes instantly. SITES tells the sites "Your own transitions and animations on a seat keep their clock under Reduce Motion", with the one exception that a seat takes up what its copy showed; the release note says the fade "never pauses or plays one". No consumer reaches it today (above): it needs a page that writes its own Web Animation in a persistent seat or a rim within 140 ms of a change back that itself came within 140 ms of a change. As round 8's and round 9's critics weighed theirs: new this round, against the record's lines, and a small fix in the same hand-off.

**To clear it,** in the same filter, with no new mechanism: keep beside each taken animation the start time the fade last gave it (`[animation, at, start]`, `start` read back as `animation.startTime` after each write), and drop it, as a paused, finished or cancelled one is dropped now, as soon as its `startTime` or its `playbackRate` is not what the fade left. A seek or a restart changes the start time (a restart leaves it unresolved until its play task runs), and a reverse or a rate change the rate. Then every script write a page can make to a taken animation (pause, play, finish, cancel, a seek, a reverse, a rate) takes it out of the hand-off. The fade's own write is the only one that resets `start`. Witness `probe-x.mjs`'s `-lead` cells (`rev`, `seek`, `restart`) in both engines beside round 9's and this round's cells (`site-css`, `site-css30`, `site-pause`, `site-fin`, `RJ_PAUSED=1`, `RJ_REFOLD=2` and `3`, `j2after3`), and add the seek and the restart to the unit model. That model's `cancel()` keeps a paused hold, so a `play()` after it resumes there where the engines start from 0 (my restart case fails on round 9's row in the model, where both engines restart it): its `cancel()` should clear the hold.

## Should fix

- **S1. The residual list.** ROOT's "if the page sets the time of a taken animation itself during the fade, the next frame sets it back to the fade's" understates it (B1): the page's time is drawn for one frame, then cut back, and the seek is lost for good. It goes with B1's cure; if any write is left to the hand-off, name it in SITES and the release note too.
- **S2. The compositor, unread by both seats.** ROOT names that a taken opacity or transform animation runs on the page's clock between the fade's frames, so where the engine runs it off the main thread a late frame can draw it ahead and the next frame set it back. Neither the builder nor I read a compositor frame; the probes read the page's style. A back step is bounded by what a frame runs over 1/30 s (up to 33 ms of the animation's time in Chromium and 55 ms in WebKit in the builder's busy reopen), so it is a residual, not a block, but the claim that a seat takes up its animation with no step rests on main-thread reads only.
- **S3. LANDING's other-lane hash.** The sheet lane's `cure.patch` in the table is `48d8f424…`; the file is now `bad1cb25…` (the builder's own `stack-head.txt` reads it), and it still stacks with GM-12 either way.

## Notes

- **Round 9's block, cured** (the builder's painted `probe-s.mjs`, `probe-p.mjs`; 2 reads per tree; ms after the reopen unless named):

  | cell | engine | the release | round 9 | the cure |
  | --- | --- | --- | --- | --- |
  | `css`, paused by the stylesheet 400 ms after the reopen: 700 → 800 ms | Chromium | paused, 741.7 and 742.4 | running, 999.9 → 1100 and 991.6 → 1090.7 | paused, 716.8 and 717.3 |
  | | WebKit | paused, 783 and 800 | running, 967 → 1069 and 972 → 1072 | paused, 687 and 684 |
  | `css30`, paused 30 to 33 ms after the reopen, inside the fade | Chromium | paused, 375.1 and 357.3 | running, 1000.4 → 1100.4 and 1000.1 → 1100.1 | paused, 341.8 and 350.2 |
  | | WebKit | paused, 419 and 416 | running, 984 → 1084 and 967 → 1070 | paused, 320 and 308 |
  | `pause`, the page pauses a 600 ms one 3 to 20 ms after the reopen; at 1.6 s | Chromium | paused at 16.9 and 16.7 | finished at 600 | paused at 8.5 and 8.2 |
  | | WebKit | paused at 100 | finished at 600 | paused at 9 and 6 |
  | `fin`, a 60 ms one ended before the reopen: `finish` events | both | 1 | 2 | 2 |
  | `RJ_PAUSED=1`: the paused one; the 600 ms one's `finished`, from the jump | Chromium | – | paused at 300; 635.4 and 635.9 | paused at 300; 634.5 and 623.4 |
  | | WebKit | – | paused at 300; 692 and 696 | paused at 300; 695 and 698 |

- **The rim's hand-off** (painted, `sum9.mjs`, 3 reads, the site cell 2): Chromium, a reopen two frames in, 0 at 0.956 on the cure, then at most 0.079 to 0.08 of the jump a frame (0.079 to 0.112 with the site's animations, against round 9's 0.079 to 0.081); three frames in, 0, then 0.079 to 0.08. WebKit, two frames in, 0 at 0.79, then 0.161 to 0.179 (0.161 to 0.18 in the site cell); three frames in, 0 at 0.714 to 0.722, then 0.16 to 0.175. The release in WebKit draws the rim back 0.471 to 0.49 of the jump in one frame at full strength. A second jump one frame after a reopen two frames in (`j2after3`): the old place from 0.3 up to 0.355 to 0.362 in Chromium and 0.347 to 0.393 in WebKit, no frame over 0.064 of the jump; ROOT's and SITES' "up to about 12 % … and 20 %" holds.
- **What the change could reach, read again** (`sum.mjs`, 2 reads each): the fold, per place at most 0.149 to 0.151 in Chromium and 0.21 in WebKit, light and dark, the first frame the seat 0 at its new place and 1 at its old and the glass 0 new and 1 old, the overlap at 1 throughout; a reopen two frames in, 0.15 and 0.21, the seat's place lowest 0.85 and 0.79; keyframes' shape, open and close, 0.068 to 0.081 in Chromium and 0.138 to 0.155 in WebKit, light and dark, the overlap at 1. The release's fold jumps the seat 139 px.
- **The chevron** (Reduce Motion, open / close, largest one-frame share): Chromium, the cure 0.185 / 0.19 unmarked and 0.184 / 0.185 marked over 14 frames, the release 0.185 / 0.17 unmarked and a cut marked; WebKit, the cure 0.323 / 0.33 and 0.314 / 0.346 over 7 to 8 frames, the release 0.34 / 0.376 unmarked and a cut marked. SITES' "about a third … in WebKit" holds.
- **Parsimony.** GM-12 is +944 −30: 531 lines in `dockMorphMeasure.ts` and 326 in the test. This round's change swapped the hold, as asked, in 17 lines. B1's cure is one more field and one more test in the same filter.
- **Not read by me this round:** GM-5's cells, GM-8's trigger, the rail, the focus hand-off and daraksha's veil and name seat. GM-5, GM-8 and GM-4b are in the base unchanged, and GM-12's CSS and orchestration hunks are round 5's, which rounds 5 and 6 read in both engines.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is not ready on its own until B1 is cured and `probe-x.mjs`'s `-lead` cells are read in both engines beside this round's;
  - `cure.patch` is GM-12.

### Trees

`trees/cr10-base`, `trees/cr10-cure` and `trees/cr10-r9` (29 MB each) hold archives of the release with round 10's GM-12, round 9's or neither, and my witness builds, nothing of any branch; their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal, once by variable and once by literal path, and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r10/` and my readings in `readings/critic-r10/`.

## Round 11

Written 2026-12-04 10:00 to 10:27 by an adversarial critic seat (claude-opus-5-5). It judges round 11's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch` (GM-12), the three landed rows and the two ports against the brief, the orchestrator's ruling on the hand-off's scope (09:10), round 10's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `908a3d985`, read with `git log` in `~/Programming/.glass-release-1120` at 10:00, 10:22 and 10:25. At 10:22 the branch had moved to `a3a53575b` (the next paragraph), and it was there at 10:25. Every browser read below ran on `908a3d985`. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r11/tree.sh`):

- `trees/cr11-base`: `908a3d985`;
- `trees/cr11-cure`: the same with `cure.patch` committed;
- `trees/cr11-r10`: the same with round 10's `rows/GM-12.patch` (`e13f30fb…`) committed;
- `trees/cr11-head`: `a3a53575b` with `cure.patch` (below);
- `trees/cr11-alt`: `cr11-cure` with a 7-line change of mine (S1 below; `readings/critic-r11/alt-running-copy.diff`), to read an alternative. It is not a proposed patch of this lane's, only a reading.

**The head moved during the round.** At 10:22 nine commits landed on `release/11.2.0`, `0db4bdf0d` to `a3a53575b`: the dialog's shadow-root modal and corner, five sheet fixes, a Card README and the dark shadow token (`--shadow-color`'s `black` in `dark-arm.css` written `oklch(0 0 0)`, the same colour). None touches a file of GM-12's. On an archive of `a3a53575b` (`trees/cr11-head`), `cure.patch` applies, the src type-check is clean, and the lane's test files pass (41 files, 387 passed, 1 expected fail, 1 skipped; `readings/critic-r11/cr11-head-units.txt`). I did not read the browser cells again there.

Patch hashes, as LANDING names them: `cure.patch` and `rows/GM-12.patch` `4fea6c25…` (+1006 −34, 11 files), and unchanged `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…`. Between `cr11-r10` and `cr11-cure` the change is what LANDING counts: `dockMorphMeasure.ts` +22 −19 (line for line `readings/r11/r11-change.diff`), the rim +8 −4, `ownAnimation.ts` +18, the README +5 −4, the fade's test +100 −68.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; no two of my browser runs overlapped (`tools/critic-r11/chain.sh`, then `chain-alt.sh`; `readings/critic-r11/chain.log`). Chromium 10:07 to 10:11, WebKit 10:11 to 10:18 (its `hold` part waited on the machine's WebKit lock behind two other lanes' runs from 10:13 to 10:15, and its `rest` part briefly at 10:16); then the alternative's cells, Chromium 10:19 to 10:20 and WebKit 10:20 to 10:22. The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

The page is the builder's (`tools/r10/slim`), built from each tree's own source under `guarded --light` (`tools/critic-r11/build-all.sh`, `readings/critic-r11/build.log`). The cure's bundle has the `ownAnimation-*.js` chunk, imported by the rim's chunk and the dock's, and `getAnimations({subtree:!0}).filter(` in the region loop; round 10's and the release's have neither. The probes are the round-10 critic's `probe-x.mjs`, the builder's `probe-xh.mjs` and round 10's painted probes, unchanged, and one of mine, `tools/critic-r11/probe-xb.mjs`: `probe-xh.mjs` with `RJ_BUSY=ms`, which burns ms of script in every animation frame for 600 ms from the fold (as round 10's `probe-jb.mjs` does), so the fade's frames come slower than 30 a second. Every read below is the painted read. Every figure is in `readings/critic-r11/sums.txt` and `sums-alt.txt` (`tools/critic-r11/sums.sh`, `sums-alt.sh`).

**What I ran:**

- **Stack** (`tools/critic-r11/stack.sh` and `sheet.sh`, the builder's over `cr11-base`; `readings/critic-r11/stack.txt`, `sheet.txt`), each check `git apply --cached` into a scratch index: line for line LANDING's.
  - GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of its commit outside docs/; so do the phone-register cure and dock-safari's `landing-11.1.3.patch`;
  - `cure.patch` (= `rows/GM-12.patch`) applies alone and over and under the surfaces lane's `r85`, `r203`, `r68` and `r167`, sharing no file; with the sheet lane's `cure.patch` (`45924a80…`), which is cut over `r203`, it applies before both, between them and after both;
  - `cure.patch`, `rows/GM-12.patch` and `cr11-cure`'s src and tests give one tree (`8a63e981…`);
  - dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) shares the hunks LANDING lists, and its release form `0f76cef5b` is an ancestor of `908a3d985`.
- **Type-checks and units** (`tools/critic-r11/units.sh`, each under `guarded --light`):
  - the src type-check on the cure is clean. The test type-check is clean too on my tree, where the builder's and round 10's critic's had the release's 2 `FourierField.smoke.test.ts` errors: those are the test's self-import `@mkbabb/glass-ui/fourier-math`, which resolves once `dist/` is built, as it is in my cure tree (below). They belong to an unbuilt checkout, not to the cure;
  - the lane's test files: the cure 41 files, 388 passed, 1 expected fail; round 10's row 41, 387, 1, 1 skipped; the release 40, 381, 1, 1 skipped. The skip on the other two trees is `dock-trigger-subpath.test.ts`'s `skipIf(!existsSync(dist/dock.js))`, which ran and passed over my cure tree's `dist/`;
  - the cure's fade test over round 10's source (the cure's `ownAnimation.ts` copied in for the read, then removed) fails 2 of 6 with ROOT's figures (160 for 208, 1136 for 320) and passes the four glide cases (`bite-r10.txt`).
- **The package's own build** (`tools/critic-r11/libbuild.sh`: `vite build` in `cr11-cure` under `guarded`, 10:05 to 10:07, `readings/critic-r11/libbuild-cure.log`). The mark works only if the rim and the dock share one `WeakSet`, and a site may import them from two subpaths: fourier's AppDock takes `GlassDock` from `@mkbabb/glass-ui/dock` and `ScrollProgressRim` from `@mkbabb/glass-ui/scroll-progress-rim`. The witness page is an app build from source, so it cannot show this. In `dist/` there is one chunk, `ownAnimation-BgLR5tO-.js`, with one `WeakSet`. `dist/scroll-progress-rim.js` imports the mark from it and `dist/dock.js` the test, and the root `glass-ui.js` re-exports both components from those two files. So every import path meets on one set. `ownAnimation.d.ts` is emitted at `dist/composables/motion/core/`, but no `exports` or `typesVersions` entry reaches it, and the `/motion-core` barrel does not re-export it (nor `asElement.ts` and `motionTempo.ts` beside it). No new public name.
- **Semver.** The cure names no custom property the base lacks and adds no export; `fade` is on `UseDockExpandedSizeReturn`, which the package does not export; `[data-copy]` is in the README.
- **Ports.** Atlas's line is still at `c51ee18a6`: `u/sp-integ-glass-o29` and the worktree's checked-out `u/sp-integ-glass-carousel` both point there. Both ports are byte-identical to round 7's, and apply on the line alone and in either order in a scratch index (`readings/critic-r11/o29-apply.txt`). Round 7's critic read them on an archive of the line; I did not run the line's suites again.
- **Consumers**, read-only from each `origin/master`, at the heads round 10's critic read (fourier `8fa4188`, keyframes `64535530`, daraksha `2ae018b`, value.js `b447e4304`, atlas `bbcbd503`, gaggle `648b2b05`, Home Assistant `a820751bb`):
  - no site reads `[data-copy]`;
  - value.js's `useDockArrival.ts` reads the dock's animations only with motion allowed (under Reduce Motion it reveals the dock at mount);
  - daraksha's `HeadDock.vue` styles the two panes (`.dock-layer--full`, `--summary`) with no transition;
  - fourier imports the dock and the rim from the two subpaths above.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment and no line of SITES carries an internal id. G-HF-CAR-1: no carousel or deck file changed between `d515ec44b` and `908a3d985` (`git log` over those paths is empty), so the reading stands, as ROOT says.

## The verdict

Round 10's block is cured in both engines, and the ruling is built as it reads. The hand-off takes up only the rim's glide, which glass marks where it starts it. A page's seek, restart and reverse during the fade stand as the page made them, as on the release. A CSS animation paused from the page's stylesheet stops at the release's time. A page's pause holds where the page paused it. The rim keeps round 8's hand-off: a step of 0, then at most 0.08 of the jump a frame in Chromium and 0.185 in WebKit. The fold in dark holds the overlap at 1 in both engines. The package's own build puts the mark in one shared chunk, so the two subpaths a site imports meet on one set.

GM-12 holds. Nothing blocks. It is ready to land on its own on `908a3d985`, and on `a3a53575b`, where it applies and the lane's tests pass.

Three items should be fixed, none in the patch's behaviour as ruled:

- S1 offers a 7-line change that removes the residual the ruling accepted. The fade's copy runs a page's running animation on the page's clock instead of holding it at the fold. I read it in both engines: the hand-off then moves a page's animation by one frame's time and no more, and the rim and the site cells read as on the cure. It is the orchestrator's to rule on.
- S2: the residual's bound on a slow page.
- S3: LANDING's line on the capsule slot's references.

GM-5, GM-4b and GM-8 are in the release byte for byte and hold. The ports are as round 7's critic held them.

## Should fix

- **S1. The ruling's residual has a root cure inside the ruling (for the orchestrator).**
  - *What the ruling leaves.* When a region moves, the fade clones it for the old place and holds every animation in the clone at the time it had in the frame of the change (`held.pause(); held.currentTime = time`). On a change back the real region returns to that place and shows the page's animation where the page's clock has it. So the animation jumps by what it ran since the change, in one frame (ROOT, SITES).
  - *The ruling.* It allows this ("The copy may still show a site's animation held at the fold, because it is a clone"). The hold is needed for the rim's glide, so the copy at the old place draws what the ring drew and no jump is drawn whole there (rounds 6 to 8). Nothing the record names needs it for a page's own animation.
  - *The alternative.* For an animation glass does not own that is running, the clone takes the original's start time (and its rate, where that is not 1) and runs on: `if (!holds.has(animation) && animation.playState === "running" && animation.startTime !== null) { …; held.startTime = animation.startTime; continue; }` before the hold (`readings/critic-r11/alt-running-copy.diff`, 7 lines with the comment). The page's animation is still never written to. Only the clone, which glass made, is set. Glass's own glide is held as now.
  - *The reading* (`engine-alt.sh`; the same probes, the cure and `cr11-alt` side by side; the step from the copy at the open place in the last frame before the reopen to the seat in the reopen's frame, in ms of the animation's time, against one frame's time there):

    | cell | engine | the cure | the alternative | one frame there |
    | --- | --- | --- | --- | --- |
    | 3000 ms, run 800 ms before the jump, a reopen two frames in | Chromium | 16.7 and 16.7 | 16.6 and 16.8 | about 16.7 |
    | | WebKit | 45 and 68 | 44 and 51 | the reopen's frame comes 34 to 41 ms after the one before |
    | the same, a reopen late in the fade (12 frames in in Chromium, 6 in WebKit) | Chromium | 116.6 and 124.6 | **16.7 and 8.4** | 8 to 17 |
    | | WebKit | 116 and 115 | **17 and 16** | 10 to 17 |
    | the same on a busy page (40 ms of script a frame), a reopen four frames in | Chromium | 141.6 and 141.5 | **41.8 and 41.2** | about 42 |
    | | WebKit | 180 and 188 | **44 and 44** | about 44 to 50 |

    With the alternative, the copy at the open place keeps the page's time while the dock is folded (in Chromium's late cell it reads 800 at the fold and 883.6 to 891.7 in the frame before the reopen). So the step at the hand-off is the frame's own advance, as on every other frame. The rim's hand-off reads as on the cure (Chromium 0 at 0.901 to 0.956, then at most 0.08; WebKit 0 at 0.79, then at most 0.16 to 0.161 on both trees). The site's CSS loop and once-through, paused from the stylesheet 400 ms after the reopen, stop at the release's time on both trees (Chromium 733.2 and 750.1 on the alternative, 750 and 750.1 on the cure; WebKit 783 and 784 on the alternative, 785 and 801 on the cure, against the release's 784). The fade's unit test passes on it (37 dock files, 330 passed, `cr11-alt-dock-units.txt`). In the model the clone's rate is a read-only getter, so the change sets the rate only where it is not 1.
  - *What it changes.* At the old place a page's own animation keeps moving in the fading copy instead of freezing there. A page's later write to its animation (a pause, a seek) is not mirrored in the copy, which is gone 140 ms later.
  - *Why it matters.* The owner's law is that nothing changes instantly. Under the ruling, a site's short fade in a persistent seat, such as daraksha's 144 ms `kf-fade` under Reduce Motion, can be drawn most of the way in one frame on a quick reopen (SITES names this). The alternative removes that step at its cause, with no write to the page's animation. If the orchestrator takes it, SITES' and ROOT's residual paragraphs, the README sentence ("so at the change back one moves from what the copy held to where that clock has it") and LANDING's release-note line go with it.
- **S2. The residual's bound on a slow page.** The ruling expected the step to be "at most the fade's 140 ms". SITES gives "no more than about the fade's 140 ms while the page draws 30 frames a second or more". ROOT gives "where frames come slower the fade runs longer on the page's clock, and the step with it", with no figure. On a page drawing about 24 frames a second (`probe-xb.mjs`, 40 ms of script a frame from the fold), the step at the hand-off is:

  | the reopen | Chromium | WebKit |
  | --- | --- | --- |
  | two frames in | 50 and 50 ms | 102 and 103 ms |
  | four frames in | 141.6 and 133.3 ms; 141.6 and 141.5 in the S1 run | **193 and 172 ms; 180 and 188 in the S1 run** |

  (`x-hold-busy`, `x-hold-busy4`; the animation is 3000 ms long, so 0.39 px at most of its 6 px. `sumh.mjs` prints px for a 600 ms animation for these two files, so read px as 6 × ms / 3000.) The record's lines are conditioned correctly. With S1 none of this applies. Without it, the slow page's figure should be named beside the condition in ROOT and SITES, as the ruling asked for "a reading".
- **S3. LANDING on the capsule slot.** LANDING says the capsule design's references to the row's lines "hold, shifted by the one import line in `dockMorphMeasure.ts`'s first hunk". The design (`capsule-slot/DESIGN.md`, "GM-12" table) cites round 10's patch lines 169 to 197 and 348 to 360. In this round's patch those are 171 to 199 (2 on: the new import, and the README sentence one line longer) and 351 to 363 (3 on: the frame tick's note is now two lines). A reader rebasing the slot by LANDING's sentence lands a line short. Name the shift as 2 and 3, or cite source lines.

## Notes

- **Round 10's block, cured** (`probe-x.mjs`, `-lead`: a 3000 ms animation run 800 ms before the jump, the page writing two frames after a reopen two frames into the fold; 2 reads per tree):

  | cell | engine | the release | round 10 | the cure |
  | --- | --- | --- | --- | --- |
  | `seek`: the next painted frame; 150 ms after the write; at 1.6 s | Chromium | 0 and 0; 150 and 150; 1549.1 and 1558.3 | 816.7 and 825.5; 966.7 and 975.8; 2358.4 and 2367.4 | 7.9 and 8.3; 157.8 and 158.3 (at 154 ms); 1549.9 and 1545.7 |
  | | WebKit | 0 and 0; 150 and 150; 1483 and 1483 | 833 and 0; 983 and 950; 2300 and 2299 | 0 and 0; 166 and 166 (at 164 ms); 1483 and 1483 |
  | `restart` (`cancel()`, `play()`): the same | Chromium | 0 and 0; 141.7 and 141.7; 1558.3 and 1533.4 | 824.3 and 816.5; 965.9 and 958.3; 2348.6 and 2349.9 | 0 and 0; 150 and 150.9; 1541.7 and 1546.6 |
  | | WebKit | 0 and 0; 150 and 150; 1483 and 1479 | 0 and 0; 935 and 938; 2285 and 2288 | 17 (17 ms on) and 0; 168 and 166; 1484 and 1500 |
  | `rev`: frames still moving forward after `reverse()` | Chromium | 0 | 16 and 16, 133.4 ms past | 0, back from 9.0 and 8.5 ms |
  | | WebKit | 0 | 9 and 8, 149 and 134 ms past | 0, back from 16 and 15 ms |

- **The site cells** (`probe-s.mjs`; 2 reads per tree):
  - `css` (paused from the page's stylesheet 400 ms after the reopen): Chromium, the release 733.8 and 733.9, round 10 699.8 and 716.9, the cure 750 and 741.6; WebKit, the release 784 and 784, round 10 676 and 687, the cure 784 and 784;
  - `pause` (the page pauses its 600 ms animation just after the reopen; its time at the end): Chromium, the release 42.2 and 50, round 10 8.4 and 16.7, the cure 33.3 and 49.9; WebKit, the release 100 and 99, round 10 6 and 6, the cure 100 and 86. Each is the page's clock where the page paused it, as ROOT says.
- **The ruling's residual, as built** (`probe-xh.mjs`, `hold`; the step at the hand-off in ms of the animation's time): Chromium, two frames in, 16.8 and 9, late in the fade 99.9 and 100; WebKit, two frames in, 50 and 63, late 117 and 117. These are ROOT's figures within a frame.
- **The rim's hand-off** (`probe.mjs`, `RJ_REFOLD=2`): Chromium, the cure 0 at 0.956, then at most 0.079 to 0.08 (round 10 0.079 to 0.083; the release, with no fade, cuts back in at 1); WebKit, the cure 0 at 0.79, then 0.16 to 0.185 (round 10 0.16 to 0.171; the release steps 0.481 to 0.5 of the jump at full strength). The ruling's "about a sixth" holds, at 0.185 in one WebKit read.
- **The fold in dark** (`probe.mjs fold`, `SCHEME=dark`; round 10 and the cure, 2 reads each): the overlap's glass never below 1; per place at most 0.106 to 0.128 in Chromium and 0.21 in WebKit; the first frame shows the seat 0 at its new place and 1 at its old, and the glass 0 new and 1 old.
- **"The fade's own."** The ruling names the rim's glide and the fade's own. The builder marks only the glide, on the ground that the fade's own never reach the hand-off. That holds in the source: `letGo()` cancels each region's fade in before the region loop reads `getAnimations()` (the patch's lines 509 and 510), and the copies' fades run on copies, which `carried()` excludes. The faces' fades are taken by `adopt`, which reads only CSS transitions on the two panes. Under Reduce Motion the panes' `transition` is set by layers.css's layered `!important` rules, which no unlayered site rule can override, so `adopt` reaches only glass's own transitions there.
- **The ownAnimation leaf.** It has two call sites (the rim marks, the dock reads) and sits beside the other private leaves of `motion/core`. Its comment's "glass never pauses, plays, finishes or seeks one" is true of every `getAnimations()` read in src (the dock's three and `ExpandableContainer`'s, which only waits on the overlay's transitions).
- **Parsimony.** This round's change is a scope filter and an 18-line leaf, and it removes writes rather than adding them. The `handed` list and the per-frame write stay only for the glide, which round 8's result needs.
- **Not read by me this round:** the frame read, `site-fin`, `site-css30`, `RJ_PAUSED=1`, the fold reopened, keyframes' shape, the chevron, the rail, GM-5's cells and GM-8's trigger. GM-5, GM-8 and GM-4b are in the base unchanged; GM-12's CSS and orchestration hunks are round 5's; and this round's change reaches only animations in a carried region on a change back.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is ready to land on its own, on `908a3d985` or on `a3a53575b`. If the orchestrator takes S1, it is a 7-line change to it, with the record's residual lines;
  - `cure.patch` is GM-12.

### Deviations

- The ports' apply check used `git apply --cached` with a scratch index on atlas's worktree, as the builder and earlier critics did. It writes no file of the worktree and no ref, but stores the patched blobs, unreferenced, in that repository's object store.
- `trees/cr11-alt` holds a change of mine to the cure. It is a reading for S1, in my own tree, and no lane's patch.

### Trees

`trees/cr11-base`, `cr11-r10`, `cr11-cure` (with the library's `dist/`), `cr11-alt` and `cr11-head` (28 to 34 MB each) hold archives of the release with GM-12, round 10's GM-12, my alternative or neither, and my witness builds, nothing of any branch; their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal by literal path, and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r11/` and my readings in `readings/critic-r11/`; the alternative's change is `readings/critic-r11/alt-running-copy.diff`.

## Round 13

Written 2026-12-04 11:35 to 13:08 by an adversarial critic seat (claude-opus-5-5). It judges round 12's `ROOT.md`, `SITES.md`, `LANDING.md`, `cure.patch` (GM-12), the three landed rows and the two ports against the brief, the orchestrator's ruling of 10:27 (`driver/bl-1120-dock-rail-r13.js`: take round 11's S1 into GM-12), round 11's critique, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b172fbfed`, read with `git log` in `~/Programming/.glass-release-1120` at 11:35, 12:21 and 13:06: unchanged, and rc.4 not yet tagged (the tags run to `v11.2.0-rc.3`). My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r13/tree.sh`):

- `trees/cr13-base`: `b172fbfed`;
- `trees/cr13-r11`: the same with round 11's `rows/GM-12.patch` (`4fea6c25…`) committed;
- `trees/cr13-cure`: the same with `cure.patch` committed;
- `trees/cr13-alt`: `cr13-cure` with an 8-line change of mine (B1 below; `readings/critic-r13/alt-drop.diff`), to read a cure. It is a reading, not a patch of this lane's;
- `trees/cr13-o29`: an archive of atlas's line at `c51ee18a6` with both ports committed.

Patch hashes, as LANDING names them: `cure.patch` and `rows/GM-12.patch` `5d289cf5…` (+1082 −34, 11 files), and unchanged `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…`.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; no two of my browser runs overlapped (`tools/critic-r13/chain.sh`, then `chain2.sh` and `idle2.sh`; `readings/critic-r13/chain.log`). `chain.sh` ran the attacks, the leak cells and the hand-off cells, WebKit and Chromium in turn, 11:46 to 11:58. `chain2.sh` ran Chromium 12:09 to 12:14 (the builder's other cells, the first idle read, and the alternative's leak, fade and veil cells), then WebKit 12:38 to 12:42 (the same, in one run), which had waited from 12:14 on the machine's WebKit lock behind other lanes' runs and then for load headroom. `idle2.sh` ran Chromium 12:51 to 12:55, and the veil cell three frames after the fold again 12:56 to 12:57 (Deviations); WebKit read that cell 13:05 to 13:06, after waiting on the lock and for headroom from 12:57. The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

The page is the builder's (`tools/r10/slim`, fourier's dock shape `pdock`), built from each tree's own source under `guarded --light` (`tools/critic-r13/build-all.sh`, `readings/critic-r13/build.log`). The probes are the builder's `tools/r12/probe-xh.mjs` and `probe-xe.mjs` and round 10's painted probes, unchanged, and two of mine:

- `tools/critic-r13/probe-c13.mjs`, painted read, with modes:
  - `pseudo`: an unlayered entrance on each persistent seat's `::after`, ended before the fold;
  - `restyle`: daraksha's `kf-fade` shape ended on each seat's icon, then two frames into the fold the page changes the icons' colour, their `animation-duration` or their `animation-play-state`;
  - `rate`: a page's Web Animation at rate 2 on the seat and one the page reversed on its icon, folded and reopened two frames in;
  - `trans`: a page's CSS transition running on the seat's icon at the fold, also reopened two frames in;
  - `veil`: the witness page's `pd-veil` rules (daraksha's veil on its controls dock: the plate and both seat regions to opacity 0 on their own 233 ms transition) set 60 ms before the fold, or three frames after it (`C13_VEIL_AFTER=3`);
  - `leak`: 6 folds and opens by script with a page's loop (`inf`), a page's 3000 ms animation begun before each change (`fin`) or the ring's glide (`glide`); then, after two forced collections in Chromium, every live `Animation` and every element out of the document inside a `[data-copy]`, by `Runtime.queryObjects`.
- `tools/critic-r13/probe-idle.mjs` (Chromium): 12 folds and opens with a page's infinite Web Animation on the seat (and with `C13_CSS=1` an unlayered CSS loop on its icon), then the page cancels its own, and over 2 s the main thread's task time (`Performance.getMetrics` `TaskDuration`), read three times, at about 1, 7 and 13 s; after two forced collections, every live `Animation` and Blink's count of live DOM nodes.

Every read below is the painted read. Every figure is in `readings/critic-r13/sums.txt` (`tools/critic-r13/sums.sh`).

**What I ran:**

- **Stack** (`tools/critic-r13/stack.sh`, the builder's over `cr13-base`; `readings/critic-r13/stack.txt`), each check `git apply --cached` into a scratch index: line for line LANDING's.
  - GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of its commit outside docs/; so do the surfaces lane's four and dock-safari's `landing-11.1.3.patch`;
  - `cure.patch` (= `rows/GM-12.patch`) applies alone, and over and under the sheet lane's `cure.patch` (`631a185f…`), the one other lane's patch that applies forward, sharing no file; in one order (the release, every forward patch, then GM-12) nothing fails;
  - `cure.patch`, `rows/GM-12.patch` and `cr13-cure`'s src and tests give one tree (`421527da…`);
  - dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) shares the hunks LANDING lists, and its release form `0f76cef5b` is an ancestor of `b172fbfed`;
  - the capsule lane's `M-26.patch` (`28efbdb6…`) applies over GM-12, as LANDING says.
- **Type-checks and units** (`tools/critic-r13/units.sh`, each under `guarded --light`):
  - the src type-check on the cure is clean; the test type-check has the release's 2 `FourierField.smoke.test.ts` errors (an unbuilt checkout's self-import, as round 11's critic found);
  - the lane's test files: the cure 41 files, 388 passed, 1 expected fail, 1 skipped; round 11's row 41, 387, 1, 1; the release 40, 381, 1, 1;
  - the fade's test: 7 of 7 on the cure; over round 11's source the new case fails at its first check (`expected 'paused' to be 'running'`) and the six before pass, as ROOT says.
- **Semver.** The cure names no custom property the base lacks and adds no export; `fade` is on `UseDockExpandedSizeReturn`, which the package does not export; `[data-copy]` is in the README.
- **Ports.** Atlas's line is still at `c51ee18a6`. Both ports are byte-identical to round 7's and apply on an archive of the line alone and in turn; there the src type-check is clean and the ports' three test files pass, 52 of 52 (`readings/critic-r13/o29-*.txt`).
- **Consumers**, read-only from `origin/master` (daraksha `2ae018b` and fourier `8fa4188`, the heads round 11's critic read): daraksha's veil (`src/veil/veil.css`) fades its controls dock's plate and seat regions on a 233 ms opacity transition and keeps it under Reduce Motion with a layered `!important`; its `ControlsSeat.vue` leaves the dock's outside press to glass, which folds it (B2). Fourier's dock carries the scroll ring (B1).
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id.

## The verdict

The ruling is built as it reads, and each cell it names that I read holds. The copy runs a page's running animation on the page's clock, so the hand-off of a page's animation is the frame's own advance: behind by 0 in every read, a step of 8.3 to 17.3 ms in Chromium (13.2 and 17.3 two frames in, 8.3 late in the fade where round 11 stepped 99.9, 41.7 on the busy page where round 11 stepped 133.3), and 16 to 73 ms in WebKit (58 and 73 two frames in, 16 late in the fade where round 11 stepped 116, 46 on the busy page where round 11 stepped 182), each the page's own advance over the reopen's frame. The copy's own CSS animations are cancelled, so an entrance the page has ended stays ended in the copy: the largest step at the old place is 0.149 in Chromium and 0.21 in WebKit, whose frames are longer, where round 11's is 1.000. I tried to break the copy with five more kinds of page animation, and it held in both engines (Notes): an ended entrance on a seat's `::after`; an ended `kf-fade` restyled during the fade (colour, duration, play state); a rate of 2; a reversed one; a running CSS transition. The rim keeps a hand-off step of 0 and at most 0.154 to 0.157 of the jump a frame in Chromium, and 0.161 to 0.162 in WebKit (the release, with no fade, steps 0.812 to 0.885 of the jump in one frame there). The page's own seek, restart, reverse, stylesheet pause and script pause stand as the page made them.

GM-12 does not hold, on two blocks, both older than this round and neither read before:

- **B1.** The copies' animations outlive the copies. Every removed copy that carried a held or running animation stays in memory with it, one more per change, and with this round's change a page's loop runs on in each removed copy for the page's life, keeping the page's frame clock going after the page has stopped all its own animation.
- **B2.** At the place a region moves to, the fade holds the dock's own opacity and rises to the value of the change's frame. If the site fades the dock just then (daraksha's veil, which a desk click on its star starts while the press folds the controls dock), the dock comes up against the site's fade for 140 ms and then drops in one frame. With the veil set just after the fold it drops from 0.97 to 0 in Chromium and from 0.92 or more to 0 in WebKit; with it set just before, from 0.57 to 0.033 in Chromium and from 0.38 or more to 0 in WebKit.

B1 has an 8-line cure that I read (`alt-drop.diff`). B2 needs a change to how the rise ends; I give its direction, unread.

GM-5, GM-4b and GM-8 are in the release byte for byte and hold. The ports are as round 7's critic held them, read again on the line.

## Blocking

### B1. GM-12: a copy's animations outlive the copy; this round's change makes a page's loop run on in every removed copy

**What happens.** For each animation in a moved region, the region loop sets a twin on the copy (`twin.animate(…)`). Round 11's row held every twin paused; this round's runs a page's running one on the page's clock and holds the rest. A copy goes in two places, on a change back (`left?.remove()`) and when the fade ends (`for (const el of allCopies(root)) el.remove()`), and neither cancels what was set on it. A paused animation, or a running one that has not finished, stays on the document's timeline after its target leaves the document, and it keeps its target. So the removed copy, its subtree and its twins stay alive: a held twin (glass's glide, or any page animation that was not running) for the page's life, a running finite one until it reaches its end on a copy nobody sees, and a running infinite one for good. ROOT's table says the copy shows each kind "for the fade's 140 ms". The patch never ends them.

**The reading.** `probe-c13.mjs`'s `leak` cells, Chromium. Each cell is 6 folds and 6 opens by script, 450 ms apart. Then two forced collections (CDP `HeapProfiler.collectGarbage`), and by `Runtime.queryObjects` every live `Animation` whose target is out of the document, and every element out of the document that is a `[data-copy]` region copy (`readings/critic-r13/chromium-c13-leak-*.json`, `alt/chromium-c13-leak-*.json`):

| cell | the release | round 11 | the cure | `cr13-alt` (the cure below) |
| --- | --- | --- | --- | --- |
| `inf`: a page's infinite Web Animation on the trailing seat, and an unlayered CSS loop on its icon | 0; 0 | 24 twins, paused; 12 removed copies | **24 twins, running; 12 removed copies** | 0; 0 |
| `fin`: a page's 3000 ms Web Animation begun 100 ms before each change; read 3.4 s after the last | 0; 0 | 63, paused; 12 | 6, paused; 6 (the 57 that ran on have reached their end) | 0; 0 |
| `glide`: no page animation; the scroll that folds the dock glides the ring | 0; 0 | 5 of the rim's, paused; 5 removed rim copies | 5, paused; 5 | 0; 0 |

WebKit gives a script no way to force a collection, so its cells (`webkit-c13-leak-*.json`) keep a `WeakRef` to each animation made on an element out of the document and read them after allocating about 100 MB. The same twins were still alive at the read: on the cure the 24 `inf` twins running, 6 `fin` paused and 57 finished, 5 `glide` paused. I count those as alive at the read, not as shown to be kept.

**What it costs while the page rests** (`probe-idle.mjs`, Chromium; 12 folds and opens with the page's loop on the seat, then the page cancels its loop, so `document.getAnimations()` is empty and nothing on screen moves; the main thread's task time over 2 s, read at about 1, 7 and 13 s after the cancel; then, after two forced collections, live animations and Blink's count of live DOM nodes; `readings/critic-r13/alt/chromium-idle2-*.json`):

| tree | the page's loop alone: task time over 2 s at about 2.5, 8.6 and 14.6 s; live DOM nodes after the collection | with a CSS loop on the icon beside it: the same |
| --- | --- | --- |
| the release | 0.1, 0.1, 0.1 ms; 141 | 0.1, 0.1, 0.1 ms; 141 |
| round 11 | 0, 0.1, 0.1 ms; **358** | 0, 0.1, 0.1 ms; **358** |
| the cure | **26.7, 26.8, 29.4 ms; 358** | **36.4, 23.7, 27.9 ms; 358** |
| `cr13-alt` | 0.1, 0.1, 0.1 ms; 142 | 0.1, 0.1, 0.1 ms; 142 |

No style recalculation and no layout ran in any of those windows: the cure's time is the page's animation clock serving animations on copies that are no longer in the document. `Runtime.queryObjects` found 2 and 8 of the cure's running there, and 3 and 8 of round 11's paused; it counts only the script wrappers still alive, so those are a floor, and the node count, which is Blink's own, is the measure. The 217 nodes over the release's on round 11 and the cure are removed copies and their subtrees, after 24 changes.

**Why it blocks.** It grows with use and has no bound. Under Reduce Motion each change keeps one copy of each moved region that carried a held or running animation, with its subtree and twins. Fourier's dock carries the scroll ring (`AppDock.vue`, `edge="border"`), and the scroll that folds the dock is the one that glides the ring, so each such fold keeps one more copy of the rim (the `glide` cell). A site loop in a seat (a Web Animation, or an unlayered CSS loop, which `a11y-overrides.css` leaves on its clock) is kept running in every removed copy from this round on. The page then keeps drawing frames after it has stopped everything of its own, so it does work and draws power with nothing moving on screen. The release does none of this. The twins came in at round 7 (`r7/ROOT.md`, the cure of its B1), and I found no reading in the record of a copy after its removal. The retention is round 7's; this round's change makes the retained twins run.

**To clear it** (`readings/critic-r13/alt-drop.diff`, 8 lines, read in `trees/cr13-alt`; a reading, not this lane's patch): take a copy away with every animation set on it.

```ts
/** Take a copy away with every animation set on it, so none outlives it. */
function drop(copy: HTMLElement): void {
    for (const animation of copy.getAnimations({ subtree: true })) animation.cancel();
    copy.remove();
}
```

`drop(left)` on a change back, and `drop(el)` for each of `allCopies(root)` when the fade ends. On `cr13-alt` every leak cell reads 0 and 0 (above), and the resting page's task time is the release's (above). The fade's own cells read as on the cure. In Chromium: the rim's hand-off 0 at 0.85 to 0.903, then at most 0.149 to 0.158 (the cure in the same run: 0 at 0.849 to 0.905, then 0.079 to 0.157); a page's animation behind by 0 and stepping its own advance (25 ms over a 35.6 ms frame; the cure 33.3 over 39.5); the ended entrance at most 0.150 a frame (the cure 0.149); the fold in dark at most 0.134 a place with the overlap at 1 (the cure 0.136). In WebKit, from one read each: the rim 0 at 0.79, then 0.168 to 0.18 (the cure in that run 0.161 to 0.162; the 0.18 came over a 22 ms frame, at the same pace a millisecond); a page's animation behind by 0, stepping 61 ms over a 50 ms frame (the cure 52 over 42); the ended entrance and the fold in dark at most 0.21 a frame, as on the cure. In WebKit's leak cells (no forced collection) the cure's twins read `running` and `paused` at the end, and `cr13-alt`'s `idle`, cancelled. The src type-check is clean, and the dock's and the rim's test directories pass (38 files, 346 passed, 1 expected fail, 1 skipped; `alt-units.txt`). The fade's unit test should gain the case: after the fade ends, and after a change back, every twin made for a copy is cancelled. ROOT's table, the README's sentence on the copy and SITES' line on the copy's clock then hold as written.

### B2. GM-12: a site's own opacity fade on the dock is held off at the new place for the fade's length, then cut to in one frame

**What happens.** At the place a region moves to, the fade starts the region at 0 and raises it to `shown(region)`, and the plate's glass copy there to `strength` (`shown(plate)`); each target is the computed opacity in the change's task. `start()` also writes each animation's first keyframe into the element's own style (`opacity: 0` on the region; the plate is set to `opacity: 0` for the fade), and the fade's script animations composite above the site's. So for the fade's 140 ms the site's own opacity on the plate and the seat regions does not show at the new place:

- a site's transition already running at the change (the veil set just before the fold) goes on underneath, while the dock rises toward the change's value, and shows again when the fade ends: one frame from the fade's value to the site's;
- a site's change made during the fade (the veil set just after the fold) starts no transition at all, since the element's own opacity is the fade's inline 0 both before and after it. The dock rises to full strength, and when the fade ends it takes the site's end value in one frame.

At the old place nothing is wrong: the copies carry a running transition as a twin and fade out.

**The reading** (`probe-c13.mjs`'s `veil` cell, 2 reads per tree; `readings/critic-r13/alt/<engine>-c13-veil.json` and `<engine>-c13-veil-after3.json`; `sum-veil2.py`). The witness page's `pd-veil` rules are daraksha's veil rules for its controls dock: the plate and both seat regions go to opacity 0 on their own 233 ms ease-out transition. The values are the trailing seat region at the folded place, where the plate's glass reads the same in Chromium; ms from the jump that folds the dock:

| cell | engine | the release | round 11 | the cure | `cr13-alt` (B1's cure) |
| --- | --- | --- | --- | --- | --- |
| the veil set 60 ms before the fold | Chromium | a steady fall, 0.57 and 0.62 at the fold, 0 by 177 ms; at most 0.18 a frame | rises from 0 to 0.57 and 0.6, then **0.57 → 0.033 and 0.599 → 0.033 in one frame** at 158 and 160 ms | rises to 0.57, then **0.57 → 0.033 and 0.569 → 0.034** at 158 and 155 ms | the same, 0.569 → 0.033 and 0.551 → 0.019 |
| | WebKit | a steady fall, at most 0.043 to 0.048 a frame | rises from 0 to 0.386 and 0.384 (the glass to 0.468 and 0.478), then **to 0 in one frame** at 233 and 247 ms | rises to 0.438 and 0.38 (the glass 0.506 and 0.462), then **to 0 in one frame** at 226 and 229 ms | the same, from 0.493 and 0.428 |
| the veil set three frames after the fold (14 to 21 ms after it) | Chromium | 1 at the fold, then a steady fall, 0.39 at 147 ms; at most 0.06 a frame | rises from 0 to 0.916 and 0.922, then **to 0 in one frame** at 153 and 160 ms | rises to 0.965 and 0.969, then **to 0 in one frame** at 159 and 166 ms | the same, from 0.962 and 0.96 |
| | WebKit (three frames: 43 to 86 ms after the fold) | 1 at the fold, then a steady fall; at most 0.137 to 0.149 a frame | rises from 0 to 0.943 and 0.976, then **to 0 in one frame** at 229 and 232 ms | rises to 0.992 and 0.918, then **to 0 in one frame** at 273 and 256 ms | the same, from 0.937 and 0.997 |

**Why it blocks.** The owner's law is that nothing changes instantly. Here the dock at its new place comes up while the site is taking it away, and then most or all of it goes in one frame: in the order a click makes, nearly the whole dock (0.97 → 0 in Chromium, up to 0.99 → 0 in WebKit), with the site's 233 ms fade lost. The release fades it as the site asked, at most 0.06 a frame in that order in Chromium and 0.15 in WebKit. daraksha reaches this cell. Its veil keeps the 233 ms fade under Reduce Motion by a layered `!important` (`veil.css`: "the dock steps out as a film begins"). Its controls dock (`ControlsSeat.vue`) leaves the outside press to glass, which folds the dock on `pointerdown` (`useDockState.ts`, `onPointerDownOutside`). Once a word has opened the payload in a tab, a press on the star enters the mode at once (`Star.vue`), so on a desk a click on the star while the controls dock is open folds the dock on the press and starts the veil on the click, tens of ms later, inside the fade: the second row. SITES tells daraksha "Your veil's 233 ms fade on the persistent seats … run on in the copy on your clock", and line 40 says that while the veil hides the dock "the fade stays hidden with it". Both hold for the copy, and for a veil already at rest. They do not hold for the seat and the plate at the new place, which is what the eye follows.

**To clear it** (a direction; I did not read a cure). At the new place the fade should end on the site's live value and leave the element's own style to the site. For a region, the rise can compose with what lies under it instead of pinning it: no inline write, and an additive rise (`composite: "add"`) whose offset runs from `kept − shown(region)` to 0, so that its last frame is the site's own value and a site transition, running or started meanwhile, shows through. The plate's glass copy at the new box takes no twin of the plate's own animations, and the plate is set to 0 for the fade, so it needs the same. Witness `veil` in both orders and both engines, and the fold, the hand-offs and the fold in dark beside it.

## Should fix

- **S1. SITES' veil lines.** Line 40 ("if your page hides the dock (daraksha's veil while a film plays), the fade stays hidden with it") and the daraksha paragraph's "Your veil's 233 ms fade on the persistent seats … run on in the copy on your clock" hold for a veil at rest and for the copy. They do not hold while the veil is fading the dock (B2). They go with B2's cure, and its reading should be named there.
- **S2. ROOT's table, "for the fade's 140 ms".** The copies' twins outlive the copies (B1). With B1's cure the line holds; the README's sentence on the copy and the table's rows on a held twin should say that the copy's animations end with it.
- **S3. The leak cells for the record.** The fade's witnesses read each frame of the fade and nothing after it, so nothing in the record could see B1 or the resting page. The `leak` cells and `probe-idle.mjs` (mine, in `tools/critic-r13/`) or the builder's own should stand beside the fade's cells from now on.

## Notes

- **The ruling's cells** (`probe-xh.mjs`; a 3000 ms animation run 800 ms before the jump unless named; ms of the animation's time; 1 or 2 reads per tree):

  | cell | engine | round 11: behind; step | the cure: behind; step (the page's advance over that frame, the frame's length) |
  | --- | --- | --- | --- |
  | reopen two frames in | Chromium | 0, 0; 8.4, 8.4 | 0, 0; 17.3, 13.2 (17.3, 13.2; 19.3, 18.1 ms) |
  | | WebKit | 16, 0; 74, 57 | 0, 0; 58, 73 (58, 73; 47, 60 ms) |
  | late in the fade (12 frames in in Chromium) | Chromium | 91.7; 99.9 | 0; 8.3 (8.3; 29.3 ms) |
  | late (6 frames in in WebKit) | WebKit | 100; 116 | 0; 16 (16; 40 ms) |
  | a busy page (40 ms of script a frame), four frames in | Chromium | 91.5; 133.3 | 0; 41.7 (41.7; 61.4 ms) |
  | | WebKit | 138; 182 | 0; 46 (46; 72 ms) |
  | the same move as a CSS animation, two frames in | Chromium | 0; 25.1 | 0; 25 (25; 37.9 ms) |
  | | WebKit | −1; 76 | 0; 68 (68; 57 ms) |

  The page's own writes (`-lead`): after a seek to 0, 8.5 ms in the next painted frame and 158.5 at 153 ms, against the release's 0 and 150 (Chromium); a reverse moves back from its first frame, with no frame forward. The site's CSS loop and once-through, paused from the stylesheet 400 ms after the reopen, stop at 775.1 against the release's 775 (Chromium). The page's script pause holds where the page paused it (41.6, paused 15.6 ms after the reopen; the release 25, paused 9.7 ms after). WebKit: after the seek 0 in the next painted frame and 166 at 164 ms (the release 0 and 150 at 150); the reverse moves back from its first frame; the stylesheet pause stops at 833, the release's 833 (round 11's 824); the script pause holds at 142, paused 28 ms after the reopen (the release 155, paused 15 ms after).
- **The rim** (`RJ_REFOLD=2`, 2 reads): Chromium, the cure 0 at 0.85, then at most 0.154 to 0.157 of the jump a frame; round 11's row 0 at 0.844 to 0.85, then 0.113 to 0.158. These are within the ruling's "about a sixth", at the top of it. WebKit, the cure 0 at 0.79, then 0.161 to 0.162; round 11's 0.17 to 0.171; the release, with no fade, steps 0.812 to 0.885 of the jump in one frame.
- **The ended entrance** (`probe-xe.mjs ended`, 2 reads): Chromium, the cure's copy at the old place falls from 1 with at most 0.149 a frame, its icon at 1 and no CSS animation on it; round 11's drops to 0 in the fold's first frame; WebKit, the cure at most 0.21 a frame, round 11's drops to 0.
- **The fold in dark** (2 reads): Chromium, round 11's row and the cure at most 0.199 to 0.2 a place, the overlap's glass never below 1, the first frame the seat 0 at its new place and 1 at its old; WebKit 0.21 a place on both, with the same first frame.
- **What I tried against the copy, and how it held** (`probe-c13.mjs`; 1 or 2 reads per tree in each engine; the copy's paint at the old place, largest one-frame step):
  - an unlayered entrance on each seat's `::after`, ended before the fold: the cure 0.123 to 0.128 in Chromium and 0.21 in WebKit, a steady fall from 1; round 11's restarts it (1 to 0 in the first frame in Chromium; the copy starts at 0 in WebKit);
  - daraksha's `kf-fade` ended on each icon, and the page restyling the icons two frames into the fold (their colour, their `animation-duration`, their `animation-play-state: paused`): the cure 0.133 to 0.156 in Chromium and 0.21 in WebKit for all three, so a cancelled CSS animation stays cancelled when the page restyles it; round 11's 0.37 to 1;
  - a page's Web Animation at rate 2 on the seat and one the page reversed on its icon, folded, and reopened two frames in: the copy's time equals the page's in every frame in both engines (largest gap 0.0 ms; round 11's 234.8 to 267.4 in Chromium, 290 to 338 in WebKit);
  - a page's CSS transition running on the icon at the fold: the copy's transition equals the page's in every frame in Chromium, folded and reopened. In WebKit, the copy made by the reopen drew its first frame one frame behind (2.130 px where the seat drew 2.475, at the copy's opacity 0.21) and was in step after it. ROOT's table had the transition "from the source"; it is now read.
- **Records.** LANDING's line table for the capsule slot matches the patch. ROOT's figures that I read again match within a frame.
- **Parsimony.** This round's change is `dockMorphMeasure.ts` +23 −6, with the test. B1's cure is +8 −2.
- **Not read by me this round:** the frame read; `probe-p` (`RJ_PAUSED=1`); `RJ_REFOLD=3`; the 600 ms and not-yet-started cells; keyframes' shape; the chevron; GM-8's trigger; the rail; G-HF-CAR-1. GM-5, GM-8 and GM-4b are in the base unchanged.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is not ready until B1 and B2 are cured and read in both engines: the leak cells and the resting page beside the fade's own, and the veil in both orders;
  - `cure.patch` is GM-12.

### Deviations

- The first chain's WebKit `rest` part waited on the machine's WebKit lock from 11:58 behind other lanes' runs. At 12:09, before its browser had started, I stopped that chain and the one queued behind it by hand, checked that no process of either was left, and ran `chain2.sh`: every Chromium part first, then every WebKit part in one `guarded --exclusive webkit` run. `chain2.sh`'s WebKit part then waited again, from 12:14 to 12:38.
- I changed my own probes between parts: `probe-c13.mjs` gained the `veil` mode before its first veil run and `C13_VEIL_AFTER` before the second; `probe-idle.mjs` was first run with one read (`alt/chromium-idle.json`: the release, round 11 and `cr13-alt` 0.1 ms over 2 s, the cure 34.4 ms) and then with three reads and the node count after the collection (`alt/chromium-idle2-*.json`).
- `idle2.sh`'s first launch (12:44) named no browser in its command, so the guard queued it for a heavy slot. At 12:51, unadmitted, I stopped it and launched it again with `chromium` in its command, which the guard admits from the browser pool, as a browser run should be.
- The veil cell three frames after the fold first read "did not fold" on every tree (`idle2.sh`, 12:55): the variant skipped the 60 ms before the jump, so there was no frame before the fold to read from. One Chromium read of the cure showed it (`alt/chromium-c13-veil-after3-why.json`: the dock folded at 24 ms). I added 60 ms of frames before the jump and read the cell again (12:56 to 12:57); that reading replaced the first file.
- The ports were read on an archive of atlas's line in my own tree (`git archive` reads the line's objects only); no file of atlas's worktree was written.
- `trees/cr13-alt` holds a change of mine to the cure. It is a reading for B1, in my own tree, and no lane's patch.

### Trees

`trees/cr13-base`, `cr13-r11`, `cr13-cure` and `cr13-alt` (29 MB each) hold archives of the release with round 11's GM-12, this round's, B1's reading or neither, with my witness builds; `trees/cr13-o29` (25 MB) holds an archive of atlas's line with the two ports. None holds anything of a branch, and their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal by literal path, `cr13-o29` at 12:59 and the other four at 13:06, and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r13/` and my readings in `readings/critic-r13/`; B1's cure is `readings/critic-r13/alt-drop.diff`.

## Round 14

Written 2026-12-04 16:06 to 17:15 by an adversarial critic seat (claude-opus-5-5). It judges round 14's `ROOT.md`, `SITES.md`, `LANDING.md` and `cure.patch` (GM-12) against round 13's critique (B1, B2, S1 to S3), the item the orchestrator added at 15:22 (the static plate's veil, B3 in ROOT), the brief, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b172fbfed`, read with `git log` in `~/Programming/.glass-release-1120` at 16:06 and 17:06: unchanged, the tags running to `v11.1.4` and `v11.2.0-rc.3`. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r14/tree.sh`):

- `trees/cr14-base`: `b172fbfed`;
- `trees/cr14-r12`: the same with round 12's `rows/GM-12.patch` (`5d289cf5…`) committed;
- `trees/cr14-cure`: the same with `cure.patch` as I read it at 16:06 (`5c45888f…`, kept as `readings/critic-r14/cure-as-read.patch`) committed;
- `trees/cr14-alt`: `cr14-cure` with a 15-line change of mine (B1 and B2 below; `readings/critic-r14/alt-faces.diff`). It is a reading, not a patch of this lane's.

`cure.patch` and `rows/GM-12.patch` were `5c45888f…` at 16:06 and at 17:06. `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…` are unchanged, and the two ports are byte-identical to `r12/o29/`.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and cell, each closed in `finally`; no two of my browser runs overlapped (`tools/critic-r14/chain.sh`, then with `PARTS=rt` and `PARTS=alt`; `readings/critic-r14/chain.log`). WebKit's parts waited on the machine's WebKit lock behind other lanes' runs (16:22 to 16:28, 16:30 to 16:40, 16:40 to 16:49, 16:56 to 16:59) and ran 16:28 to 16:30, 16:40, 16:49 to 16:50, 16:59 to 17:00 and 17:04 to 17:05; Chromium's ran 16:53 to 16:56, 17:00 and 17:05. The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

The page is the builder's (`tools/r10/slim`, fourier's dock shape `pdock`), built from each tree's own source under `guarded --light` (`tools/critic-r14/build-all.sh`, `readings/critic-r14/build.log`). The probes are the builder's `tools/r14/probe-veil.mjs`, the round-13 critic's `probe-c13.mjs` (`leak`), and two of mine:

- `tools/critic-r14/probe-c14.mjs`: a red 20 px dot is put in the trailing persistent region, and the dock is opened, then folded, by script on Playwright's held page clock (one 16 ms step a frame, which steps the fade, since it runs on the dock's frame clock). Each step is read twice: by **pixels**, a screenshot of the dot's box where the real region now puts it and where it stood before the change (the mean of R − G, as a share of the dot's at rest; the glass under an empty box reads 0.04 to 0.05); and by a **model**, the product from the dot up to the dock's root of each element's opacity and every `opacity()` in its filter, where an element with `display: contents` counts 1, since it has no box. Modes, by what the region holds:
  - `direct`: the dot, a direct child of the region (a seat whose root is the seat; the control);
  - `contents`: the dot inside a `display: contents` wrapper (daraksha's SiteDock, below);
  - `pseudo`: the region's own `::before` painted as the dot (a divider a site draws on the region);
  - `tfilter` and `tall`: the dot as `direct`, with a site's unlayered `transition: filter 200ms ease-out`, or `transition: all 150ms ease`.
- `tools/critic-r14/probe-c14rt.mjs`: the same set-up and model on the page's own clock, each frame read after its animation-frame callbacks, style and layout (the painted read), 2 reads per tree.

Every figure below is in `readings/critic-r14/sums.txt` (`tools/critic-r14/sums.sh`, with `sum-c14.py`, `sum-c14rt.py` and the builder's `tools/r14/sumveil.py`).

**What I ran besides:**

- **Stack** (`tools/critic-r14/stack.sh`, the builder's over `cr14-base`; `readings/critic-r14/stack.txt`): line for line LANDING's. GM-4b, GM-8 and GM-5 reverse-apply with the patch-ids of `2f2050b53`, `64ba4a8df` and `49cc730ea`; so do the surfaces lane's four and dock-safari's `landing-11.1.3.patch`. `cure.patch` (= `rows/GM-12.patch`) applies alone, over and under the sheet lane's `cure.patch` (`5d200f87…`), sharing no file; in one order nothing fails. `cure.patch`, `rows/GM-12.patch` and `cr14-cure`'s src and tests give one tree (`4034c81b…`). Dock-frames' `cure-11.1.2.patch` is `89d20ea8…` and its release form `0f76cef5b` is an ancestor of `b172fbfed`.
- **Type-check and units** (`tools/critic-r14/units.sh`, each under `guarded --light`): the src type-check on the cure is clean. The fade's test file: 10 of 10 on the cure; over round 12's source the three new cases fail (`expected 'running' to be 'idle'`, `expected '0' to be '0.4'`, `expected '' to be '1'`) and the seven before pass, as ROOT says. The lane's test files on the cure: 41 files, 391 passed, 1 expected fail, 1 skipped.
- **Semver.** The cure names no custom property, export or attribute the base and round 12 lack. `--dock-t` is read by the plate's own clip (dock.css:88 and 91) and the crossfade faces' own opacity; the hold sets its own `clip-path`, so easing it there reaches nothing else.
- **Ports.** Atlas's line is still at `c51ee18a6`. Each port applies on an archive of the line alone, and GM-6 over GM-5 (in my scratchpad, removed after). I did not type-check or unit-run them again: the bytes are unchanged and the round-13 critic ran them there (52 of 52).
- **Consumers**, read-only from `origin/master`: daraksha `2ae018b`, fourier `8fa4188`, keyframes `fae4b7c4`, sci-report `bbcbd503`, value.js `b447e4304`.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id.

## The verdict

Round 13's two blocks are cured as read. B1: in Chromium, after two forced collections, the cure leaves no twin and no removed copy alive (round 12: 24 twins running, 12 removed copies of 24 nodes), and in WebKit every twin made for a copy reads `idle` (round 12: 24 `running`). B2, daraksha's veil as round 13 read it: with the veil set 60 ms before the fold, the seat where the dock goes steps at most 0.067 in Chromium and 0.014 in WebKit, and the glass 0.13 in Chromium (round 12: 0.537 and 0.374, the glass 0.671); with it set three frames after, at most 0.151 in Chromium, the fade's own rise, and 0.289 over a 72 ms frame in WebKit, where the host's own value falls about as far (round 12: 0.862 and 0.954 at the fade's end). B3's unit case bites on round 12's source and its code reads as ROOT says; I did not read its band in a browser.

GM-12 does not hold, on two blocks, both new with this round's move of the fade's strength from the region's opacity to a filter on each of its children:

- **B1.** A seat inside a `display: contents` wrapper takes no fade at its new place: the filter is set on the wrapper, which paints nothing. daraksha's SiteDock wraps its `#persistent-end` that way, and its Motion page puts Play and Throw there. They land at full strength in the change's first frame beside their copy, also at full strength, at the old place, in both engines, light and dark.
- **B2.** In WebKit, the fade's inline first keyframe on a seat starts a site's own transition of the seat's filter (`transition: all`, or one naming `filter`), and when the fade ends the seat drops to that transition's value, 0, in one frame, then comes back over about 0.1 s.

Both clear with a 15-line change that I read in both engines (`alt-faces.diff`, below). GM-5, GM-4b and GM-8 are in the release byte for byte, and the ports are unchanged.

## Blocking

### B1. GM-12: a seat inside a `display: contents` wrapper lands at full strength at its new place, beside its copy

**What happens.** At the place a persistent region moves to, the fade sets its `opacity()` filter on each element child of the region (`facesOf`), so that a rim in the slot keeps the dock's box as its containing block. A `display: contents` child generates no box, so a filter on it paints nothing, and what it holds paints at full strength from the change's first frame. Round 12 faded the region's own opacity, which covered whatever the region holds. At the old place the copy is a whole clone, placed absolutely, and fades out. So in the change's first frame the seat shows at full strength at both places, and at the new place it never fades. The same goes for whatever the region paints itself (its `::before` or `::after`, a background or border a site gives it), and for a bare text node, which ROOT names.

**Who meets it.** daraksha's SiteDock (`src/shell/SiteDock.vue`) fills `#persistent-end` with `<div id="dock-persistent-end" class="contents"></div>`, and its Motion page (`src/pages/MotionPage.vue`) teleports Play and Throw into it. SiteDock folds after its linger and opens under the pointer, so under Reduce Motion each change on the Motion page shows two Plays for the fade's length, one of them at full strength throughout. ROOT says otherwise ("What the filter brings with it": "No consumer places one there (fourier's `#persistent-end`, keyframes' `#persistent` and daraksha's seats each hold a component whose root is the seat)"); so does SITES ("the seats that stay on both faces (`#persistent`, `#persistent-end`) … fade out where they were and in where they are, instead of jumping"), and the README's and LANDING's release-note line.

**Why the record did not see it.** The builder's probes read what a persistent region paints as its opacity times "its first child's" `opacity()`, which on daraksha's shape reads the wrapper's filter though it paints nothing, and the witness page puts each `DockControl` straight in the slot.

**The reading** (`probe-c14.mjs`, the held clock, pixels; the dot where the region now puts it: its share in the change's first frame, then its largest one-frame step; an open and a fold each; `readings/critic-r14/<engine>-c14.json`, `-c14-dark.json`):

| cell | engine | the release | round 12 | the cure | `cr14-alt` |
| --- | --- | --- | --- | --- | --- |
| `direct` (the control) | Chromium | 1.00 and 0.93 in the first frame: the dot moves in one frame | 0.05, then 0.124 a frame at most | the same as round 12 | the same |
| | WebKit | 1.00 and 0.96 | 0.05; 0.124 | 0.05; 0.124 | 0.05; 0.124 |
| `contents` | Chromium | 1.00 and 0.93 | 0.05; 0.124 | **1.00 in the first frame, open and fold, the copy at the old place 1.00 too** | 0.05; 0.124 |
| | WebKit | 1.00 and 0.97 | 0.05; 0.124 | **1.00, the copy 1.00** | 0.05; 0.124 |
| `pseudo` | Chromium | 1.00 and 0.93 | 0.05; 0.124 | **1.00, the copy 1.00** | not read |
| | WebKit | 1.00 and 0.96 | 0.05; 0.124 | **1.00, the copy 1.00** | not read |

In dark (`contents` and `pseudo`, both engines): round 12 0.04 in the first frame and at most 0.129 a frame; the cure 1.00 in the first frame in all eight cells. On the page's own clock (`probe-c14rt.mjs`, `contents`, 2 reads, open and fold; `<engine>-c14rt-<n>.json`): the cure's dot is at 1 in the first painted frame after the change in all eight cells; round 12's starts at 0 and steps at most 0.13 to 0.16 a frame in Chromium and 0.21 to 0.26 in WebKit, whose frames there are 27 to 48 ms; `cr14-alt`'s starts at 0 and steps at most 0.14 to 0.21 in Chromium and 0.21 in WebKit.

**Why it blocks.** Under Reduce Motion a seat that sat in one place appears whole in another in one frame while its copy still stands where it was: the cut the brief's GM-12 exists to end, made worse than the release's, which at least moved one seat. It reaches a shipped consumer, and the record tells that consumer the opposite.

**To clear it** (`alt-faces.diff`, read in `trees/cr14-alt`; a reading, not this lane's patch): set the fade on each box the region's content generates, going through a `display: contents` child to its children.

```ts
const boxes = (el: Element): Array<HTMLElement | SVGElement> =>
    getComputedStyle(el).display === "contents"
        ? [...el.children].flatMap(boxes)
        : el instanceof HTMLElement || el instanceof SVGElement ? [el] : [];
return [...region.children].flatMap(boxes);
```

That leaves the region's own paint and a bare text node uncovered, which no consumer has today; ROOT and SITES should say so, or the region should take the filter itself when nothing in it is placed against the dock's box. The witness should read a `contents` wrapper, and a model that counts such a wrapper as 1 or a pixel read, beside the fade's own cells.

### B2. GM-12 in WebKit: the fade's inline write starts a site's own filter transition on a seat, and the seat drops to it when the fade ends

**What happens.** `start()` writes each animation's first keyframe into the element's own style, so that the change's first frame paints the start in WebKit. This round moved that write from the region's opacity to each seat's `filter` (`filter: … opacity(0)`). On a seat to which a site gives an unlayered transition that covers `filter` (`transition: all …` or one naming it; unlayered, so `a11y-overrides.css` leaves its clock), the write is a change of the seat's own filter, and WebKit starts the site's transition toward `opacity(0)` underneath the fade. When the fade ends, `letGo` cancels the fade and gives the seat its filter back: the seat shows that transition's value, about 0, in one frame, and a reverse transition brings it back. Chromium starts no transition of a property a script animation is running, and reads clean. Round 12 wrote the region's opacity, which a site rarely transitions, and read clean in both.

**The reading** (`probe-c14rt.mjs`, WebKit, the page's own clock, the model; the dot where the region now puts it; 2 reads, an open and a fold each):

| cell | round 12 | the cure | `cr14-alt` |
| --- | --- | --- | --- |
| `tfilter` (`transition: filter 200ms ease-out`) | rises from 0 to 1, at most 0.16 to 0.21 a frame | rises to 0.91, 0.987, 0.969 and 0.997, then **0 in one frame** at 205, 267, 227 and 254 ms after the change (frames of 35 to 60 ms), back above 0.9 about 100 to 130 ms later | rises from 0 to 1, at most 0.154 to 0.21 a frame |
| `tall` (`transition: all 150ms ease`) | the same, at most 0.14 to 0.21 | rises to 0.899, 0.912, 0.949 and 0.937, then **0 in one frame** at 222, 264, 247 and 257 ms, back above 0.9 about 45 to 75 ms later | at most 0.21 to 0.219 |

On the held clock the same dip shows by pixels, shallower because the clock holds the fade but not the site's transition: `tfilter` 0.94 → 0.47 and 0.45 → 0.93 and 0.95 by day, 0.94 → 0.46 and 0.50 by night; `tall` 0.94 → 0.67 and 0.70 → 1.00. Chromium, both clocks and both trees: no dip (on its own clock the largest step after the first frame is 0.11 to 0.2).

**Why it blocks.** It is an instant change of the whole seat, twice, made by glass in the engine Safari runs, and new this round. No consumer's persistent seat carries such a transition today (fourier's, keyframes' and daraksha's transition opacity, scale and colour), but `transition: all` in a site's own stylesheet is a common way to write one, and the README and SITES promise the site's own transitions are left as they are.

**To clear it** (in the same `alt-faces.diff`): give each seat its own filter back on the fade's second frame, once the fade's paused animation has painted, not at its end. The site's transition then turns back at once under the fade and is done long before it ends, so nothing changes in the seat's own style when the fade lets go. The fade's own first frame stays the start in both engines (the `direct` cells above). The fade's unit test reads the seat's inline filter in the case this round added for B2 ("leaves the plate's and a seat's opacity to the host…": `expected '' to match /opacity\(/` on `cr14-alt`, the other nine passing; `readings/critic-r14/alt-fade-unit.txt`) and would read the seat's animation instead; the src type-check is clean (`alt.tsc-src.txt`). On `cr14-alt` daraksha's veil reads as on the cure: set before the fold, the seat where the dock goes at most 0.064 in Chromium and 0.01 in WebKit; set three frames after, 0.21 over a 4 ms row in Chromium (the fade's own rise) and 0.243 over a 58 ms frame in WebKit.

## Should fix

- **S1. The dock's shadow when a site turns it off during the fade.** Read again: with daraksha's veil set three frames after the fold, the shadow at the folded box rises with the incoming glass to 0.054 and 0.055 and then drops 0.051 (Chromium, 22 ms frame) and 0.049 (WebKit, 72 ms frame) in one frame at the fade's end, its whole remaining value; round 12 dropped 0.103 and 0.114 there. Against the shadow's 0.12 to 0.14 at rest that is about 0.4 of its change in one frame, over the brief's third, where the release follows the site's 233 ms fade (at most 0.015 a frame, the builder's figure). ROOT and SITES state it. One thing I found: Chromium starts no CSS transition of a property a script animation is running, so holding the root's shadow off with an animation in place of the inline `none` would not let the site's transition run underneath either. Curing it or accepting it as a residual needs a ruling.
- **S2. The records' seat claims.** ROOT's "No consumer places one there" and the daraksha seats line, SITES' line on the persistent seats, the README's sentence and LANDING's release-note line go with B1's cure and should name what it leaves (the region's own paint, a bare text node). The witness's model reads a `contents` wrapper as painting; it should count it as 1, or read pixels.
- **S3. A change made during a fade that is not a change back** (ROOT, "What it leaves"; unread by the builder and by me). The hold's ease is cancelled and the hold falls back to its inline first keyframe, the old posture's tint and now the old veil tier, as it fades out: by day on a static dock up to the whole 9.46 levels the overlap had eased, in one frame. Writing the look it showed (`look`, already read in that loop) into the hold's style before its fade out would keep it, as the glass and edge copies already do on a change back.

## Notes

- **B1 (the leak), read again** (`probe-c13.mjs leak`, `inf`, 6 folds and opens; `readings/critic-r14/<engine>-leak-inf.json`): Chromium, after two forced collections, round 12 holds 24 twins running on copies out of the document and 12 removed copies (24 nodes); the cure 0 and 0, the page's own 2 running and 3 finished animations as on both. WebKit: 24 twins made on each, `running` on round 12 and `idle` on the cure.
- **B2 (the veil), read again** (`probe-veil.mjs`, 1 read per tree; `<engine>-veil-before.json`, `-veil-after3.json`): as in the verdict. With the veil set before the fold in WebKit the copy at the old place falls 0.489 over the fold's 99 ms frame (round 12 0.239 over 92 ms); the builder read 0.404 and 0.341 over 78 and 64 ms frames there. It is the site's fade over a long frame, as ROOT says, and the seat where the dock goes steps 0.014.
- **The plate's `visibility: hidden`.** I looked for what it changes against round 12's `opacity: 0`. A press on the hidden plate falls to the dock's root, which takes pointer events (also under `[data-reserve]`, dock.css:264 to 267), so the dock still absorbs it. No glass rule sets `visibility` on the plate or its pseudo-elements.
- **`fadeBy` and a site's own filter.** A seat whose own filter holds a `url()` reference would have its fade's two keyframes interpolate discretely (Filter Effects interpolates lists of filter functions only), cutting from 0 to 1 halfway (from the spec; not read). No consumer has one; it belongs with ROOT's "A host's own filter on a seat".
- **Not read by me this round:** B3's band in a browser (the capsule critic's `veil` cell); keyframes' shape; the rim's hand-off; the ended entrance; the resting page (`probe-idle.mjs`); the fold in dark on the builder's probe (my dark cells read the dot); GM-5, GM-8 and GM-4b (in the release unchanged); G-HF-CAR-1; the ports' units.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is not ready until B1 and B2 are cured and read in both engines, with a `contents` wrapper and a seat with a site's filter transition beside the fade's own cells;
  - `cure.patch` is GM-12.

### Deviations

- My first runs of `cr14-alt` (WebKit 17:02 to 17:03, Chromium 17:03) ran on a build made before a fix to my own change: its first version did not type-check, and its build threw in the fade's frame callback. I moved those readings to `readings/critic-r14/stale-alt/`, rebuilt the page at 17:03:54, checked that the build carries both changes, and ran the part again (17:04 to 17:05). Every `cr14-alt` figure above is from that run.
- The ports were checked on an archive of atlas's line in my scratchpad, removed after; no file of atlas's worktree was written.
- `trees/cr14-alt` holds a change of mine to the cure. It is a reading for B1 and B2, in my own tree, and no lane's patch.

### Trees

`trees/cr14-base`, `cr14-r12`, `cr14-cure` and `cr14-alt` (29 MB each) hold archives of the release with round 12's GM-12, this round's, this round's with my reading, or none, with my witness builds; none holds anything of a branch, and their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal by literal path at 17:06, and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r14/` and my readings in `readings/critic-r14/`; the reading for B1 and B2 is `readings/critic-r14/alt-faces.diff`.

## Round 15

Written 2026-12-04 17:45 to 18:20 by an adversarial critic seat (claude-opus-5-5). It judges round 15's `ROOT.md`, `SITES.md`, `LANDING.md` and `cure.patch` (GM-12) against round 14's critique (B1, B2, S1 to S3), the orchestrator's ruling of 17:09 on S1 (the shadow's step accepted for 11.2.0 as a named residual), the brief, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b172fbfed`, read with `git log` in `~/Programming/.glass-release-1120` at 17:45 and 18:12: unchanged, the tags running to `v11.1.4` and `v11.2.0-rc.3`. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r15/tree.sh`):

- `trees/cr15-cure`: `b172fbfed` with `cure.patch` as I read it at 17:45 (`1275225c…`, kept as `readings/critic-r15/cure-as-read.patch`) committed. Its tree is `8ff26771…`, the tree LANDING names;
- `trees/cr15-alt`: `cr15-cure` with `letGo`'s two lines swapped, the faces' own filters given back before their fades are cancelled (`readings/critic-r15/alt-letgo.diff`). A reading, not this lane's patch; it does not clear B1 (below);
- `trees/cr15-altb`: `cr15-cure` with the same swap and each face's style read between the two (`readings/critic-r15/alt-letgo-flush.diff`, +3 −2). A reading, not this lane's patch.

The controls for round 14 are the round-14 critic's `trees/cr14-cure` (round 14's `cure.patch`, `5c45888f…`), read only. `cure.patch` and `rows/GM-12.patch` were `1275225c…` at 17:45 and at 18:12; `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…` are unchanged, and the two ports are byte-identical to `r12/o29/`. Dock-frames' `cure-11.1.2.patch` is `89d20ea8…`.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and cell, each closed in `finally`; no two of my browser runs overlapped (`readings/critic-r15/chain.log`). Trial reads by hand, 17:50 to 17:53 (Deviations). Then `tools/critic-r15/chain.sh`: WebKit's seven parts in one run, which took the lock at once (17:55 to 17:59), and Chromium's seven in one run (17:59 to 18:03). Then one WebKit run by hand for the region cells, which waited on the machine's WebKit lock behind other lanes' runs from 18:03 and ran at 18:11. The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

The page is the round-7 critic's (`tools/r10/slim`, fourier's dock shape `pdock`), built from each tree's own source under `guarded --light` (`tools/critic-r15/build-all.sh`, `readings/critic-r15/build.log`). The probes are the round-14 critic's `probe-c14.mjs` (held clock, pixels and the model) and `probe-c14rt.mjs` (the page's clock), the builder's `tools/r15/probe-s3.mjs`, `tools/r14/probe-veil.mjs` and `tools/r14/painted/probe.mjs` (fold, and `rj8` with `RJ_REFOLD=2`), all unchanged, and one of mine:

- `tools/critic-r15/probe-c15.mjs`: the round-14 critic's `probe-c14rt.mjs` (a red dot in the trailing persistent region; each frame read after its animation-frame callbacks, style and layout; the model) with a second change: `REFOLD=n` opens the dock again n animation frames after the fold, and `RECLOSE=m` folds it again m frames after that. Each row reads every dot, the real one and each copy's: its x, its model, its computed and inline `filter`, and the animations on it (`CSSTransition` or `Animation`, state, time). Modes: `direct`, `contents`, `tfilter`, `tall` as the round-14 critic's; `tlong` (`transition: filter 600ms linear`), `tdelay` (`transition: filter 200ms ease-out 60ms`), and `rfilter` (the persistent region itself, so its copy too, with `transition: filter 200ms ease-out`).

Every figure below is in `readings/critic-r15/sums.txt` (`tools/critic-r15/sums.sh`, with `sum-c15.py` and `sum-c15b.py`).

**What I ran besides:**

- **Stack** (`tools/critic-r15/stack.sh`, the builder's over `cr15-cure`'s root; `readings/critic-r15/stack.txt`): line for line LANDING's. GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of `2f2050b53`, `64ba4a8df` and `49cc730ea`; so do the surfaces lane's four and dock-safari's `landing-11.1.3.patch`. `cure.patch` (= `rows/GM-12.patch`) applies alone, over and under the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's (`47d01a5f…`), sharing no file with either; in one order (the release, both, then GM-12) nothing fails. Both give the tree `8ff26771…`. Dock-frames' release form `0f76cef5b` is an ancestor of `b172fbfed`. The shared hunks with dock-frames' `cure-11.1.2.patch` are LANDING's.
- **Type-check and units** (`tools/critic-r15/units.sh`, each under `guarded --light`): the src type-check on the cure is clean. The fade's test file: 12 of 12 on the cure; over round 14's source the two new cases fail (`expected [ FakeAnimation{ …(7) } ] to have a length of +0 but got 1`, `expected '' to be 'rgb(1, 2, 3)'`) and the ten before pass, as ROOT says. The lane's test files on the cure: 41 files, 393 passed, 1 expected fail, 1 skipped. On `cr15-alt` and `cr15-altb` the src type-check is clean and the fade's test file passes, 12 of 12.
- **Semver.** The cure names no custom property, export or attribute that the base and round 14 lack.
- **Ports.** Atlas's line is still at `c51ee18a6`. Each port applies on an archive of the line alone, and GM-6 over GM-5 (in my scratchpad, removed after). I did not type-check or unit-run them again: the bytes are unchanged and the round-13 critic ran them there (52 of 52).
- **Consumers**, read-only from `origin/master`: daraksha `2ae018b` (`SiteDock.vue`, `MotionPage.vue`, `StageSeat.vue`, `ControlsSeat.vue`, `PhraseTray.vue`, `HeadDock.vue`), fourier `8fa4188` (`AppDock.vue`, `StageDock.vue`), keyframes `fae4b7c4` (`TransportDock.vue`), sci-report `bbcbd503`, value.js `b447e4304`, Home Assistant `a820751bb`, gaggle `648b2b05`. Of these only fourier, daraksha and keyframes fill a persistent slot.
- **G-HF-CAR-1.** No carousel or deck file changed between `d515ec44b` and `b172fbfed` (`git diff --stat`), so the reading stands as written.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id.

## The verdict

Round 14's blocks and S3 are cured as read, in both engines:

- **B1** (a seat inside a `display: contents` wrapper): on the held clock the dot where the region now puts it reads 0.052 in the change's first frame (dark 0.043 and 0.038) and steps at most 0.124 a frame, open and fold, in both engines, as a seat without a wrapper does; on the page's clock it starts at 0 and steps at most 0.134 to 0.136 in Chromium and 0.21 in WebKit (the fade's own step over a long frame). Round 14 read 1.00 in the first frame there.
- **B2** (a site's own transition of a seat's `filter`, WebKit): on an open and a fold, `tfilter` and `tall` rise with the fade and never drop back, on both clocks; so do `tlong` and `tdelay`, which the builder did not read. No `CSSTransition` ever shows on the seat in a single change: lifting the inline first keyframe on the fade's second frame, while the fade's animation holds the filter, starts none.
- **S3**: the hold keeps `--dock-t` 0.800 and background alpha 0.0920 from the change on as it fades out, in both engines, where round 14 jumped to 1.000 and 0.1000 in the change's own task.

The fade's own cells read as the builder's: the fold at most 0.135 a place in Chromium and 0.21 in WebKit, the overlap never below 1; daraksha's veil in both orders with the seat within 0.001 of the host's value times the fade's strength; the rim's hand-off 0 at 0.849 (Chromium) and 0.79 (WebKit), then at most 0.158 and 0.161. The shadow's step at the fade's end with the veil set three frames after the fold reads 0.051 in Chromium and 0.050 in WebKit, the residual the ruling accepts.

GM-12 does not hold as cut, on one block, of round 14's B2's kind on a path the record did not read:

- **B1.** In WebKit, a change made before a running fade's second frame (a change back, or any second change) cancels the faces' fades and then takes their inline first keyframe away. That starts a site's transition of the seat's `filter` from the keyframe's value, and the new fade reads the transition's start as the seat's own filter. With the dock opened again one frame into a fold, the seat drops from 1 to 0 in one frame where it stands, stays at 0 for the whole fade, and comes back (0.95 to 1 of the way) in one frame at its end.

It clears with a three-line change that I read in both engines (`alt-letgo-flush.diff`, below). GM-5, GM-4b and GM-8 are in the release byte for byte, and the ports are unchanged.

## Blocking

### B1. GM-12 in WebKit: a change made in the fade's first frame takes a site's filter transition, which the fade's own write started, for the seat's own filter

**What happens.** `start()` writes each animation's first keyframe into the element's own style. On a face, this round's `step` takes that write away on the fade's second frame (`ownFilters()`), while the fade's paused animation still holds the face's `filter`, and WebKit starts no transition there. A change made before that frame goes through `fade()`, which calls `letGo()`: it cancels each face's fade and then gives the face its own filter back (`ownFilters()`), in that order and in one task. When the style is next resolved the animation is gone, so WebKit sees the face's own `filter` go from the write (`opacity(0)`, or `opacity(kept)` on a change back) to the site's value, and starts the site's transition from it. `fadeBy` then reads `own` from the computed `filter`, which is that transition's first value, so the new fade's keyframes run from `opacity(0) opacity(kept)` to `opacity(0) opacity(1)`: the seat shows 0 for the whole fade. When the fade lets go the transition has run most of its 200 ms, and the seat shows its value, 0.95 to 1, in one frame. Chromium starts no transition there and reads clean.

**The reading** (`probe-c15.mjs`, WebKit, the page's clock, the model; the seat's dot at the open place, where the dock opens again; `readings/critic-r15/webkit-c15-rf1x.json`, the trial read `webkit-c15-rf1.json`, `webkit-c15-rf1rc1*.json`, `webkit-c15-rf3rc2-region.json`). The dock is folded, then opened again n animation frames later; the reopen came 22 to 47 ms after the fold, and the fade's second frame 82 to 114 ms after it in the plain fold's reads:

| cell | the cure | `cr15-alt` (the swap alone) | `cr15-altb` (the swap and a style read) |
| --- | --- | --- | --- |
| `tfilter`, opened again in the fold's first frame | **1 → 0 in the first frame after the reopen** (83 and 96 ms after the fold, 2 reads), 0 to 243 ms, then **0 → 0.954 and 0 → 1 in one frame** at 277 and 272 ms; a `CSSTransition` on the seat from the reopen, and its fade's keyframes `opacity(0) opacity(1)` | the same: 1 → 0 at 77 ms, 0 → 1 at 250 ms | 1 throughout; no transition |
| `tall` (`transition: all 150ms ease`) | **1 → 0** at 85 and 80 ms, **0 → 0.998 and 0 → 1** at 271 ms | 1 → 0 at 92, 0 → 1 at 277 | 1 throughout |
| `tdelay` (`transition: filter 200ms ease-out 60ms`) | **1 → 0** at 85, **0 → 0.766** at 284 | 1 → 0 at 76, 0 → 0.956 at 262 | 1 throughout |
| `direct` (no site transition) | 1 throughout | 1 | 1 |
| `tfilter`, opened again in the fold's first frame and folded again one frame after (2 reads) | 1 → 0 at the open place (83 and 52 ms); where the dock folds to, **0.298 and 0.999 in one frame** at the last fade's end (396 and 286 ms) | 1 → 0 at the open place | at most 0.154 and 0.146 a frame at either place |
| `tfilter`, opened again three frames in and folded again two frames after | where the dock folds to the seat rises to 0.71 and takes **the last 0.29 in one frame** at 406 ms | not read | at most 0.21, then 0.099 |
| `tfilter` and `tall`, opened again two and three frames in (after the second frame) | the cure: at most the fade's own 0.21; the seat at the open place takes up the copy's 0.68 to 0.79 and rises | 0.21 | 0.21 |

Chromium (`chromium-c15-rf1x.json`, `-rf2x.json`, `-rf3x.json`, `-rf1rc1.json`): every cell on all three trees reads clean, the seat at 1 when the dock opens again in the fold's first frame, and no `CSSTransition` on it. A transition on the persistent region itself (`rfilter`, which reaches only its copy, since the region's own `filter` is never written) reads clean on the cure in both orders in WebKit (`webkit-c15-rf1rc1-region.json`, `-rf3rc2-region.json`): at most 0.144 and 0.21 a frame.

**Who meets it.** A seat whose site gives it an unlayered transition that covers `filter` (`transition: all`, or one naming `filter`), under Reduce Motion, in WebKit, when the dock changes again before the fade's second frame. No consumer's persistent seat that I read has one today (fourier's `pane-seat`, keyframes' Play, daraksha's `kf-face` and `StageSeat`s transition opacity, scale or colour, or take glass's layered transitions, which Reduce Motion zeroes). The second change has to come within about the first 80 to 110 ms of a change in WebKit, whose first frame after a change is long: a second press on a dock that opens and closes on a press, or a site that folds and opens the dock from the same signal.

**Why it blocks.** It is the round-14 B2 mechanism on a path that round's cure did not move: glass's own write of a seat's `filter` starts a site's transition in WebKit, and the seat then shows it. Here the seat is the one the dock comes back to, where it stood the whole time: it vanishes in one frame, stays gone for about 190 ms and comes back in one frame, a whole cut twice, in the engine Safari runs, under the setting meant to prevent cuts. ROOT says "nothing in the seat's own style changes when the fade lets go", and SITES tells sites with such a transition that "the seat rises with our fade and never drops back"; both hold for an open or a close, and neither for a change inside the fade's first frame. Round 14's critic blocked B2 on the same reach (no consumer has the transition today).

**To clear it** (`readings/critic-r15/alt-letgo-flush.diff`, read in `trees/cr15-altb`; a reading, not this lane's patch): in `letGo`, give each face its own filter back first, and resolve its style while the fade still holds the filter, then cancel the fade.

```ts
function letGo(): void {
    ownFilters();
    for (const [el, animation] of regionFades) void getComputedStyle(el).filter, animation.cancel();
    regionFades = [];
    handed = [];
}
```

The swap alone is not enough (`cr15-alt`, the table's second column): the cancel lands in the same style change as the restore, and WebKit still starts the transition. The builder should write the read as its own statement. On `cr15-altb` every cell above reads clean in WebKit, and Chromium reads as on the cure. Beside them, `cr15-altb` reads as the cure: the held clock's `direct`, `contents`, `pseudo`, `tfilter` and `tall` cells to the hundredth in both engines (0.052 in the first frame, then at most 0.124); the plain fold on the page's clock in all six modes (at most 0.21 in WebKit, 0.15 in Chromium); S3 frame for frame in both engines; the veil in both orders (the seat within 0.001 of the host's value times the fade's strength); the fold (0.21 in WebKit, 0.159 in Chromium, the overlap at 1); the rim's hand-off (0 at 0.79 and 0.85, then at most 0.165 and 0.158). The src type-check is clean and the fade's test file passes. The fade's unit test should gain the case: a change back one frame into a fold, and each face's inline `filter` is its own when its fade is cancelled (the fake animation can record the target's inline filter at `cancel()`).

## Should fix

- **S1. SITES' figures from earlier rounds that this round's reads do not give.** "the reopen's frame moved a 3-second animation of mine by 8 to 33 ms of its time in Chromium and 15 to 61 ms in WebKit": the builder's reads this round are 25 and 33.2 ms in Chromium and 86 and 108 ms in WebKit, over frames read 73 and 91 ms after the one before (`readings/r15/sums.txt`, `x-hold-lead`); the sentence's rule, that it is the page's own advance over that frame, holds. "no frame after carries more than about a tenth of the jump in Chromium or a sixth in WebKit": ROOT's own table this round reads 0.143 to 0.157 in Chromium, and I read 0.158; about a sixth in both.
- **S2. The unit test.** The new `display: contents` case fails on round 14's source at the wrapper's assertion, which is B1's, so no case bites on the second-frame lift alone; and none makes a change inside the fade's first frame (B1 above). One case covers both.
- **S3. SITES' paragraph on a seat's `filter` transition** goes with B1's cure, and should name its reading (a quick reopen).

## Notes

- **Round 14's B1, B2 and S3, read again** (held clock: `readings/critic-r15/<engine>-c14.json`, `-c14-dark.json`; page clock: `<engine>-c14rt.json`, `<engine>-c15-plain.json`; S3: `<engine>-s3.json`):

  | cell | engine | the cure |
  | --- | --- | --- |
  | `contents`, held clock, light and dark | both | 0.052 (dark 0.043 and 0.038) in the first frame, then at most 0.124 a frame; the copy falls from 1 |
  | `contents`, page clock | Chromium | 0 in the first painted frame, then at most 0.134 to 0.156 |
  | | WebKit | 0, then at most 0.21 |
  | `pseudo` (the region's own `::before`) | both | 1.00 in the first frame at the new place, the copy 1.00 at the old: named, not cured |
  | `tfilter`, `tall`, held clock (light; `tfilter` dark too) | both | 0.052 (dark 0.043), then at most 0.124 |
  | `tfilter`, `tall`, `tlong`, `tdelay`, a fold, page clock | Chromium | at most 0.132 to 0.146 |
  | | WebKit | at most 0.21 (the fade's own over a long frame), then 0.138 to 0.153; never back down |
  | S3: the hold's `--dock-t` and background alpha from the change | both | 0.800 and 0.0920 throughout its fade out (round 14: 1.000 and 0.1000), its strength 1, 0.91, 0.80, …, 0.065 |
- **What a persistent region paints itself.** Glass's own `.dock-persistent` paints nothing (`shell-regions.css`, and `dock.css` gives it `border-radius: inherit` only). None of the consumers I read paints a persistent region or puts text in one bare: daraksha's HeadDock positions its two regions; SiteDock's wrapper holds the Motion page's two `DockControl`s through a `Tooltip` trigger; fourier, keyframes and the other daraksha docks hold one component each. ROOT, SITES and the README name what is left, which the round-14 critic allowed. The other course that critic gave, the region taking the filter itself when nothing in it is placed against the dock's box, would leave nothing at full strength; that is the orchestrator's call under "nothing changes instantly", not a block of mine.
- **A seat a site puts in a region during the fade** (a keyed swap, a new element) takes no fade at the new place: the faces are the boxes the region held at the change. Round 12 faded the region's opacity, which covered it. The release cuts the whole dock, and the site's swap is its own change; daraksha's swap of Throw and Play starts its own `kf-fade` there. Not read.
- **LANDING's other lanes' hashes.** Since the builder's read, atlas-minor's `cure.patch` (`20a8344d…`), its rows `5-M-4` (`d19c1a2f…`) and `7-M-11-dialog` (`cf6dbb29…`) have moved. They apply neither way on `b172fbfed`, as LANDING says of them, and GM-12's stack is unchanged.
- **Not read by me this round:** the leak cells and the resting page (the copies' removal is round 14's, unchanged; the builder read `inf`); keyframes' shape; the ended entrance; a page's animation through a change back; B3's static band; a lens in a seat; daraksha's own Motion page; Safari; the ports' units.
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is ready once B1 is cured and read in both engines (a change in the fade's first frame with a site's `filter` transition, beside the fade's own cells); everything else in it holds as I read it;
  - `cure.patch` is GM-12.

### Deviations

- Before the chain I ran four short reads by hand, each under `guarded` (WebKit under `--exclusive webkit`), to try `probe-c15.mjs` and the cause: `try-chromium.json` (17:50), `try-webkit.json` and `try-webkit-r14.json` (17:51), `webkit-c15-rf1.json` and `webkit-c15-rf2.json` (17:52 to 17:53). Their figures agree with the chain's, and the table cites the trial read as a second read.
- `probe-c15.mjs` gained the `rfilter` mode after the chain's `rf` and `plain` parts had run, and before its own run at 18:11.
- `cr15-alt` does not clear B1; I kept its reads to show why the style read is needed.
- The ports were checked on an archive of atlas's line in my scratchpad, removed after; no file of atlas's worktree was written.

### Trees

`trees/cr15-cure`, `cr15-alt` and `cr15-altb` (29 MB each) hold archives of the release with this round's GM-12, alone or with one of my two readings, and my witness builds; none holds anything of a branch, and their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused their removal by literal path at 18:12, and I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. My tools are in `tools/critic-r15/` and my readings in `readings/critic-r15/`; the reading for B1 is `readings/critic-r15/alt-letgo-flush.diff`.

## Round 16

Written 2026-12-04 18:37 to 19:50 by an adversarial critic seat (claude-opus-5-5). It judges round 16's `ROOT.md`, `SITES.md`, `LANDING.md` and `cure.patch` (GM-12) against round 15's critique (B1, S1 to S3), the brief, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b172fbfed`, read with `git log` in `~/Programming/.glass-release-1120` at 18:37, 19:04, 19:34 and 19:49: unchanged, the tags running to `v11.1.4` and `v11.2.0-rc.3`. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r16/tree.sh`):

- `trees/cr16-cure`: `b172fbfed` with `cure.patch` as I read it at 18:37 (`c141ea8c…`, kept as `readings/critic-r16/cure-as-read.patch`) committed. Its tree is `7c959036…`, the tree LANDING names;
- `trees/cr16-r15`: `b172fbfed` with round 15's `cure.patch` (`1275225c…`) committed and this round's fade test copied in, for that test over round 15's source and over a mutation of `letGo`; deleted at 19:01 once read;
- `trees/cr16-alt`: `cr16-cure` with a change of mine for B1 and B2 below (`readings/critic-r16/alt.diff`, `dockMorphMeasure.ts` +21 −7, code +16 −6) and my two filter cases in the fade's test, committed. A reading, not this lane's patch.

The controls, each read only: the round-15 critic's `trees/cr15-cure` (round 15's `cure.patch`, `1275225c…`, with that critic's build) and the round-14 critic's `trees/cr14-base` (`b172fbfed` with no GM-12, and that critic's build). `cure.patch` and `rows/GM-12.patch` were `c141ea8c…` at 18:37, 19:34 and 19:49. `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…` are unchanged, and the two ports are byte-identical to `r12/o29/`. Dock-frames' `cure-11.1.2.patch` is `89d20ea8…`.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and cell, each closed in `finally`; no two of my browser runs overlapped (`readings/critic-r16/chain.log`). `tools/critic-r16/chain.sh`: WebKit's eleven parts in one run, which took the lock at once (18:45 to 18:49), then Chromium's eleven in one run, which waited on the machine's load from 18:49 and ran 19:11 to 19:15. Then `tools/critic-r16/write-chain.sh`, `write.sh` once per engine: Chromium's waited on the load from 19:19 and ran 19:21 to 19:23; WebKit's waited on the machine's WebKit lock and load from 19:23 and ran 19:45 to 19:47. Before the chain, one trial read in Chromium by hand at 18:41 (`try-chromium.json`). The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

The page is the round-7 critic's (`tools/r10/slim`, fourier's dock shape `pdock`), built from each tree's own source under `guarded --light` (`tools/critic-r16/build-all.sh`, `readings/critic-r16/build.log`). The probes are the round-14 critic's `probe-c14.mjs` (held clock, pixels and the model), the builder's `tools/r15/probe-s3.mjs`, `tools/r14/probe-veil.mjs` and `tools/r14/painted/probe.mjs` (`fold`, and `rj8` with the dock opened again two frames in), unchanged, and three of mine:

- `tools/critic-r16/probe-c16.mjs`: the round-15 critic's `probe-c15.mjs` (a red dot in the trailing persistent region, each frame read after its animation-frame callbacks, style and layout, by the model; `REFOLD=n` opens the dock again n animation frames after the fold, `RECLOSE=m` folds it again m frames after that), with two more modes and two earlier reopens. `tbright`: the site's stylesheet gives the dot `filter: brightness(0.9)` and `transition: filter 200ms ease-out`, so the face's own filter is not empty; `tinline`: the same filter in the dot's own style. `AT=task` opens the dock again in the fold's own task (a `MutationObserver` callback, after the fade has started), `AT=timeout` in a task of its own just after.
- `tools/critic-r16/probe-c16w.mjs`: `probe-c16.mjs` with the page writing `filter: brightness(0.5)` into the real dot's own style during the fade, as a `:style` binding does: in the fold's own task (`WRITE_AT=0`), in its first frame (1) and in its fourth (4), and in the first frame with the dock opened again in that frame; read on to 1.5 s after the fold.
- `tools/critic-r16/probe-c16s.mjs`: the page puts `box-shadow: 0 0 0 3px rgb(0, 160, 0)` in the open dock root's own style (as `<GlassDock style="…">` does), then folds it; each frame reads the root's own and computed `box-shadow` and each plate copy's, to 1.2 s after.

Every figure below is in `readings/critic-r16/sums.txt` (`tools/critic-r16/sums.sh`, with the round-15 critic's `sum-c15b.py` and `sum-c15.py`, the round-14 critic's `sum-c14.py`, the builder's veil, fold and hand-off sums, and my `sum-c16w.py`, `sum-c16w2.py` and `sum-c16s.py`).

**What I ran besides:**

- **Stack** (`tools/critic-r16/stack.sh`, the builder's over `cr16-cure`'s root; `readings/critic-r16/stack.txt`): line for line LANDING's. GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of `2f2050b53`, `64ba4a8df` and `49cc730ea`; so do the surfaces lane's four and dock-safari's `landing-11.1.3.patch`. `cure.patch` (= `rows/GM-12.patch`) applies alone, over and under the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's (`47d01a5f…`), sharing no file with either; in one order (the release, both, then GM-12) nothing fails. All three give the tree `7c959036…`. Dock-frames' release form `0f76cef5b` is an ancestor of `b172fbfed`, and the shared hunks with its `cure-11.1.2.patch` are LANDING's.
- **The capsule slot** (`tools/critic-r16/capsule.sh`, the builder's over my tree; `readings/critic-r16/capsule-over-gm12.txt`): `M-26.patch` (`6af83e43…`) applies over round 12's GM-12 and not over this round's, and the three-way merge meets the seven places LANDING names, at the same lines. Three of them (968, 1132 and 1275) sit on the lines beside the root's `box-shadow` writes that B2 below is about.
- **Type-check and units** (`tools/critic-r16/units.sh`, each under `guarded --light`): the src type-check on the cure is clean. The fade's test file: 13 of 13 on the cure; over round 15's source the new case fails (`expected -1 to be greater than 0`) and the twelve before pass, as ROOT says; over a mutation that reads each face's style before it gives the filter back (`readings/critic-r16/mut-read-first.diff`) it fails at the read (`expected 'read brightness(0.9) opacity(0), the …' to be 'read brightness(0.9), the fade paused'`). The lane's test files on the cure: 41 files, 394 passed, 1 expected fail, 1 skipped, as ROOT says. My three cases (`readings/critic-r16/unit-cases.diff`: the page writing a seat's filter in the fade's first and in its fourth frame, and a `box-shadow` in the root's own style through a fold) fail on the cure (`expected '' to be 'grayscale(1)'`, twice, and `expected '' to be '0 0 0 3px rgb(0, 160, 0)'`) and pass on `cr16-alt`, with a further `box-shadow: none` the page writes into the root's style during a later fade kept as well. On `cr16-alt` the src type-check is clean, the test type-check has the release's 2 errors only, and the lane's test files pass (41 files, 397 passed, 1 expected fail, 1 skipped, my three cases among them).
- **Semver.** The cure names no custom property, export or attribute that the base and round 15 lack.
- **Ports.** Atlas's line is still at `c51ee18a6`. Each port applies on the line alone, and GM-6 over GM-5 (`git apply --cached --check` in a scratch index over the line's tree, removed after; nothing of atlas's worktree written). I did not type-check or unit-run them again: the bytes are unchanged and the round-13 critic ran them there (52 of 52).
- **Consumers**, read-only from `origin/master`, each at the commit the round-15 critic read: daraksha `2ae018b`, fourier `8fa4188`, keyframes `fae4b7c4`, sci-report `bbcbd503`, value.js `b447e4304`, Home Assistant `a820751bb`, gaggle `648b2b05`. None gives a dock seat a transition that covers `filter`, none writes a seat's `filter` from script or a `:style` binding, and none puts a `box-shadow` in a `GlassDock`'s `style` (value.js's `:style` on its dock carries its ink properties only, and its dock does not fold).
- **G-HF-CAR-1.** No carousel or deck file changed between `d515ec44b` and `b172fbfed`, so the reading stands as written.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id.

## The verdict

Round 15's block is cured as read. In WebKit, with a site's transition that covers a seat's `filter` (`tfilter`, `tall`, `tdelay`, `tlong`, and two of mine, `tbright` and `tinline`, where the seat has a filter of its own), a dock opened again before the fade's second frame keeps the seat where it opens at 1 in every read, light and dark, and no `CSSTransition` ever shows on the seat; round 15's source, read beside it, drops the seat to 0 in one frame and brings it back in one frame 150 to 200 ms later, in every such read. The same holds for a reopen in the fold's own task and in the task after it, which no round read before, and for a dock folded again one and two frames after the reopen. Chromium reads clean on both trees, as before. The new unit case bites on round 15's source and on a mutation that reads before it restores. S1 and S3 are taken as read, and S2 by the new case. The fade's own cells read as the builder's (Notes).

GM-12 does not hold as cut, on two blocks of one kind, both older than this round and read by no round: the fade takes a site's own inline style away and never gives it back.

- **B1.** A `filter` the page writes into a persistent seat's own style during the 140 ms (a `:style` binding) is overwritten with the seat's filter from before the change, or removed, on the fade's second frame or when it ends. It never shows, and the seat keeps the wrong filter after the fade, in both engines.
- **B2.** A `box-shadow` in the dock root's own style (`<GlassDock style="box-shadow: …">`) is removed by the first change of the dock under Reduce Motion, and from then on the dock shows the stylesheet's shadow; during that fade the new box's glass carries the stylesheet's shadow too. Both engines.

No consumer meets either today. Each clears with a few lines that I read in both engines, with unit cases that fail on the cure and pass with them (`readings/critic-r16/alt.diff`, below). GM-5, GM-4b and GM-8 are in the release byte for byte, and the ports are unchanged.

## Blocking

### B1. GM-12: a `filter` the page writes into a persistent seat's style during the fade is taken away, and stays away

**What happens.** Where each face's fade is set, the fade records `own`, the face's own inline `filter` before the change (`""` for a seat whose filter comes from a stylesheet), and writes the fade's first keyframe into the face's style. `ownFilters()` then writes `own` back into the face's style without looking at what is there: on the fade's second frame, and from `letGo()` when the fade ends or the dock changes again. So a `filter` the page writes into the seat's style at any time during the 140 ms, as a `:style` binding does when its value changes, is overwritten with the value from before the change, or removed. It never shows: the fade's animation holds the face's `filter` while it runs, and when it lets go the write is gone. Nothing gives it back. Vue writes a binding's value again only when it patches it, so the seat keeps the old filter, or none, until the page's value changes again. On the release the dock never writes a seat's `filter`.

This is not this round's change: round 14's `letGo` gave the filter back at the end, and round 15 added the second frame. ROOT says of this round's `letGo` that at the fade's end "the read there costs one style resolution and changes nothing", and SITES tells sites that "a `filter` you set on a persistent seat stays, with ours after it, held where it stood when the dock changed for those 140 ms". Neither holds for a filter set during those 140 ms.

**The reading** (`probe-c16w.mjs`, `sum-c16w2.py`; `readings/critic-r16/<engine>-write0.json`, `-write1.json`, `-write4.json`, `-write1-rf.json`). The page writes `brightness(0.5)` into the dot's style during a fold; the last row is read about 1.5 s after the fold:

| cell | engine | the release (`cr14-base`) | round 15 and the cure | `cr16-alt` |
| --- | --- | --- | --- | --- |
| written in the fold's own task, in its first frame and in its fourth (`direct`) | Chromium | shows in the next frame (40 to 64 ms); kept | never shows; 1.5 s after, the dot's own filter is empty and its computed `none`, in every read on both trees | shows when the fade ends (175 to 195 ms), in one frame; kept |
| | WebKit | shows in the next frame (107 to 145 ms); kept | never shows; empty and `none`, in every read on both trees | shows when the fade ends (246 to 253 ms), in one frame; kept |
| the same with the site's `transition: filter 200ms ease-out` (`tfilter`) | Chromium | the site's transition runs to it (by 241 to 271 ms); kept | never shows; empty and `none` | shows when the fade ends (175 to 193 ms), in one frame, the site's transition not run; kept |
| | WebKit | the site's transition runs to it (by 278 to 350 ms); kept | never shows; empty and `none`; round 15, written in the fourth frame, shows it in one frame at the fade's end (253 ms) and then runs back to `none` on the site's transition | shows when the fade ends (241 to 267 ms), in one frame; kept |
| written in the first frame with the dock opened again in that frame (`direct`) | Chromium | not read | never shows; empty and `none` | shows from the next frame (80 ms) under the reopen's fade; kept |
| | WebKit | not read | never shows; empty and `none` | shows from the next frame (87 ms) under the reopen's fade; kept |

**Who meets it.** A site that writes the `filter` of an element in a persistent region (a `:style` binding, or script) within 140 ms of a change of the dock under Reduce Motion: a seat greyed by a state that changes with the fold, such as a Play seat dimmed while a film plays, or one bound to the scroll that folds the dock. None of the consumers I read writes a seat's `filter` today. It needs no particular timing within the 140 ms, and it is the same in both engines.

**Why it blocks.** The fade changes a site's own style for good, and the site cannot see that it did: its binding holds the value it set, and the seat shows another. Nothing the record names covers it ("a write the page makes meanwhile is not copied" is about the copies). It is the mechanism of the last two rounds' blocks, glass's own write of a seat's `filter`, reaching past the fade; a fade may hold a site's value for its 140 ms; it may not replace it.

**To clear it** (`readings/critic-r16/alt.diff`, its filter part; read in `trees/cr16-alt`, a reading, not this lane's patch): record beside `own` the value the fade wrote, and give `own` back only while the face's style still holds that value. A value the page has written since is the page's.

```ts
let regionFades: Array<[el: HTMLElement | SVGElement, fade: Animation, own: string, wrote: string]> = [];

function ownFilters(): void {
    for (const [el, , own, wrote] of regionFades) {
        // A filter the page has written there since is the page's.
        if (el.style.getPropertyValue("filter") !== wrote) continue;
        if (own) el.style.setProperty("filter", own);
        else el.style.removeProperty("filter");
    }
}

// where each face's fade is set
const fade = fadeIn(el, kept);
regionFades.push([el, fade, own, el.style.getPropertyValue("filter")]);
```

This round's cure is untouched by it: at a change in the fade's first frame the face still holds the first keyframe, so `letGo` gives `own` back under the fade as this round has it. On `cr16-alt`, opened again in the fold's first frame (`tfilter`, `tall`, `tdelay`) the seat stays at 1 with no transition, folded again one frame after it steps at most 0.188 in Chromium and 0.139 in WebKit, and a fold alone (`direct`, `contents`, `tfilter`) at most 0.205 in Chromium and 0.21 in WebKit, the fade's own step over a long frame, in both engines (`<engine>-rf1-alt.json`, `-rf1rc1-alt.json`, `-plain-alt.json`).

What it leaves: the fade's keyframes still hold the face at `own` for the 140 ms, so the page's value shows when the fade ends, in one frame in both engines, whatever transition the site gives that `filter` (in Chromium the site's transition does not run at all: it starts none on a property a script animation is running; the table's `tfilter` rows). ROOT names a host's change during the fade as one that "runs under the fade and shows when it ends"; it should say the change lands in one frame there, or the fade should end on the face's live filter. That is the orchestrator's call under "nothing changes instantly", as the shadow's was in round 15, not a block of mine.

### B2. GM-12: a `box-shadow` in the dock root's own style is taken away by the first change under Reduce Motion

**What happens.** `GlassDock` passes its attributes to its root, so a site's `style` on the dock (`<GlassDock style="box-shadow: none">`, or a `:style` binding with a shadow) lands in the root's own style. Under Reduce Motion `fade()` begins with `root.style.removeProperty("box-shadow")`, to lift a running fade's stand-down for its read; sets `box-shadow: none` there while the copies carry the shadow; and its `done` ends with `root.style.removeProperty("box-shadow")`. So the first change of the dock under Reduce Motion removes the site's shadow from the root's style, whether or not a fade was running, and nothing puts it back: from then on the dock shows the stylesheet's shadow. During that first fade the incoming glass carries the stylesheet's shadow as well, since the read comes after the removal, so a site that turned the shadow off sees it fade in on the new box. On the release the dock never writes its root's `box-shadow`.

**The reading** (`probe-c16s.mjs`, `sum-c16s.py`; `readings/critic-r16/<engine>-shadow.json`). The page puts `0 0 0 3px rgb(0, 160, 0)` in the open dock's style, then folds it:

| tree | engine | the root's own `box-shadow` during the fade | the glass copies during the fade (leaving; arriving) | the root's own and computed `box-shadow` 1.2 s after |
| --- | --- | --- | --- | --- |
| the release (`cr14-base`) | Chromium and WebKit | the site's, throughout (the release cuts, with no copies) | none | the site's; the site's |
| the cure | Chromium and WebKit | `none` | the site's ring; the stylesheet's `0 0 12px` shadow at 0.12 | empty; the stylesheet's `0 0 12px` shadow |
| `cr16-alt` | Chromium and WebKit | `none`, marked `important` | the site's ring; the site's ring | the site's; the site's |

**Who meets it.** Any site that puts a `box-shadow` in a `GlassDock`'s own `style`, on a dock that changes under Reduce Motion, from the first change on, in both engines. None of the consumers I read does today.

**Why it blocks.** As B1: the fade takes a site's own style away for good, here with no timing at all, on every collapsing dock that carries one. The round-15 ruling on the shadow (its last part going in one frame when a host turns it off by a rule during the fade) is about a host's rule; it does not reach a value the fade removes from the host's own style.

**To clear it** (`alt.diff`, its shadow part; read in `cr16-alt`): keep the root's own `box-shadow` while a fade holds the shadow off, write the stand-down so that a write of the page's can be told from it (a page's write drops the `important` priority), and give the root's own value back where the stand-down still stands, both for the read and at the end.

```ts
/** The root's own `box-shadow` (its style's, or "") while a fade holds the shadow off. */
let ownShadow: string | null = null;
const shadowBack = (root: HTMLElement) => {
    // A shadow the page has written there since (its write drops the priority) is the page's.
    if (ownShadow === null || root.style.getPropertyPriority("box-shadow") !== "important") return;
    if (ownShadow) root.style.setProperty("box-shadow", ownShadow);
    else root.style.removeProperty("box-shadow");
};
// fade(), for the read: shadowBack(root), where it removed the property;
// fade(), the stand-down: ownShadow = root.style.getPropertyValue("box-shadow");
//                         root.style.setProperty("box-shadow", "none", "important");
// done: shadowBack(root); ownShadow = null, where it removed the property.
```

With it both glass copies carry the site's shadow and the root has it back at the end. The capsule slot's M-26 meets the same three lines (its conflicts 1, 6 and 7), so its re-cut takes this with it.

## Should fix

- **S1. ROOT and SITES on a seat's own filter and the dock's own style** go with B1 and B2: ROOT's "the read there costs one style resolution and changes nothing" and SITES' "a `filter` you set on a persistent seat stays, with ours after it, held where it stood when the dock changed for those 140 ms" hold, once B1 is cured, for a filter set before the change; one set during the fade shows when the fade ends. SITES should say so, and should tell sites that a `style` they put on the dock is kept (B2).
- **S2. The new unit case reads the order of calls.** It passes only when the face's style is resolved by `getComputedStyle`; a cure that resolved it by a layout read would fail it while doing the same in WebKit. ROOT says the case "reads the order, not the transition". A note on what the case can tell, not a defect.

## Notes

- **Round 15's B1, read again** (`probe-c16.mjs`, the page's clock, the model; the open place is where the dock opens again; `readings/critic-r16/<engine>-rf1.json`, `-rf1b.json`, `-at-task.json`, `-at-timeout.json`, `-rf1-dark.json`, `-rf2.json`, `-rf3.json`, `-rf1rc1.json`, `-rf3rc2.json`). In WebKit the fold's first frame came 63 to 95 ms after the fold, and every reopen in the first frame, in the fold's own task or in the task after came 30 to 47 ms after it, before that frame; in Chromium the reopens came 17 to 35 ms after the fold, and its first frame 30 to 65 ms after it:

  | cell | engine | round 15 (`cr15-cure`) | the cure (`cr16-cure`) |
  | --- | --- | --- | --- |
  | `direct`, `contents`, opened again in the fold's first frame | WebKit | 1 throughout | 1 throughout |
  | `tfilter`, `tall`, `tdelay`, `tlong`, `tbright`, `tinline`, the same (the cure read twice but `direct`, `contents`) | WebKit | at the open place **1 → 0 in one frame** (81 to 95 ms after the fold), a `CSSTransition` on the seat from that frame, and **0 → 0.96, 1, 0.72, 0.28, 1 and 0.92 in one frame** at 266 to 286 ms | 1 throughout; no transition, in all twelve reads |
  | `tfilter`, `tall`, opened again in the fold's own task (`AT=task`) and in the task after (`AT=timeout`) | WebKit | **1 → 0** at 75 to 110 ms, **0 → 0.94 to 1** at 231 to 268 ms | 1 throughout; no transition |
  | `tfilter`, `tall`, dark, opened again in the first frame | WebKit | **1 → 0** at 77 and 78 ms, **0 → 1** at 248 ms | 1 throughout; no transition |
  | `tfilter`, `tall`, opened again two frames in | WebKit | the seat at the open place takes up its copy's 0.79 and rises, at most 0.21 a frame | the same |
  | `tfilter`, `tall`, three frames in | WebKit | takes up 0.706 and 0.714, at most 0.21 | takes up 0.706, at most 0.21 |
  | `tfilter`, `tall`, opened again in the first frame and folded again one frame after | WebKit | at the open place **1 → 0** at 80 and 76 ms; at the folded place **0 → 1 in one frame** at 379 and 364 ms | at most 0.141 and 0.144 a frame at either place; no transition |
  | `tfilter`, opened again three frames in and folded again two frames after | WebKit | at the folded place **0.304 in one frame** at 428 ms; a transition from 233 ms | at most 0.21, then 0.097; no transition |
  | every cell above, opened again in the first frame, in the fold's own task, in the task after, and dark | Chromium | 1 throughout; no transition | 1 throughout; no transition (the six transition modes read twice) |
  | `tfilter`, `tall`, opened again two frames in | Chromium | takes up its copy's 0.906 and 0.851; at most 0.149 a frame | takes up 0.85 and 0.852; at most 0.15 |
  | `tfilter`, `tall`, three frames in | Chromium | takes up 0.847 and 0.79; at most 0.115 | takes up 0.79 and 0.766; at most 0.116, and 0.175 before the reopen (the fold's own step over a 37 ms frame) |
  | `tfilter`, `tall`, opened again in the first frame and folded again one frame after | Chromium | at most 0.136 and 0.204 | at most 0.134 and 0.135 |
  | `tfilter`, opened again three frames in and folded again two frames after | Chromium | at most 0.15, then 0.108 | at most 0.21 (the fold's own step over a 38 ms frame), then 0.099 |

- **The fade's own cells** on the cure, one read each (`readings/critic-r16/<engine>-plain.json`, `-c14.json`, `-c14-dark.json`, `-s3.json`, `-veil-before.json`, `-veil-after3.json`, `-fold.json`, `-rj8-refold2.json`):

  | cell | engine | the cure |
  | --- | --- | --- |
  | a fold alone, the page's clock (`direct`, `contents`, `tfilter`, `tall`, `tlong`, `tdelay`, `tbright`): the largest one-frame step at either place | WebKit | 0.21 (the fade's own step over a long frame), then 0.138 to 0.146; no transition, never back down |
  | held clock (pixels), the dot where the region puts it: `direct`, `contents`, `tfilter`, `tall`, open and fold | WebKit | 0.052 in the first frame, then at most 0.124 a frame |
  | the same, dark: `contents`, `tfilter` | WebKit | 0.043, then at most 0.124 |
  | `pseudo`, the region's own `::before` | WebKit | 1.00 in the first frame at the new place (named, not cured) |
  | S3: the hold's `--dock-t` and background alpha from the change on; its strength | WebKit | 0.800 and 0.0920 throughout; 1, 0.91, 0.80, 0.678, 0.549, 0.419, 0.291, 0.171, 0.065, then gone |
  | daraksha's veil 60 ms before the fold: the seat where the dock goes, its largest step; the seat against the host's value times the fade's strength | WebKit | 0.032; within 0.001 |
  | the veil three frames after the fold: the same | WebKit | 0.231, the host's own region falling 0.279 over the same frame; within 0.001 |
  | the shadow's step at the fade's end, the veil three frames after (the named residual) | WebKit | 0.053 |
  | the fold on scroll: the largest one-frame step; the overlap's lowest strength; the first frame | WebKit | 0.21; 1; the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0 |
  | the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | WebKit | 0 at 0.79; 0.171 |
  | a fold alone, the page's clock (the seven modes): the largest one-frame step at either place | Chromium | 0.145 to 0.151, then 0.13 to 0.141; no transition; the new place never steps down and the old never up (both engines) |
  | held clock (pixels): `direct`, `contents`, `tfilter`, `tall`, open and fold | Chromium | 0.052 in the first frame, then at most 0.124 |
  | the same, dark: `contents`, `tfilter` | Chromium | 0.043 and 0.038, then at most 0.124 |
  | `pseudo` | Chromium | 1.00 in the first frame at the new place (named, not cured) |
  | S3 | Chromium | as WebKit, frame for frame |
  | the veil 60 ms before the fold | Chromium | 0.082 over a 33 ms frame, the host's region falling 0.178 over it; within 0.001 |
  | the veil three frames after the fold | Chromium | 0.15; within 0.001 |
  | the shadow's step at the fade's end, the veil three frames after | Chromium | 0.056 |
  | the fold on scroll | Chromium | 0.15; 1; the first frame as WebKit's |
  | the rim's hand-off, opened again two frames into the fold | Chromium | 0 at 0.849; 0.161 |

- **Not read by me this round:** the leak cells and the resting page; keyframes' shape; the ended entrance; a page's animation through a change back (`probe-xh`); B3's static band; a lens in a seat; daraksha's own Motion page; Safari; the ports' units; the whole suite (the builder's run, `readings/suites/r16-cure.*`, has 2887 tests and 39 failing, as ROOT says).
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is ready once B1 and B2 are cured and read in both engines (a page's write of a seat's `filter` during the fade, and a `box-shadow` in the dock's `style`, beside the change-back cells and the fade's own cells); round 15's block is cured as read, and everything else in it holds as I read it;
  - `cure.patch` is GM-12.

### Deviations

- A second trial in Chromium, queued at 18:46 while my chain's WebKit part was running, I stopped at 18:52 before the guard admitted it, so that my seat never held two runs; nothing of it ran.
- `cr16-alt` changed twice after its first build: the shadow part, then its stand-down marked by its priority (19:04), each rebuilt before any browser read of it; every read of `cr16-alt` is of its last build.
- My three unit cases were added to `cr16-cure`'s test file for one run each and taken out again (`git -C` on the tree's own path); the tree's committed source is the cure's.

### Trees

`trees/cr16-cure` and `trees/cr16-alt` (29 MB each) were deleted at 19:48 once every reading above was taken, and `trees/cr16-r15` (28 MB) at 19:01; each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Each is remade by `tools/critic-r16/tree.sh` from `readings/critic-r16/cure-as-read.patch` (and, for `cr16-alt`, `alt.diff`; its commits are in `cr16-alt-log.txt`). The controls `cr15-cure` and `cr14-base` are other seats' and were read only. My tools are in `tools/critic-r16/` and my readings in `readings/critic-r16/`; the readings for B1 and B2 are `alt.diff`, `unit-cases.diff`, `<engine>-write*.json` and `<engine>-shadow.json`.

## Round 17

Written 2026-12-04 21:04 to 21:41 by an adversarial critic seat (claude-opus-5-5). It judges round 17's `ROOT.md`, `SITES.md`, `LANDING.md` and `cure.patch` (GM-12) against round 16's critique (B1, B2, S1, S2), the orchestrator's ruling of 19:50 (GM-12's last round: take the round-16 critic's read cure as it reads, with its three unit cases; a new case is a residual for 11.2.1's reduced-motion lane unless it is a regression against `b172fbfed` for a site that exists today), the brief, the owner's laws and the consumers.

**Base.** `release/11.2.0` at `b172fbfed`, read with `git log` in `~/Programming/.glass-release-1120` at 21:04 and 21:27: unchanged, the newest tags `v11.1.4` and `v11.2.0-rc.3`. At 21:37 its head was `a1f55e7a0` (committed 21:31:50), the slider press row landed in an amended form (`CHANGELOG.md`, `useDockHold.ts`, the slider's `styles.css` and two tests; the lane's `cure.patch` `48276b44…` no longer reverse-applies, on its `CHANGELOG.md` hunk). In a scratch archive of `a1f55e7a0` (docs/ left out, removed after) `cure.patch` applies alone and over the sheet lane's `cure.patch`; GM-12 shares no file with that commit. My reads are of `b172fbfed`; none of them was taken again over `a1f55e7a0`. My trees, each an archive with docs/ left out, its own git root and `node_modules` a link (`tools/critic-r17/tree.sh`):

- `trees/cr17-cure`: `b172fbfed` with `cure.patch` as I read it at 21:04 (`d9774934…`, kept as `readings/critic-r17/cure-as-read.patch`) committed. Its tree is `c7330a41…`, the tree LANDING names; in a scratch index, round 16's `cure.patch` (`c141ea8c…`), then the round-16 critic's `alt.diff` (`1e8e53a7…`), then its `unit-cases.diff` (`380ea738…`) give the same tree, so this round's change is those two files and nothing else;
- `trees/cr17-r16`: `b172fbfed` with round 16's `cure.patch` committed (tree `7c959036…`), the browser control and the tree for the three cases over round 16's source;
- `trees/cr17-base`: `b172fbfed` alone, the release control;
- `trees/cr17-alt`: `cr17-cure` with a change of mine for the finding below (`readings/critic-r17/alt.diff`, `dockMorphMeasure.ts` +4 −13, code +3 −11, and `layers.css` +7), committed. A reading, not this lane's patch.

`cure.patch` and `rows/GM-12.patch` were `d9774934…` at 21:04 and at 21:37. `rows/GM-5.patch` `6372b3b2…`, `rows/GM-4b.patch` `dae84744…`, `rows/GM-8.patch` `08ac83a6…`, `o29/GM-5.patch` `52f0aa03…` and `o29/GM-6.patch` `26f03bc1…` are unchanged, and the two ports are byte-identical to `r16/o29/`. Dock-frames' `cure-11.1.2.patch` is `89d20ea8…`.

**Browser runs.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and cell, each closed in `finally`; no two of my browser runs overlapped (`readings/critic-r17/chain.log`). One trial in Chromium by hand (queued 21:11:55, run after a wait on the load, done 21:16:34; `trial-chromium.json`); then `tools/critic-r17/chain.sh`: WebKit's five parts in one run, queued 21:17:22, admitted 21:21:21 after a wait on the load, run to 21:24:27; Chromium's five, queued 21:24:33, admitted 21:27:16, run to 21:29:49; then the `alt` part in one WebKit run (queued 21:29:55, admitted 21:33:36 after a wait on the machine's WebKit lock, run to 21:34:30) and one Chromium run (21:34:54 to 21:35:40). The guard refused or stopped no run. Chromium: Playwright's headless shell 149.0.7827.55. WebKit: Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

The pages: the round-7 critic's (`tools/r10/slim`, fourier's dock shape `pdock`), built from each tree's own source under `guarded --light` (`tools/critic-r17/build-all.sh`), for the round-16 critic's probes as they stand (`probe-c16w.mjs`, `probe-c16s.mjs`, `probe-c16.mjs`) and the round-14 critic's `probe-c14.mjs`; and mine, `tools/critic-r17/slim` (built by `tools/critic-r17/build.sh` into each tree's `slim-dist-c17`): the same `pdock` mount with two params, `vs`, a `box-shadow` the site gives the dock through a Vue `:style` binding on `GlassDock` (as `<GlassDock style="box-shadow: …">` does), and `vf`, a `filter` it gives the trailing persistent seat the same way; either may end in `!important`. My probe `tools/critic-r17/probe-c17v.mjs` opens the dock, folds it, reads every frame for 1.2 s, opens it again and reads 1.2 s more: the root's own `box-shadow` and its priority, its computed `box-shadow`, each plate copy's part, shadow and filter, and the seat's own `filter` with its priority. Every figure below is in `readings/critic-r17/sums.txt` (`tools/critic-r17/sums.sh`; my `sum-c17v.py`, the round-16 critic's `sum-c16s.py`, `sum-c16w.py` and `sum-c16w2.py`, the round-15 critic's `sum-c15b.py`, the round-14 critic's `sum-c14.py`, the lane's `sumveil.py` and `sumhost.py`).

**What I ran besides:**

- **Units** (each under `guarded --light`, one at a time): the src type-check on the cure is clean (`cure.tsc-src.txt`). The fade's test file: 16 of 16 on the cure; on `cr17-r16` with the cure's test file the three new cases fail (`expected '' to be 'grayscale(1)'`, twice, and `expected '' to be '0 0 0 3px rgb(0, 160, 0)'`) and the thirteen before pass (`r16-fade-unit.txt`). The lane's test files on the cure: 41 files, 397 passed, 1 expected fail, 1 skipped, as ROOT says (`cure-units.txt`). Two cases of mine (`priority-cases.diff`: a `box-shadow` the root's own style gives with `!important`, and a `filter` a seat's own style gives with `!important`, each through a fold) fail on the cure (`expected '0 0 0 3px rgb(0, 160, 0) ' to be '0 0 0 3px rgb(0, 160, 0) important'`, and the same for `brightness(0.9)`; `cure-priority-fade-unit.txt`); added for one run and taken out again with `git -C` on the tree's own path.
- **Stack** (`tools/critic-r17/stack.sh`, the builder's over `cr17-cure`'s root; `stack.txt`): line for line LANDING's. GM-4b, GM-8 and GM-5 reverse-apply, each with the patch-id of `2f2050b53`, `64ba4a8df` and `49cc730ea`; so do the surfaces lane's four and dock-safari's `landing-11.1.3.patch`. `cure.patch` (= `rows/GM-12.patch`) applies alone, over and under the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's (`48276b44…`), sharing no file with either; in one order (the release, both, then GM-12) nothing fails. Dock-frames' release form `0f76cef5b` is an ancestor of `b172fbfed`, and the shared hunks with its `cure-11.1.2.patch` are LANDING's.
- **Semver.** The cure names no custom property, export or attribute that the base and round 16 lack.
- **Ports.** Atlas's line is still at `c51ee18a6`. Each port applies on the line alone, and GM-6 over GM-5 (`git apply --cached --check` in a scratch index over the line's tree, removed after; nothing of atlas's worktree written). Not type-checked or unit-run again: the bytes are unchanged and the round-13 critic ran them there (52 of 52).
- **Consumers**, read-only from `origin/master`, at the commits the round-16 critic read: daraksha `2ae018b`, fourier `8fa4188`, keyframes `fae4b7c4`, sci-report `bbcbd503`, value.js `b447e4304`, Home Assistant `a820751bb`, gaggle `648b2b05`. One `GlassDock` carries a `style` binding, value.js's (`:style="heldInkStyle"`), whose object holds four ink custom properties and no `box-shadow`. None puts a `box-shadow` in a dock's `style`, none writes a seat's `filter` from script or a `:style` binding, and none gives a dock root's `box-shadow` or a seat's `filter` an `!important`.
- **G-HF-CAR-1.** The base has not moved since round 16, so the reading stands as written.
- **The record.** ROOT.md, SITES.md and LANDING.md pass `register-lint.pattern`; no added src comment carries an internal id; SITES has no internal id and ends "Thanks,\nMike".

## The verdict

Round 16's two blocks are cured as read, in both engines, by the round-16 critic's own probes on my tree: a `filter` the page writes into a persistent seat's style in the fold's own task, its first frame or its fourth (with and without the site's filter transition), or in the first frame with the dock opened again, is kept, where round 16 loses it in every cell; a `box-shadow` the page writes into the open root's style is kept through a fold, where round 16 ends on the stylesheet's. The three unit cases bite on round 16's source and pass on the cure. The fade's own cells I read again (held clock, light and dark; a reopen in the fold's first frame; a fold again one frame after) read as round 16 and its critic read them, to the thousandth where the clock is held. The round's change is the read cure and its cases, byte for byte.

GM-12 holds as code under the ruling: nothing I found is a regression against `b172fbfed` for a site that exists today. It does not hold as recorded, on one finding (F1), which the record has to carry before the outward note goes:

- **F1.** For the case B2 was framed on, a `box-shadow` in `GlassDock`'s own `style` given through Vue (`<GlassDock style="box-shadow: …">`, or a `:style` binding), the stand-down never reaches a frame. `GlassDock` renders again in the change's own task, after the fade has started (`settle()` clears the leaving face), and Vue writes the site's whole style back into the root, `box-shadow` included and without the stand-down's priority. So from the change's first frame the root paints the site's shadow on the new box at full strength, the arriving glass copy paints it there as well, and when the fade ends that copy goes in one frame. Both engines, light and dark, open and fold. ROOT's B2 table ("the root's own `box-shadow` during the fade: `none`") and SITES ("the glass of both shapes carries your shadow through the fade") were read with a script write after Vue's render only. No consumer puts a `box-shadow` in a dock's `style`, and the release shows the shadow on the new box in one frame too (it cuts the whole dock), so under the ruling this is a residual for 11.2.1, and the record must name it. A root cure that writes nothing into the root's style clears it in a few lines (`alt.diff`, below); taking it now is the orchestrator's call.

## Blocking

### F1 (the record). A `box-shadow` in the dock's own `style`, given through Vue, is never stood down

**What happens** (the path read from the source; the probe reads its effect). `play()` under Reduce Motion calls `settle()`, which sets `leavingLayer` to `null`, and then `geometry.fade()`. Both run in the post-flush watcher of the change's render. The reactive write queues another render of `GlassDock`, which Vue's flush runs at once, after `fade()` has written `box-shadow: none !important` into the root's style. The root's template is `v-bind="$attrs"` merged with glass's own props, so each render builds a new style object from the site's `style` attribute, and Vue's `patchStyle` writes every key of it (`style[key] = value`): the site's `box-shadow` replaces the stand-down, priority empty. The first script after the flush (a microtask queued with the fold) already reads the site's value in the root's style, with all five plate copies up. Nothing writes the stand-down again. `shadowBack` sees no `important` and leaves the root as it is, so the end state is right: that part of B2 holds.

**The reading** (`probe-c17v.mjs`, `sum-c17v.py`; `readings/critic-r17/<engine>-v.json`, `trial-chromium.json`). The site gives the open dock `:style="'box-shadow: 0 0 0 3px rgb(0, 160, 0)'"`, then the page folds it and opens it again:

| tree | engine | the root's own `box-shadow` while the copies are up | the glass copies | the root's own `box-shadow` 1.2 s after each change |
| --- | --- | --- | --- | --- |
| the release (`cr17-base`) | Chromium and WebKit | (no copies; the dock cuts) | none | the site's, its priority kept |
| round 16 (`cr17-r16`) | Chromium and WebKit | the site's, priority empty, in every row of fold and open, light and dark (12 to 16 rows in Chromium, 11 to 13 in WebKit) | both carry the stylesheet's shadow (round 16 had taken the site's away at the end of the open before, and its read comes after its removal) | empty after each |
| the cure (`cr17-cure`) | Chromium and WebKit | the site's, priority empty, in every row of fold and open, light and dark (13 and 16 rows in Chromium, 11 and 12 in WebKit), from the first script after the flush (21.8 ms after the fold in Chromium and 33 ms in WebKit, before the fold's first frame); the root's computed shadow the site's in every row | both carry the site's shadow | the site's |
| the same, the site's value with `!important` | Chromium and WebKit | the site's, `important` (Vue writes the priority) | both carry it | the site's, **its priority dropped** |

**What the site sees.** From the change's first frame the new shape's shadow is painted twice: once by the root at full strength, once by the arriving glass copy at its fade's strength. The old shape's copy fades out. When the fade ends the arriving copy goes in one frame, at full strength. For an opaque ring the doubled paint does not show; for a translucent shadow of alpha `a` the new shape's shadow stands at up to `1 − (1 − a)²` during the fade and drops by `a(1 − a)` in one frame at its end (by the model, not read in pixels: 0.12 for a shadow 0.14 deep, as glass's own is at rest). The release shows the shadow on the new shape in one frame and nothing more, so the end step is the cure's own.

**Who meets it.** Any site with a `box-shadow` in a `GlassDock`'s `style`, at every change under Reduce Motion, in both engines. None of the consumers does today. SITES asks every site to report "a doubled shadow" while telling a site with a shadow in the dock's `style` that "the glass of both shapes carries your shadow through the fade".

**Why it blocks the record, not the code.** Under the ruling a new case that no site meets today is a residual, and this one is not worse than the release on the frame the release cuts. But ROOT's B2 cell and SITES' line were read only with a script write made after Vue's render, which no site does, and for the case they name (`<GlassDock style="box-shadow: …">`) they are wrong as read. ROOT, SITES and LANDING's release-note line must say that a `box-shadow` in the dock's own `style` shows on the new shape from the first frame of every change, beside the glass's own copy of it, and drops by that copy at the fade's end; and that an `!important` on it is not kept after a change. The builder's two named residuals ("a `box-shadow` the page writes … during the fade") are the same mechanism and understate its reach: no write during the fade is needed.

**A root cure** (`readings/critic-r17/alt.diff`, read in `trees/cr17-alt`, a reading, not this lane's patch): stand the root's shadow down by an attribute and a rule, so glass never writes the root's style. Vue writes only the attributes it rendered, so `data-fading` stays while the fade runs; an author-`!important` declaration in `@layer components` wins over the site's inline value without a priority, and a site's own inline `!important` still wins over it.

```ts
// fade(), for the read (where it called shadowBack(root)):
root.removeAttribute("data-fading");
// the stand-down (where it recorded ownShadow and wrote none !important):
root.setAttribute("data-fading", "");
// done (where it called shadowBack(root) and cleared ownShadow):
root.removeAttribute("data-fading");
// ownShadow and shadowBack go.
```

```css
/* layers.css, in @layer components */
.glass-dock[data-fading] {
    box-shadow: none !important;
}
```

Read on `cr17-alt` beside the cure, in both engines (`<engine>-alt-v.json`, `-alt-shadow.json`, `-alt-write1.json`, `-alt-veil-after3.json`; the WebKit part 21:33:36 to 21:34:30 under the lock, Chromium's 21:34:54 to 21:35:40):

| cell | engine | the cure | `cr17-alt` |
| --- | --- | --- | --- |
| the site's `box-shadow` through Vue, light and dark, fold and open: the root's computed shadow while the copies are up | Chromium | the site's ring in every row (13 to 16 rows) | `none` in every row (0 of 13 to 16 the ring); the root's own style the site's throughout, never written by glass |
| | WebKit | the site's ring in every row (11 to 13) | `none` in every row (0 of 11 to 13) |
| the same: the glass copies; the root's own style after each change | both | both carry the ring; the site's | both carry the ring; the site's |
| the site's value with `!important` | both | the ring in every row; after each change the site's, priority dropped | the ring in every row (a site's inline `!important` wins over the rule, so it still paints beside the copies); after each change the site's, `important` |
| the page's script write into the open root's style (`probe-c16s`) | both | the root's own `none` during the fade; the site's after | the root's own style the site's throughout, its computed `none` during the fade; the site's after |
| a seat's filter through Vue (`seat`) | both | kept; the root's own `none`, `important`, during each fade | kept; the root's own style empty throughout |
| the page writes the seat's filter in the fade's first frame (`direct`, `tfilter`) | Chromium | shows when the fade ends (167 to 173 ms); kept | shows when the fade ends (175 and 180 ms); kept |
| | WebKit | shows at 244 and 247 ms; kept | shows at 240 and 243 ms; kept |
| daraksha's veil three frames after the fold: the shadow's step at the fade's end; the seat against the host's value times the fade's strength | Chromium | 0.056; within 0.001 | 0.056; within 0.001 |
| | WebKit | 0.052; within 0.004 | 0.050; within 0.001 |

On `cr17-alt` the src type-check is clean and the fade's test file passes 16 of 16, the round-16 critic's shadow case among them; my root priority case passes there and the seat's still fails (`alt-fade-unit.txt`, `alt-priority-fade-unit.txt`). `alt.diff` is `dockMorphMeasure.ts` +4 −13 (code +3 −11) and `layers.css` +7, and it removes the priority marker and so both of the builder's named shadow residuals and the root's half of S1. It adds an attribute the root carries for the fade's 140 ms, which the record would name beside `[data-copy]` for tests; the capsule slot's re-cut meets the same three places (conflicts 1, 6 and 7), each a single line. I read none of the other cells on it.

## Should fix

- **S1. The priority of a site's own value.** `ownShadow` and a face's `own` are read with `getPropertyValue`, which drops the priority, and are written back without it. A `box-shadow` the root's own style gives with `!important`, or a `filter` a seat's own style gives with `!important`, is kept after a change but loses its priority, for good where a script set it (a Vue binding writes it again on its component's next render). It shows only where a stylesheet `!important` rule sets the same property on that element; I found none in glass's dock rules or the consumers. My two unit cases read it; `alt.diff` clears the root's, and the seat's needs the priority recorded with `own` and written back with it. A residual for 11.2.1, to be named.
- **S2. My `seat-imp` browser cell did not take.** The seat's style held no `filter` on any of the three trees, the release included, so the browser read of a seat's `!important` filter is the unit case alone. The plain `seat` cell (`brightness(0.5)` through Vue) is kept through a fold and an open on all three trees in both engines.

## Notes

- **Round 16's B1, read again** (`probe-c16w.mjs`, `sum-c16w2.py`; `readings/critic-r17/<engine>-write0.json`, `-write1.json`, `-write4.json`, `-write1-rf.json`). The page writes `brightness(0.5)` into the dot's own style during a fold; the last read is about 1.5 s after it:

  | cell | engine | the release (`cr17-base`) | round 16 (`cr17-r16`) | the cure |
  | --- | --- | --- | --- | --- |
  | written in the fold's own task, its first frame and its fourth (`direct`) | Chromium | shows in the next frame (30 to 46 ms after the fold); kept | never shows; 1.5 s after, the dot's own filter is empty and its computed `none`, in all three | shows when the fade ends (167 to 187 ms), in one frame; kept |
  | | WebKit | shows in the next frame (93 to 135 ms); kept | never shows; empty and `none` | shows when the fade ends (242 to 245 ms), in one frame; kept |
  | the same with the site's `transition: filter 200ms ease-out` (`tfilter`) | Chromium | the site's transition runs to it (by 236 to 257 ms); kept | never shows | shows when the fade ends (168 to 173 ms), in one frame; kept |
  | | WebKit | the site's transition runs to it (by 278 to 331 ms); kept | never shows | shows when the fade ends (245 to 247 ms), in one frame; kept |
  | written in the first frame with the dock opened again in it (`direct`) | Chromium | not read | never shows | shows from the next frame (56 ms), under the reopen's fade; kept |
  | | WebKit | not read | never shows | shows from the next frame (87 ms), under the reopen's fade; kept |

  ROOT's figures, read again within a read's spread. What it leaves (the page's value lands in one frame at the fade's end, and a site's own transition of it shows no frame) is the residual the ruling accepted, and ROOT and SITES name it.
- **Round 16's B2, read again** (`probe-c16s.mjs`, `sum-c16s.py`; `<engine>-shadow.json`; a script write into the open root's style, after Vue's render). Both engines: on the release the site's ring throughout; on round 16 the root `none` during the fade, one glass copy carrying the stylesheet's `0 0 12px` shadow and the other the ring, and at the end the root's style empty and its computed shadow the stylesheet's; on the cure the root `none` (the stand-down) during the fade, both glass copies the ring, and the ring in the root's style at the end. As ROOT says, for a script write. F1 is the same case written by Vue.
- **A seat's `filter` given through Vue** (`seat`, `brightness(0.5)` on the trailing persistent seat): kept through a fold and an open on all three trees, in both engines; the cure's root holds the stand-down (`none`, `important`) through both fades when the site's `style` carries no shadow.
- **The fade's own cells** on the cure, one read each:

  | cell | engine | the cure |
  | --- | --- | --- |
  | held clock (pixels), `contents` and `tfilter`, light, open and fold | both | 0.052 in the first frame, then at most 0.124 a frame |
  | the same, dark | Chromium | 0.043 (open) and 0.038 (fold), then at most 0.124 |
  | | WebKit | 0.043, then at most 0.124 |
  | opened again in the fold's first frame (`tfilter`, `tall`): the seat at the open place | Chromium | 1 throughout; no transition (the reopen 21 to 24 ms after the fold) |
  | | WebKit | 1 throughout; no transition (the reopen 40 ms after the fold) |
  | the same, folded again one frame after (`tfilter`): the largest step at either place | Chromium | 0.144 and 0.132; no transition (round 16: 0.142 and 0.134) |
  | | WebKit | 0.145 and 0.139; no transition (round 16: 0.152 and 0.138) |

- **Not read by me this round:** a fold alone on the page's clock, S3's hold, the veil 60 ms before the fold, the fold on scroll, the rim's hand-off, the leak cells, keyframes' shape, a lens in a seat, daraksha's own Motion page, Safari, the ports' units, and the whole suite (the builder's run, `readings/r17/suite-diff.txt`: 2890 tests on the cure, 39 failing, none only on the cure).
- **Per row, for LANDING's column:**
  - GM-4b, GM-8 and GM-5 have landed;
  - GM-12 is ready to land on its own once ROOT, SITES and LANDING carry F1 and S1 as residuals (and say SITES' shadow line as read); its code holds under the ruling as I read it. Taking `alt.diff` as well would clear F1, the builder's two named shadow residuals and the root's half of S1, and would need its cells read again by the builder (the shadow, the veil three frames after, the units);
  - `cure.patch` is GM-12.

### Deviations

- One trial of my probe in Chromium by hand (21:11 to 21:16, `trial-chromium.json`), before the chain; nothing else of mine ran beside it.
- My two priority cases were added to `cr17-cure`'s test file for one run, and the cure's test file was copied into `cr17-r16` for one run; each was taken out again with `git -C` on the tree's own path. Each tree's committed source is the patch's.
- The `seat-imp` cell's setup did not take on any tree (S2); I did not chase why the seat's `:style` with `!important` reached no style there.

### Trees

`trees/cr17-base` and `trees/cr17-r16` (29 MB each) were deleted at 21:30 once their readings were taken, and `trees/cr17-cure` (30 MB) and `trees/cr17-alt` (29 MB) at 21:36; each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Each is remade by `tools/critic-r17/tree.sh` from `readings/critic-r17/cure-as-read.patch` (and `r16/cure.patch` for `cr17-r16`; for `cr17-alt`, `alt.diff` over `cr17-cure`; the commits are in `cr17-cure-log.txt` and `cr17-alt-log.txt`), and its pages by `tools/critic-r17/build-all.sh` and `build.sh`. My tools are in `tools/critic-r17/` (the page in `tools/critic-r17/slim`) and my readings in `readings/critic-r17/`; F1's are `<engine>-v.json`, `trial-chromium.json` and `<engine>-alt-*.json`, S1's `priority-cases.diff` and `cure-priority-fade-unit.txt`.
