# The 11.4.0 landing, part 3: the critic's rounds

## Round 1 (claude-opus-5-5, 2026-12-21 04:59 to 06:04 EST)

The verdict: **holds after fixes.** Two things block: the directive writes into a ref a site
passes in its binding (B1), and the atlas letter tells atlas to drop a floor that 11.4.0 does
not replace (B2). The rest holds as recorded, read here in both engines on the brief's matrix.

### What was read, and how

- `git log` on `release/11.4.0` at the round's start: `ccfa0f049`, 110 commits on v11.3.1, its
  first 105 ending at `b8dbb0ef3` as part 2 left it; nothing tagged or on a remote; the worktree
  clean. LANDING.md, ROOT.md, SITES.md, `texts/` and the five patches in full; part 2's LANDING
  close, its round-3 critique and `ORCH-NOTE-PART3.md`; atlas's SPEC-R12 (relay 9, Addendum B).
- My own tree, `trees/c`: a git archive of `b8dbb0ef3` without `docs/` (with `ci.yml`'s eight
  docs files untracked), its own git root, `node_modules` a link to the main checkout's. The five
  patches (`critique-r1/patches/`) went on with `git am`; the tree outside `docs/` is the
  branch's hash for hash (`b15d47fc52aa6dd1`). Tags `base` and `cure`.
- Every run through the guard, one at a time; WebKit under `--exclusive webkit`; Chromium with
  `--use-angle=metal --enable-gpu --ignore-gpu-blocklist`. Readings in `critique-r1/readings/`,
  tools in `critique-r1/tools/`.

### What holds (read here)

- **The three items' unit witnesses bite and hold.** The cure's `focus-veil.test.ts`,
  `useScrollLatch.test.ts` and `group-label.test.ts` run against the base's sources: 1, 6 and 1
  red, the seventh hold clause (the stop) green on both. On the cure the touched files and the
  Select files pass, 117 of 117 with my six attack clauses (`unit-base.txt`, `unit-cure.txt`).
- **D3, the veil under a switch set while a modal moves.** My probe (`crit-probe.mjs`) adds
  three cases to the seat's four and reads whether an opacity transition runs on the veil the
  frame after the flip. 1440 and 390, light and dark, motion allowed and reduced, both engines
  (`crit-chromium.log`, `crit-webkit.log`):
  - set while opening or closing: base leaves in one frame at the dim's opacity (0.15 to 0.85),
    no transition, 32 of 32 red over the two engines; cure fades from where it stands with a
    running transition, 32 of 32 green;
  - set at rest: both trees fade from 1, the same on each; cleared at rest: both trees come back
    from 0 on the in clock;
  - cleared while it moves, and set then cleared three frames later: a step back to the dim's
    opacity on both trees (on the cure from the faded 0.14 to 0.24 up to 0.27 to 0.60 in one
    frame). This is the step commit 109 names and "The landing" 4 asks.
  The rule's important transition loses to `html.no-transition` during a scheme flip by
  specificity (0,2,1 over 0,2,0, both in `components`), as before. The halo writes no inline
  transition, so it has no sibling of this defect.
- **The hold's browser cells**, read with the seat's witness at 1440 x 900 and 390 x 844, motion
  allowed and reduced, light and dark, both engines, Chromium on the GPU lane
  (`held-chromium.log`, `held-webkit.log`, JSON in `critique-r1/tools/latch/readings/`):
  `held-across`, `held-out` and `held-take` red on the base and green on the cure in every
  cell; `held-in` green on both; `writes` 72 writes and 48 flips in every cell on both trees.
- **The hold's logic under my attacks** (`tools/held-attack.test.ts`): a hold follows its unit
  to a new root and the old root stops hearing it; two units on one element, one held, release
  sends only the held one out; a ref inside the binding is heard with no re-render; a binding
  that turns from a string to an object and back; a release while straddling the bar stays in; a
  stop called outside any scope stops the hold. All green on the cure; four red on the base.
- **The frame trace**, the latch's long page on ANGLE Metal under `--cpu-cores 0`, base and cure
  alternately twice: 1,544 frames, p50 7.7 to 7.8 ms, no frame over 17 ms, 192 flips each;
  style recalcs 1,432 and 1,431; style time 134.9 and 170.7 ms on the base, 153.0 and 174.6 on
  the cure, inside the base's spread. No added style read.
