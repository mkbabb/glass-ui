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
light and dark, in each engine, `writes` 72 and 48 on both. Round 2 read the hold cells again on that matrix
with the ref form and the boolean form (B1). It did not read `midflip` and `label` again: commits
111 to 113 change neither the veil, the Dialog nor the Select's code.

