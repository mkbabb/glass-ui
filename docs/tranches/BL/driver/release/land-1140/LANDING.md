# The 11.4.0 landing, part 1: BM's parts

The build seat (claude-opus-5-5), in three rounds. Round 1, in four attempts, each reading the last
one's tree and records first and keeping what held: on 16 December 13:24 to 14:38 (the rows and
the fixes, built and filmed on the scratch tree; cut by the usage limit), 16:22 to 16:44 (the
commits onto the branch, and the head's first readings; stopped when free disk fell to 37 GB and
the guard refused every browser run) and 17:59 to 19:21 (the rest of the head's readings and the
last commit; cut by the usage limit); on 17 December from 12:41, the head's last two WebKit
readings and this record. Round 2, on 19 December from 12:51: the cures of the three blocking
items the landing's critic found (`critique.md`, round 1), each at its root with its witness red
on round 1's head and green on the cure in both engines, then every reading of the head again.
Round 3, on 19 December from 15:40: the cure of the one blocking item the landing's critic found
in round 2 (`critique.md`, round 2), the readout's room where the screen's edge cuts the slider,
with its witness red on round 2's head and green on the cure in both engines, the ratchet bound
again, and the head read again wherever the cure's lines can reach.

`release/11.4.0` (the worktree `/Users/mkbabb/Programming/.glass-release-1140`, cut from
release/11.3.1 at `6d061ebb1`) is at `fc7dbd380`: 48 commits on 11.3.1. Nothing is pushed, tagged
or published, and the version is still 11.3.1's (part 2 sets 11.4.0). `v11.3.1` is `6d061ebb1`
itself, so the tag the 11.4.0 release seat merges is already the branch's base. The branch
carries the carousel rows, BM-3, BM-13, BM-5 and BM-6, each fix their rulings name, what the
assembled head needed (three test fixes, the gate roster, the boot graph's ceiling and the
bundle ratchet), round 2's three cures with the ratchet bound again, and round 3's cure with
the ratchet bound again.

