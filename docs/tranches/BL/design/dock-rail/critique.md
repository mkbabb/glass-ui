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