- **The group label's floor** (`crit-*.log`, `label` lines): base 13.5104 px at 1024 and
  12.9728 px at 768, cure 14 px; 14.384 at 1440 and 14 at 390 on both; light and dark, both
  engines. Line height follows the size (20.27 to 21 px at 1024), the box grows 0.75 px at 1024
  and 1.55 px at 768, colour and weight unchanged. The shipped rule carries `font-size` alone,
  as the old utility did.
- **The release's readings**, retaken on the cure: the library build reproduces generation
  `5717967c`; `npm pack --dry-run` 3,427,070 B over 957 files, the ratchet's datum exactly;
  `verify:package` CLEAN with the ratchet equal and the roster 297 of 297; regen-exports exact;
  the type check after the build clean; the demo's eager graph 563,793 B over 58 modulepreloads
  and one entry, file for file the seat's, 431 B under 551 KiB; the whole unit suite with two
  workers 402 files, 3,497 passed (the seat's 3,491 and my six), 4 expected failures, 1
  skipped; the veil, presence and chrome-in-panel browser files 96 of 96 in each engine.
- D1's figures are in the preface, "The landing" 2 and the six letters, and D2's sentence is
  gone. The records, the source lines the patches add, the docs lines and the five messages
  lint clean; `texts/` matches the branch.
- atlas's palette rule (`DockSearchPalette.vue:214` on `u/o95-r12-atlas`, `:227` on the dock
  lane at `20990867`) assumes the veil inside the scrim; on 11.4.0 the veil follows the scrim
  and precedes the content, so the rule matches nothing, as the letter says. The selector the
  letter offers fits that order (`DialogContent.vue`: scrim, veil, then the content, which
  `CommandDialog` classes `command-dialog__content`); I did not read it in a browser.

### Blocking

**B1. `v-latch` writes into a ref the site passes in its binding, at every re-render of the
host.** `vLatch.mounted` stores the hold as `shallowRef(heldOf(binding))`. Vue's `shallowRef`
returns a ref it is given rather than wrapping it, so when the binding carries a ref, the unit's
`held` is the site's own ref, and `updated` then runs `unit.held.value = heldOf(binding)`, which
writes the ref into itself.
- A ref reaches the binding whenever it is not a top-level template ref: a property of a prop or
  a registration object, as atlas's `FigureLatch.held` (`MaybeRefOrGetter<boolean>`) is, and as
  the atlas letter tells atlas to pass it ("pass your `FigureLatch.held` as it is").
- Read here (`tools/held-ref-rerender.test.ts`, `readings/unit-held-ref-cure.txt`): a host with
  `[[vLatch, { kind: "fade", held: latch.held }]]`, where `latch.held` is `ref(true)`; any
  re-render turns the site's `pinned.value` from `true` into an object. With a `computed` hold,
  each re-render logs Vue's "computed value is readonly" warning.
- The README, the CHANGELOG, the types and the letter all offer "a boolean, a ref or a getter"
  for `v-latch`. The seat's clauses pass booleans through `updated`, and my own ref clause had
  no re-render, so none caught it. It is JavaScript under Vue's reactivity, the same in every
  engine.
- Cure, in a commit on top: set the hold into an empty shallow ref
  (`critique-r1/held-ref-fix.patch`, one line and a comment); with it the 25 motion files pass,
  165 of 165, the two attack files included (`readings/unit-held-ref-fixed.txt`). Add the
  re-render clause to `useScrollLatch.test.ts` as the witness (red on `ccfa0f049`, green on the
  fix), read the hold's browser cells again with a ref passed inside the binding and the host
  re-rendered, and rebind the ratchet after the build in its own commit.

