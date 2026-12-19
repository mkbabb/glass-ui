# The 11.4.0 landing, part 1: the critique

## Round 1

The critic seat (claude-opus-5-5). The first attempt ran on 17 December from 13:34 and was cut
by the 5-hour limit at 19:36, before it wrote this file; the Mac has rebooted since. This
attempt (19 December, from 12:34) read that attempt's tree, patches and readings, kept what
held, and read the findings again in both engines.

**What was read.** `release/11.4.0` at `11d827d9f`, unchanged since 16 December 18:51: 42
commits on `6d061ebb1`, which is `v11.3.1^{commit}`. The worktree `.glass-release-1140` is
clean at that commit. The critic's tree (`trees/c-head`, made on 17 December) was a git archive
of the head without `docs/`, its own git root, with `node_modules` linked to the main checkout's
and the 11.4.0 packages resolved from `pkgs/` by the landing's own aliases. Its branch `land`
has the head's `src`, `tests`, `tests-visual`, `demo`, `scripts`, both manifests and
`.bundle-ratchet` blob for blob. It also held one branch for each lane's cure and each fix,
each with the same `src` and `tests` as the commit it names. LANDING.md, ROOT.md, SITES.md
and CHANGELOG-11.4.0.md were read in full, as were the five lanes' LANDINGs and
rulings, every fix commit (8, 9, 16, 17, 26 to 29, 37 to 42), the head's diff of the public
surface against 11.3.1, and the consumers' manifests at their origin/master.

**Verdict: holds after fixes.** Three blocking items, each an edge of a fix this landing
built. Each has a witness that is red on the head in Chromium 149 and Playwright WebKit 26.5,
and each has a cure that is green in both: `critique-r1/critic-r1.patch` (sha256
`ee26f8878c9d8b13…`, 5 files, +67 −7, two unit witnesses included), which applies on
`11d827d9f` as it stands. The three cures are new commits on top; nothing on the branch moves.

### Blocking

