# The 11.4.0 landing, part 3 of 3: the last items, then the release's readings

The build seat (claude-opus-5-5), round 1 from 01:54 and round 2 from 06:04 on 21 December. **The
branch is at `cc6edbad5`, 113 commits on v11.3.1; version 11.4.0; nothing pushed, tagged or
published.** Round 2 cured the round-1 critic's two blocking items and its first note ("Round 2"
below) in three commits on top (111 to 113).

Round 1 read `git log` on `release/11.4.0` first: `b8dbb0ef3`, 105 commits on v11.3.1, clean,
as part 2 left it. It then read part 2's LANDING (its last section, the orchestrator's ruling
at the close, first), its `critique.md` (round 3: D1, D2, D3 and the notes), its SITES and
`ORCH-NOTE-PART3.md`, and atlas's SPEC-R12 (5.1, 5.2, the relays to glass and Addenda A to D).
This record's folder was empty when round 1 began.

Round 1's five commits went on, all on top, none amended or moved. Each was built on this folder's scratch
tree (`trees/t`, a git archive of `b8dbb0ef3` without `docs/` but for `ci.yml`'s eight files,
which the unit suite reads; its own git root on a branch `land`, `node_modules` a link to the
main checkout's), read there, and taken onto the branch with `git am` (`tools/am-land.sh base
ratchet b8dbb0ef3`, `readings/am.log`). The branch's tree outside `docs/` is the scratch tree's
hash for hash (`b15d47fc52aa6dd1`), and the eight `docs/` files are the branch's.

The disk flag was clear when round 1 began (59 to 63 GB free) and through the items and the
release's readings. Other sessions then took the disk down: the guard set DISK-LOW at 03:27:28
(38 GB free) and refused the eleven steps of the head's reading that started after it ("The
head's readings" says which). Each was waited for and then read as its own run once the flag
cleared at 03:42:45; none was retried in a loop.

## The commits

| # | commit | what | witness | state |
|---|---|---|---|---|
| 106 | `7091d2e01` | fix(dialog): a flip of the opaque switch while a modal Dialog opens or closes fades its focus veil from where it stands (D3) | `focus-veil.test.ts` red 1 of 17 on part 2's sheet, 35 of 35 with `ModalOverlay.test.ts` on the cure; the `midflip` cell, a switch set while the Dialog opens or closes, red 16 of 16 on part 2's head and green 16 of 16 on the cure, in each engine | landed |
| 107 | `f0ae9754c` | feat(motion): v-latch's binding and useScrollLatch().observe take an optional held, which keeps a unit in | `useScrollLatch.test.ts`, seven new clauses, six red on part 2's latch (the seventh, the stop, holds there too), 49 of 49 with `latch-pointer.test.ts`; the hold's browser cells red on part 2's head and green on the head, in each engine; the writes cell the same on both; the frame trace on the GPU lane, no added style time | landed |
| 108 | `73ad2fa15` | feat(select): a Select's group label is never under 14 px | `group-label.test.ts` red on part 2's label, 33 of 33 over the Select files on the floor; the `label` cell, red at 1024 and 768 on part 2's head, 14 px at 1440, 1024, 768 and 390 on the head, light and dark, in each engine | landed |
| 109 | `75cf58105` | docs(glass): the opaque switch cleared while a modal Dialog opens or closes brings its frost back in one frame | the `midflip` cell's two clear cases, red on both trees in each engine: the step it names | landed |
| 110 | `ccfa0f049` | chore(build): bundle-ratchet rebind 3425889 -> 3427070 | `npm pack --dry-run` after the library build of the committed tree at commit 109; `verify:package` at the datum | landed |
| 111 | `09729ff7d` | fix(motion): v-latch leaves a ref or a computed its binding holds as the site's own when its host renders again (round 2, B1) | a new clause in `useScrollLatch.test.ts`, red on `ccfa0f049`, green on the fix with the motion folder, 158 of 158; the hold's four cells with a ref in the binding and the host rendered again, red 32 of 32 on `ccfa0f049` and green 32 of 32 on the fix, in each engine | landed |
| 112 | `595dc85f8` | docs(select): a rule of a site's own that floors the Select's group label alone can go; one that floors a Command's or a menu's labels still does its work (round 2, B2) | the CHANGELOG sentence read against the four rules that read the rung (`command/styles.css:214`, `:268`; `overlay-plate.css:360`, `:374`) | landed |
| 113 | `cc6edbad5` | chore(build): bundle-ratchet rebind 3427070 -> 3427087 | `npm pack --dry-run` after the library build of the committed tree at commit 112 (+17 B, `motion-core.js`); `verify:package` at the datum | landed |

The scratch tree's tags name each step: `base` (part 2's head), `d3-veil` (106), `held` (107),
`label` (108), `d3-docs` (109), `ratchet` (110), `held-ref` (111), `label-docs` (112) and
`ratchet2` (113, `land`'s head).

## Round 2

Round 2 began at 06:04 and read `git log` on `release/11.4.0` first: `ccfa0f049`, 110 commits on
v11.3.1, the worktree clean, as round 1 left it. It read the round-1 critique (`critique.md`)
whole, with the critic's proposed patch (`critique-r1/held-ref-fix.patch`), its attack files and
its readings, and went on from the same scratch tree (`trees/t` at `ratchet`). Three commits went
on top, none amended or moved, and were taken onto the branch with `git am` (`tools/am-land.sh
ratchet ratchet2 ccfa0f049`, `readings/am.log`); the branch's tree outside `docs/` is the scratch
tree's hash for hash (`376389a757b72e0d`), and the eight `docs/` files are the branch's. Round 2's
readings are in `readings/r2/`.

**B1, a ref in `v-latch`'s binding written at each render of its host** (commit 111).
`vLatch.mounted` kept the hold as `shallowRef(heldOf(binding))`. Given a ref, Vue's `shallowRef`
hands that ref back, so the unit's hold was the site's own ref, and `updated` then ran
`unit.held.value = heldOf(binding)`, which wrote the ref into itself. A ref reaches the binding
whenever it sits inside an object the template does not unwrap, as atlas's `FigureLatch.held` does
and as the atlas letter tells atlas to pass it. The cure is at that root: the directive makes an
empty shallow ref and sets the hold into it at mount, as `updated` does at each render, so the
site's ref or computed is only read (`toValue`), never written. It is the critic's patch, its
comment reworded.
- Unit witness, a new clause in `tests/composables/motion/useScrollLatch.test.ts`: two figures,
  one bound `{ kind: 'fade', held: pinned }` with `pinned` a ref, one `{ held: computed(…) }`,
  each hold inside its binding object; `updated` runs with the same binding, as a host's render
  does; the clause asks that `pinned` is still `true`, that nothing was warned, that both stay in
  through a scroll wholly out of view, and that both releases are heard and send them out. Red on
  `ccfa0f049`: the self-written ref recurses on its next read, `RangeError: Maximum call stack size
  exceeded` (`readings/r2/unit-red.txt`). Green on the fix with the whole motion folder, 23 files
  and 158 tests (`unit-green.txt`), and the critic's two attack files 8 of 8 against it
  (`unit-critic-attacks.txt`).
- Browser witness. The latch harness's `held` page gains a `hold=ref` form: the hold is a ref
  inside a registration object, and the host renders again at each hold change and on
  `__render()`. The four hold cells render it again after the hold is taken and after each move
  while it is held, and each now also asks that the site's ref is still a boolean at its end and
  that the page threw and logged no error (`tools/latch/witness.mjs`, `tools/latch/harness/`,
  `tools/held2-run.sh`). Read at 1440 x 900 and 390 x 844, motion allowed and under Reduce Motion,
  light and dark, Chromium 149.0.7827.55 with `--use-angle=metal --enable-gpu
  --ignore-gpu-blocklist` and WebKit 26.5 (2311) under `--exclusive webkit`, on harness pages built
  from `ccfa0f049` and from the fix's head (`readings/r2/held2-tally.txt`, the JSON in
  `tools/latch/readings/held2-*.json`):

  | Form and tree | Chromium | WebKit |
  |---|---|---|
  | a ref in the binding, `ccfa0f049` | red 32 of 32: the ref ends an object, 2 to 4 RangeErrors a cell | red 32 of 32, the same |
  | a ref in the binding, the fix | green 32 of 32: the ref ends `true` or `false`, no error | green 32 of 32 |
  | the boolean form, the fix | green 32 of 32 | green 32 of 32 |
  | `writes`, each of the three | 72 writes, 48 flips, 8 of 8 | the same |

  On `ccfa0f049` the error breaks more than the hold. It is thrown inside the root's reading of a
  batch, so in `held-across` the held card's two siblings write nothing across the scroll; in
  `held-out` the release is never heard and the card stays in, wholly out of view; in `held-take`
  a hold taken while the card is out never brings it in.
- The frame trace on the GPU lane (`guarded --cpu-cores 0`, ANGLE Metal on the M5 Max), the
  latch's 390 px reading page, `ccfa0f049` and the fix alternately, twice each
  (`readings/r2/trace2-summary.txt`): 1,544 frames each, p50 7.7 to 7.8 ms, p95 9.0 to 9.2 ms, no
  frame over 17 ms, 192 flips; style recalcs 1,433 and 1,432 on `ccfa0f049`, 1,431 and 1,432 on the
  fix; style time 148.6 and 168.7 ms on `ccfa0f049`, 162.6 and 171.3 ms on the fix. The fix's
  second run is 2.6 ms over `ccfa0f049`'s higher one, inside the 20 ms between `ccfa0f049`'s own
  two; the fix changes only what a unit does at mount and at its host's render, nothing a frame
  runs.
- The pack grows 17 B (`motion-core.js`), rebound in commit 113 ("The release's readings").

**B2, the atlas letter's list floor** (commit 112 and the records). 11.4.0 floors `SelectLabel`
alone. atlas's rule (`src/platform/chrome/dock/dock-lists.css:8` on its contract line at
`20f0c93f`, `[data-dock-list] :is(.menu__label, .command__group-label)`) never reached it: a
Select's group label carries no `.menu__label`, which glass puts on a DropdownMenu's label and on
the name a Select shows when it rises as a sheet on a phone (`SelectContent.vue:291`). The rule's
other arm floors Find's group names (`CommandGroup :heading`, `DockSearchPalette.vue:155`), which
read the same rung, 13.51 px at 1024 and 12.97 px at 768. The atlas letter's Lists paragraph now
says so and asks atlas to keep the rule and its test until glass floors the rung; "The landing" 9
names atlas's Find; and commit 112 narrows the CHANGELOG's "A rule of your own that floors it can
go" to a rule on this label alone, naming the parts that read the rung (a Command group's heading,
a menu's label, a keyboard shortcut: `command/styles.css:214` and `:268`, `overlay-plate.css:360`
and `:374`), for which a site's rule still does its work. Commit 112 changes no packed file (the
CHANGELOG is not in the package).

**Note 1, what each item witness was read at.** Round 1 read its `midflip` cell at 1440 and 390,
light and dark, motion allowed and reduced, and its `label` cell at 1440, 1024, 768 and 390, light
and dark, in the Playwright headless shell without the GPU and ANGLE flags; it read the four hold
cells at 1280 x 800, light and dark, with motion allowed only, without the flags. The brief asked
for Chromium with the flags, 1440 and 390, and Reduce Motion where a motion is involved. The
round-1 critic read all three on that matrix in both engines and every cell held
(`critique-r1/readings/crit-chromium.log`, `crit-webkit.log`, `held-chromium.log`,
`held-webkit.log`): the `midflip` set cases red 32 of 32 on part 2's head and green 32 of 32 on
commit 110's tree over the two engines, Chromium with the flags; the `label` cell red at 1024 and
768 on part 2's head and 14 px or more at all four widths on commit 110's tree, light and dark, in
each engine; `held-across`, `held-out` and `held-take` red on part 2's head and green on commit
110's tree, and `held-in` green on both, at 1440 x 900 and 390 x 844, motion allowed and reduced,
light and dark, in each engine, `writes` 72 and 48 on both. Round 2 read the hold cells again on
that matrix with the ref form and the boolean form (B1). It did not read `midflip` and `label`
again: commits 111 to 113 change neither the veil, the Dialog nor the Select's code.

**The critic's other notes.** Note 2, the clear while a modal moves, stays a step and is "The
landing" 4 with its default. Note 3: every `v-latch` unit builds a watcher for its hold, held or
not, since the directive's hold can turn from absent to a ref at any render; the traces above and
round 1's show no cost, so it stays. Note 4: atlas's lines were read again (SITES.md), and the
contract line has since merged all six lanes; the veil rule (`DockSearchPalette.vue:227`) and the
list floor (`dock-lists.css:8`) stand there as the critic read them. Note 5 needs nothing.

## Part 2's close

**D3, the focus veil under a flip made while a modal Dialog opens or closes** (commits 106 and
109). While the scrim moves, `ModalOverlay.vue` hands the veil the scrim's spring opacity inline
with `transition: none` (part 2's commit 103 keeps this only while it moves). Both outranked the
switch's rule, which is a normal declaration in `components`, while the rule's `display: none`
was not outranked and applied at once. So a switch set during an open or a close took the veil
off the page in that frame, at the opacity it had. The rule now carries `opacity: 0 !important`
and an important transition (`opacity` over the out clock, then `display` with
`allow-discrete`), the Sheet's halo's form, so an important declaration in a layer outranks the
inline normal ones and the veil fades from where it stands. At rest nothing changes (no inline
value is there to outrank). Under Reduce Motion the clock is the 150 ms the token gives it.
- Unit witness: the switch's clause in `tests/styles/focus-veil.test.ts` now reads both values
  important; red on part 2's sheet, 1 of 17 (`readings/d3/unit-red.txt`), green on the cure
  with `ModalOverlay.test.ts`, 35 of 35 (`unit-green.txt`).
- The browser witness, a new `midflip` cell (`tools/shape/part3.mjs`) on the corners harness's
  flip page, whose `dialog-live` modal the probe opens and closes. The switch is flipped in the
  frame the scrim's inline opacity is between 0.15 and 0.85, four ways (set while opening, set
  while closing, cleared while opening, cleared while closing), and the veil's computed opacity
  and display are read for 48 frames. A veil drawn at 0.15 or more in one frame and not drawn in
  the next left in one frame; one not drawn and then drawn at 0.15 or more came back in one.
  Read on part 2's head (`base`) and on the head's pages, light and dark, at 1440 and 390, with
  motion allowed and under Reduce Motion (`readings/items/part3-*.log`, `.json`):

  | Case | Chromium 149.0.7827.55, part 2's head | Chromium, the head | WebKit 26.5 (2311), part 2's head | WebKit, the head |
  |---|---|---|---|---|
  | set while opening (the dim at 0.15 to 0.36) | red 8 of 8, gone in one frame at 0.15 to 0.36 | green 8 of 8, 4 to 20 frames drawn, last at 0.022 or less | red 8 of 8, at 0.15 to 0.35 | green 8 of 8, 11 to 17 frames, last at 0.001 or less |
  | set while closing (0.71 to 0.85) | red 8 of 8, gone at 0.74 to 0.85 | green 8 of 8, 3 to 16 frames, last at 0.127 or less | red 8 of 8, at 0.78 to 0.85 | green 8 of 8, 8 to 13 frames, last at 0.04 or less |
  | cleared while opening | back in one frame at 0.20 to 0.29 | back at 0.19 to 0.28 | back at 0.23 to 0.34 | back at 0.22 to 0.29 |
  | cleared while closing | back at 0.74 to 0.80, gone 6 to 15 frames later | back at 0.71 to 0.83, gone 6 to 13 frames later | back at 0.70 to 0.78 | back at 0.73 to 0.80 |

  The one set case with a last drawn frame over 0.05 (Chromium, light, 1440, Reduce Motion,
  0.127) is a slow sampled frame: the veil read 0.75, 0.30 and 0.13 about 50 ms apart, and its
  150 ms clock ended before the next frame was sampled.
- **The clear while the Dialog moves is a step, and stays one.** Once the switch clears, its
  rule no longer applies and nothing outranks the inline opacity and `transition: none`, so the
  veil is back at the dim's opacity in that frame. The halo's form cannot reach it. Commit 109
  names it in the CHANGELOG as a third small step beside the halo's return and the phone-width
  sheet's last quarter, and MIGRATION counts three. It is "The landing" 4 below, with what a
  fade back would take, and the atlas letter names it, since atlas's dock line stamps the switch
  per route and so can clear it during a palette's close.
- The same reading records where the veil stands among the modal's parts: in each engine, on
  both trees, it is the scrim's sibling, after it, and the Dialog's content follows the veil
  (`order` in each `midflip` record), as it has been since `fd9e62e59`. A rule written for the
  scrim's child, as atlas's `DockSearchPalette.vue:214` is (`:227` on `u/r12-dock-atlas`),
  matches nothing on 11.4.0, and `.glass-focus-veil:has(+ …)` matches the veil before a given
  content. The atlas letter says so.

**D1, the readout's reach** (records only). SITES's preface, the six letters whose sliders show
their value while held (atlas, value.js, keyframes.js, fourier, daraksha, Home Assistant) and
"The landing" 2 now give the reach as part 2's `topcut` cell measured it
(`land-1140-2/readings/bm5/clip-head-chromium.log`, `clip-head-webkit-2370.log`): the capsule
stands 22 to 46 px above the track's centre at 1440 and at 390, so a slider whose track's centre
is less than about 46 px from the screen's top shows only part of its value and one under 22 px
none of it. A slider whose box is 6 px from the top shows the capsule at −30 to −6 px at 1440,
wholly above the screen, and at −18 to 6 px at 390.

**D2, the atlas letter's hover-card sentence**, dropped. The critic read atlas's card as a glass
`Surface tier="floating"`, whose fill, edge, shadow, outline and filter glass's floating rung
already eases on a flip, and the advice to add a transition of atlas's own would have replaced
that list. This round did not read the card in a browser; the letter says nothing of it.

## The hold in the scroll latch (commit 107)

atlas asked for it (SPEC-R12, relay 2) and took the answer as its Addendum B. `v-latch`'s binding
takes `{ kind, held }` beside the kind string, and `useScrollLatch().observe(el, listener,
{ held })` takes the same option; `held` is a boolean, a ref or a getter. It is no new export:
`ScrollLatch.observe` gains an optional third argument, and the directive's binding type grows,
both typed inline.
- In the root's reading of a unit, a hold keeps the unit in where the focus would: a flip to
  out is dropped (and at the first reading the unit is in), and a unit that is out comes in
  where any of it shows, with no room, so a rise does not travel. A hold given as a ref or a
  getter is watched: when it turns true while the unit is out, or false while it is in, the
  root reads the unit again (`rewatch`, the path the focus already took), so a unit wholly out
  of view goes out at its release and arrives with its siblings. The directive keeps its
  binding's hold in an empty shallow ref it sets at mount and again at each update, so a
  template that passes a plain boolean is heard too, and a ref or a computed the site passes
  inside the binding is only read (commit 111; at commit 107 the hold was passed to
  `shallowRef`, which hands a ref back, and each update wrote the site's ref: round 2's B1). No
  attribute is written and no style is read for it.
- The README's latch section, the CHANGELOG (a new bullet, "A unit you hold stays in", and "a
  unit that must stay live is held" where it said "takes no `v-latch`") and the types' notes
  say it.
- Unit witness, `tests/composables/motion/useScrollLatch.test.ts`, seven clauses: held across a
  scroll out and back with no flip; released wholly out of view, read again, out, and arriving
  from the foot with room; released in view, read again, staying in; taken while out, coming
  in where it shows with no room; a plain `true` in at the first reading; the hold unheard
  once its unit stops; `v-latch`'s binding, one write a flip. Red on part 2's latch, 6 of 7
  (the stop clause holds on any latch), and the two latch files green on the hold, 49 of 49
  (`readings/held/unit-*.txt`). The type check of the sources is clean
  (`readings/held/typecheck.txt`; the test project's two errors there are its import of the
  built package, which the head's check after the build reads clean).
- The browser witness, four cells added to the latch lane's witness (`tools/latch/witness.mjs`,
  the harness page `which=held`: three 200 px cards, the second `v-latch="{ kind, held }"`),
  light and dark, on part 2's head and on the head (`readings/items/held-*.log`, the JSON under
  `tools/latch/readings/`):

  | Cell | Chromium, part 2's head | Chromium, the head | WebKit 2311, part 2's head | WebKit, the head |
  |---|---|---|---|---|
  | `held-across`: held in view, scrolled wholly below the fold, wholly above the bar, and back | red: out at both | green: in throughout, no write to it, its siblings out and in, its button takes the pointer | red | green |
  | `held-out`: held, scrolled away, released | red: it was out already | green: out at the release (one write), then in on the row's frame with its siblings, delays 0, 40 and 80 ms | red | green |
  | `held-in`: held and released in view | green (nothing to hold) | green: in, nothing written | green | green |
  | `held-take`: out with 40 px at the foot, then held | red: still out | green: in where it is, no travel | red | green |
  | `writes`: a long scroll down and back over 12 cards | 72 writes, 48 flips, none idle, at most 2 in a frame | the same | the same | the same |

  `held-out` first read red on the head because the cell took the release's writes after the
  row's arrival; the cell was fixed to take them before the jump and read again in Chromium,
  red on part 2's head and green on the head (`readings/items/held-out-*.log`), then in
  WebKit with the others.
- **The frame trace** (the latch lane's `trace` cell: the 390 px reading page of 40 units
  scrolled down and back, Chromium on the GPU lane, ANGLE Metal, `guarded --cpu-cores 0`), part
  2's head and the head alternately, twice each (`readings/items/trace-*.log`):

  | Run | frames | p50 / p95 | flips | style recalc | script |
  |---|---|---|---|---|---|
  | part 2's head, 1 | 1,544 | 7.8 / 9.5 ms | 192 | 224.95 ms (1,428) | 46.24 ms |
  | the head, 1 | 1,544 | 8.0 / 10.1 ms | 192 | 219.77 ms (1,425) | 44.92 ms |
  | part 2's head, 2 | 1,544 | 8.0 / 10.2 ms | 192 | 213.13 ms (1,424) | 43.28 ms |
  | the head, 2 | 1,544 | 8.1 / 10.5 ms | 192 | 212.16 ms (1,423) | 44.06 ms |

  The head's style time lies inside part 2's two runs; no frame over 17 ms in any run.

## The group label's floor (commit 108)

atlas's ask 1 (relay 9). `SelectLabel` reads `max(14px, var(--dropdown-text-secondary))`, a
`text-[length:…]` class in place of `text-dropdown-secondary`, so it floors at 14 px at glass's
root whatever a site's root does. The CHANGELOG says where it changes: in a mouse window from 768
to about 1,250 px wide, where the rung reads 13 to 14 px.
- Unit witness, `tests/components/select/group-label.test.ts`: an open Select's group label
  carries the floored class. Red on part 2's label, green on the floor with the Select files, 33
  of 33 (`readings/label/`).
- The `label` cell (`tools/shape/part3.mjs`, the harness's `label` page: an open Select with two
  groups), each label's computed size, light and dark (`readings/items/part3-*.log`):

  | Width | part 2's head, both engines | the head, Chromium and WebKit |
  |---|---|---|
  | 1440 | 14.384 px | 14.384 px |
  | 1024 | 13.5104 px (red) | 14 px |
  | 768 | 12.9728 px (red) | 14 px |
  | 390 | 14 px | 14 px |

  The other secondary text of the picker family reads the same rung and stays on it ("The
  landing" 9).

## The release's readings

Round 2 took them again on the scratch tree at `land` after commit 113 was made (the library
build and the pack at commit 112, the rest at 113; outside `.bundle-ratchet` the two trees are one),
each its own guarded run, one heavy run of this seat at a time (`tools/head5.sh`,
`readings/r2/head/`). Round 1's readings at commit 110 are in `readings/head/`; where round 2's
differ, the table gives both.

| Read | Result at commit 113 (round 2) | Log |
|---|---|---|
| the library build | rc 0, generation `8d645138` (round 1: `5717967c`) | `r2/head/build.txt` |
| the type check after the build (sources, then tests, the 11.4.0 packages' types in the overlay) | rc 0, no error | `r2/head/typecheck.txt` |
| the demo build and its eager graph | 563,793 B over 58 modulepreloads and one entry, round 1's file for file and part 2's head's; 431 B under the 551 KiB ceiling, so no slimming and no rebind | `r2/head/demo.txt`, `r2/head/eager-head.jsonl` |
| `npm pack --dry-run` | 3,427,087 B over 957 files, +17 against commit 110, all in `motion-core.js` (round 1: 3,427,070, +1,181 against part 2's head: `motion-core.js` +514, `useScrollLatch.d.ts` +433, `vLatch.d.ts` +130, `styles/components.css` +49, `select.js` +31, `styles/glass/focus-veil.css` +22, MIGRATION +2). Commit 113 rebinds the ratchet to it | `r2/head/pack.json`, `r2/head/pack-diff.txt` |
| the whole unit suite, two workers, with CI's eight docs files | 401 files; 3,492 passed (round 1's 3,491 and the re-render clause), 4 expected failures, 1 skipped, none failed | `r2/head/vitest.txt`, `.json` |
| `verify:package` | `CLEAN`: 212 claims, 484 declarations, 157 sheets, roster 297 of 297, the pack at its datum (3,427,087, equal) | `r2/head/verify.txt` |
| `regen-exports --check` | exact, 75 of 75; fail-closed and fidelity PASS; round 1's output line for line | `r2/head/regen.txt` |
| the published roster | 297 of 297 (248 theme names, 49 utilities); the hold, the floor and the fix add none | `r2/head/verify.txt` |
| the public surface (`tests/public-surface.spec.ts`) | 113 of 113 in the unit suite; the export counts per entry are unchanged. `held` is named as an option of `ScrollLatch.observe` and of `v-latch`'s binding, not as an export; nothing is held back from the roster or the surface | `r2/head/vitest.json` |

## The head's readings

**Round 2's head** (`cc6edbad5`; the scratch tree at `land`, `905d955`). Commits 111 to 113 change
one source file, `src/composables/motion/scroll/vLatch.ts`, besides a test, the CHANGELOG and the
ratchet (`git diff --stat ratchet ratchet2`). Among the pages the lanes read, only the latch lane's
harness pages mount `v-latch` (in the demo, the motion scroll story alone does), so round 2 read
the latch lane again on a harness built from the fix's head, the browser suite in each engine and
the hold's cells ("Round 2"). The rows after this table are round 1's readings of `ccfa0f049`,
whose pages load nothing round 2 changed, and they stand. Each run went through the guard, one at a
time, WebKit under `--exclusive webkit` (`tools/queue5.sh`, `readings/r2/queue.log`, each step's
output in `readings/r2/q/`):

| Read | Round 2, the head | Log (under `readings/`) |
|---|---|---|
| `test:browser`, the whole browser suite | Chromium 20 files, 545 of 545; WebKit 2311 20 files, 545 of 545: round 1's counts in each | `r2/q/c-browser.txt`, `r2/q/w-browser.txt`, `r2/bm6/` |
| the latch lane's whole witness | Chromium 63 verdicts, all green; WebKit 62, all green; 8 readings in each engine carry no verdict; verdict for verdict round 1's | `r2/q/c-latch.txt`, `r2/q/w-latch.txt`, `tools/latch/readings/witness-r2-*.json` |
| the latch critics' cells (`inverse`, `siteauto`, `pseudo`, `focusstop`, `focusleft`, `focusbox`) at 1440 and 390, light and dark | WebKit: round 1's readings leaf for leaf, 776 of 776. Chromium: 765 of 776 the same; the 11 others are the frames on which `focusleft`'s returning animation was sampled (16 to 27 against 12 to 24), its states, opacities, hits and focus the same | `latch/attack-r2-*.json` |
| the hold's cells, with a ref in the binding and with a boolean, and the frame trace | "Round 2" above | `r2/held2-tally.txt`, `r2/trace2-summary.txt` |

No WebKit cell of round 2 met build 2311's colour-mix abort. Other sessions' runs held the WebKit
lock for long stretches: the latch witness's first WebKit run waited for it from 06:32 until this
seat stopped it at 06:46, before it had started, so the Chromium reads could go first
(`r2/w-latch-stopped-in-lock-wait.txt`); the queue's WebKit step then waited from 07:04 until
about 07:14. Nothing was refused. The disk flag was clear through round 2 (56 GB free at its
start).

**Round 1's head.** Every reading below is of round 1's head: the scratch tree at `land` (`2e30e0a`,
the branch's `ccfa0f049` outside `docs/`), its pages built from it once commits 106 to 108 were in (the
corners' and the latch's harness pages from commit 108, before its CHANGELOG line was corrected
and commits 109 and 110 added notes and the ratchet; no page loads either). Each run went
through the guard, one heavy run of this seat at a time, WebKit under `--exclusive webkit` and
started only when the lock was free (`tools/queue4.sh`, `readings/queue.log`, each step's output
in `readings/q/`). Chromium is the Playwright 1.61.1 headless shell (149.0.7827.55); WebKit is
build 2311 (26.5) unless a row says 2370. "Both engines" means light and dark, at 1440 and 390,
with motion allowed and under Reduce Motion where the cell moves.

**The disk flag, mid-queue.** The guard set DISK-LOW at 03:27:28 (38 GB free) while the
glide's Chromium run was under way, and refused the eleven steps the queue started after it
(rc 75): part 1's lanes and BM-5 in Chromium, the captures, and every WebKit step but the
browser suite. No step was retried. The queue was given a wait before each step while the flag
is set, and the eleven were run again, each as its own run, once it cleared at 03:42:45
(`readings/queue.log`, "the refused steps").

| Read | Result | Log (under `readings/`) |
|---|---|---|
| `test:browser`, the whole browser suite (BM-6's presentations, the shadow-root, sheet and trigger files among them) | 20 files, 545 of 545, in each engine | `q/c-browser.txt`, `q/w-browser.txt`, `bm6/` |
| the exits gate's part 4, through the private-cache wrappers | Chromium phone 17 passed, 1 skipped; desktop 18 passed. WebKit phone 16 passed, 2 skipped; desktop 18 passed: part 2's counts | `exits/exits4-summary.txt` |
| the corners fixes (`option`, `stadium` with the bars and the vertical strip, `subtree`, `opaque`, `flip` with the resident-filter read) | 64 of 64 in each engine | `q/c-shape.txt`, `q/w-shape-*.txt`, `shape/fixes-head-*.json` |
| the corners lane's cells (`controls`, `theme`, `bar`, `seated`, `reach`, `opaque`, `focus`) | 32 of 32 in each engine, each beside part 2's round-3 head reading, which also holds | `shape/lane-cells-head-*.md` |
| the latch lane's whole witness | Chromium 63 verdicts, all green; WebKit 62, all green (`listeners` is Chromium's alone); 8 readings in each engine carry no verdict | `q/c-latch.txt`, `q/w-latch.txt`, `tools/latch/readings/witness-head-*.json` |
| the latch critics' cells (`inverse`, `siteauto`, `pseudo`, `focusstop`, `focusleft`, `focusbox`) | all six hold at 1440 and 390, light and dark, in each engine | `latch/attack-head-*.json` |
| the hints' fixes (`reshow`, `turn`, `flip`) | 16, 16 and 6 green in each engine | `hint/probe-land-*.json` |
| the hints and strips lane's witness | 96 of 96 in each engine, judged by the lane's `judge.mjs` | `hint/lane-head-*.md` |
| the hints lane's `r3.mjs` | lit 6 of 6, flip 6 of 6, fast 4 of 4, turn 4 of 4, in each engine | `hint/r3-head-*.json` |
| the glide lane's seeking cells | 72 of 80 in each engine; the 8 reds are the `miss` cell, whose bound the release does not claim, as on part 2's head | `glide/seek-head-*.json` |
| the glide lane's real-time cells (Chromium on the GPU lane; WebKit in 2370, where 2311 stalls) | Chromium 103 of 104; WebKit 2370 104 of 104 | `glide/probe-head-*.json` |
| the glide's heavy cell | Chromium 21 of 24; WebKit 24 of 24 | `glide/heavy-head-*.json` |
| part 1's lanes: the carousel rows | Chromium: 76 of 80, the 4 reds the `card` cell's room Card at 24 px (part 2's commits 101 and 102); the two-finger cells 30 of 36, the 6 reds the `reverse` cell's flash of the slide under the finger (the rows' question 1; part 2 read 7); the three fixes 8 of 8 each. WebKit: 76 of 80, the same 4 `card` reds; the two-finger cells 28 of 28 (WebKit has no `reverse` form); the three fixes 8 of 8 each | `p1/`, `rows-head/` |
| BM-3's cells (with the sweep in Chromium) and its player fixes | Chromium: tokens 8, entrance 16, running 4, canvas 4, cast 4, player 36, cold 4, reduced 36; origin 6 of 8 (below); the sweep part 2's figure for figure (1440 light: 84 short, 55 off G-2, 36 travel, 10 cut; 390 dark: 86, 56, 38, 10); the player fixes B9 24 of 24, B10 28 of 28, control 4 of 4. WebKit: every cell holds, `origin` 8 of 8 included; the player fixes 24, 28 and 4 of each | `p1/` |
| BM-5's cells and part 1's clip cells on the head's page | Chromium: clip 112 of 128, the 16 reds the `topcut` and `vright` cells ("The landing" 2); `readout` 48 of 48; round 4 12 of 12; the landing's cells 20 of 20; rounds 1 to 3 132 of 132: part 2's head figure for figure. WebKit: clip in 2370 112 of 128, the same 16 reds; `readout` 48 of 48; round 4 12 of 12; the landing's cells 20 of 20; rounds 1 to 3 in 2370 126 of 132, the six are the cells WebKit cannot read (a held touch, forced colours, the performance metrics), as on part 2's head. The two `readout` runs end rc 1 after their 48 lines, only because the probe writes its JSON into a `readings/r3/` this folder does not have; the log holds each line | `bm5/`, `battery-chromium.txt` |
| BM-13's fit | not run: no file it reads (`src/components/fourier-field/`, the fourier-field stories, `src/composables/glass/procedural/`) differs between part 2's head and this one (`git diff --stat base land` names none), so part 1's reading in both engines stands, as part 2 recorded | this file |
| the corners captures | retaken on the head: 48 pictures, the lane's 12 pages at 390 and 1440, light and dark (Chromium, motion reduced, each the settled page), beside `BL/design/shape-1140/captures/v11.3.0/` | `captures/head/`, `q/c-captures.txt` |

**Where the head's reds differ from part 2's head, and why none is this part's.**
- BM-3's `origin`, Chromium: the two reds are the Dialog's reduced fade at 1440, light and dark,
  measured at 211 and 222 ms (`p1/bm3-chromium.json`); part 2's head read the dark one red at 206.5
  ms, and part 1 read the cell 8 of 8 alone. Read alone once after the queue
  (`p1/bm3-origin-alone-chromium.*`), it holds 8 of 8, the reduced fade at 1440 188 and 180 ms; in
  WebKit the full run read 8 of 8.
- The glide's real-time and heavy cells under Reduce Motion, Chromium: `heavyIdleBefore` and
  `heavyIdleRender` read the first frame after the write at 0.50 to 0.59 of the travel against
  the cell's 0.5; part 2's head read the same cells at 0.55 to 0.58, red in other forms (the
  100 ms ease-out's first frame, 0.44 to 0.59 by frame phase in the glide critic's trial). This
  part changes nothing those pages draw: the Slider imports none of the three changed modules,
  and the veil's rule applies only under the opaque switch, which they never set.
- The rows' two-finger `reverse` cell read 6 reds here and 7 on part 2's head: the same flash.

**Not read here.** The hints lane's `versus.mjs` (the head against the tree before the hints rows)
and the corners lane's census of the 64 story pages: each needs a build of a tree this folder does
not hold (part 2's `pre-hint` tag), or reads pages no commit of this part touches, and part 2's
readings of them on its head stand. The glide's real-time run and BM-5's clip and rounds 1 to 3
were read in WebKit 2370 alone, where 2311 stalls after about 90 pages (part 2's finding); no
WebKit cell of this round met 2311's colour-mix abort. atlas's hover card was not read in a
browser (D2). keyframes.js's two jsdom tests against the packed 11.4.0 stay unread, as in part 2.

## The owner's open questions for 11.4.0, each with its default

The one list for 11.4.0: every question the nine lanes put to the owner, the owner-95 table's
seven, part 1's two notes (the boot graph and the readout across the axis, "The landing" 1 and 2)
and the landing's own, as they stand at the head (`cc6edbad5`). None is answered here; each is
built on its default. Part 3 changed "The landing" 1, 2 and 4 and added 9; its round 2 changed 9.

**The owner-95 table** (`BL/design/owner-95-1215/VEHICLES.md`, section 5)

1. The control corner: 6 px or 8 px on buttons, tabs, fields and chips. *Default: 6 px, as
   built.*
2. The new corners become glass's default for every app in 11.4.0, each able to keep its round
   ends with one line; or atlas alone moves now and the other apps in 12.0.0. *Default: every app
   in 11.4.0, and the one line is `--radius-control: var(--radius-stadium)`, which brings back
   11.3's round-ended buttons and keeps the fields at 16 px (the corners lane's choice 2, built
   here).* The corners lane's two other choices stay his: rounder, not round
   (`--radius-control: var(--radius-pill)`, 16 px corners, a full pill only on a small control),
   or atlas alone in 11.4.0.
3. The hint's fade: 120 ms in and 100 ms out, or atlas card's 48 and 64 ms. *Default: 120 and
   100, as built.*
4. How long a dock waits before it folds: 2.4 s for a dock a hover opened, 6 s (3 s for a controls
   dock) for one a press opened. *Default: as stated; it ships with the dock redesign.*
5. A dock that sits in a row opens over its row and moves nothing beside it. *Default: it opens
   over its row; the dock redesign.*
6. Icons at nine tenths in a rounded-square button. *Default: nine tenths stays.*
7. The round dock and the round chip (`shape="pill"`) as options: kept round until 12.0.0, then
   removed, each app told to drop them as it takes the new releases. *Default: removed in
   12.0.0.*

**The corners lane** (`BL/design/shape-1140/LANDING.md`)

1. Question 2's line, as above. Built on choice 2 at this landing.
2. A seat carries the perimeter rung at 0.55, and the 11.3.1 WCAG lane's selected tab its own
   light share (0.72); inside a seat the seat's 0.55 wins. Both hold 3:1. *Default: as built.*
3. A light glass Card that seats nothing reads its checkbox, radio and switch edges at 2.78 to
   3.07 against its plate, and an unseated field's edge at 2.44. *Default: as built in 11.4.0;
   whether a glass Card carries the rung is the WCAG lane's to rule.*

**The hints and strips lane** (`BL/design/hint-strip-1140/LANDING.md`)

1. R-20, a plus face for the disclosure glyph, is optional and not built. *Default: the next
   minor.*
2. The indicator's frost switches in one frame when the strip's feather arrives and when it
   leaves (a masked box is a backdrop root). *Default: as built; a feather that is not a mask is
   later work.*
3. In Chromium, in light, a right-to-left strip whose tabs run past it, at the end of its pan
   where the far end hides nothing, differs from the same strip before the hints rows in one
   pixel column 3 to 4 px inside that end, by 44 to 52 of 255 (eight of the `versus` cell's 117
   forms, by `dir` and by CSS `direction`, a fine and a coarse pointer). The same eight read on
   the hints lane's own rows and on commit 95's tree, so they come with the port on the 6 px
   strip; the lane's reading against 11.3's round strip had none, and WebKit, dark and left to
   right read none. *Default: as built.* (Round 3, the round-2 critic's note.)

**The latch lane** (`BL/design/latch-1140/LANDING.md`): no question to the owner. Its departures
from the relay (Web Animations, a frame's flips told on the next frame, `room`, the focus rules)
are described in the atlas letter. The hold (`held`), which atlas asked for on 20 December, is
built in part 3 as atlas's Addendum B states it, and puts no question.

**The glide lane** (`BL/design/glide-1140/LANDING.md`): its departures were ruled accepted at its
close (a set after 400 ms of quiet; a stream gliding over one and a half intervals, up to
200 ms; a clock that writes every frame gliding a frame and a half behind rather than landing).
The ruling's text says "one frame behind"; the code and the CHANGELOG say a frame and a half,
which is what the lane measured.

**The carousel rows** (`BL/design/rows-1140/LANDING.md`)

1. The caption and dots change at the finger's lift, and a flick turned back at the lift shows the
   slide under the finger for 25 to 51 ms first. *Default: at the lift, as built.*
2. One curve pair for the two reduced dips, the Carousel's and the settle player's. *Default: the
   player takes `--ease-in` and `--ease-apple`. Not built: 11.4.0 ships two pairs.*
3. A box inside a Card reads the Card's corner, not the Dialog's round it. *Default: yes, as
   built.*
4. A room Card pads 20 px, 12 on a narrow screen. *Default: as built.*
5. A short Select is counted by its options alone. *Default: the count alone.*
6. The touch scale moves to 1.25 in a minor. *Default: 11.4.0, with the letters.*

**BM-3** (`BM/build/bm-3/LANDING.md`)

1. Each spring's clock is its band settle. *Default: as built.*
2. The keyframes.js floor goes to 6.6.1 in a minor. *Default: as built, each letter asking for
   the bump first.*
3. A site's own transition keeps its clock under Reduce Motion. *Default: as built, each line
   named in its letter.*
4. A site's fade on a spring clock lands at once under Reduce Motion. *Default: as built, with
   `--duration-normal` given as the fix.*
5. The 17 cut legs and the moves the rule does not reach. *Default: each goes with the work that
   owns the part.*
6. A clamped control meets its rest at the speed it had. *Default: as built.*
7. The Command list runs on a 280 ms fallback. *Default: a row of its own after 11.4.0.*
8. A canvas paints at once under Reduce Motion. *Default: a row with the Blob's next body.*
9. On bloom a Popover is at 0.84 of its rise and 0.93 of its fade at 200 ms. *Default: as
   built.*
10. `--ease-cartoon-punch` is read nowhere. *Default: 12.0.0 removes it.*
11. The canvas's brightness lift is gone. *Default: as built, with value.js told.*
12. A site that fades one view-transition picture itself brightens the shared page under Reduce
    Motion. *Default: as built, named in keyframes.js's letter and the CHANGELOG.*

**BM-13**: the demo's Heart preset takes the package's order for its tied terms. *Default: land
as built.*

**BM-5**

1. A slider with a knob and a readout starts four motions on a press. *Default: all stay.*
2. Under Reduce Motion a step glides and colours fade over 100 ms. *Default: ship both.*
3. The expanded view is bigger, not finer. *Default: finer travel is its own work, shown first.*
4. No lens and no frosted page on a held slider. *Default: as built; `loupe` goes in 12.0.0.*
5. A colour slider keeps its ring. *Default: the ring.*
6. Every site's single-value sliders lose their knob unless the site sets `knob`. *Default:
   thumbless where no site asks.*
7. A slider inside a blended group stays in the page. *Default: as built.*
8. A slider in use is cut by its scroll panels. *Default: as built.*
9. Where the browser cannot anchor, a fast scroll can leave the track a frame or two behind.
   *Default: placed by script.*
10. fourier's timeline says its value twice. *Default: no switch in 11.4.0; its letter asks.*

**BM-6**

1. A Dialog opened from a control fades where it stands rather than returning to it. *Default:
   fade where it stands.*
2. `useSpringMount`'s presence stays in the Dialog and the Sheet. *Default: it goes in 12.0.0.*
3. The touch slide through a menu is a prop on the trigger. *Default: yes, next round.*
4. ExpandableContainer still returns to its origin as it closes. *Default: keep it.*
5. The side Sheet keeps two blurs. *Default: unchanged in 11.4.0, asked of Home Assistant.*
6. The form a SegmentedTabs takes when it does not fit a phone. *Default: not in 11.4.0.*
7. The stacked swap (`<Presence swap>`). *Default: its own lane.*
8. A Dialog grown from its opener keeps its own blur beside the veil's. *Default: keep it.*
9. The frost round a small Dialog is the plate and a 7rem ramp, so on a phone the words just above
   it are mostly sharp. *Default: the plate's own size, named in the letters as the largest change
   a phone sees.*
10. A popover or menu closed before its entrance lands finishes its travel as it fades.
    *Default: leave it.*

**The landing**

1. The boot graph's ceiling went from 506 to 550 KiB in part 1, because value.js 4.3.0's colour
   grammar reaches the shell through `oklchToLinear`'s module; a site that draws the aurora's
   still ground at boot pays about 40 KB too. *Default: ship it, with a value.js leaf for the
   conversions as the next row.* No site at its origin/master mounts glass's aurora, so no
   letter names it. Part 2 moved it once more, to 551 KiB (commit 98): the hint that takes no
   pointer reads where it stands against the triggers round it, 1,206 B of the Tooltip's own
   code, which every page that mounts a hint at boot loads. *Default: ship it; the CHANGELOG's
   boot group names the cost.* Part 3 adds nothing to the boot: the head's eager graph is
   563,793 B over 58 modulepreloads and one entry, part 2's head file for file, 431 B under
   the 551 KiB ceiling; round 2's fix leaves the eager graph file for file the same.
2. A readout across the slider's axis can still leave the screen. The capsule stands 22 to 46 px
   above the track's centre at 1440 and at 390, so a slider whose track's centre is less than
   about 46 px from the screen's top shows only part of its value, and one under 22 px shows
   none of it: a slider whose box is 6 px from the top shows the capsule at −30 to −6 px at
   1440, wholly above the screen, and at −18 to 6 px at 390, three quarters above (the `topcut`
   cell). A vertical slider 12 px from the right edge shows it past that edge. No site at the
   refs in SITES.md mounts a vertical glass slider. *Default: as built in 11.4.0, with a later
   row that stands the readout on the side with room.*
3. Where the screen's edge cuts a slider, a readout narrower than the slider stops at the
   screen's edge, beside its thumb over the cut end. *Default: as built.*
4. The opaque switch cleared while a strong-scrim glass Sheet is open: its edge halo comes
   back in one frame (a faint band, the card's colour at 10 to 34 %, then the frost grows with
   the level). Fading it back would need an `@starting-style` that also delays the halo on
   every Sheet's own open, out of step with its plate. *Default: as built.* Part 3: the same
   holds for a modal Dialog's frost when the switch clears while the Dialog opens or closes. It
   comes back in the clear's frame at the dim's opacity of that moment (0.19 to 0.83 in the
   `midflip` cell, in both engines) and then follows the dim; on a close it is gone again 6
   to 13 frames later. While the dim moves the frost follows the spring by an inline opacity
   and `transition: none`, and once the switch's rule no longer applies nothing outranks them.
   A fade back would need the frost to carry the switch on a property of its own (a registered
   number its opacity is multiplied by) and to stay in the page under the switch with no
   filter, in place of leaving it. A switch set while the Dialog moves now fades the frost
   from where it stands (commit 106). *Default: as built.*
5. The opaque switch flipped while a Select or menu is open as a phone-width sheet (the firm
   plate, already at a quarter of glass's level): the last quarter of its firming lands in the
   flip's frame; its blur eases. *Default: as built; a private root scalar would ease it.*
6. glass sets `transition` on `<html>` (zero weight, `components`) so the level and the grain
   ease at the root. A site's own `transition` on `<html>` replaces it, and the switch then
   steps for that site; MIGRATION tells it to list `--glass-level` and `--glass-grain-opacity`.
   No site at the refs in SITES.md sets one. *Default: as built.*
7. Under the switch, the five blurs and the deep rung's and the veil's take `none` by a
   container style query on the root's level (`@container style(--glass-level: 0)`). An engine
   without style queries keeps `blur(0) saturate(…)` on every plate at rest under the switch,
   where commit 67 set `none` at the root: a backdrop layer that draws nothing. Chromium and
   WebKit, the brief's two engines, read none left. *Default: as built.* (Round 3, the round-2
   critic's note.)
8. The Card's `corner` prop now sets only the padding (`corner="room"`, the room's); every Card
   draws the surface corner. The name predates 11.4.0, so it is no new public name. *Default:
   the name stays in 11.x; 12.0.0 decides a rename.* (Round 3, the round-2 critic's note.)
9. A Select's group label is never under 14 px (commit 108, atlas's ask). The picker family's
   other secondary text reads the same rung, `--dropdown-text-secondary`: a Command group's
   heading, a menu's label and a menu's or the Command's keyboard shortcut read 13 to 14 px in
   a mouse window from 768 to about 1,250 px wide (12.97 px at 768, 13.51 at 1024). The owner's
   rule of 15 December puts no text a reader reads under 14 px. Among the sites, atlas's Find
   names its groups with a Command group's heading (`DockSearchPalette.vue:155`) and floors them
   with a rule of its own (`dock-lists.css:8`), which its letter now asks it to keep; the
   CHANGELOG says a site's rule on those parts still does its work (commit 112). *Default:
   Select's label alone in 11.4.0, as asked; the rung itself floored at 14 px for the whole
   family in the next minor, with its own reading of each part.*

`data-latch-live`, a question in part 2's round 2, is no longer one: the orchestrator ruled on
20 December that the attribute and the keep-live path go (part 2's commit 96), and the hold atlas
asked for comes as a binding option with no attribute (commit 107).

## For the release seat

- The CHANGELOG section is dated 19 December; the release seat dates it at the tag.
- The ratchet is at 3,427,087 and the boot graph has 431 B of room under 551 KiB.
- SITES.md holds the letters, one per site, read against the refs in its table; the atlas
  letter's refs are its contract line `u/o95-r12-atlas` at `20f0c93f` (21 December 06:39), which
  has merged its six r12 lanes. Read them again before sending: atlas's lines moved twice in
  this part.

## The orchestrator's ruling at the close (2026-12-21 08:02)

Part 3 (`wf_1d5477f8-61c`) closed clean in its second round. `release/11.4.0` is at `cc6edbad5`, 113 commits on v11.3.1, version 11.4.0, and every reading the disk floor had held back is taken on the head. The release seat runs next (`driver/glass-11.4.0-final.js`). It takes, beyond its steps:
- **The letters:** read again against each site's refs before they are sent. atlas's contract line moved to `56c07caa` at 07:26, and its figure line's SelectLabel to `DockFigureLine.vue:102`; sci-report's `u/o95-r12-sci` is at `84f440781`.
- **SITES.md's preface:** line 53 is corrected to the hold, since the atlas letter now passes `held`.

The critic's note on a reactive object passed as the whole binding (`v-latch="state"`) goes to a row for the next minor. It is outside the documented forms, and reading `held` inside the watched getter would cover it at the same size. The owner's questions in this file's final list ship on their defaults unless he answers first.