**B2. The atlas letter tells atlas to drop a floor that 11.4.0 does not replace.** The Lists
paragraph ends: "and your own floor on the lists can go when you take 11.4.0." atlas's floor is
`src/platform/chrome/dock/dock-lists.css:8` (dock lane `20990867`, and `u/o95-r12-atlas`):
`[data-dock-list] :is(.menu__label, .command__group-label) { font-size: max(14px, 0.875rem); }`.
Its comment, and SPEC-R12's Addendum B, say the rule and its test go when atlas takes 11.4.0.
- 11.4.0 floors `SelectLabel` alone. `.menu__label` (a menu's label, and a phone sheet's name)
  and `.command__group-label` (a Command group's heading) still read `--dropdown-text-secondary`,
  13 to 14 px from 768 to about 1,250 px wide ("The landing" 9).
- atlas's Find palette names its groups with `CommandGroup :heading`
  (`DockSearchPalette.vue:155`, inside `data-dock-list`), so with the rule gone they read 13.5 px
  at 1024 and 13 px at 768, under the owner's 14 px rule.
- The rule's `.menu__label` arm never reached a Select's group label, which carries no
  `.menu__label`; that is the part 11.4.0 now covers.
- Cure: the letter says that 11.4.0 floors the Select's group label, which atlas's rule did not
  reach, and that the rule stays for Find's group names and a menu's labels until glass floors
  the family's secondary rung ("The landing" 9's default, the next minor). "The landing" 9 names
  atlas's Find as a site that reads the rung. The CHANGELOG's "A rule of your own that floors it
  can go" is right for a rule on the Select's label alone; a sentence that a rule flooring the
  rung or a Command's or menu's label still has work would keep other sites from the same step.

### Notes

1. **The item witnesses' matrix is not what the brief set, and the record does not say so.**
   The seat read `midflip`, `label` and the four hold cells in the headless shell without the
   GPU and ANGLE flags, and the hold cells at 1280 x 800 with motion allowed only; the brief
   asked for Chromium with the flags, 1440 and 390, and Reduce Motion where a motion is
   involved. My readings above cover that matrix and every cell holds, so LANDING needs one
   paragraph saying what each was read at and citing `critique-r1/`.
2. The clear while a modal moves stays a step, read here in both engines: "The landing" 4 asks
   it with its default. Part 2's round-3 critic gave the cure or the question as the two ways
   out.
3. Every `v-latch` unit now builds a Vue watcher for its hold, held or not. The trace shows no
   cost, so this is parsimony only.
4. atlas's lanes moved after the letters were read (dock `20990867` at 05:47, hover `9a8ecb68`,
   drawer `3ad08f3c`, brand `f4a3ee20`, embed `4c4616f2`; latch unchanged). The veil rule and
   the list floor stand at the newest dock ref. The release seat reads them again.
5. The seat's head readings (the lanes, the exits gate, the browser suite, the captures) were
   spot-read in their logs and agree with LANDING; I retook only the browser files the items
   touch.

### For the following round

1. B1: the fix commit with its re-render clause, the hold's browser cells with a ref in the
   binding and a re-render, then the ratchet rebind by `npm pack` after the build.
2. B2: the atlas letter's Lists paragraph, "The landing" 9, and the CHANGELOG sentence if taken.
3. Note 1: LANDING's paragraph on the witness matrix.

### What remains on disk from this round

`critique-r1/` holds the five patches as applied, the proposed cure (`held-ref-fix.patch`), the
tools (the vitest, Vite and browser configs; `lib.sh`, `build-harness.sh`, `crit-probe.mjs`,
`held-run.sh`, `try-held-fix.sh`, `drop.sh`; the two attack test files; a copy of the latch
witness with width, motion and GPU from the environment) and the readings, with the latch
witness's JSON and the four frame traces (about 3.6 MB) under `tools/latch/readings/`. My tree
`trees/c` and its builds (the library, the demo, two corners and two latch harness builds, the
caches) were deleted once read, ten lines in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The build
seat's `trees/t` is as it left it. No server or browser is left running.

## Round 2 (claude-opus-5-5, 2026-12-21 07:34 to 08:01 EST)

The verdict: **clean.** Round 2's three commits cure round 1's two blocking items and its first
note, and every claim they make was read here and holds. Nothing blocks. Four notes follow, two
of them for the release seat.

### What was read, and how