**1. Fix 2 (the dip's `moving`): a second press made while the last seat settles starts the
slide twice.** Under Reduce Motion, press Next, then press it again 180 or 240 ms later. The
first press's seat scrolled the strip, so its `rest()` comes later, from its idle timer or its
`scrollend`, during the second dip's out leg. `rest()` lowers `moving` whatever is in flight,
and `index` already names the third slide. So `active && !moving` turns true while the strip
still sits at the second slide's seat (1,036 px at 1440; 382 px at 390). It turns false at the
third slide's seat (2,072; 764) and true again once that seat rests: start, stop, start, with 1
to 13 frames running before the seat. The fix's commit subject, its CHANGELOG line here ("so
the slide pressed for starts its figure once") and LANDING's fix 2 row each say it starts once.

- Readings (`critique-r1/r1b/readings/dip-head-{chromium,webkit}.log`, `critic-dip.mjs` on the
  rows harness built from the head; light and dark, 1440 and 390, gaps of 120, 180 and 240
  ms): Chromium 8 of 12 red (every cell at 180 and 240 ms); WebKit 9 of 12 red (the same
  eight, and 390 light at 120 ms). The same counts as the first attempt's films of 17
  December (`second/readings/`).
- Unit witness (`second/witness.patch`, `snap-travel.test.ts`): `[false, true, false, true]`
  on the head, `[false, false, false, true]` with the cure (`r1b/readings/witness-unit.txt`).
- Cure: in `rest()`, `if (!dip) moving.value = false;`. A dip seats and rests on its own, and
  `reveal()` already lowers `moving` where no seat follows. Motion allowed is untouched: a dip
  exists only under Reduce Motion. On the cure, gaps of 105 to 240 ms read 16 of 16 in both
  engines, and the landing's own `dipmoving` 8 of 8 in both (`readings/trial-*`).

**2. Fix 3 (B9) is not whole on the reduced fade: a `stop()` off the page writes 0 and the
part comes back invisible.** `fadeReduced`'s `drawn()` is `Number(getComputedStyle(el).opacity)`.
For a node off the page (a view `KeepAlive` has put away), that style reads `""`, so `drawn()`
is 0. The fix made `stop()` write `drawn()` to the node's own style, so the part comes back at
opacity 0. BM-3's cure brought it back at the sheet's 1, so this is worse than the lane left
it. The same holds after a fade has landed: a `stop()` off the page writes 0 over the 1 written
at the landing. Three more edges of the same handle:
- On the page, a `stop()` after the landing writes whatever the page draws then (a class's
  0.4) into the inline style, which outlives the class. The spring path does nothing there.
- `retarget()` off the page starts the new fade from 0.
- In WebKit, a `stop()` on a `display: none` node writes 1, the fade's end, where it was drawn
  at 0.72.

The interface's own text says that once a playback ends `state()` reads "where the body was
left". Commit `549d7b638` says the player "writes the value it already knows … at both ends of
the reduced fade". The CHANGELOG line here says the end is written "whether or not the element
is shown at that moment (… a page `KeepAlive` has put away)". None of the three holds on this
path.

- Readings (`r1b/readings/player-head-{chromium,webkit}.log`, `critic-player.mjs`; light and
  dark, 1440 and 390): under Reduce Motion, Chromium 16 of 20 red (only "not rendered, mid
  fade" holds there), WebKit 20 of 20 red. With motion allowed, 20 of 20 hold in both. On
  BM-3's cure (`player-bm3red-*`) the off-page cells are red too, but the part shows at 1.
- Unit witness (`playSpring.test.ts`, getComputedStyle stubbed to read `""` off the page, as
  both engines do): `{ value: 0 }` on the head, `{ value: 1 }` with the cure.
- Cure: the fade keeps where it left the body, as the spring path does (`left`). Until it ends
  it reads its opacity off its own clock, `from + (to - from) * progress`. A `stop()` after an
  end does nothing. On the cure the critic's player cells read 40 of 40, and the landing's own
  B9 and B10 cells 24 of 24 and 28 of 28 with their 4 controls, in both engines.
- No glass part calls `playSpring`, and SITES says no site mounts it yet. It is a new public
  name in this release, and daraksha's letter offers it.

**3. Fix 5: a readout wider than the slider's row runs off the screen.** The row is "the
nearest ancestor longer than the slider on its axis". Put the slider in a card that is longer
than the slider but shorter than its readout, and the card is the row. The clamp's floor,
`-room-start`, then wins over its ceiling, and the readout stands from the card's left edge to
past the screen's right edge. Fixture `cards`: three cards across a 358 px row with a 16 px
margin, each 114 px with 12 px of padding, and a 90 px slider in the last showing "N
milliseconds" (the capsule is 135 px). On the head the readout spans 260 to 395 at 390 and
1,310 to 1,445 at 1440, 5 px past the screen. The ruling: "clamped inside the slider's
containing row, so it never leaves the screen". The fix's subject and LANDING's fix 5 say
"stays inside its row and the screen".

- Readings (`r1b/readings/readout-head-{chromium,webkit}.log`, `critic-readout.mjs`; light and
  dark, 1440 and 390, at 0 and at 100): `cards` 8 of 8 red in each engine; `cellpad`, a padded
  cell wider than the readout, 8 of 8 hold.
- Cure: the row is the nearest ancestor longer than the slider and at least as long as the
  readout (three lines in `placeBody`). On the cure `cards` and `cellpad` read 16 of 16 in
  both engines (the readout at 239 to 374 at 390, over the row's own space), and the landing's
  `ends`, `narrow` and `boxless` read 20 of 20 in both. On 17 December, the rows set right to
  left and scaled by 0.8 at either end of the screen read 128 of 128 in Chromium, head and
  cure together.

### What holds

| Claim | Read | Result |
|---|---|---|
| The five `cure.patch` files are the ones LANDING names | sha256 of each | `3e11b78163a6d9ac`, `92ae03e8ca2a7562`, `f6ac98cadb6ee13a`, `135b51db605c97d1`, `38bb0ca61113b732`, as LANDING gives them |
| Each lane lands as its cure | each lane's range on the branch against its `cure.patch`, every added and removed line (`second/readings/lines.txt`) | rows 770 of 770, BM-13 108 of 108, BM-5 2,797 of 2,797, BM-6 1,665 of 1,665; BM-3 differs only in the comment over the reduced block in `carousel/styles.css`, whose merge keeps both lanes' halves and changes no declaration |
| The rows lane's rows apply only as their merge | each row patch in turn with `git apply --cached` on a scratch index of the base | F-13 applies; F-16 and F-17 then fail at `useDeckSnap.ts`, and LF-27 fails at `card/README.md` once 205 is in |
| The manifests | the head's `package.json` and lock | `@mkbabb/fourier` ^0.2.0 a dependency; keyframes.js ^6.6.1 as peer and dev; the lock carries fourier 0.2.0, keyframes.js 6.6.1 (which depends on value.js 4.3.0 exactly) and value.js 4.3.0, each with its integrity |
| Fix 1, the lift | `rows-fix.mjs` `shadow` and `stop`, the rows cure against the head | 0 of 8 to 8 of 8 each, in both engines (17 December) |
| Fix 2, one press | `dipmoving` | 4 of 8 to 8 of 8 in both engines (17 December); the double press is blocking item 1 |
| Fix 3, B9 | `bm3-player.mjs`, BM-3's cure against the head | 4 of 24 to 24 of 24 in both engines; the reduced fade's `stop()` is blocking item 2 |
| Fix 4, B10 | the same | WebKit red on the cure (4 of 28 in this film; LANDING's film read 16 of 28) to 28 of 28; Chromium 28 of 28 on both, as LANDING says |
| Fix 5, the ruling's witness | `probe-land.mjs` `narrow` | 0 of 8 to 8 of 8 in both engines (17 December); a row narrower than the readout is blocking item 3 |
| Fix 6, `portClip` | `boxless` | 0 of 8 to 8 of 8 in Chromium (17 December) and in WebKit (read again today, `r1b/readings/bm5-boxless-webkit.log`) |
| Fix 7, the veil's seat | the critic's probe A on BM-6's cure; probe A and the veil's new cells on the fix | Chromium 8 failed of 16 to 32 of 32 (17 December); WebKit the same, read today (`r1b/readings/bm6/`) |
| The type check after the build | both halves of `npm run typecheck` | rc 0 and rc 0 |
| The unit suite | `--maxWorkers=2`, with CI's eight docs files | 3,397 passed, 5 expected failures, 1 skipped; the 3 failures are the boot graph's build arm, which needs a demo built in the same run. LANDING's 14 of 14 on a fresh demo build is in its log, not read again |
| The pack | `npm pack --dry-run` on the built head | 3,381,181 B unpacked, the ratchet's number |
| The sweep, WebKit | BM-3's sweep on the head, 68 pages, 1440 light and 390 dark | 84 and 83 short, 34 off G-2, 17 and 18 travel, 0 long, 10 cut per view: the 10 cut legs LANDING reads in Chromium, and BM-3's own short and off-compositor counts |
| BM-6 with the 11.4.0 packages | BM-6's six witnesses through the aliases, Chromium | 274 of 274 |
| Semver | the head's source surface against 11.3.1 | New names, each a row's: `playSpring` and its three types on `/motion` (BM-3 row 5), the Slider's `knob` and `expand`, ToggleGroup's `activation`, Card's `corner="room"`, and `moving` on CarouselItem's slot, `useCarousel()` and `useDeckSnap()`. The Slider's `loupe` is deprecated in place. No public export is removed (`springProjection`'s exports served the token script and the tests only). `.published-roster` is unchanged. The custom properties that go are the Slider's own and the loupe's, none documented. `CarouselContext` gains a required field, which its CHANGELOG line names. The version is 11.3.1 and Playwright 1.61.1 |
| Consumers, each at origin/master | their manifests | fourier's `web/` pins glass 11.1.0, keyframes.js 6.3.0, value.js 4.2.0, and `@mkbabb/fourier` by `file:` at 0.2.0, which meets glass's ^0.2.0; daraksha pins glass 11.1.4, keyframes.js 6.6.0, value.js 4.3.0; keyframes.js depends on value.js 4.3.0 exactly; value.js asks `^6.0.0`; sci-report's dashboards pin glass 7.0.0; no `package.json` in hassio-config or gaggle names glass. Each pin below 6.6.1 moves first, as rule 1 of SITES.md says. BM-3's SITES already names the second value.js copy fourier and atlas would carry on 4.2.0 |

Read in the build seat's logs and not run again here: `test:browser`'s other eleven files
(153 of 153), the exits gate's part 4 in both engines, BM-13's fit (27 of 30 in each engine,
the 3 its question 1), BM-5's rounds 1 to 3 (112 and 106), BM-3's every cell in Chromium,
`verify:package` with its install, and Firefox. Each log gives the count LANDING gives.

### Notes, not blocking

1. **The boot graph's ceiling** (commit 39). The gate moves from 506 to 550 KiB for value.js
   4.3.0's CSS colour grammar, which the demo's shell loads only because `oklchToLinear`
   shares a module with `cssToOklch`. LANDING names the root, a leaf in value.js for the
   conversions, and calls it a library row. The cost is not the demo's alone: any site that
   draws the aurora's still ground at boot loads about 40 KB more script through the same
   module once it is on value.js 4.3.0. That is neither among the owner's questions nor in
   SITES.md. Part 2 can put it to him with its default (ship, and the value.js leaf as the
   next row) and name it in the letter to each site that mounts the aurora at boot.
2. **The rows lane's commits.** The brief asks for the lane's rows by `git am`, with a re-cut
   at its root for one that does not apply. Commit 1 holds F-13, F-16 and F-17 and commit 2
   holds 205 and LF-27, each split by file. The merge is the lane's own `cure.patch`, and the
   rows do not apply in sequence (above). It is recorded in LANDING, and no commit on the
   branch can move now.
3. **The gate roster's byte-sync row** now names `tests/styles/spring-curves.test.ts`, and its
   predicate says "the generator's fixed point holds the curve itself". That fixed point is
   read in `tests/composables/motion/springTokenMirror.test.ts`. Both pass; the row could name
   the second file.
4. **ROOT.md** says `trees/` is empty and removed. That held when the build seat wrote it;
   this critic's first attempt made its trees there afterwards. Every one is removed now, each
   with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and the folder with them.
5. **Part 2's stacking** stands as LANDING gives it. The three cures touch `useDeckSnap.ts`'s
   `rest()`, `playSpring.ts`'s `fadeReduced` and `Slider.vue`'s `placeBody` row walk. Glide
   changes the Slider's step, not `placeBody`, and shape changes the readout's corner, so
   neither patch meets these lines. The texts change too: the CHANGELOG lines for the
   Carousel's `moving`, for `playSpring` and for the readout hold once the cures land, and
   SITES needs no new sentence.

### Readings and tools

- `critique-r1/critic-r1.patch`: the three cures with their two unit witnesses.
  `critique-r1/critic-trial.patch`: the same cures without the tests.
- `critique-r1/r1b/`: this attempt's tools (`run.sh`, the three probes, `bm6-run.sh`) and
  readings: Chromium and WebKit for the three edges, WebKit for `boxless` and the veil's seat,
  and the unit witnesses on the head and on the cure.
- `critique-r1/second/`: the first attempt's second pass of 17 December, from 18:12. It holds
  the same three edges in both engines, the patch comparison, the consumers and the sweep in
  WebKit.
- `critique-r1/readings/`, `critique-r1/tools/`: the first attempt's first pass, from 13:34.
  It holds each fix's bite in both engines, the trial cure's films, the build, the type
  check, the unit suite and the pack.
- No tree is left. Every run went through `guarded`, WebKit's under `--exclusive webkit`. Each
  probe opened one browser, a context per cell, and closed both in `finally`. No server or
  browser of this seat is running.

## Round 2

The critic seat (claude-opus-5-5), 19 December from 14:55 to 15:40. I read `release/11.4.0` at
`330fe1b00`: 46 commits on `6d061ebb1`, the 42 that round 1 read unchanged, with commits 43 to
46 on top. I also read LANDING.md, ROOT.md, CHANGELOG-11.4.0.md, SITES.md, the four new commits
in full, and round 2's readings in `readings/r2/`. The critic's tree (`trees/c2`) was a git
archive of the head without `docs/`, its own git root, with `node_modules` linked to the main
checkout's and the 11.4.0 packages resolved from `pkgs/` by the landing's aliases. Its `src`,
`tests`, `demo`, `scripts`, both manifests and `.bundle-ratchet` match the branch's blob for
blob. A second ref, `r1src`, reversed the three cures' `src` hunks, and its three files are
`11d827d9f`'s blob for blob. A third ref, `trial-room`, held this round's cure.

**Verdict: holds after fixes.** One blocking item, an edge of commit 45 and of fix 5 under it.
Its witness is red on the head in Chromium 149 and Playwright WebKit 26.5 (build 2311) and
green on a cure in both: `critique-r2/critic-r2.patch` (sha256 `8f9ee42b483e59c2`, one file,
+4 −2). The cure applies on `330fe1b00` as it stands. Commits 43 and 44 hold every edge I
tried, in both engines.

### Blocking

**1. Commit 45 (the readout's row): where the screen's edge cuts the slider itself, a readout
wider than the slider runs off the screen by the cut part.** `placeBody` floors each room at 0
(`before = near(Math.max(0, start - lo) / scale)`, and `after` the same way). The ride's clamp
lets the readout stand no further in than the slider's own cut end. This happens wherever a
held slider sits in a card that peeks past the screen's edge: a row that scrolls across, or a
page that clips its overflow. The walk to the row is correct, and the floor undoes it at the
last step.

- Fixtures (`critique-r2/tools/bm5/harness.ts`, the landing's BM-5 page with three more):
  - `slidercut`: a 90 px slider in a 110 px card, the screen's right edge cutting 28 px of the
    slider, with the page's overflow clipped.
  - `slidercut&side=left`: the same at the left edge.
  - `scrollcut`: 120 px cards in a row that scrolls across, scrolled so the right edge cuts a
    100 px slider by 30 px.
  - Each shows "N milliseconds" (135 px) under Tab, at 0 and at 100.
- Readings (`critique-r2/readings/readout-{chromium,webkit}.log`, `readout.mjs`; light and
  dark, 390 and 1440):
  - On the head, 0 of 24 in each engine. The readout stands at 283 to 418 on a 390 screen,
    −28 to 107 at the left, and 285 to 420 in the scrolling row. At 1440 it is 1,333 to 1,468
    and 1,335 to 1,470.
  - On `r1src` they are red too, and so are round 2's own `cards` and `cutcard`.
- A readout narrower than the slider meets the same floor at the cut end
  (`readout-short-*.log`, "100%" over the cut end). On the head it rides the thumb off the
  screen: 8 of 16 red in each engine, every cell where the thumb stands on the cut side.
- Every text that states the rule says it never happens:
  - the commit subject, "so it stays on the screen";
  - the sheet's comment, "so it never leaves the screen";
  - the CHANGELOG line here, "Either way it stays on the screen";
  - BM-5's ruling, "so it never leaves the screen".
- Cure: drop the two floors, so the room on a cut side is negative. The walk already picks a
  row whose part on the screen holds the readout, so `hi - lo >= readout`, and the clamp's
  floor (`lo - start`) never passes its ceiling (`spare + hi - end`).
- Readings on the trial:
  - The three cut fixtures read 24 of 24 in each engine, and every readout ends at the
    screen's edge: 255 to 390, 0 to 135, 1,305 to 1,440.
  - `cards`, `cutcard` and `cellpad` read 8 of 8 each (`cellpad` in WebKit alone).
  - The landing's `ends`, `narrow` and `boxless` (`probe-land.mjs`, copied) read 20 of 20 in
    each engine.
  - The rows set right to left and scaled by 0.8 at either end of the row read 64 of 64 in
    each engine.
  - The short readout reads 16 of 16 in each engine. At the cut end it now stands at the
    screen's edge beside its thumb (346 to 390, the thumb at 398 to 418), not over it.
  - The slider unit files read 77 of 77.
- Part 2 meets the cure: the four patches stack on the trial as on the head
  (`readings/stack.txt`). Glide's `Slider.vue` hunks apply clean.
- Not read on the trial: the type check (the cure removes two calls and adds no name), the pack
  (`slider.js` loses about 20 B, so commit 46's ratchet binds again), and BM-5's rounds 1 to 4.
  The build seat reads these with the cure.

### What holds

| Claim | Read | Result |
|---|---|---|
| Commit 43: `rest()` lowers `moving` only with no dip running | the code. Every path that ends a dip lowers `moving` or leaves it to a seat whose own rest lowers it: the dip's seat (`seat()` raises it, its rest lowers it), `reveal()` with no seat (a press back to the slide on show, a finger, a wheel) | holds; no path leaves `moving` raised once the dip has ended |
| The same, three presses | the critic's unit cells (`critique-r2/tools/critic-r2.deck.test.ts`): three presses, the second and third each made while the last seat settles; and a finger that drops the dip after an earlier seat's rest | head 2 of 2 (the third slide starts once, at its own seat and at rest); `r1src` 0 of 2 (`readings/unit.txt`) |
| The same, in both engines | round 2's `dip.mjs` films, read in `readings/r2/` | red 8 of 16 under Reduce Motion on round 1's head in each engine, green 16 of 16 on the cure, motion allowed 16 of 16 on both, as LANDING gives them |
| Commit 44: the fade's clock is the page's fade | `fade.mjs`: a reduced fade in (0 to 1) and out (1 to 0.2), `stop()` and `retarget()` at 30, 60, 90 and 120 ms on the page. The page's opacity is read, then the handle is stopped or retargeted in the same task, then the opacity is read again | 48 of 48 under Reduce Motion and 48 of 48 with motion allowed, in each engine, head and `r1src` alike. The largest jump is 0 in Chromium and 0.0075 in WebKit, against a 0.02 bound. `getComputedTiming().progress` is the eased progress in both engines, so the handle writes what the page draws |
| Commit 44, off the page | round 2's `player.mjs` and `bm3-player.mjs` films, read in `readings/r2/` | Reduce Motion red 16 of 20 (Chromium) and 20 of 20 (WebKit) on round 1's head; 20 of 20 on the cure in each engine; B9 24 of 24, B10 28 of 28 and controls 4 of 4 in each |
| Commit 45: `cards` and `cutcard` | `readout.mjs` on the head and on `r1src` | head 16 of 16 in each engine; `r1src` 0 of 16; `cellpad` 8 of 8 on both (WebKit) |
| Commit 45, the landing's cells | `probe-land.mjs` `ends`, `narrow`, `boxless` on the head | 20 of 20 in each engine |
| Commit 46, the ratchet | `readings/r2/head-pack-diff.txt` | +445 B in four files, 954 files, 3,381,626 B, as the subject gives it |
| The unit witnesses | `readings/r2/unit.txt`; and on the critic's tree the deck, player and slider files | 2 of 68 red on round 1's head with the cures' tests, 68 of 68 on the cures; 147 of 147 on the head here |
| The head's readings | `readings/r2/`: vitest, type check, build, pack, `verify:package`, `test:browser`, the exits gate's part 4, each lane's witnesses | the counts LANDING gives. BM-6's run fails 8 cells, all probe C, which asks the opposite of the ruling's rule, as LANDING says. BM-5's 6 red cells in WebKit are the swipe, forced-colour and idle cells, which give no reading there. BM-13's second reading is red on its round-1 cure, as the lane read it |
| Part 2's stacking | `critique-r2/tools/stack.sh`, the four patches in a scratch index of the head, with v11.3.0's blobs written first | each patch's sha256 as LANDING gives it. Shape and glide apply clean. Hint-strip and latch need `--3way`, with nothing left unmerged. The same on the trial |
| No internal ids in `src` or `tests` | every line added since `6d061ebb1` | none |
| The register | `register-lint.pattern` over LANDING.md, ROOT.md, SITES.md, CHANGELOG-11.4.0.md, critique.md | 0 hits |
| WebKit build 2311 | every WebKit page of this round | no crash and no page error, so no cell was read again in 2370 or 2388 |

### Notes, not blocking

1. **The short readout under the cure.** With the floors gone, a readout narrower than its
   slider also stops at the screen's edge where the screen cuts the slider. There it stands
   beside its thumb instead of over it, by up to the cut part. The sheet's other clause, that
   it rides inside the slider's own box, still holds. If the owner would rather the short
   readout follow its thumb off the screen, the negative room can apply to a readout wider
   than its band alone. The rule as written ("never leaves the screen") asks for the cure as
   drawn.
2. **The commit 45 text after the cure.** Its subject and the CHANGELOG line hold once the cure
   lands. The new commit's own subject should name the cut slider. At origin/master the sites
   that give a slider `valueText` are keyframes.js's timeline and scrub, fourier's timelines,
   daraksha's docks, value.js's component sliders and sci-report's census brush. I found them
   with `git grep` and did not read their layouts. Part 2 reads them when it reads each site,
   and a letter names the change only where such a slider can sit past the screen's edge.
3. **ROOT.md.** No tree of this seat is left. `trees/c2` and `trees/c2-out` went at 15:38, then
   the empty `trees/` folder, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No
   server, browser or probe of this seat is running.

### Readings and tools

- `critique-r2/critic-r2.patch`: the cure, with a commit message.
- `critique-r2/tools/`: `build.sh` (the player and the BM-5 page from the critic's tree at a
  ref), `fade.mjs`, `readout.mjs` (`slidercut`, `scrollcut`, the round 2 fixtures, `rows` and
  `short`), `bm5/` (the page with the critic's fixtures, and `probe-land.mjs` reading from the
  critic's tree), `critic-r2.deck.test.ts`, `stack.sh`, `webkit.sh` and
  `vitest.c2.config.mts`.
- `critique-r2/readings/`: each probe's log and JSON per engine, `unit.txt` and `stack.txt`.
- Every browser run went through `guarded`, and WebKit's through `--exclusive webkit` (one
  batch and one short run, after a wait for the lock). Each probe opened one browser and a
  context per cell, and closed both and its server in `finally`. Each unit run went through
  `guarded --light`.

## Round 3

The critic seat (claude-opus-5-5), 19 December from 16:54 to 17:26. I read `release/11.4.0`
at `fc7dbd380`: 48 commits on `6d061ebb1`, the 46 that round 2 read unchanged, with commits 47
and 48 on top. I also read LANDING.md, ROOT.md, CHANGELOG-11.4.0.md, SITES.md, both commits in
full, `placeBody`, `portClip` and the readout's rule in full, and round 3's readings in
`readings/r3/`. The critic's tree (`trees/c3`) was a git archive of the head without `docs/`,
its own git root, with `node_modules` linked to the main checkout's and the 11.4.0 packages
resolved from `pkgs/` by the landing's aliases. Its 1,789 files are the branch's blob for blob,
`docs/` aside. Two branches held this round's cures: `cure`, the first commit below, and
`cure2`, both.

**Verdict: holds after fixes.** One blocking item, an edge of commit 47. Its witness is red on
the head and green on a cure in Chromium 149: `critique-r3/critic-r3.patch` (sha256
`de3a676ae6eddcb5`, two commits, one file, +17 −9). The patch applies on `fc7dbd380` as it
stands. The guard refused this round's WebKit batch and its library build: at 17:17 free disk
was 36 GB, under the 40 GB floor, which clears only above 60 GB. The WebKit reading of the
witness, red on the head and green on the cure, is therefore owed before the cure lands.
`critique-r3/tools/webkit.sh` runs it as one batch.

### Blocking

**1. Commit 47: a readout stood back from a cut side is cut on its other side by a card that
clips.** `placeBody` gives the body a reach past the slider on each side. For the readout that
reach is `over`, how far it is wider than the band, less the root's inset. `portClip` lets each
clipping box round the slider out on each side by that reach. With rooms of 0 or more, the
readout never stood more than `over` past either end, so the reach held it. A negative room
lowers the clamp's ceiling (`spare + room-end`), so the readout stands back on the screen by
`over + c` past the slider's other end, where `c` is the cut. That is past what the reach lets
out. A card that clips its overflow, such as a rounded plate in a row that scrolls across,
cuts the readout by `c - p`, where `p` is the card's padding beside the slider. Commit 47
moved the readout but not the clip that lets it out.

- Fixtures (`critique-r3/tools/bm5/harness.ts`, the landing's BM-5 page with more added):
  - round 2's `slidercut` (right and left) and `scrollcut`, with `clip` (each card
    `overflow: hidden`);
  - `slidercut&clip&sdir=rtl`, the slider set right to left;
  - the same three without `clip`, as controls;
  - `peek` for deeper cuts.
- The probe (`critique-r3/tools/clip.mjs`):
  - It reads the readout's box against the body's clip polygon (`--slider-body-clip`) and
    the screen. The landing's `readout.mjs` reads `getBoundingClientRect()`, which does not
    see the clip, so its cells hold here too.
  - It also takes a pixel A/B in the page: the readout's region, then the same region once
    the cards' overflow is visible. The readout is in the top layer, so only the body's clip
    can change.
  - Light and dark, 390 and 1440, at 0 and at 100, with motion and under Reduce Motion.
- Readings in Chromium 149 (`critique-r3/readings/clip-head+cure-chromium.log`):
  - On the head the clip cells are 0 of 56. Where the screen cuts 28 px of a 90 px slider,
    the readout stands at 255 to 390 and is drawn from 273, so 18 px are cut. At the left it
    stands at 0 to 135 and is drawn to 117. In the scrolling row it is drawn from 275 (20 px
    cut).
  - In the A/B, 214 to 427 of 3,240 pixels differ on the head, all in the first or last 18
    to 20 columns; 0 differ on the cure.
  - The controls are 40 of 40 on the head and on both cures.
- Deeper cuts (`clip-deep-*-chromium.log`, `peek` 42 and 30, light):
  - On the head, cuts of 58 and 70 px lose 48 and 60 px (1,096 and 1,384 pixels differ).
  - The first commit alone holds 58 px and loses 5 px at 70 px (73 pixels differ).
  - The second commit takes the rest: 24 of 24 on `cure2`, light and dark.
- The texts:
  - The box does stand on the screen, as commit 47's subject ("so its readout stays on the
    screen") and its body ("a readout of either width stops at the screen's edge") say.
  - The sheet's rule over it, "only while the body floats, so no plate's clip cuts it", is
    what breaks.
  - CHANGELOG-11.4.0.md ("Either way it stays on the screen") and SITES.md ("its capsule now
    stops at the screen's edge") read as whole capsules; 18 to 60 px of a 135 px capsule are
    not drawn.
- The cure, at its root (`Slider.vue` only):
  1. The readout's reach on each side takes the room the other side lacks
     (`over + max(0, -after)` toward the start, `over + max(0, -before)` toward the end), and
     `portClip` is read after the rooms.
  2. `portClip` closes a reach longer than the slider in step with the slider: `pace =
     max(1, reach / size)`, `out = min(reach, max(0, reach - past * pace))`. Where the reach is
     no longer than the slider this is today's rule exactly. It runs continuously from the
     whole reach while the slider is inside to none once it has left. Before, the let-out was
     capped at the slider's size plus its distance from the edge even while the slider was
     inside. That cap is the second commit's root. It predates this landing and binds without
     any cut: a vertical slider's readout in a 60 px card that clips (`vcut&clip`) is drawn 52
     of its 135 px, 8 of 8 red on the head and on the first commit alone, and 8 of 8 green on
     `cure2`.
- Readings on `cure2` (`clip-cure2-chromium.log`, `bm5-*-cure2-chromium.log`, `unit-*.txt`,
  `typecheck-cure2.txt`, `stack-part2.txt`):
  - the clip cells 56 of 56 and the controls 40 of 40;
  - `vcut` and `vcut&clip` 8 of 8 each, and the deep cuts 24 of 24;
  - BM-5's own cells: round 4 12 of 12, the landing's 20 of 20, rounds 1 to 3 132 of 132,
    the counts LANDING gives for the head;
  - the slider's unit files and the comment ratio, 19 files, 115 passed and 1 expected
    failure, as on the head;
  - the type check of the sources, with the landing's `paths` overlay: rc 0;
  - part 2's four patches stack on `cure2` as on the head (shape and glide clean; hint-strip
    and latch by `--3way` with nothing unmerged; the five blobs that are not v11.3.0's, as
    LANDING names them).
- Not read: WebKit (refused, above), and the library build and the pack (refused at the same
  gate). `slider.js` grows by the two hunks, so the ratchet binds again after the cure, by a
  number not measured here.

### What holds

| Claim | Read | Result |
|---|---|---|
| Commits 47 and 48 are LANDING's | `git log` and `git show` of both; the tree's listing against the branch's | 48 commits, the 46 round 2 read unchanged; commit 47 drops the two floors as round 2's cure drew them and adds the two comments; no internal id in its `src` lines |
| The clamp's floor never passes its ceiling | the code: `hi - lo` is `shown(r)` of the row the walk took, which is at least the readout; the two rooms sum to `(hi - lo) / scale` less the band, and `spare` is the band less the readout | holds wherever a row is found, and on the screen while the readout is no wider than the screen |
| Commit 47 along the axis | `clip.mjs` controls: `slidercut` right and left, `scrollcut` and the slider set right to left, with no card clip | 40 of 40 on the head: each readout ends at the screen's edge |
| The same on a vertical slider | `vcut`: a 140 px vertical slider whose foot the screen cuts by 42 px | 8 of 8 on the head: the readout stands at the screen's foot (820 to 844 at 390) with the room −42 px |
| The rooms on the first frame | the code: `floatBody` calls `placeBody` straight after `showPopover()`, before any frame, and the readout fades in from 0 | holds |
| Round 3's readings | `readings/r3/`: the BM-5 summaries, the shadow-root file, the pack diff, `verify:package`, the exits gate's summary | the counts LANDING's round 3 table gives (WebKit's 6 rounds 1 to 3 cells that give no reading, as before) |
| Commit 48 | `readings/r3/head-pack-diff.txt` | 3,381,626 to 3,381,604, −22 B in `dist/slider.js`; not rebuilt here (refused) |
| Part 2's stacking | `critique-r3/tools/stack-part2.sh` on the head and on `cure2`, with v11.3.0's blobs written first | each patch's sha256 as LANDING gives it; the stack reads as LANDING says on both |
| The register | `register-lint.pattern` over LANDING.md, ROOT.md, SITES.md, CHANGELOG-11.4.0.md, this file and `critic-r3.patch` | 0 hits |
| WebKit build 2311 | no WebKit page ran in this round (refused) | nothing to read again in 2370 or 2388 |

### Notes, not blocking

1. **Across the axis the readout can still leave the screen.** The clamp and both cures act
   along the slider. In Chromium, on the head and on both cures:
   - a slider 6 px from the screen's top shows its readout at −18 to 6 (`topcut`);
   - a vertical slider 12 px from the screen's right edge shows its readout past that edge
     (`vright`).

   The sheet's "so it never leaves the screen" is written of the room along the row. Shift+Tab
   from a button below a slider brings it back centred in Chromium (`shifttab`, 8 of 8), so
   the keyboard's ordinary path does not meet the top edge there; WebKit was not read. No site
   at origin/master mounts a vertical glass slider (value.js's ConsoleRail is a tablist). This
   can go to the owner with a default: as built in 11.4.0, and a row of its own that stands
   the readout on the side with room (below a slider at the screen's top, left of a vertical
   slider at its right edge).
2. **A masked ancestor's clear border.** A body under a masked ancestor has an 8rem clear
   border, and the readout's overhang is now `over + c`. With "N milliseconds" over a 90 px
   slider, the border runs out only where the screen cuts more than about 83 px of it. I did
   not read this.
3. **ROOT.md.** No tree of this round is left. `trees/c3`, the three pages built from it and
   the link to one of them went at 17:23, then the empty `trees/` folder, each with a line in
   `~/.dev-logs/disk-reclaim/DELETED.tsv`. No server, browser or probe of this seat is
   running.

### Readings and tools

- `critique-r3/critic-r3.patch`: the two commits of the cure, with their messages.
- `critique-r3/tools/`: `make-tree.sh`, `build.sh` (BM-5's page from the tree at a ref),
  `bm5/` (the page with this round's fixtures: `clip`, `sdir`, `peek`, `vcut`, `topcut`,
  `vright`, `shifttab`), `clip.mjs`, `shifttab.mjs`, `bm5-cells.sh` (BM-5's own probes on
  `cure2`), `unit.sh`, `vitest.c3.config.mts`, `overlay.sh`, `base-blobs.sh`,
  `stack-part2.sh`, `webkit.sh` (the refused WebKit batch, ready to run) and `drop.sh`.
- `critique-r3/readings/`: `clip-head+cure-chromium.*`, `clip-cure2-chromium.*`,
  `clip-deep-chromium.log` (head and the first commit), `clip-deep-cure2-chromium.log`,
  `shifttab-chromium.*`, `bm5-*-cure2-chromium.*`, `unit-c3head.txt`, `unit-c3cure2.txt`,
  `typecheck-cure2.txt`, `stack-part2.txt`, and the two refusals (`webkit-summary.txt`,
  `build-cure2.txt`).
- Every browser run went through `guarded`. The WebKit batch went under `--exclusive webkit`
  and was refused before it started. Each probe opened one browser and a context per cell,
  and closed both and its server in `finally`. Each unit and type check run went through
  `guarded --light`.