Each round built and read its commits on a scratch tree (`trees/t`, its own git root, branch
`land`), then took them onto the branch with `git am` (`tools/am-land.sh`; round 3's copy
`tools/r3/am-land.sh`; `readings/am.log`).
Round 1's tree was a git archive of `6d061ebb1` without `docs/`, with the 42 commits on it.
Round 2's is a git archive of `11d827d9f` without `docs/` but for the eight files `ci.yml`
checks out, as one commit (tag `r1head`), with the four commits on it (tags `fix-dip`,
`fix-fade`, `fix-room`, `ratchet`). Round 3's is a git archive of `330fe1b00` made the same
way (`tools/r3/make-tree.sh`, tag `r2head`), with the two commits on it (tags `fix-cut`,
`ratchet3`). After each step the branch's tree is the scratch tree's, hash for hash, `docs/`
aside (round 2: the two listings' sha256 `849a54a6f83113ae`; round 3: `4b925325d2c65911`).

## The commits

| # | commit | row | witness | state |
|---|---|---|---|---|
| 1 | `e05afa5ca` feat(carousel): the current slide moves at the finger's lift, the slot says when the slides move, and a reduced press fades | rows-1140 F-13, F-16, F-17 | the lane's unit and film cells on the head | landed as one commit: the three rows change `useDeckSnap.ts` in hunks that overlap, and `cure.patch` is their merge |
| 2 | `a5aef5b49` feat(card): a Card publishes its corner and pad on the radius relay, and a room Card pads one step under its corner | rows-1140 205, LF-27 | the same | landed as one, for the same reason (`card/styles.css`) |
| 3 | `3a691e50f` feat(toggle-group): activation="manual" on a single ToggleGroup | rows-1140 LF-20 | the same | landed |
| 4 | `9d37b51db` fix(dialog): the Dialog's and the Sheet's close glyph reads --ui-glyph | rows-1140 LF-35 | the same | landed |
| 5 | `1e638a4ab` feat(tokens): the touch scale defaults to 1.25 | rows-1140 G9 | the same | landed |
| 6 | `b585625e2` feat(select): below 30rem a Select of seven options or fewer opens at its trigger | rows-1140 G7 | the same | landed |
| 7 | `e5da99e86` test: no NumberField or Metric default prints a trailing .0 | rows-1140 F-89 | the unit suite | landed |
| 8 | `72df056bd` fix(carousel): a lift inside a slide's shadow root, or one a slide stops at its node, still commits | the rows ruling's B1 | "The fixes", 1 | landed |
| 9 | `f9a293631` fix(carousel): under Reduce Motion a press raises moving at once, so a slide waiting for rest starts once | the rows ruling's note on F-13's dip | "The fixes", 2 | landed |
| 10 | `1cd114ecb` feat(motion): each spring token is one cubic-bezier on its band-settle clock, and fills and shadows leave the press spring | BM-3 row 1 | BM-3's `tokens` and the sweep | landed |
| 11 | `145cba511` feat(motion): every entrance rides bloom and lands still | BM-3 row 2 | `entrance`, `running`, `origin` | landed |
| 12 | `3ed5abe07` fix(motion): the cartoon cast follows its press on the present spring | BM-3 row 3 | `cast` | landed |
| 13 | `3f8b0dfad` fix(motion): a canvas's first appearance animates its opacity alone | BM-3 row 4 | `canvas` | landed |
| 14 | `83fe414f5` feat(motion): playSpring settles a release on the row's closed form, and its handle keeps where it left the body | BM-3 row 5 | `player`, `cold` | landed |
| 15 | `189591155` feat(motion): under Reduce Motion glass's fades run 150 ms or less, a move on a spring lands at once, and every view transition cross-fades | BM-3 row 6 | `reduced`, the sweep | landed, re-cut in one hunk (below) |
| 16 | `549d7b638` fix(motion): a settle that ends while its part is not rendered keeps its end | BM-3's B9 | "The fixes", 3 | landed |
| 17 | `a42bf51d3` fix(motion): a part that transitions the property it settles on does not travel again after it lands | BM-3's B10 | "The fixes", 4 | landed |
| 18 | `2128a9730` feat(fourier-field): FourierField computes through @mkbabb/fourier | BM-13, the part's `cure.patch` as one commit | BM-13's fit, in both engines | landed; its manifest lines re-applied over BM-3's (below) |
| 19 to 25 | `da8b14f78`, `0932c5cd0`, `72ce6d409`, `c4177dd22`, `775b9d9a3`, `9e0697457`, `6a1cf915b` feat(slider) | BM-5 rows 1 to 7, in order | BM-5's cells of rounds 1 to 4 | landed |
| 26 | `796c2465e` docs(slider): --slider-thumb-bg colours the knob, the floating body carries each port's clip, and no library part reads useDragVelocity | BM-5's item 1, the three texts | the README's line read against the sheet | landed |
| 27 | `f2e621f17` fix(slider): a readout wider than its slider stands centred on it and stays inside its row and the screen | BM-5's item 2 | "The fixes", 5 | landed |
| 28 | `c27c5a94f` fix(slider): an ancestor with display: contents or inline does not clip the floating slider | BM-5's note on `portClip` | "The fixes", 6 | landed |
| 29 | `5c634b0fe` fix(slider): the fill's press plate fades over 200 ms, off the press spring | BM-3's Stacking, on BM-5 | `press-ink.test.ts`; BM-5's press cells | landed |
| 30 | `3e322079d` test(presentations): the shared page and frame sampler for the presentations' browser witnesses | BM-6 row 00 | the witnesses that use it | landed |
| 31 | `a2c166736` feat(overlay): a popover, a menu and a Select fade where they stand as they close | BM-6 row 01 | `exits` | landed |
| 32 | `794993a3f` fix(overlay): a menu's grow starts from one row, so its first row shows on its first frame | BM-6 row 02 | `grow-seed` | landed |
| 33 | `840ebbdea` feat(dialog): a Dialog fades where it stands as it closes | BM-6 row 03 | `dialog-leave` | landed |
| 34 | `fd9e62e59` feat(dialog): one blur under a modal Dialog, seated under the whole plate | BM-6 row 04 | `veil` | landed |
| 35 | `9bfed9843` feat(expandable-container): the fullscreen chrome renders inside the panel | BM-6 row 05 | `chrome-in-panel` | landed |
| 36 | `582d36fc3` test(presentations): a busy ring inside a centred Dialog or a bottom Sheet holds nothing aria-hidden | BM-6 row 06 | `presence` | landed |
| 37 | `db59ac59f` fix(dialog): the veil's seat is read again when the window resizes, so a plate that moves without resizing keeps its frost | BM-6's blocking item | "The fixes", 7 | landed |
| 38 | `f89a2f3a1` test(slider): the KeepAlive cell's stand-ins type-check | the head's type check | `npm run typecheck`, both halves | landed |
| 39 | `ce9ef6e91` test(boot-graph): the byte ceiling follows value.js 4.3.0 under the settle player's keyframes.js, 506 -> 550 KiB | the head's boot graph | `boot-graph.test.ts` on a fresh demo build, 14 of 14 | landed; see "What the assembled head needed" |
| 40 | `4f6f21d30` test(gates): the two spring projection rows follow their checks to the curve tests | the head's gate roster | `gate-register.test.ts`, 3 of 22 red on commit 39, 22 of 22 here | landed |
| 41 | `503f8d56f` chore(build): bundle-ratchet rebind 3351839 -> 3381181 | the ratchet, as BM-13's step 5 asks | `npm pack --dry-run` after the build of the committed tree (`readings/head-pack-diff.txt`), and `verify:package` CLEAN at the same number | landed |
| 42 | `11d827d9f` test(presentations): the exits witness opens a Select that still rises as a sheet | BM-6's `exits` under the rows' G7 | `exits`, its ten new cells in each engine | landed; see "What the assembled head needed" |
| 43 | `3d5cc4347` fix(carousel): a press made while the last seat settles keeps moving raised, so the slide pressed for starts once | the landing critic's item 1, on fix 2 | "Round 2's cures", 1 | landed |
| 44 | `5fe42b3ee` fix(motion): a reduced fade keeps where it left the part, so a stop() off the page or after it lands writes the fade's own value | the landing critic's item 2, on fix 3 | "Round 2's cures", 2 | landed |
| 45 | `415d4f5bd` fix(slider): a readout wider than its slider's card takes its room from a row that holds it, so it stays on the screen | the landing critic's item 3, on fix 5 | "Round 2's cures", 3 | landed; a slider the screen's edge cuts is commit 47's |
| 46 | `330fe1b00` chore(build): bundle-ratchet rebind 3381181 -> 3381626 | the ratchet, after the three cures | `npm pack --dry-run` after the build of the committed tree (`readings/r2/head-pack-diff.txt`), and `verify:package` CLEAN at the same number | landed |
| 47 | `f1def0154` fix(slider): where the screen's edge cuts a slider, the room on that side is less than none, so its readout stays on the screen | the landing critic's round 2 item, on commit 45 and fix 5 | "Round 3's cure" | landed |
| 48 | `fc7dbd380` chore(build): bundle-ratchet rebind 3381626 -> 3381604 | the ratchet, after round 3's cure | `npm pack --dry-run` after the build of the committed tree (`readings/r3/head-pack-diff.txt`), and `verify:package` CLEAN at the same number | landed |

## Each lane's patch, and what was re-cut

`git diff` of each lane's range on the branch against its `cure.patch`, every added and removed
line compared (`tools/patch-compare.sh`, `readings/patch-compare.txt`): the carousel rows 770 of 770 the same, BM-13 108 of 108, BM-5 2,797 of 2,797,
BM-6 1,665 of 1,665. BM-3's differ in one hunk, the one both LANDINGs name.

| Lane | `cure.patch` (sha256, first 16) | Re-cut |
|---|---|---|
| The carousel rows | `3e11b78163a6d9ac` | none; split into seven commits by file, since six of its ten rows share files and apply only as the merge |
| BM-3 | `92ae03e8ca2a7562` | `carousel/styles.css`, a comment |
| BM-13 | `f6ac98cadb6ee13a` | `package.json` and `package-lock.json`, by hand |
| BM-5 | `135b51db605c97d1` | none |
| BM-6 | `38bb0ca61113b732` | none |

- **`carousel/styles.css`, the pair.** F-13 and BM-3's row 6 both rewrite the comment over the
  reduced block. The merge keeps both halves, as the rows' LANDING writes it: "Under reduced
  motion nothing travels or scales: a press fades the strip out, seats it and fades it back in
  (useDeckSnap). The neighbours still dim, on a short fade of their own: their dim rides the
  dock spring's clock, which reduced motion sets to 0s, and reduced motion keeps a fade." No
  declaration differs from either lane's.
- **The manifests.** BM-3 moves the two `@mkbabb/keyframes.js` ranges to `^6.6.1` and the lock
  to 6.6.1 with value.js 4.3.0; BM-13 adds `@mkbabb/fourier` ^0.2.0 as a dependency. BM-13's
  lines were set by hand over BM-3's and `npm install --package-lock-only` changed nothing
  after (`readings/bm13-lock.txt`). `npm ci --dry-run` on the branch's manifests resolves, and
  the three packages are the registry's latest (keyframes.js 6.6.1, value.js 4.3.0, fourier
  0.2.0).

## The fixes, each with its witness

Each is red on its lane's cure and green on the fix, in Chromium 149 and Playwright WebKit 26.5,
light and dark, at 1440 and 390, with and without Reduce Motion (`tools/films.sh`; logs
`readings/films-*.log`).