- `git log` on `release/11.4.0` at the round's start: `cc6edbad5`, 113 commits on v11.3.1, the
  worktree clean; nothing tagged or on a remote. LANDING.md, ROOT.md, SITES.md (the preface and
  the atlas letter whole, the rest for round 2's lines), `texts/` and the eight commits in full,
  the three of round 2 with their messages.
- My own tree, `trees/c2`: a git archive of `ccfa0f049` (round 1's head) without `docs/` but for
  `ci.yml`'s eight files, its own git root, `node_modules` a link to the main checkout's. Round
  2's three commits as `git format-patch` files (`critique-r2/patches/`), applied with `git am`,
  clean. Outside `docs/` the base is the branch's `ccfa0f049` and the cure its `cc6edbad5`, hash
  for hash (`readings/make-tree.txt`).
- Every run through the guard, one at a time: the unit reads `--light`, the builds and the suite
  heavy, the browser cells as browser runs, WebKit under `--exclusive webkit` (queued first, it
  took the lock at once). Chromium 149.0.7827.55 with `--use-angle=metal --enable-gpu
  --ignore-gpu-blocklist`; WebKit 26.5. Tools in `critique-r2/tools/`, readings in
  `critique-r2/readings/`.

### B1 holds (commit 111)

- **The unit witness bites and holds.** The cure's `useScrollLatch.test.ts` on the base's
  sources: its new clause red with the RangeError the record names; on the cure green
  (`unit-base.txt`, `unit-cure.txt`). Round 1's two attack files on the cure: 8 of 8 green (its
  re-render file red 2 of 2 on the base; its other six clauses green on both).
- **My attacks, through a real host render** (`tools/held-r2-attack.test.ts`):
  - a writable computed in the binding: the base writes the computed through its setter, so the
    site's own state turns into a ref; the cure leaves it `true`, holds the unit across a scroll
    wholly out of view, and hears the release;
  - a site that hands the binding a second ref at a render: heard on the cure, both refs left as
    the site set them; red on the base;
  - three renders that leave the hold as it was, a ref and a getter made at each render: the
    cure reads the unit again zero times (no observe or unobserve call); red on the base;
  - a getter's release with no render of the host: heard on both trees.
  The first three red on the base and green on the cure; the getter green on both; one case
  outside the documented forms red on both (note 1).
- **The browser cells with a ref in the binding and the host rendered again**, the seat's
  `hold=ref` harness built here from `ccfa0f049` and from `cc6edbad5`; `held-across`,
  `held-out`, `held-in`, `held-take` and `writes` at 1440 x 900 and 390 x 844, motion allowed and
  reduced, light and dark (`held-tally.txt`, `held-chromium.log`, `held-webkit.log`, the JSON
  under `tools/latch/readings/`):

  | Tree | Chromium, GPU lane | WebKit 26.5 |
  |---|---|---|
  | `ccfa0f049` | red 32 of 32; the ref ends an object; 80 RangeErrors over the 32 cells | red 32 of 32, the same |
  | `cc6edbad5` | green 32 of 32; the ref ends a boolean; no error | green 32 of 32 |
  | `writes`, both trees | 72 writes, 48 flips, 8 of 8 | the same |

  On the base `held-in` is red too: its state is right, and the cell fails on the site's ref and
  the errors, as the seat's round-2 check asks.
- The fix is at the root: the directive no longer hands a site's value to `shallowRef`. The same
  form (`ref` or `shallowRef` around a value a site passes) appears nowhere else in `src/` on a
  maybe-ref; the props it wraps elsewhere are already unwrapped. The comment it adds carries no
  id.
- The frame trace was not retaken: the fix runs at mount and at a host's render, never in a
  frame, and the seat's trace and round 1's both stand.

### B2 holds (commit 112 and the records)

- The four rules the CHANGELOG sentence names read the rung (`command/styles.css:214` and
  `:268`, `overlay-plate.css:360` and `:374`); `.menu__label` is on DropdownMenuLabel and the
  Select's phone sheet name (`SelectContent.vue:291`) and nowhere else; SelectLabel carries the
  floor alone. Below 768 px the caption floor is 14 px (`scale.css`), so "in a narrower window it
  reads as before" holds.
- The atlas letter's Lists paragraph says what round 1 asked: the rule never reached the
  Select's label, it stays for Find's group names (`DockSearchPalette.vue:155`, inside
  `data-dock-list`) and a menu's labels, and glass will say when the rung is floored. "The
  landing" 9 names atlas's Find.
- The letter's veil selector, read in the sources: the content element carries
  `command-dialog__content`, atlas's `class` reaches the Command root through CommandDialog's
  attrs, and that root is the content's first element child after the hidden anchor (the ✕ is
  not drawn under `deliberate`); the veil comes just before the content (ModalOverlay's
  template, and the seat's `midflip` records in both engines). So
  `.glass-focus-veil:has(+ .command-dialog__content > .dock-search-palette)` matches it, as
  atlas's own `:227` rule's second half shows the palette's place.

### The release's readings, retaken on the cure

- The library build rc 0; the type check after it (sources, then tests, the 11.4.0 packages'
  types in the overlay) rc 0, no error; `npm pack --dry-run` 3,427,087 B over 957 files, +17
  against round 1's `ccfa0f049`, all in `dist/motion-core.js` (`pack-diff.txt`), the ratchet's
  datum exactly; `verify:package` CLEAN, the ratchet equal, the roster 297 of 297;
  `regen-exports` exact, 75 of 75, fail-closed and fidelity PASS.
- The published types: `vLatch.d.ts` inlines the binding (`kind?`, `held?:
  MaybeRefOrGetter<boolean>`) and `ScrollLatch.observe` takes `options?: { held? }`. No new
  export; semver holds for a minor.
- The demo build's eager graph: 563,793 B over 58 modulepreloads and one entry, file for file
  the seat's round-2 reading, 431 B under 551 KiB.
- The whole unit suite, two workers: 401 files, 3,492 passed, 4 expected failures, 1 skipped,
  the seat's counts.
- No browser test loads the latch (`tests/` imports `vLatch` only in the two motion unit files
  and the public surface), so the browser suite's 545 of 545 in each engine stands without a
  retake; commits 111 to 113 change nothing the `midflip`, `label`, corners, hints, glide, rows,
  BM or exits pages load.
- The records, the source and CHANGELOG lines round 2 adds and its three messages lint clean;
  `texts/changelog-11.4.0.md` matches the branch.

### Notes

1. **A reactive object as the whole binding is not heard.** `v-latch="state"`, with `state =
   reactive({ kind: 'fade', held: true })`, then `state.held = false`: the unit stays in, wholly
   out of view, on both trees (the one red in `unit-cure.txt`). The directive reads `held` in its
   hooks, where Vue pauses tracking, and the host's render reads `state`, not `state.held`, so
   nothing renders again. The docs name an object literal with a boolean, a ref or a getter, and
   each of those is heard, so this is outside what 11.4.0 promises. Keeping the binding's value
   in the shallow ref and reading `held` from it inside the watched getter would hear this form
   too, in the same number of lines. Not blocking.
2. **For the release seat: atlas and sci-report moved after the letters were read.** atlas's
   contract line is at `56c07caa` (07:26; five commits on `20f0c93f`: the figure line's menus
   hold themselves while open, the stacked bar's box, a brand field). The veil rule
   (`DockSearchPalette.vue:227`), Find's groups (`:155`) and the list floor (`dock-lists.css:8`)
   stand there; the figure line's group label moved from `DockFigureLine.vue:98` to `:102`.
   sci-report's `u/o95-r12-sci` is at `84f440781` (a merge at 07:15, then the routes' rows to
   07:54), past the `b1999bae` the table gives. LANDING already asks for a read before sending.
3. SITES's preface (line 53) still says "the atlas letter says a unit that must stay live goes
   without `v-latch`"; the letter now passes `held`, as the preface's part-3 paragraph says. The
   preface is not sent; one clause would true it.
4. Two words in the atlas letter read as internal references: "that 5.2 planned" (a section of
   atlas's own spec) and "before the dock lane merged". Both were in round 1's letter and pass
   the lint; "that you planned" and "before your dock change merged" say the same.

### What remains on disk from this round

`critique-r2/` holds round 2's three patches as applied, the tools (`make-tree.sh`, `unit.sh`,
`lib.sh`, `build-harness.sh`, `held-run.sh`, `drop.sh`, the vitest and Vite configs, the attack
file, a copy of the latch witness) and the readings, with the hold cells' JSON under
`tools/latch/readings/`. My tree `trees/c2`, its two harness builds, its library build and its
demo build were deleted once read, five lines in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The
build seat's `trees/t` is as it left it. No server or browser of this round is left running.
