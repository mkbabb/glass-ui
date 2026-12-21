# The 11.4.0 landing, part 2: the critic's record

## Round 1 (claude-opus-5-5, 2026-12-19 18:35 to 18:54 EST)

Verdict: **does not hold.** Seven blocking items, then notes. Readings and the critic's patch
are in `critique-r1/`.

### What was read, and how

- `release/11.4.0` at `df9374dc1`, its log read first: 90 commits on v11.3.1 (`6d061ebb1`).
  This round's 42 are `fc7dbd380..df9374dc1`.
- LANDING.md, ROOT.md, SITES.md, `texts/`, `readings/` and the rulings it lands by, each read
  in full: part 1's close, the four lanes' closing rulings, and VEHICLES §5 and §7 with the
  15:13 amendment. Every commit of the 42 was read; the fixes and the release commits line by
  line.
- The critic's tree was a git archive of `fc7dbd380` without `docs/`, made its own git root,
  with `node_modules` linked to the main checkout's. The 42 commits went on by `git am
  --exclude='docs/*'` (tags c49 to c90). Its tree equals `df9374dc1` outside `docs/`.
- The guard's disk flag (`DISK-LOW`, set 17:17, 58 to 59 GB free all round) refused every heavy
  and browser run, so no browser, build, pack or demo reading was possible here either. Every
  reading below is a light one (`guarded --light`). Vitest runs used the seat's aliases to
  the 11.4.0 packages (`critique-r1/tools/vitest.critic.config.mts`), with `--maxWorkers=2`.

### What holds (read here)

- **Part 1's item and the four lanes' rows are what the rulings name.** `critic-r3.patch`
  (`de3a676ae6eddcb5`) on `fc7dbd380` gives commit 50's tree. Each lane's `cure.patch`, on the
  commit before its rows, gives the tree after its rows, hash for hash. Shape and glide apply
  plain; hint-strip and latch need `--3way` and leave nothing unmerged
  (`critique-r1/readings/rows-vs-cure.txt`). The one re-cut (hint row 07) is sound.
- **Each unit witness is red before its fix and green on it**, as LANDING says. Option: 1 of 10
  red, then 10 of 10. One name: 1 of 46 red, then 46. Field bound: 4 of 57 red, then 57.
  Plate legs: 1 of 17 red, then 17. No layout: 1 of 9 red, then 9. Settle: 2 of 10 red, then 10.
  Focus: 4 of 40 red, then 40. Pointer: 2 of 2 red, then 2. No Web Animations: 1 of 2 red,
  then 2 (`critique-r1/readings/*-red.txt`, `*-green.txt`). Most of the corners witnesses
  read the source as text, so they hold the lines and not the paint. The paint is the browser
  cells, which are unread.
- `regen-exports --check` on the head: exact, 75 of 75, fail-closed and fidelity PASS.
- The 11.4.0 CHANGELOG section sits above 11.3.1's, and commit 86 removes no line of it.
- `register-lint.pattern` finds nothing in LANDING, SITES, ROOT, the texts, the CHANGELOG and
  MIGRATION sections, or the critic's patch. No internal id appears in any `src/` line the
  fixes add.
- Home Assistant's spring block in SITES matches `scheme-spring.css` on the head, curve for
  curve. Its chip does ask for `pill` (`frontend/src/tiles/capsule.ts:57` at `9909c3bf4`).

### Blocking

**B1. Every reading the brief names past the unit files is unread.** The guard refused all
of them, rightly; the landing records that. Owed, each in Chromium and Playwright WebKit,
light and dark, at 1440 and 390, and under Reduce Motion where it moves:
- part 1's item in WebKit, then BM-5's cells;
- each fix's browser cell, red on its lane's rows and green on the head (option, stadium,
  subtree, opaque, reshow, turn and flip, focusleft, focusstop, focusbox, pseudo, inverse,
  heavy);
- the nine lanes' own witnesses on the head;
- the library build, the type check after it, the demo build and its eager graph, the whole
  vitest suite, `test:browser`, the pack and `verify:package`;
- the exits gate's part 4 through the private-cache wrappers;
- the corners captures on the head.

Until they are read, the claims below are the record's and not the paint's.

**B2. The branch fails its own release gate.** The bundle ratchet is still bound at part 1's
3,381,604 B. Two rebinds are owed: one after part 1's item, one after the release, each by
`npm pack` after the committed tree's build. So `verify:package` on `df9374dc1` reads a
package that has grown past its bound. The boot graph's 550 KiB ceiling had 656 B of room at
part 1's head, and this round adds the strip's reader and the hint's placement reading to the
demo's entry. That ceiling is unread. Each needs its own commit before a tag.

**B3. The Slider still calls `getAnimations` with no guard, and a site's unit test throws.**
The glide ruling's item 2 is headed "No unguarded `getAnimations`". Commit 85 guards
`travelRunning` alone. Three calls part 1 added are still bare:
- `landWhenFolded` (`Slider.vue:1251`, `shellRef.value?.getAnimations()`);
- `onShellEnd` (`:1261`);
- `moving()` (`:900`, `document.getAnimations()`).

The failure: in happy-dom with no Web Animations, a Slider hovered by a mouse and then left
throws `TypeError: shellRef.value?.getAnimations is not a function` in its frame callback on
the head (`critique-r1/tools/hover-no-wa.test.ts`, reading `hover-no-wa-head.txt`). A key
focus that then leaves takes the same path. v11.3.1 had one call, guarded (`el?.getAnimations?.()`).
- The CHANGELOG's "A site's own unit tests keep passing" is false for such a test.
- keyframes.js's `playback-ribbon-contract.test.ts` and `transport-phone-dock.test.ts` drive the
  real Slider under jsdom with focus, key and pointerenter events. Neither was run against
  11.4.0.

Cure (`critique-r1/critic-r1.patch`, sha256 `88d4baf3203076ab`, against `df9374dc1`): the three
calls read `?.getAnimations?.()`, and `no-web-animations.test.ts` gains a hover, leave, key
focus and focus-out case. The case is red on the head (1 of 3) and green on the patch
(3 of 3). The Slider's 15 unit files on the patch: 93 of 93.

**B4. A runtime flip of `data-glass="opaque"` still changes several surfaces in one frame.**
Commit 67 tweens the five ladder rungs, the Card, `.glass-card`, the Dialog's and the Sheet's
plate legs, and the focus veil. These read the switch's tokens and list no tween for them:
- `.glass-capsule-track` (every pill SegmentedTabs track: its fill and blur, with no
  `transition` at all);
- `.glass-capsule` (the pill indicator, whose list is translate, width, height and opacity);
- `.input-bar` (box-shadow, border-color and outline only);
- `.configurator > .configurator-aside`;
- the pager plate (no `backdrop-filter` leg);
- the ExpandableContainer trigger;
- `[data-surface="veil"]` (`--veil-clarity: none`, untweened);
- the deep rung on a primary Button (the Button's list has no `backdrop-filter`).

Two more steps the record itself names stay as they are: a strong-scrim Sheet's halo goes by
`display: none`, and the grain's opacity token moves at once.
- The CHANGELOG says each plate's blur eases over 200 ms "rather than in one frame" and names
  only the halo.
- MIGRATION says "A flip at run time tweens."
- LANDING names the grain too.
- None of these is put to the owner.

This is the owner's law (nothing changes instantly) and the shape ruling's item 4. Cure:
either give every surface that reads a plate or blur token the effect-clock legs, or tween
the level at the root once. Fade the halo out by opacity, then `display` with
`transition-behavior: allow-discrete`, and give the grain a transition. Or put each step that
is kept to the owner with a default. Then make the CHANGELOG, MIGRATION and LANDING say the
same thing.

**B5. Under the switch, a modal Dialog now keeps a resident backdrop filter.** Commit 67
replaces the veil's `display: none` under `data-glass="opaque"` with `opacity: 0`
(`focus-veil.css:177-181`). The veil's filter is `blur(var(--glass-focus-veil-blur))
saturate(...)`, and its blur token is `--glass-blur-floating-radius`, a length the switch does
not touch. So a modal Dialog opened while the switch is set mounts its veil for the Dialog's
whole life: a full-viewport box at opacity 0 whose computed `backdrop-filter` is not `none`.
That breaks three things:
- the file's own mount law ("a resident full-viewport `backdrop-filter` at rest is not
  acceptable on any engine");
- the CHANGELOG's and MIGRATION's "no glass surface outside a dock keeps a backdrop filter at
  rest";
- the shape lane's R-21 witness, which compares `backdrop-filter` with `none`.

It is unread in WebKit, where an opacity-0 backdrop layer's cost is not known. Cure: under
the switch, fade the veil and then remove it, with `opacity: 0; display: none` and
`transition: opacity var(--duration-fast) var(--ease-standard), display var(--duration-fast)
allow-discrete`. This keeps the runtime fade and the mount law.

**B6. The stadium line does not bring back 11.3 for wrapped controls and vertical strips.**
`--radius-bar` and `--radius-strip` read `--radius-control` with no bound
(`theme/radius.css`). Under `--radius-control: var(--radius-stadium)`, these take round ends
where 11.3 drew 12 px (`--radius-panel` and `0.75rem`):
- a Button, a ToggleGroup item or a SegmentedTabs strip that carries `data-shape="bar"` (a
  wrapped label, a box taller than its rung, or one wider than 20rem): a two-line Button
  becomes a capsule;
- a vertical strip.

That is the same failure the field bound was built against. None of these is in MIGRATION's
list of parts the stadium line leaves different, in the CHANGELOG's, in DESIGN.md's or in
`radius.css`'s. LANDING says MIGRATION has a line for each such part. The atlas and value.js
letters say the line does it "for every button". This is read from the source, not a
browser.

Cure at the root, changing nothing at the default:
- `--radius-bar: min(var(--radius-control), var(--radius-xl))`;
- `--radius-strip: min(var(--radius-control), var(--radius-xl))`.

The canon test's `min(var(), var())` resolver already reads that form. Or add MIGRATION lines
and correct the letters. Either way, the stadium cell gains a wrapped Button and a vertical
strip.

**B7. `data-latch-live` is a new public name no lane's brief allows.** The latch ruling's
item 2 asks that the keep-live path keep each part's own `pointer-events`. It names no
mechanism, and R-18 allowed `data-latch` and `data-latch-from`. Commit 82 mints a DOM
attribute, documents it in the README, the CHANGELOG and MIGRATION, and sets it from a
`getComputedStyle` read after the batch's writes. LANDING calls it "this landing's, not a
lane's". The brief allows a new public name only where its lane's brief does, so it goes to
the orchestrator or the owner before it ships. That question should state two costs:
- the extra style flush per batch with an out flip (the latch ruling's "no added style time on
  the GPU traces" was read before it existed);
- a mark read only at the flip, so a site's `pointer-events` set later reads stale.

### Notes

- `theme/radius.css`'s `static` note says `_shared/field/control.css:184` "is the sole
  surviving `var(--radius-field)` reader". After commit 65, no glass file reads it. This is a
  false comment of the kind the shape ruling's item 5 corrected. `useBarShape.ts:4` still says
  a bar takes "the panel corner, 12px".
- Commit 84 dates a start back at most `1000 / 60` ms. That is two frames on a 120 Hz screen,
  where the comment and the CHANGELOG say "a frame". It is harmless, but the heavy cell owes
  a 120 Hz reading or the comment owes the figure.
- The hint ruling asked for a simpler direction signal to be read in both engines. Keeping
  the `left` signal stands on a reading that was refused, so it is still owed.
- `[data-latch="out"]:not([data-latch-live])`: a mark set while motion was allowed stays if
  Reduce Motion or forced colours turns on while the unit is out. The out rule does not apply
  there, so this is harmless until the media turns back.
- LANDING's owner questions omit B4's kept steps and B7's name.
- The bare `vue-tsc` here errs on `@mkbabb/fourier` and keyframes.js's `springKeyframes`,
  because the main checkout's `node_modules` lacks the 11.4.0 packages. The seat's overlay
  covers that, so this is not a finding.

### For round 2

1. B3: take `critique-r1/critic-r1.patch` as its own commit.
2. B6 and B4/B5: build the cures, each as its own commit, with a browser cell that bites
   (wrapped Button and vertical strip under the stadium line; runtime flip over a pill strip,
   a search bar, a primary Button, a veil Surface, a strong-scrim Sheet and a modal Dialog,
   read frame by frame; the veil's computed `backdrop-filter` under the switch with a Dialog
   open).
3. B7: the ruling on `data-latch-live` is the orchestrator's.
4. B1 and B2: once `DISK-LOW` clears, in ROOT.md's order.

### What remains on disk from this round

`trees/critic-r1` (34 MB: the archive tree, the critic patch applied, uncommitted),
`trees/critic-r1-patches` (552 KB) and `trees/critic-r1-readings` (148 KB). Their readings are
copied to `critique-r1/`. The permission check refused `rm -rf` on all three, by variable and
by literal path, so they remain for the orchestrator or the owner to remove; nothing was
logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` for them.

## Round 2 (claude-opus-5-5, 2026-12-20 23:12 to 23:55 EST)

Verdict: **holds after one fix.** One blocking item, with its cure built and read red on the
head and green on the cure in both engines; then notes. Readings, tools and the patch are in
`critique-r2/`.

### What was read, and how

- `release/11.4.0` at `ebd08c707`, its log read first: 102 commits on v11.3.1. This round read
  the twelve since round 1 (`df9374dc1..ebd08c707`, commits 91 to 102) line by line, and
  LANDING, ROOT, SITES, the texts and `ORCH-NOTE-PART3.md` in full.
- The critic's tree was a git archive of `ebd08c707` without `docs/`, its own git root
  (`trees/critic-r2`), `node_modules` linked to the main checkout's, the 11.4.0 packages by
  the seat's `tools/aliases.mts`. A small harness page (`critique-r2/tools/harness/`) was built
  over the demo entry in that tree only (`critique-r2/tools/build.sh`).
- Browser reads (`critique-r2/tools/probe.mjs`): Playwright 1.61.1, the headless shell
  (Chromium 149.0.7827.55) and WebKit 26.5 (build 2311) under `guarded --exclusive webkit`.
  Each cell ran light and dark, at 1440 and 390, with motion allowed and under Reduce Motion
  where it moves. One browser a run, a context per cell, each closed in `finally`.
- After its readings the tree and its three page builds were removed, about 40 MB, each with a
  line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. A following round recreates the tree before
  re-running `build.sh`.

### What holds (read here)

- **B2, the release gate.** The library built from the head, then `npm pack --dry-run`, reads
  3,425,871 B over 957 files, which is `.bundle-ratchet`'s figure. `verify:package` reads
  `CLEAN`: 212 claims, 484 declarations, 157 sheets, roster 297 of 297
  (`critique-r2/readings/head-*.txt`, `head-pack.json`).
- **B3.** No call to `animate()` or `getAnimations()` in the Slider is left unguarded on the
  head, and the hint's new `ResizeObserver` is guarded. So keyframes.js's two jsdom tests,
  still unread against 11.4.0, take no path this release leaves bare. This is read from the
  source.
- **B6, the bars.** Under `--radius-control: var(--radius-stadium)`:
  - a Button whose label wraps (`data-shape="bar"`) draws 12 px, and 6 px under the defaults,
    in both engines, light and dark, at 1440 and 390;
  - the vertical strip's tab draws 12 and 6 in WebKit;
  - its track draws 16 and 10 in Chromium, the tab's corner plus its 4 px inset
    (`probe-*-head.log`).
- **B4's halo.** A strong-scrim Sheet's halo fades out over the effect clock and then leaves
  the page: 8 of 8 forms in each engine. Its return in one frame when the switch clears is
  the owner's question 4 (`probe-*-halo.log`).
- **B7, the pointer rule** reads as ruled: a box marked out with a plain button whose style
  attribute gives `pointer-events: auto` takes no point, in both engines.
- Commits 97 to 102 are what their subjects say. The roster rebind adds the two role tokens
  and drops none. The boot-graph comment and the CHANGELOG line agree on 1,206 B. The Card's
  notes match MIGRATION's line on a room Card's corner.
- `register-lint.pattern` finds nothing in LANDING, SITES, ROOT, the texts or this section.

### Blocking

**C1. A modal Dialog's focus veil still changes in one frame when the switch flips, both
ways, at the default motion.**
- `ModalOverlay.vue` gives the veil the scrim's spring opacity inline with
  `transition: none`, and keeps both at rest: `opacity: 1; transition: none` on every open
  modal Dialog whose motion is not `off`, Reduce Motion included.
- Inline declarations outrank commit 93's rule in `components`. So under
  `data-glass="opaque"` the veil takes `display: none` with no fade: it is drawn at
  opacity 1 in the frame before the flip and gone in the next.
- When the switch clears, the veil is back in the first frame at opacity 1, carrying its
  level-0 fill (oklab alpha 0.5 in light and 0.4 in dark). The `@starting-style` the record
  cites cannot apply under an inline opacity.
- Read on the head (`probe-*-head+cure1.json`, cell `veil`): 8 of 8 forms red in Chromium
  and in WebKit, with no frame between in either direction.
- So these are false at the default motion:
  - LANDING's B5 ("fades on its out clock and then leaves the page", "comes back from 0 on
    its in clock");
  - the CHANGELOG's "A modal Dialog's frost … fade out and then leave the page";
  - MIGRATION's "A flip at run time eases … but for the two small steps";
  - the atlas letter's "eases over 200 ms rather than in one frame".
- This is the owner's law (nothing changes instantly). The step is not among the kept steps
  put to the owner.

The seat's `flip` cell cannot see this step. It drops every frame in which an element is not
drawn ("A value read while the element is not drawn is no frame of its fade",
`tools/shape/fixes.mjs`). A veil that leaves at once leaves one drawn frame and is skipped. On
commit 90's tree the cell was red on the resident filter, not on a jump. So commit 93 traded
the resident filter for this step, and the cell went green.

The cure is `critique-r2/critic-r2.patch` (sha256 `bf0865f241988d3d`, one commit on
`ebd08c707`). The veil takes the scrim's opacity and `transition: none` only while the
scrim moves (`props.opacity < 1`). At rest the sheet holds the veil's opacity and its clocks,
so the switch's rule fades it out and the `@starting-style` fades it back. It is 3 lines in
`ModalOverlay.vue` and one unit case.

| Witness | Head | Cure |
|---|---|---|
| `veil`, each engine (8 forms) | red 8 of 8: gone at frame 1, back at frame 1 at opacity 1 | green 8 of 8: fades over 4 to 18 frames before it leaves, and is back from 0 over 4 to 21 frames |
| `close`: no switch, Escape, each engine (8 forms) | green 8 of 8 | green 8 of 8: the spring's close is unchanged |
| unit case "hands the veil the scrim's alpha only while the scrim moves" | red, 1 of 18 in `ModalOverlay.test.ts` (`expected '1' to be ''`) | green, 50 of 50 with `dialog-spring` and `focus-veil`; the dialog and sheet files 242 of 242 over 33 files |

The readings are in `critique-r2/readings/`: `probe-chromium-veil-close.log`,
`probe-webkit-veil-close.log` and `unit-*.txt`.

To land it:
1. Take the patch as its own commit.
2. Amend the `flip` cell so that a drawn element that is not drawn in the next frame,
   while its opacity was still at rest, counts as a jump, and so does the reverse.
3. Read the cell red on `ebd08c707` and green on the cure.
4. Rebind the ratchet by `npm pack` after the committed tree's build. `ModalOverlay` ships
   in `dialog.js`, so the pack grows by a few bytes.

The CHANGELOG, MIGRATION and the atlas letter then stand as written.

### Notes

- **The pointer rule and a site's `!important`.** A button whose style attribute carries
  `pointer-events: auto !important` inside a box marked out still takes the point, in both
  engines, light and dark, at 1440. The 390 reading fell off the viewport and is not one. An
  important declaration in a style attribute outranks an important one in any layer. So the
  claim that nothing a site writes keeps an out unit live is too broad, in three places:
  - LANDING's "or in a style attribute";
  - the README's "whatever `pointer-events` the site gives it or its parts";
  - the CHANGELOG's "whatever `pointer-events` you give them".
  The cure is a few words: say a site's normal declarations. This is not a behaviour fix.
- **An engine without container style queries.** The switch's `none` blurs now land only by
  `@container style(--glass-level: 0)`, on `<body>`, the deep rung and the veil. Where an
  engine lacks style queries, every plate keeps `blur(0) saturate(…)` at rest under the
  switch, where commit 67 set `none` at the root. Chromium and WebKit, the brief's engines,
  read clean. This is unread elsewhere.
- **The hints' `versus` reds in Chromium.** The eight one-column differences (44 to 52 of
  255) at the end of a right-to-left strip that hides nothing, in light, are explained and
  traced to the port on the 6 px strip. They are neither cured nor put to the owner. One
  owner question, or a reading that places the column inside the corner's antialiasing,
  closes it.
- **`v-latch` in a site's unit test.** `play()` calls `el.animate()` with no guard. With no
  `IntersectionObserver` the latch does nothing. But a site test whose observer stub reports
  entries under jsdom throws there. The CHANGELOG's unit-test line is the Slider's, so this is
  not a false claim. A `typeof el.animate` guard would match the Slider's.
- **The letters.**
  - None carries part 1's readout note. Its top-edge case applies to a horizontal slider
    within 6 px of the screen's top, not only to a vertical one.
  - atlas's own `:root[data-glass="opaque"]` hover-card plate (`elevation.css:172`, its
    newest line) still steps on a flip, since its tokens are atlas's. Its letter could say
    to compose the plate from `--glass-level` for the ease.
  - A site that sets the attribute after first paint sees each load ease from glass to
    opaque over 200 ms. Setting it before first paint avoids that.
- **The Card's `corner` prop** now sets only the padding, as MIGRATION and the CHANGELOG say.
  The name predates 11.4.0, so this is no new public name. Whether to rename it is a 12.0.0
  question.
- **Part 3** (`ORCH-NOTE-PART3.md`: the latch's `held` and the label floor) is outside this
  round. Its hold option is the one new public name in sight, and the orchestrator's note
  allows it.

### For the following round

1. C1: `critique-r2/critic-r2.patch` as its own commit, the `flip` cell amended to count a
   drawn-to-undrawn step, read red on `ebd08c707` and green on the cure in both engines, and
   the ratchet rebound.
2. The pointer rule's wording in LANDING, the README and the CHANGELOG.
3. The hints' eight Chromium columns: an owner question or a reading.

### What remains on disk from this round

`critique-r2/` holds the patch, `tools/` (`build.sh`, `probe.mjs`, `pack-at.sh`, the
harness, the two configs) and `readings/`. No tree of this round remains, and no server or
browser of this round is running. The round-1 critic's three trees (about 35 MB) are as round
1 left them.

## Round 3 (claude-opus-5-5, 2026-12-21 01:37 to 01:55 EST)

Verdict: **holds after fixes.** Commits 103 to 105 hold. Three items block, and all three are
in what the landing says, not in its code. Notes follow. The probe, the applied patches and the
readings are in `critique-r3/`.

### What was read, and how

- `release/11.4.0` at `b8dbb0ef3`, its log read first: 105 commits on v11.3.1, clean, and
  unchanged through the round. The three commits since round 2 (`ebd08c707..b8dbb0ef3`) were
  read line by line. LANDING, ROOT, SITES, the texts, `readings/round3/` and the amended
  `flip` cell in `tools/shape/fixes.mjs` were read in full.
- The tree was a git archive of `ebd08c707` without `docs/`, its own git root
  (`trees/critic-r3`), with `node_modules` linked to the main checkout's and the 11.4.0
  packages from the seat's `tools/aliases.mts`. The three commits went on by
  `git am --exclude='docs/*'` (`critique-r3/tools/r3-patches/`). Its file listing, less the
  link, equals the branch's outside `docs/`: sha256 `fb035b4d7276c037`, LANDING's figure.
- `~/.claude/guard/DISK-LOW` was set at 01:34:48, three minutes before this round began
  (39 GB free; it clears above 60 GB). One library build was tried at 01:46. It was refused
  (rc 75, `critique-r3/readings/refused-build.txt`) and not retried. So this round took no
  build, pack or browser reading. Every reading here is a light unit run, and each browser
  claim is judged from the seat's logs and round 2's.
- Once its readings were taken, the tree was removed (about 32 MB), with a line in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`.

### What holds (read here)

- **Commit 103 is round 2's patch, unchanged.** Its diff matches `critic-r2.patch`
  (sha256 `bf0865f241988d3d`) line for line.
- **At rest, the sheet owns the veil, through the real chain.** A new probe
  (`critique-r3/tools/veil-rest.test.ts`) mounts a live modal Dialog, waits for its spring to
  land, and then reads the veil. At rest the veil has no inline opacity or transition. In the
  close's first moving frame it takes the spring's opacity (under 1) and `transition: none`
  again. Red 2 of 2 on commit 102's `ModalOverlay.vue` (`{"opacity":"1","transition":"none"}`
  at rest) and green on the head, with motion allowed and under Reduce Motion. So
  `scrimOpacity` lands at exactly 1 on both paths. The cure does not hang on a value the
  spring never reaches. On the head, the dialog, sheet, veil, flip and motion files read 415 of
  415 over 59 files (`critique-r3/readings/unit-*.txt`).
- **The amended `flip` cell bites.** Its presence rule counts two cases: an element drawn and
  then gone while still at its rest opacity, and one gone and then drawn at its rest opacity.
  It reads commit 102's `dialog` form red, 8 of 8 in each engine, and the cure 24 of 24
  (`readings/round3/flip-*.log`). The JSON matches LANDING's figures.
  - Chromium: the veil fades over 2 to 19 frames between its ends before it leaves (last
    drawn opacity 0.087 or less), and comes back over 4 to 30.
  - WebKit: 10 to 18 frames out, 14 to 29 back.
  - The halo's return is the only step kept, by name. That is owner question 4.
- Commit 104 says what the cascade does. Commit 105's +18 B is all in `title.js`.
  `verify:package` on the head reads `CLEAN` at the datum 3,425,889, from the seat's logs. The
  pack was not measured again here because the build was refused. The package ships `dist`
  and `MIGRATION.md`, so commit 104 changes nothing in it.
- Commits 103 to 105 add no public name. `texts/` equals the branch's CHANGELOG and MIGRATION
  sections. `register-lint.pattern` finds nothing in LANDING, SITES, ROOT or the texts.
- LANDING's reading of `v-latch` under a site's unit test holds, and holds more strongly than
  written. A unit moves only when `matchMedia` matches the moving media and glass's curve token
  resolves. `el.animate` is called inside a `try`, which reports the error and carries on.
- The head's logs match LANDING's table:
  - the unit suite: 3,483 passed;
  - `test:browser`: 545 of 545 in each engine;
  - BM-3's Dialog cells: 16, 8 and 36 in each engine;
  - part 4 of the exits gate: 16 (2 skipped), 18, 17 (1 skipped) and 18;
  - the eager graph: 563,793 B, 431 B under the ceiling;
  - the head's harness page: the cure's, file for file.

### Blocking

**D1. The letters' readout line understates its own case, by the seat's readings.** Six
letters (atlas, value.js, keyframes.js, fourier, daraksha, Home Assistant) and SITES's preface
say that a slider "within 6 px of the screen's top" shows its value "mostly above the edge".
The `topcut` cell in `readings/bm5/clip-head-chromium.log` (and in `clip-head-webkit-2370.log`)
reads a slider whose box is 6 px from the top:
- at 1440 the readout spans −30 to −6 px, so it is wholly above the screen, not mostly;
- at 390 it spans −18 to 6 px, three quarters above.
At both widths the readout spans 46 to 22 px above the track's centre line. The box is 20 px
tall at 1440 and 44 at 390. So a slider whose track centre is less than about 46 px from the
screen's top shows only part of its value, and one under 22 px shows none of it. The case starts
some 40 px lower than the letters say. LANDING's question "The landing" 2 gives only the phone
figure. Cure: the letters and the question give the measured reach (cut below about 46 px to the
track's centre, gone below 22 px), with the 1440 figure beside the 390 one.

**D2. The source contradicts the atlas letter's hover-card sentence, and following its advice
would make the card step.** The letter says: "Your hover card's plate
(`src/design/tokens/elevation.css:172`) reads tokens of your own, so a flip still switches it in
one frame; a transition of yours on its `background-color` and `backdrop-filter` would ease it
with the rest." What the source shows:
- atlas's hover card is a glass `Surface tier="floating"` (`HoverCard.vue:1402-1407` on
  `u/o95-r12-atlas`).
- 11.4.0's `.glass-floating` lists `background-color`, `border-color`, `backdrop-filter`,
  `box-shadow` and `outline-color` on the 200 ms effect clock (`ladder.css`, commit 67).
- atlas's rules set the card's fill and filter from its own tokens and set no `transition`.
  The card's inline `transition` is written only while it eases to a seat.
- So when the switch moves atlas's tokens, the computed fill and filter change, and glass's list
  eases them. A filter list interpolates to `none`. On 11.4.0 the step the letter names is not
  there.
- If atlas took the advice, its scoped, unlayered `transition` would replace glass's layered
  list. The card's border, shadow and outline would then step on a flip.

This is read from the source, since the guard refused a browser here. Round 2's note made the
same claim and was wrong the same way. Cure: drop the sentence, or read the card on a flip in
both engines and write what the reading shows. The line it cites has also moved: on
`u/r12-hover-atlas` (`82a492e2`, 21 December 01:23) the block is at `:173`, as
`:root[data-glass="opaque"] .hover-card-readout:not([data-card-glass])`.

**D3. A flip during a modal Dialog's open or close still steps its veil, and the record counts
two steps where there are more.**
- While the scrim moves, commit 103 hands the veil the scrim's opacity with `transition: none`,
  both inline. The probe reads both in the close's first moving frame.
- Inline, both outrank the switch's rule, which is a normal declaration in `components`. The
  rule's `display: none` is not outranked, and with `transition: none` it applies at once.
- Switch set while a modal opens or closes: the veil leaves the page in that frame, at the
  opacity it had (near 1 at the start of a close).
- Switch cleared while a modal closes: the veil is back in that frame at the spring's opacity,
  and then fades.

A strong-scrim Sheet's halo does not step when the switch is set. Its inline style writes
opacity alone, and its rule is `opacity: 0 !important`.

This is read from the source and the cascade, not in a browser. atlas's newest lines can reach
it. `u/r12-dock-atlas` (`227d0e0c`, 21 December 01:45) stamps `data-glass="opaque"` on the root
for each route (`platform/chrome/shell/glass-ground.ts`, called from `PlatformShell`). So a pick
in the search palette (a glass `CommandDialog`) can close it and move to a route that asks for
solid ground: the flip lands during the palette's close. No route asks yet.

These lines claim more than holds:
- the CHANGELOG: "A modal Dialog's frost … fade out and then leave the page. Two small steps
  remain";
- MIGRATION: "but for the two small steps";
- the atlas letter: "a modal Dialog's frost included".

Cure, either:
- under the switch, the veil fades from wherever it stands. The halo's form does this, with the
  veil's opacity and transition both `!important`; or the veil's opacity follows the root's
  level, which already eases and which the veil already reads for its blur. Read the `flip`
  cell with the switch flipped mid-open and mid-close: red on the head, green on the fix, in
  both engines;
- or put it to the owner as a third kept step with its default, and make the CHANGELOG,
  MIGRATION, LANDING's questions and the atlas letter say so.

### Notes

- **atlas's palette rule no longer matches.** `DockSearchPalette.vue:214` hides the veil with
  `[data-slot="modal-scrim"]:has(+ .command-dialog__content > .dock-search-palette) >
  .glass-focus-veil`. That rule is on `u/o95-r12-atlas` and every r12 line. It matches 11.3.1,
  where the veil sat inside the scrim. Since `fd9e62e59` the veil is the scrim's sibling, so
  the rule matches nothing on 11.4.0, and the palette shows the seated frost. The letter says
  the palette is frosted at its fixed top, which is what 11.4.0 draws. It could add that this
  rule no longer applies and can go.
- **atlas moved after the letter was written.** `u/r12-dock-atlas`, `-hover-`, `-drawer-`,
  `-embed-` and `-brand-` landed between 01:23 and 01:45 on 21 December, after SITES.md
  (00:26). With the switch stamped for each route, the letter's "set it before the page first
  draws" covers only the load. A navigation between a route that asks and one that does not
  eases every surface over 200 ms, by design. Read the letter's refs again before sending it.
- The CHANGELOG section is dated 19 December and the branch now runs past that date. The release
  seat dates it at the tag.
- The boot graph has 431 B left under 551 KiB, which part 3 should know.

### For the following round

1. D1: the measured reach in the six letters, the preface and the question "The landing" 2.
2. D2: drop the hover-card sentence from the atlas letter, or read the card on a flip in both
   engines and write what the reading shows.
3. D3: the cure and its `flip` reading, or the owner question with the four lines made true.

### What remains on disk from this round

`critique-r3/` holds:
- `tools/veil-rest.test.ts` (the probe) and `tools/vitest.crit.config.mts`;
- `tools/r3-patches/`, the three commits as applied;
- `readings/`: the unit runs, commit 103's diff and the refused build.

No tree of this round remains, and no server or browser was started. Round 1's three trees
(about 35 MB) are as round 1 left them.