| # | Fix | Witness | Red on the cure | Green on the fix |
|---|---|---|---|---|
| 1 | The strip listens on the first node of the touch's own path (`composedPath()[0]`), and on the window's capture phase while its finger is down | `shadow`: the touched node swapped inside a slide's open shadow root mid-drag. `stop`: a slide that stops the lift at its own node (`tools/rows-fix.mjs`) | 0 of 8 each, both engines: the strip rests on the second slide with the first still current, and a wheel of two slides after it leaves the first current | 8 of 8 each, both engines |
| 2 | The dip raises `moving` at the press and lowers it where no seat follows | `dipmoving`: `active && !moving` on the slide pressed for | 4 of 8, both engines: under Reduce Motion the slide starts twice (10 frames before the seat) | 8 of 8: once, at rest |
| 3 | The player writes the value it knows to the node's own style at each end, and nothing is swallowed (B9) | hidden before it lands, hidden before it starts, taken off the page and put back, `stop()` while hidden, the dip, and the critic's film (`tools/bm3-player.mjs`) | 4 of 24, both engines (the 4 are the reduced dip): shown again at 0 with the handle saying 240 | 24 of 24, both engines |
| 4 | The player ends the part's own transition on the property it wrote, in the same task (B10) | a landing and a `stop()` on `translate`, `scale` and `opacity`, the reduced fade and dips, each with the part's own transition | WebKit 16 of 28; Chromium 28 of 28 (it never replayed there) | 28 of 28, both engines |
| 5 | A readout wider than the band stands centred on it, held inside the slider's row and the viewport (`--slider-room-start`, `--slider-room-end`) | `narrow`: a 110 px slider at the end of a row with a 16 px margin, at 0 and at 100 (`tools/bm5/probe-land.mjs`) | 0 of 8 in Chromium 149, Chromium with its anchor read before transforms, and Firefox 151: 25 px past the slider, 9 px past a 390 px screen | 8 of 8 in the same three. WebKit 26.5, filmed again at 18:34: 0 of 8 and 8 of 8 |
| 6 | `portClip` skips an ancestor whose display is `contents` or `inline` | `boxless`: the fill's centre pixel at rest and in use | 0 of 8 in the four engines: the page's ground where the fill was | 8 of 8 in the four engines |
| 7 | The plate's resting box is read again on the window's resize | the critic's probe A (the palette and the default plate after the height alone changes) and the same cells added to `veil.browser.test.ts`, with the page under the plate's foot in Chromium | 8 of 16, both engines: the palette's eight, 38 px past the veil's core at 1440 and 43 px at 390 | 32 of 32, both engines |

Fixes 2, 3 and 5 each held their witness and each left an edge the landing's critic found:
a second press made while the last seat settles, the reduced fade's `stop()` off the page, and
a card longer than the slider and narrower than its readout. Round 2 cures the three (below).
Fix 5 and round 2's cure of it left one more, which the critic found in round 2: a slider the
screen's edge cuts. Round 3 cures it (below).

Unit: the rows' fix has four new cells red on the cure and green on the fix
(`readings/rows-unit-*.txt`), the player five (`readings/bm3-unit-*.txt`), and the readout's
clamp is read in `expand.test.ts`.

**One film of fix 5 was thrown out.** The first WebKit film (14:06) read `narrow` red on the fix
too, with the readout 12.5 px past the row's edge and inside the screen. The fixture gave the
row its 16 px as padding inside a 390 px box, so the code's row was the screen's width, where
the probe judged the padded edge. The row is now 358 px with a margin, as the critic drew it
(`tools/bm5/harness.css`), and every engine was filmed again on it (WebKit at 18:34; the first
film is kept in `readings/refused-1637/`). A row's own padding is
therefore part of the row: a readout may stand over it, never past the row's box.

## Round 2's cures, each with its witness

The landing's critic (`critique.md`, round 1) found three blocking items, each an edge of a fix
above, with a proposed cure (`critique-r1/critic-r1.patch`, sha256 `ee26f8878c9d8b13`). Each is
built here at its root as its own commit with its unit witness, the first two as the critic
drew them and the third one step further (below). Each witness is red on round 1's head
(`11d827d9f`, tag `r1head`) and green on its cure's own commit, in Chromium 149.0.7827.55 and
Playwright WebKit 26.5 (build 2311), light and dark, at 1440 and 390, under Reduce Motion and
with motion allowed where the cell moves (`tools/r2/films.sh`, run once per engine, WebKit under
`--exclusive webkit`; logs and a summary per engine in `readings/r2/`). The probes are the
critic's (`critique-r1/r1b/tools/`), copied to write their readings here (`tools/r2/dip.mjs`,
`tools/r2/player.mjs`, `tools/bm5/readout.mjs`, made by `tools/r2/copy-probes.py`).

| # | The critic's item | The cure, at its root | Witness | Red on round 1's head | Green on the cure |
|---|---|---|---|---|---|
| 8 | Under Reduce Motion a second press made 180 or 240 ms after the first starts the slide pressed for twice | `rest()` lowers `moving` only when no dip's out leg runs (`useDeckSnap.ts`). A rest heard then is the earlier seat's (its `scrollend`, or the idle floor its scroll armed); the dip's own seat lowers `moving` at its rest, and `reveal()` where no seat follows | `dip.mjs`: two presses 105, 120, 180 and 240 ms apart on the rows harness's hero, every frame read for the third slide's `active && !moving`; `rows-fix.mjs`'s `shadow`, `stop` and `dipmoving` on the cure | Reduce Motion 8 of 16 red in each engine: every 180 and 240 ms cell starts at the second slide's seat (1,036 px at 1440, 382 at 390), stops at its own and starts again, 1 to 10 frames early. Motion allowed: 16 of 16 hold | 16 of 16 under Reduce Motion and 16 of 16 with motion allowed, in each engine; `shadow`, `stop` and `dipmoving` 8 of 8 each in each engine |
| 9 | The reduced fade's `stop()` off the page writes 0, so the part comes back invisible; three more edges of the same handle | `fadeReduced` keeps `left`, as the spring path does; until the fade ends it reads its opacity off its own clock, `from + (to - from) * progress`, not the page's style; a `stop()` after an end does nothing (`playSpring.ts`) | `player.mjs`: `stop()` off the page and not rendered mid fade, `stop()` off the page after landing, `stop()` after a class dims the landed part, `retarget()` off the page; `bm3-player.mjs`'s B9 and B10 cells and controls on the cure | Reduce Motion: Chromium 16 of 20 red (only "not rendered, mid fade" holds), WebKit 20 of 20 red (the part shown at 0, the class's 0.4 written inline, the retarget faded on from 0, and under `display: none` 1 written where 0.72 was drawn). Motion allowed: 20 of 20 hold | 20 of 20 under Reduce Motion and 20 of 20 with motion allowed, in each engine; B9 24 of 24, B10 28 of 28 and controls 4 of 4 in each engine |
| 10 | A readout wider than its slider's card runs off the screen | the row is the nearest ancestor longer than the slider whose part on the screen holds the readout, and the screen where none does (`Slider.vue`, `placeBody`) | `readout.mjs`: `cellpad` (a padded cell wider than the readout), `cards` (three 114 px cards across a phone's row, the slider in the last), `cutcard` (a 160 px card the screen's right edge cuts to 110), at 0 and 100; `probe-land.mjs`'s `ends`, `narrow` and `boxless` on the cure | `cards` 8 of 8 red and `cutcard` 8 of 8 red in each engine: the readout 5 px past the screen (`cards`, 260 to 395 at 390) and 25 px (`cutcard`, 280 to 415). `cellpad`: 8 of 8 hold | `cellpad`, `cards` and `cutcard` 8 of 8 each in each engine (`cards` 239 to 374 at 390, over the row of cards; `cutcard` 255 to 390); `ends`, `narrow` and `boxless` 20 of 20 in each engine |

Unit witnesses (`readings/r2/unit.txt`, `tools/r2/unit.sh`): the deck's double press reads
`[false, true, false, true]` on round 1's head and `[false, false, false, true]` on the cure; the
reduced fade stopped off the page reads `{ value: 0 }` and `{ value: 1 }`. Both files: 2 of 68
red on the head with the cures' tests put in, 68 of 68 on the cures.

Commit 44's subject says a `stop()` off the page or after the fade lands "writes the fade's
own value". After a landing the `stop()` writes nothing: the value standing in the node's style
is the one the landing wrote, at the fade's end. The commit's body says so.

**How item 10 goes past the critic's three lines.** The critic took the row by its whole
length (`length(r) >= readout`). The room the clamp gives is the row cut to the screen (`lo`
and `hi` in `placeBody`), so the invariant is that this cut holds the readout. A card longer
than the readout that the screen's edge cuts is still the row by its length, and there the
clamp's floor wins as it did in `cards`. Round 2's fixture `cutcard` is that card: on round 1's
head the readout ends 25 px past the screen, and on the cure, which takes the row's part on the
screen, it ends at the screen's edge inside the row of two cards.

**The BM-5 page's two fixtures named `narrow`.** Round 1 added its row for the readout as a
second `narrow` in `tools/bm5/harness.ts`, which hid BM-5's own (a wrapper `__narrow()` narrows
from 320 to 180 px). The row is `narrowrow` now, as the critic renamed it, and `probe-land.mjs`
opens it by that name. Round 1's head readings did not open BM-5's `narrow`: its only reader,
`ringcut`, is one of five round-3 cells (`masks`, `cover`, `scroll`, `ringcut`, `padded`) that
`probe.mjs` ran on the lane's own states alone, so `--states head` skipped them. `probe.mjs` now
runs them on any further state it is given, and round 2 reads them on the head (below).

