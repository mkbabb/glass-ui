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
