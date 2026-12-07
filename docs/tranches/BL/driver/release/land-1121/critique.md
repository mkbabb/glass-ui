# glass-ui 11.2.1 landing: critique

## Round 1 (critic, claude-opus-5-5, from 02:29 EST on 2026-12-07 by this Mac's clock)

**Verdict: holds after fixes.** Nothing blocks. The 71 commits are what LANDING says they are:
every row carries its lane's patch line for line, the five named corrections are in the rows
they belong to and nowhere else, the ratchet and the boot-graph ceiling are measured as stated,
every new or changed unit witness but the comment edits bites on the base, and the two
corrections that add tests (N27, the reflow guard) bite under mutation. Two record items want
fixing before the tag: the CHANGELOG's reduced-motion lead sentence is false for 11.2.1 (S1),
and the CardHeader title's cut under Reduce Motion has no route in LANDING (S2).

**Base and method.**
- One tree, `trees/critic-r1`: `git archive v11.2.0` without `docs/`, its own git root (branch
  `base`, `0a1297d`), `node_modules` linked to the main checkout. The 71 commits of
  `release/11.2.1` (`v11.2.0..6eff5bca9`), taken with `git format-patch --binary` from the main
  repository's objects and put on branch `cand` with `git am`. `git ls-tree -r` of `cand` equals
  `release/11.2.1`'s outside `docs/`, and `base` equals `v11.2.0`'s.
- Tools in `tools/critic-r1/`, readings in `readings/critic-r1/`. Every run went through
  `guarded`, one at a time; WebKit through `guarded --exclusive webkit`.

### Should fix (record; no line of src changes)

**S1. The CHANGELOG's reduced-motion lead says a change "never cuts"; in 11.2.1 several still
do.** Under `### Reduced motion` (line 168 of the head's CHANGELOG) the entry opens: "Under
reduced motion a change fades in place and never cuts." With row 07 held for the owner, and
with what the lanes left open:
- glass's own `startViewTransition` and `routeTransition` still swap the page bare under
  Reduce Motion (LANDING's reduced readings; SITES tells fourier, value.js, daraksha and atlas
  so);
- the same entry's Cards section (lines 247 and 248) says a condensing `CardHeader`'s title
  "changes at once with no animation" under reduced motion (row 82; S2);
- a switch's thumb still lands at its new end in one frame (reduced LANDING, "Not built";
  SITES says so);