## Round 3's cure, with its witness

The landing's critic (`critique.md`, round 2) found one blocking item, an edge of commit 45 and
of fix 5 under it, with a proposed cure (`critique-r2/critic-r2.patch`, sha256
`8f9ee42b483e59c2`, +4 −2). Commit 47 builds it as the critic drew it, with the rule stated in
`placeBody`'s comment and in the sheet's comment over the readout; commit 48 binds the ratchet
again. The witness is red on round 2's head (`330fe1b00`, tag `r2head`) and green on the cure
(tag `fix-cut`), in Chromium 149.0.7827.55 and Playwright WebKit 26.5 (build 2311), light and
dark, at 1440 and 390 (`tools/r3/bm5.sh`, run once per engine, WebKit under `--exclusive
webkit`; logs and a summary per engine in `readings/r3/`). The probe is the critic's
`critique-r2/tools/readout.mjs`, copied as `tools/r3/readout.mjs` to read BM-5's page from this
seat's trees, and the critic's two fixtures are copied into `tools/bm5/harness.ts`. The cure
changes where the readout stands, not how it moves or fades, so its cells are read as the
critic read them, and Reduce Motion in BM-5's own cells (below).

| # | The critic's item | The cure, at its root | Witness | Red on round 2's head | Green on the cure |
|---|---|---|---|---|---|
| 11 | Where the screen's edge cuts the slider itself, a readout wider than the slider runs off the screen by the cut part | `placeBody` no longer floors each room at 0 (`Slider.vue`), so the room on a cut side is negative and the ride's clamp stands the readout back on the screen. The walk picks a row whose part on the screen holds the readout, so `hi - lo >= readout`, and the clamp's floor never passes its ceiling | `readout.mjs`: `slidercut` (a 90 px slider in a 110 px card, the screen's right edge cutting 28 px of the slider, the page's overflow clipped), the same at the left edge, and `scrollcut` (120 px cards in a row that scrolls across, the right edge cutting a 100 px slider by 30 px), each showing "N milliseconds" (135 px) under Tab at 0 and at 100; round 2's `cards`, `cutcard` and `cellpad` beside them; `short`, "N%" over the cut end; `rows`, the row set right to left and scaled by 0.8 at either end | The three cut fixtures 0 of 24 in each engine: the readout at 283 to 418 on a 390 screen, −28 to 107 at the left, 285 to 420 in the scrolling row, and 1,333 to 1,468 and 1,335 to 1,470 at 1440. `short` 8 of 16 in each engine, every cell with the thumb at the cut end (374 to 418 at 390, −28 to 16 at the left). `cards`, `cutcard` and `cellpad` 8 of 8 each, `rows` 64 of 64 | The three cut fixtures 24 of 24 in each engine, each readout ending at the screen's edge (255 to 390, 0 to 135, 1,305 to 1,440), the room on the cut side −28 or −30 px. `short` 16 of 16 in each engine: at the cut end it stands at the screen's edge beside its thumb (346 to 390, the thumb at 398 to 418). `cards`, `cutcard` and `cellpad` 8 of 8 each, `rows` 64 of 64 |

The four texts the critic named now hold: commit 45's subject ("so it stays on the screen"),
the sheet's comment ("so it never leaves the screen", with a sentence for the cut slider),
`CHANGELOG-11.4.0.md`'s "Either way it stays on the screen" (with a clause for the cut slider),
and BM-5's ruling. Commit 47's own subject names the cut slider, as the critic's second note
asks. A readout narrower than its slider now stops at the screen's edge too, beside its thumb
where the thumb stands on the cut part; that is put to the owner below (the critic's first
note).

No unit cell reads the room: `placeBody` runs only while the body floats as a popover, which
the unit suite's DOM does not lay out. `expand.test.ts` reads the sheet's ride, which does not
change.

## What the assembled head needed

1. **The type check** (commit 38). The second half of `npm run typecheck` failed on two lines
   of BM-5's KeepAlive cell; each stand-in is cast, and the cell reads the same.