- a Dialog or sheet with `motion="off"` under Reduce Motion: its scrim faded over 150 ms on
  11.2.0 and now stands and goes with the plate (the sheets lane's critic, round 2, note 2).

The lane wrote the sentence for a cut that carried row 07. Drop it, or say what still cuts, as
SITES' Reduce Motion section does ("Glass's own page changes still swap bare with Reduce Motion
on").

**S2. Row 82's cut under Reduce Motion has no route.** The surfaces lane routed it "to
reduced-1121 … the driver hands it on" (its LANDING, Routed); reduced-1121's ruling does not
carry it, and this LANDING names neither the cut nor where it goes. On `v11.2.0` the title ran
the condense on the reduced layer's 0.01 ms clock (WebKit painted its first keyframe); on the
head it is a clean cut, so the row does not make it worse, but under the owner's law it is an
open cut the CHANGELOG now states as behaviour. Name it in LANDING with the switch's thumb, for
the next reduced-motion round.

### Notes

1. **The typecheck reads the built package.** On a fresh tree, `npm run typecheck` before
   `npm run build` fails with two TS2307 in `tests/components/fourier-field/FourierField.smoke.test.ts`
   (`@mkbabb/glass-ui/fourier-math`, a self-reference that resolves through `dist/`); after the
   build it is clean (`typecheck.log`, `typecheck2.log`). The dwell fold's round-8 critic met
   the same two. It is 11.2.0's, not a row's. LANDING's "clean" holds for the order it ran in;
   saying "after the build" would make the read repeatable.
2. **The off-scrim row and the owner.** The sheets lane landed it "as cut unless the owner rules
   for the fade" (its LANDING, For the owner, 1), and its critic asked that LANDING name it as
   the owner's ruling. This LANDING carries none of the lanes' questions for the owner. The
   orchestrator ruled the rows in; whether the owner has ruled the scrim's cut under
   `motion="off"` (and under Reduce Motion with motion off) is unrecorded here. Read on my tree,
   the cut is narrow: `live` is false only for an explicit `motion="off"` (`useMotionAxis`
   resolves Reduce Motion to `reduced`, never to `off`), and no consumer's `origin/master`
   passes `motion="off"` to a Dialog or a Sheet (the two hits are `StatusDot`s, in value.js's
   `ApiStatusChip.vue` and fourier's `PlotToolsDock.vue`). It is still the one row in the
   release that turns a fade into a cut, so LANDING should name it among the owner's questions.
3. **Stale lines about `sheet-animate`.** With the scrim's class gone, no glass element names
   `sheet-animate`. `animations.css` (lines 271 and 272) still says reka's portaled overlays "keep
   their single `sheet-animate` data-state episode", and `squircle.css`'s
   `.glass-floating.sheet-animate` rule meets no glass element (it met none on 11.2.0 either).
   The utility itself stays published: `.published-roster` line 263, and `verify:package` reads
   292 of 292. No consumer's live branch names the class outside docs and benches
   (`git grep` on the seven `origin/master`s). For a later cleanup, not this release.
4. **`rateesc`.** LANDING's diagnosis reads true against its own logs (`readings/fold/rate/`):
   after a mouse-opened Select's Escape the dock folds on the wait's next lapse once the Select is
   gone, so the fold time follows the phase of the lapse against the Select's 150 or 200 ms
   leave. Each reading is within the README's "folds within one wait". The cell's fixed 500 ms is
   the fragile part; the dock-1112 lane, which stacks on the fold, can read it at more than one
   delay.
5. **Trees.** The build seat keeps four trees and a cache (ROOT); the three page trees could
   have stayed inside `trees/stack`. Mine is below.

### Holds, read on my tree

- **Rows.** `rows-compare.txt` sets each commit's `+`/`-` lines against its lane's row patch:
  63 of 68 rows are the same. The five that differ differ only by the named corrections: row 1
  (the fold: N27's `trailingEscape` cases in `GlassDock.linger.test.ts`, N28's README wording),
  row 17 (106: `settle()` then `openPlate("select-content")` in `sheet-plate.test.ts`), row 41
  (181: the narrowed comments in `ladder-undershadow.css` and `surface-axis.css`), row 45 (the
  loading Button: the R2-1 sentences in `DotRing.vue` and the feedback README), row 56 (0010:
  the three lines and their comment in `useDragMorph.ts`, and the reflow test). The table's 71
  hashes and subjects match the branch.
- **No new public name; a patch holds.** The barrels the rows touch change only in comments
  (`src/composables/dom/index.ts`); `src/index.ts` and `src/components/dock/index.ts` do not
  change. The exported functions the rows add (`handFocus` and `handingFocus` in
  `useDockState.ts`, `dockLinger` in `dock/constants.ts`) reach no barrel. `enterkeyhint`'s type
  is the same seven-word enum, now spelled out in `input/types.ts`. No prop, emit or type member
  is added. `verify:package` reads 197 claims and a roster of 292 of 292, as 11.2.0's record
  does.
- **Build and package.** `build` rc 0; `typecheck` clean after it; `verify:package` CLEAN with
  `unpackedBytes` 3,254,548 equal to `.bundle-ratchet` (`verify.log`); `demo:dist:build` rc 0.
- **Boot graph.** The demo's eager graph is 57 modulepreloads and the entry, 58 files and
  505,220 B (`eager-head.txt`), under the 494 KiB (505,856 B) ceiling, as LANDING reads.
- **Units.** The whole suite on my tree: 355 files, 3,093 passed, 5 expected to fail, 27
  failed (`vitest.log`). Every failure reads a `docs/` file my tree does not have:
  gate-register 22, consumer-prose 2, ci-sparse-checkout 1, easing's G-E10 1, dissolve 1 (it
  reads `docs/tranches/BJ/waves/BAND-FEEDBACK-MOTION.md`); drive-tokens and
  consumer-paths-exist fail at load on `docs/` files. The build seat's sparse head reads 3,131
  of 3,131.
- **The witnesses bite.** The 33 test files the rows add or change, run over the base's
  non-test files (`bite.sh`, `bite-base.json`): 28 fail on the base and pass on the head. Five
  pass on both: `GlassDock.capsule`, `GlassDock.persistent-face`, `open-input` and
  `overlay-plate-inline-bound`, whose edits are comments or wording, and
  `useDragMorph.reflow`, which guards 0010's fix against a regression the base never had. So I
  mutated the head (`mut.sh`): M1, `@keydown="onFullKeydown"` dropped from both summaries in
  `GlassDock.vue` (lines 834 and 850), fails N27's two cases and passes the other 47
  (`mut-m1.log`); M2, `nearestValue(base) !== startValue` dropped from `useDragMorph.ts`,
  fails the reflow case (`mut-m2.log`).
- **Commit messages and new src lines** carry no internal ids and no register-lint hits; the
  CHANGELOG section and the record files lint clean.
- **In-flight lanes.** On the head, capsule-fission's `cure-over-1121.patch`, dock-1112's
  `cure.patch` and the rings cure each apply (`git apply --check`); capsule-fission's
  `cure.patch` fails with 10 errors; fission and dock-1112 conflict in either order; rings
  stacks with either. As LANDING says.
- **Consumers** (`git grep` on each `origin/master`, read only). `sheet-animate`: value.js's
  docs and benches only. `ModalOverlay` is not exported, and no consumer names the scrim's
  class. `--z-tooltip`: value.js `ColorInput.vue:582` and fourier `FullscreenViewer.vue:192`;
  the color and fourier letters in SITES carry it. `InfiniteScroll`'s loading slot: fourier's
  `GalleryInfiniteGrid`; SITES line 633 carries it. fourier's e2e counts visible dot rings,
  which the mark slot does not change.
- **The release worktree** has 1120's sparse checkout and `node_modules` link; nothing is
  pushed or tagged, and no remote branch or tag names 11.2.1.

### Browser cells (`probe.mjs`)

The menus lane's witness page, built over the base and over the head (`pages.sh`), served by a
route so no server runs. A phone Select (390 by 844) opened by a mouse click on its trigger at
top 120 and at top 600, closed by Escape; per frame, the list's effective opacity and its top.
A press held 400 ms on the Button that opens a DropdownMenu, and 300 ms after the release.
Light and dark, Reduce Motion and none.

Chromium (headless shell 149.0.7827.55, `probe-chromium.json`), light and dark alike:

| cell | base | head |
| --- | --- | --- |
| sheet, trigger at 120 | covers the trigger (top 32, 812 tall) | top 193, under the trigger's bottom at 185 |
| sheet, trigger at 600 | covers the trigger (top 32) | top 16, 601 tall, ends above the trigger's top at 625 |
| open, Reduce Motion | fades in place in about 195 ms | fades in place in about 140 ms; no travel; largest opacity step 0.077 |
| close, Reduce Motion | gone at about 207 to 224 ms | gone at about 157 to 166 ms; no travel |
| open, motion | a clip-path reveal (first frame at full opacity, `inset(100% …)` to `inset(-32px round 16px)`, `diag-open.mjs`) | the same |
| close, motion | slides and fades, gone at about 225 ms | the same |
| press, Reduce Motion | scale 1 throughout | scale 1 throughout |
| press, motion | squashes to 1.031 wide, settles 0.9997 | holds a uniform 0.97, eases back to 1, largest step 0.0045 |

The menu did not open on the held press in either tree, so the press cell reads the press
alone, not row 114's open under the finger.

WebKit (Playwright WebKit 26.5, `probe-webkit.json`, under `guarded --exclusive webkit`;
queued at 02:46, it took the lock at 03:08 and ran in 55 s): the head's geometry is
Chromium's to the pixel (top 193 under the trigger at 120; top 16 and 601.4 tall at 600; the
base covers the trigger at top 32). Under Reduce Motion the head fades in place with no travel,
open in about 150 ms after its first painted frame, gone at about 235 to 240 ms on close with
steps of at most 0.137; the base is gone at about 290 to 370 ms. Headless WebKit paints about
half Chromium's frames (41 to 57 per phase), so the first painted frame of either tree's
reduced open already stands at 0.77 to 0.88: the base reads the same, so it is the engine's
cadence, not a cut the rows add. With motion the open is the same reveal on both trees and the
close slides and fades on both. The press reads as in Chromium: scale 1 throughout under Reduce
Motion; with motion a uniform 0.97 held, eased back to 1 with steps of at most 0.0062, where the
base squashes to 1.031 wide.

### Not run

- `npm run test:browser` on my tree: the build seat's head reads 42 of 42; I kept to one heavy
  run at a time and spent the WebKit lock on the probe.
- The dock's live cells (`rateesc` and the fold's) and the surfaces lane's CardHeader cells: I
  read the lanes' readings, not mine.
- No consumer was built against the head.

### Trees

`trees/critic-r1` (43 MB with its builds and witness pages; `node_modules` was a link) is
deleted at 03:09 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Its tools and readings
stay in `tools/critic-r1/` and `readings/critic-r1/`.