2. **The boot graph** (commit 39). The demo's eager graph is 562,544 B where 11.3.1's is
   517,246, past the gate's 506 KiB. Built at each lane's head in turn
   (`readings/eager-lanes.jsonl`): the carousel rows +20, BM-3 +44,270, BM-13 and BM-5 0,
   BM-6 +1,008. BM-3's is one package move: keyframes.js 6.6.1 pins value.js 4.3.0, whose
   reader of a CSS colour is a whole grammar (the shared colour chunk 23,998 to 64,271 B, and
   keyframes.js's own 11,572 to 15,636). It is not the alias the tree builds with: with
   `sideEffects: false` stated on each module of the packages the build is the same to the
   byte. The shell carries the grammar without using it, because it draws the aurora's still
   ground at boot and `oklchToLinear` shares a module with `cssToOklch`. The ceiling goes to
   550 KiB, 656 B over the graph, with that written beside it. The cut at the cause is a leaf
   for the conversions that imports no CSS reader: bundled alone and minified, `convertColor`
   and `oklch` are 10,024 B of value.js, and 59,168 with `parseCssColor` (`tools/leaf/size.mjs`,
   `readings/leaf.txt`). It would serve any
   site that draws an aurora's still ground as it serves the demo. It is a library row, not
   built here.
3. **The gate roster** (commit 40). BM-3's row 1 removes
   `tests/composables/motion/springProjection.test.ts`, and the roster the register reads
   (`GATE-SEMANTIC-ROSTER-C20.json`) still named it in two active rows. No lane could see it:
   their trees have no `docs/`, so the register's tests fail there for the missing file. With
   the eight docs files CI checks out, three of its tests were red. The two rows now name
   `tests/styles/spring-curves.test.ts`, which holds what they held, and the roster's pin
   moves with them.
4. **The ratchet** (commit 41). 954 files, 3,381,181 B unpacked, +29,342 on 11.3.1's
   3,351,839: the Slider +25,213, the settle player +5,902, the Carousel's strip +1,575, the
   Dialog +551, the field +524, the spring tokens −5,420. Round 2's cures take it to 3,381,626
   (commit 46, +445: `slider.js` +206 for the readout's row, `useDeckSnap.d.ts` +162 for the note
   on `moving`, `motion.js` +70 for the fade's clock, `deck.js` +7), and round 3's cure to
   3,381,604 (commit 48, −22 in `slider.js`). Part 2 binds it again after its lanes, its version
   and its CHANGELOG.
5. **The sheet form's exit witness** (commit 42). BM-6's `exits` opens a Select of five options
   and checks that at 390 it leaves down past the foot as a sheet. The rows' G7 opens a Select
   of seven options or fewer at its trigger, so on the head those cells passed on the other form
   and no cell read the sheet's leave. A Select of nine options joins the witness, and each cell
   now states which form it must open in.
6. **Two texts that BM-3 made false in another lane.** BM-5's CHANGELOG line and site note give
   a key step's glide as "about a third of a second", 11.3.0's present clock; BM-3 takes it to
   200 ms in the same release. Corrected in `CHANGELOG-11.4.0.md` and `SITES.md` here.

## The head's readings

### Round 3's, of the head with its cure

Round 3 read the head on its scratch tree at `land` (`aa99ade`, whose tree is the branch's
`fc7dbd380`, `docs/` aside), 19 December from 15:47 (`tools/r3/head.sh`, `tools/r3/bm5.sh`,
`tools/r3/lanes.sh`; readings in `readings/r3/`). Round 3 changes two lines of `placeBody`, the
comments over them and over the readout's rule, and `.bundle-ratchet`. The rooms it changes
(`--slider-room-start`, `--slider-room-end`) are read by the readout's ride alone, and the
readout shows only while a slider with `valueText` is held or under Tab. So the head is read
again in full where a run builds or counts the whole of it, and in every witness that holds a
Slider; the other lanes' witnesses stand as round 2 read them on `330fe1b00` (below). The rows
harness, the settle player, BM-3's two bundles and BM-13's fit bundle import no Slider; BM-3's
witness presses no key and moves no pointer on its pages; and of BM-6's battery only the
shadow-root file holds a Slider, read here in both engines.

| Read | Result | Log |
|---|---|---|
| the library build | rc 0, generation `699fc2d4f26c…` (round 2's was `bf952520308a…`) | `readings/r3/head-build.txt` |
| the type check after the build, sources and tests | rc 0, both halves | `head-typecheck.txt` |
| the demo build, and its eager graph | rc 0; 562,544 B in 58 preloads, the same to the byte as round 2's | `head-demo.txt`, `eager-head.jsonl` |
| the unit suite, `--maxWorkers=2`, with CI's eight docs files in the tree, on that demo build | 393 files, 3,402 passed, 5 expected failures, 1 skipped, none failed, as round 2; the boot graph 14 of 14, the gate register 22 of 22, the comment ratio 15 of 15 | `head-vitest.txt`, `head-vitest.json` |
| the pack | 954 files, 3,381,604 B unpacked: −22 B on round 2's head, all in `dist/slider.js` (the comments do not ship) | `head-pack.json`, `head-pack-diff.txt` |
| `verify:package`, pack and install | CLEAN at 3,381,604, the ratchet's number exactly; a fresh consumer installs keyframes.js 6.6.1 and value.js 4.3.0 from the registry; 212 claims, 481 declarations, 157 sheets, the roster 295 of 295, as round 2 | `head-verify.txt` |
| `test:browser` without BM-6's battery (the presentations files, `_shared/` and `sheet-flip`), which holds no Slider but the shadow-root file below | 11 files, 153 of 153 in Chromium, as round 2 | `head-browser.txt` |
| `_shared/shadow-root.browser.test.ts`, a pressed Slider thumb in a shadow root among its cells | 76 of 76 in Chromium 149, 76 of 76 in Playwright WebKit 26.5 | `shadow-root-<engine>.log` |
| the exits gate, part 4, whose `still` cell holds a Slider under Reduce Motion | Chromium: phone 17 passed, 1 skipped (the Tooltip); desktop 18 passed. WebKit: phone 16 passed, 2 skipped (the Tooltip, and the press Playwright WebKit's touch screen cannot hold); desktop 18 passed. As round 2 | `exits4-summary.txt`, `head-exits-*.log` |
| BM-5, the cut slider's witness and round 2's readout cells (`readout.mjs`, six fixtures), on the cure | 48 of 48 in Chromium and in WebKit; `short` 16 of 16 and `rows` 64 of 64 in each | `readout-*.log`, `bm5-summary-<engine>.txt` |
| BM-5, round 4's cells and the landing's cells (`probe4.mjs`, `probe-land.mjs`) | 12 of 12 and 20 of 20 in Chromium and in WebKit; the same in Chromium with its anchor read before transforms and in Firefox 151, where the readout's six fixtures read 48 of 48, `short` 16 of 16 and `rows` 64 of 64 as well | `head-bm5-r4-*`, `head-bm5-land-*` |
| BM-5, rounds 1 to 3 (`probe.mjs`) | Chromium 132 of 132; WebKit 126 of 126 that give a reading, and the 6 that give none there (`swipe`, `forced`, `idle`), as round 2 | `head-bm5-r3-*` |
| the slider's unit files and the comment ratio, before the commits went onto the branch | 14 files, 91 passed, 1 expected failure | `unit-slider.txt` |
| part 2's four patches on the head | as on round 2's head (below) | `stack-part2.txt` |

No WebKit page of round 3 crashed: every cell gave its reading, so none met build 2311's
colour-mix abort and none was read again in 2370 or 2388.

### Round 2's, of `330fe1b00`, which stand for round 3's head

Round 2 read the head again on its scratch tree at `land` (`ee27f17`, whose tree is the
branch's `330fe1b00`, `docs/` aside), 19 December from 13:19 (`tools/r2/head.sh`,
`tools/r2/build-land.sh`, `tools/r2/b13-trees.sh`, `tools/r2/head-lanes.sh`). Round 1's
readings of `11d827d9f` stay in `readings/head-*`; round 2's are in `readings/r2/`.

| Read | Result | Log |
|---|---|---|
| the library build | rc 0, and the same generation (`bf952520308a…`) built again at 14:00 | `readings/r2/head-build.txt` |
| the type check after the build, sources and tests | rc 0, both halves | `head-typecheck.txt` |
| the demo build, and the boot graph on it | rc 0; the boot graph 14 of 14 in the unit run that followed; the eager graph 562,544 B in 58 preloads, the same to the byte as round 1's | `head-demo.txt`, `eager-head.jsonl` |
| the unit suite, `--maxWorkers=2`, with CI's eight docs files in the tree | 393 files, 3,402 passed (round 1's 3,400 and the two new witnesses), 5 expected failures, 1 skipped, none failed; the gate register 22 of 22 | `head-vitest.txt`, `head-vitest.json` |
| the pack | 954 files, 3,381,626 B unpacked, +445 on round 1's head | `head-pack.json`, `head-pack-diff.txt` |
| `verify:package`, pack and install | CLEAN at 3,381,626, the ratchet's number exactly; a fresh consumer installs keyframes.js 6.6.1 and value.js 4.3.0 from the registry; 212 claims, 481 declarations, 157 sheets, the roster 295 of 295 | `head-verify-package.txt` |
| `profile:bundle --skip-build` on the built package | no value.js entry that was removed, no peer bundled | `head-profile.txt` |

`head-profile-iterbuild.txt` is a first profile run without `--skip-build`: the script's own
`iter-build` rebuilt `dist/` without the packages' types and failed at its declarations. The
library was built again (the same generation) and profiled with `--skip-build`, as round 1 did.

Each lane's own witnesses, light and dark, at 1440 and 390, and under Reduce Motion where the
row moves. The browser files ran with the head's own packages
(`tools/r2/vitest.browser.land.config.mts`), where round 1's ran with the main checkout's.

| Witness | Chromium 149.0.7827.55 | Playwright WebKit 26.5 |
|---|---|---|
| The carousel rows, `witness.mjs` | 80 of 80 | 80 of 80 |
| The carousel rows, the second finger, the swaps, the Card sizes | 31 of 36; the 5 are `reverse`, the owner's question 1 | 28 of 28 |
| The carousel rows' two fixes, with round 2's cure | `shadow`, `stop` and `dipmoving` 24 of 24 | 24 of 24 |
| BM-3, every cell | 120 of 120 and the sweep (below) | 120 of 120; the sweep is read in Chromium alone |
| BM-3's two fixes, with round 2's cure | B9 24 of 24, B10 28 of 28, controls 4 of 4 | the same |
| BM-13, the fit | 27 of 30, 21 to the bit, the lane's own figures; the 3 are the Heart preset, its question 1; the terms that share an index 3 of 3, and red on BM-13's round-1 cure, as the lane read them | the same |
| BM-5, round 4's cells, the two fixes and round 2's readout cells | 56 of 56; the same with the anchor read before transforms, and in Firefox 151 | 56 of 56 |
| BM-5, rounds 1 to 3's cells | 132 of 132: round 1's 112, and `masks`, `cover`, `scroll`, `ringcut` and `padded` 20 of 20 | 126 of 126 that give a reading; the 6 others give none there, as BM-5's LANDING says: a held touch (`swipe`), forced colours (`forced`) and the idle metrics (`idle`), each Chromium's alone in Playwright |
| BM-6, its six witnesses with glass's shadow-root, sheet-flip and trigger-press tests | 392 of 392 | 392 of 392 |
| `test:browser`, the other eleven files | 153 of 153 | Chromium only, as `release.sh` runs it |
| the exits gate, part 4, phone | 17 passed, 1 skipped: the Tooltip, which does not open on touch | 16 passed, 2 skipped: the Tooltip, and the press, which Playwright WebKit's touch screen cannot hold and the spec reads at 1440 |
| the exits gate, part 4, desktop | 18 passed | 18 passed |

What to know before reading those logs:

- **The WebKit build.** Playwright 1.61.1 runs WebKit build 2311. No cell of this landing in it
  met its colour-mix abort, so none was read again in 2370 or 2388.
- **`reverse`** is the flick turned back at the lift, which shows the slide under the finger for
  25 to 51 ms. It is the lane's question 1, built as its default; round 1 read 6 of its 8
  Chromium cells red, round 2 reads 5.
- **BM-13's first round 2 reading** (`head-bm13-*.r-equal-base.log`) read the terms that share
  an index green on BM-13's round-1 cure as well. `tools/r2/b13-trees.sh` had run `git apply`
  inside glass-ui's checkout, where it skips every path outside the folder it runs in, so that
  tree was the base. With git kept from finding the checkout the patch applied, and the reading
  in both engines is the lane's.
- **The sweep** (68 story pages, both modes) reads as round 1's: 84 and 83 short legs, 34 parts
  off the compositor, 17 and 18 travel, none long, and 10 cut legs per view.
- **BM-6's run also carries its round 3 critic's probes**, untracked in the tree for the run.
  Probe A, the veil's seat, passes 16 of 16. Probe C's 8 fail in each engine, as they did for
  the critic: they ask that a site's untagged close button leave the panel a block, and the
  ruling states the rule the other way (any child but a positioned `data-part="trigger"` makes
  a column).

## For part 2

Part 2 lands the four owner-95 lanes, sets the version and writes the CHANGELOG, MIGRATION and
the letters. 11.3.1 needs no merge: its tag is this branch's base.

- **The four patches on this head** (`tools/stack-part2.sh`, read again on round 3's head,
  `readings/r3/stack-part2.txt`, each at its closing sha256, unchanged since 16 December). Each
  applies alone, and the stack reads as it did on round 1's and round 2's heads. In order:

| Patch | sha256 (first 16) | On the stack |
|---|---|---|
| `BL/design/shape-1140/cure.patch` | `2281d97eab7e94dd` | clean |
| `BL/design/hint-strip-1140/cure.patch` | `1891abdba877eda3` | rejects at `segmented.css:57`, where shape rewrote the comment over `--bouncy-slider-radius`; `--3way` applies with nothing unmerged |
| `BL/design/latch-1140/cure.patch` | `8bfa7c85fbbca0de` | rejects at `tests/public-surface.spec.ts:395`, beside hint-strip's own row; `--3way` applies with nothing unmerged |
| `BL/design/glide-1140/cure.patch` | `e9392cfbe1e8d8d5` | clean |

  `--3way` needs the blobs the lanes were cut on (v11.3.0's). An archive tree lacks them:
  rounds 2 and 3 wrote v11.3.0's blob of every file the four patches touch into the tree's
  objects (`tools/r2/base-blobs.sh`, read with `git show`) before the stack was read. Five
  index lines name blobs that are not v11.3.0's, all in shape's and glide's files
  (`control.css`, `button/styles.css`, `slider/styles.css`, `DialogContent.vue`, `Slider.vue`);
  those two patches apply clean, so the two `--3way` applies need none of them.
- **They were cut on these five as their lanes left them, not as they land.** What moved under
  them: `Slider.vue` and `slider/styles.css` (the readout's ride and `--slider-room-*`,
  `portClip`, `--slider-press-clock` on `--duration-fast`), `useDeckSnap.ts`, `playSpring.ts` and
  `DialogContent.vue`. Shape's line for the readout's corner (`border-radius:
  var(--radius-mark)`) sits in the readout's rule, whose ride is new above it. Glide changes the
  Slider's step, so its cells and BM-5's read again on the assembled head. Round 2's cures
  change `rest()` in `useDeckSnap.ts`, `fadeReduced` in `playSpring.ts` and the row walk in
  `placeBody`, and round 3's the two rooms below the walk and the comments over each; no patch
  of the four meets those lines (glide's `Slider.vue` hunks apply clean on them, and shape's
  readout corner applies clean under the sheet's longer comment).
- **Glide's item 2** guards `getAnimations` in the Slider. `playSpring`'s `keep` calls
  `el.getAnimations()` too; it runs only after `el.animate()`, which a page without the one
  lacks as well, so it is left as it is.
- **The eager graph has 656 B of room** (562,544 B, unchanged by round 2's and round 3's
  cures, `readings/r3/eager-head.jsonl`) and the ratchet is bound to this head exactly
  (3,381,604), so each needs its own commit again in part 2. The Dialog, the Sheet, the menus and the Select are in
  the demo's entry; the Slider is not.
- **The gate roster** (`GATE-SEMANTIC-ROSTER-C20.json`) and its pin move together. Run the suite
  with the eight docs files of `ci.yml` in the tree, as `readings/r2/head-vitest.txt` was, or a
  stale row does not show. The landing critic's third note (the two spring projection rows
  could also name `tests/composables/motion/springTokenMirror.test.ts`, where the generator's
  fixed point is read) is left for part 2's roster commit: both files pass, and the row and its
  pin move together.
- **The texts.** `CHANGELOG-11.4.0.md` and `SITES.md` in this folder hold every line the rulings
  and these fixes change, by lane, round 2's and round 3's cures included. Every letter opens with the
  keyframes.js floor, names the veil's footprint on a phone where the site opens a modal Dialog,
  and names the boot's extra script where the site draws the aurora's still ground at boot
  (SITES.md, rule 3).
- **The rows lane's question 2** has a default that no ruling names as a fix and nobody built:
  BM-3's reduced dip would take the Carousel's pair, `--ease-in` out and `--ease-apple` in, in
  place of `ease-in-out` on each half (`playSpring.ts`, `dipReduced`, its two keyframes and the
  fade back in `stop()` plays). It is put to the owner below with that said.

## For the dock redesign

`bl/dock/wi8` at `fdb9fd8ec` merges this head over v11.3.0 with four files in conflict
(`git merge-tree`, `readings/wi8-merge.txt`, read at `01bbb68e7` first; its five commits since
are records under `docs/`, and the four files are the same); the other shared files merge clean
(`dark-mode-toggle.css`, `ModalOverlay.vue`, `ScrollProgressRim.vue`, `SelectContent.vue`,
`SheetContent.vue`, `material.css`, `sizing.css`, `a11y-overrides.css`,
`public-surface.spec.ts`). Read again in round 2 with `git log` and `git diff --stat`: the
branch is at `d79caf8cc`, with nothing outside `docs/` changed since `fdb9fd8ec`, and none of
its own commits since v11.3.0 touches `useDeckSnap.ts`, `playSpring.ts` or `Slider.vue`, so
round 2's cures add no conflict; its `.bundle-ratchet` is measured again after the merge, as
below. Read again in round 3 with `git log`: the branch is still at `d79caf8cc`, and no commit
of its own since v11.3.0 touches `src/components/slider/` (the one that does is its merge of
the v11.3.0 tag), so round 3's cure adds no conflict either.

| File | Whose | The resolution |
|---|---|---|
| `src/components/dialog/DialogContent.vue` | BM-6 | One hunk: the redesign's `useDockParticipation` block and its ORIGIN comment against this head's ORIGIN and RESTING BOX comments. Keep the dock's block, then this head's two comments. The template merges clean, the dock's bind beside `:veil-box` |
| `src/components/dock/README.md` | 11.3.1 | Two different paragraphs at one place: keep both |
| `CHANGELOG.md` | 11.3.1 | 11.3.1's section under the redesign's |
| `.bundle-ratchet` | this head | measured again after the merge |

No commit here touches `src/components/dock`. What the redesign reads again after the merge:

- **The clocks** (BM-3). The dock's CSS legs on `--spring-dock-duration` run 210 ms, not 430;
  the exit clock is the same, and 120 ms under Reduce Motion. Every `-settle` is 0 s there, so
  the dock's own carves in `layers.css` and `run.css` against a running clock are no longer
  needed and go with the legs they guard.
- **The dock's Selects and menus.** A menu fades in place and grows from one row (BM-6). At 390
  a Select of seven options or fewer opens at its trigger instead of as a sheet (the rows' G7),
  so the run's `select-touch` and `select-touch-item` cells read a different form.
- **The touch scale** is 1.25 (G9). The dock keeps its own scale on a touch screen, so its seats
  do not move.
- **A slider in a dock** floats while it is used and follows the dock's transform, opacity,
  filter and mask (BM-5). `useOptionalDockContext`, `useHoldToken` and `useDockHold` are called
  as on 11.3.0; if the redesign changes one, the Slider's call moves with it.
- **The room** for a readout wider than its slider is read from the slider's row, the nearest
  box round it with room for the readout on the screen (round 2), so a narrow slider in a dock
  reads the dock's run as its row where the run holds the readout, and a box further out where
  it does not. Where the screen's edge cuts a slider in the dock, the room on that side is
  negative and the readout stops at the screen's edge (round 3).
- **An old engine's carve.** BM-3's row 6 removes the dark-mode toggle's reduced carve in
  `dark-mode-toggle.css`; the redesign edits the same file and the two merge clean.

## The owner's open questions, each with its default

From the five lanes' files, which hold each in full, and one from the landing's critic. None is
answered here.

**The carousel rows**

1. The Carousel's caption and dots change at the finger's lift, not as a drag passes the middle
   of a slide, and a flick turned back at the lift shows the slide under the finger for 25 to
   51 ms first. *Default: at the lift, as built.*
2. One curve pair for the two reduced dips, the Carousel's and the settle player's. *Default:
   the player takes `--ease-in` and `--ease-apple`. Not built (above): the head ships two pairs.*
3. A box inside a Card reads the Card's corner, not the Dialog's round it. *Default: yes, as
   built.*
4. A room Card pads 20 px, 12 on a narrow screen. No site uses it yet. *Default: as built.*
5. A short Select is counted by its options alone, not by their height. *Default: the count
   alone; a site that needs the sheet asks for a switch.*
6. The touch scale moves to 1.25 in a minor, which changes what atlas, sci-report and the
   invitation show on a phone. *Default: 11.4.0, with the letters.*

(The lane's question 7, a follow-on run for its other rows, was the orchestrator's.)

**BM-3**

1. Each spring's clock is its band settle (press 120 ms to world 570 ms), so press, present and
   dock stop at 12 to 31 % of their mean speed. *Default: as built.*
2. The keyframes.js floor goes to 6.6.1 in a minor. *Default: as built, and each letter asks
   for the bump first.* The other way is `playSpring` on its own subpath.
3. A site's own transition keeps its clock under Reduce Motion: 3 lines at value.js and 1 at
   keyframes.js move something. *Default: as built, each line named in its letter.*
4. A site's fade on a spring clock lands at once under Reduce Motion: 18 lines at atlas, 3 at
   fourier, 1 at daraksha, 6 at gaggle. *Default: as built, with `--duration-normal` given as
   the fix.*
5. The 17 cut legs and the moves the rule does not reach. *Default: each goes with the work that
   owns the part.*
6. A clamped control meets its rest at the speed it had. *Default: as built.*
7. The Command list runs on a 280 ms fallback because it reads its clock as a number.
   *Default: a row of its own after 11.4.0.*
8. A canvas paints at once under Reduce Motion, where a short fade is the rule. *Default: a row
   with the Blob's next body.*
9. On bloom a Popover is at 0.84 of its rise and 0.93 of its fade at 200 ms. *Default: as
   built.*
10. `--ease-cartoon-punch` is read nowhere now. *Default: 12.0.0 removes it.*
11. The canvas's brightness lift is gone, where value.js asked for a gentler one. *Default: as
    built, with value.js told.*
12. A site that fades one view-transition picture itself brightens the shared page for a moment
    under Reduce Motion; keyframes.js's demo does. *Default: as built, named in its letter and
    in the CHANGELOG.*

**BM-13**

1. The demo's Heart preset takes the package's order for its tied terms, so its machine draws
   its equal rings in another order and a partial sum at 3, 6 or 7 terms differs. *Default:
   land as built, which both critics recommended.* No site mounts the preset.

**BM-5**

1. A slider with a knob and a value readout starts four motions on a press, a range three, the
   default two. *Default: all stay.*
2. Under Reduce Motion a step glides and colours fade over 100 ms. *Default: ship both.*
3. The expanded view is bigger, not finer. *Default: finer travel is its own piece of work,
   shown to him before code.*
4. No lens and no frosted page on a held slider. *Default: as built; the prop's name goes in
   12.0.0.*
5. A colour slider keeps its ring. *Default: the ring, until the thin line has its design.*
6. Every site's single-value sliders lose their knob unless the site sets `knob`. *Default:
   thumbless where no site asks.*
7. A slider inside a blended group stays in the page and does not grow. *Default: as built.*
8. A slider in use is cut by its scroll panels and drawn over a page layer that covers it.
   *Default: as built; presses go to what the page shows on top.*
9. Where the browser cannot anchor, the script places the track and a fast scroll can leave it a
   frame or two behind. *Default: placed by script.*
10. fourier's timeline says its value twice, in the readout and in its own caret. *Default: no
    switch in 11.4.0; its letter asks.*

**BM-6**

1. A Dialog opened from a control fades where it stands rather than returning to it. *Default:
   fade where it stands.*
2. `useSpringMount`'s presence stays in the Dialog and the Sheet. *Default: it goes in 12.0.0.*
3. The touch slide through a menu is a prop on the trigger. *Default: yes, next round.*
4. ExpandableContainer still returns to its origin as it closes. *Default: keep it.*
5. The side Sheet keeps two blurs. *Default: unchanged in 11.4.0, asked of Home Assistant.*
6. The form a SegmentedTabs takes when it does not fit a phone. *Default: not in 11.4.0.* The
   rows' G7 ships the short Select's half of it.
7. The stacked swap (`<Presence swap>`). *Default: its own lane, on speedtest's seven
   requirements.*
8. A Dialog grown from its opener keeps its own blur beside the veil's. *Default: keep it.*
9. The frost round a small Dialog is the plate and a 7rem ramp, so on a phone the words 24 to 80
   px above it are mostly sharp. *Default: the plate's own size, named in the letters as the
   largest change a phone sees.*
10. A popover or menu closed before its entrance lands finishes its travel as it fades.
    *Default: leave it.*

**The landing** (the landing critic's first note in round 1, taken in round 2, and its first
note in round 2, taken in round 3)

1. The boot graph's ceiling goes from 506 to 550 KiB for value.js 4.3.0, whose colour
   conversions share a module with its CSS colour reader. The cost is not the demo's alone: a
   site that draws the aurora's still ground at boot loads about 44 KB more script there once
   it is on keyframes.js 6.6.1. *Default: ship it, named in each such site's letter (SITES.md,
   rule 3), with a value.js leaf for the conversions (10,024 B minified against 59,168 with the
   reader, `readings/leaf.txt`) as the next row.*
2. Where the screen's edge cuts a slider, a readout narrower than the slider stops at the
   screen's edge as a wider one does, so over the cut end it stands beside its thumb (by up to
   the cut part) instead of above it. *Default: as built, which the rule "never leaves the
   screen" asks for.* The other way: the negative room applies to a readout wider than its
   slider alone, and a narrow one follows its thumb off the screen.

## The collected texts

No letter is written in this part. `SITES.md` collects the five lanes' site notes with each
correction its ruling or a fix here makes, and `CHANGELOG-11.4.0.md` the lines that change; each
names the lane's file by sha256. BM-5's ruling also corrects one size in its ROOT.md:
`cure.patch` is 176,519 bytes (its table says 192 KB). BM-6's ruling restates its LANDING: B2's
paragraph reads "any child of `#fullscreen-chrome` other than a positioned
`data-part="trigger"` turns the panel into a column", and its merge note's conflict holds the
redesign's `useDockParticipation` block. Both lanes' files are committed records of closed runs,
so the corrections stand here.

## The orchestrator's ruling at the close (2026-12-19 17:26)

Part 1 (`wf_d5b80443-ae2`) ended after three rounds, each holding after fixes. `release/11.4.0` is at `fc7dbd380`, 48 commits on `6d061ebb1` (v11.3.1). Round 3's one blocking item goes first in part 2:

1. **A readout stood back from a cut side keeps its whole box inside a clipping card.** Commit 47 (`f1def0154`) moved the readout without widening the body's reach, so a card with `overflow: hidden` cuts 18 to 60 px of a 135 px readout on the side away from the cut.
   - **Cure:** the critic's two-commit patch on `Slider.vue` (`critique-r3/critic-r3.patch`). The reach takes the room the other side lacks, and `portClip` closes a reach longer than the slider in step with it.
   - **Witness:** `critique-r3/tools/clip.mjs` with its clip, deep-cut and control cells, read in Playwright WebKit as well as Chromium (the guard's disk floor refused WebKit in round 3), and BM-5's own cells.
   - The bundle ratchet is rebound in its own commit.

**Two notes for the owner, through part 2's LANDING:**
- **The boot graph's ceiling** went from 506 to 550 KiB, because value.js 4.3.0's colour grammar reaches the shell through `oklchToLinear`'s module; a site that draws the aurora's still ground at boot pays about 40 KB too. *Default: ship, with the value.js leaf as the next row.* Named in the letters to sites that mount the aurora.
- **A readout across the slider's axis** can still leave the screen: a slider 6 px from the top shows its readout at -18 to 6 px, and a vertical slider 12 px from the right edge shows it past that edge. No site at origin/master mounts a vertical glass slider. *Default: as built in 11.4.0, with a later row that stands the readout on the side with room.*
