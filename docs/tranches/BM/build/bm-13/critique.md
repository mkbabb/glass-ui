# BM-13 critique

## Round 1 (2026-12-05 03:33)

Critic: claude-opus-5-5, independent of the build seat. Read in full: the brief (BM-13.md, BM.md
§2 to §5, RELEASE-TRAIN B21 and F-6), ROOT.md, LANDING.md, SITES.md, `cure.patch` (sha256
`3f22dae64dc4c652…`), `proof/` and `tools/`, the readings the record cites, and the package at
fourier-analysis `origin/master` `8fa4188` with its npm 0.2.0 tarball (integrity matches the
lock's; `dist/` matches `src/` for every function the patch calls).

Base: release/11.2.0 at `90cb12268`, unchanged since the build round (local and `origin` agree).
My trees: `trees/k1b` (the base) and `trees/k1c` (the base with `cure.patch`), made by the
record's `tools/tree.sh`; readings in `readings/critic-r1/`, tools in `tools/critic-r1/`.

**Verdict: holds after one fix.** The swap is small and does what the brief asks. It applies
everywhere the record says. Every reading I re-ran reproduces the build's figures. One
claim is false for a class of input the public API accepts in 11.x (B1); the fix is small and
measured below.

### What I re-ran, and what holds

1. **Where it applies.** `git apply --check` is clean on the base and on an archive of master
   (`fa610b80d`). After the merge: for each of the nine files, master and release/11.2.0 either
   agree or only release/11.2.0 changed it since their merge base (`82d8691c8`). So the merge
   leaves release/11.2.0's text, which is the base the patch was built on. No other BM or BL
   patch on disk touches these files. blob-1112's row touches `useFourierField.ts` and its
   test, which this patch leaves alone.
2. **Builds.** Library and demo dist, rc 0 on both trees (`build-k1*.txt`, `demo-build-k1*.txt`).
3. **glass's tests.** The field, surface and gate suites: 245 pass on both trees. Both trees
   fail the same 23, each one an ENOENT under `docs/` (the gate register's 22 and the sparse
   checkout's 1). The test typecheck passes on both (`unit-k1*.txt`). The whole suite on the
   cure: 2,971 pass and 27 fail. These are the same 27 failures, in the same 7 files, as the
   build's base reading (`full-b.txt`), and each one opens a file under `docs/`
   (`full-k1c.txt`).
4. **verify:package**, which the record left to the landing. On the cure it runs `npm pack`, an
   install sandbox, and the consumer typecheck in Bundler, Node16 and NodeNext with
   `skipLibCheck: false`. Result: CLEAN. The sandbox installs `@mkbabb/fourier` through glass's
   `dependencies`, and the declarations' `import type … from "@mkbabb/fourier"` resolves in all
   three modes (`verify-k1c.txt`). The ratchet is checked before the install, so I bound the
   scratch tree's `.bundle-ratchet` to its measured 3,232,659 B, which equals the build's
   figure. The real rebind stays a landing step.
5. **profile-bundle**: rc 0 on both trees. `dist/fourier-field.js` measures 31,607 of 45,000 B
   raw and 11,399 of 14,200 B gzipped, with no bundled externals (`profile-k1*.txt`). Only that
   chunk imports the package, and the root barrel never imports the field.
6. **Consumer bytes**: one import of `FourierField`, glass and the package bundled. Minified
   64,550 → 65,344 B, gzipped 21,555 → 21,881 B, so +326 B, the build's delta
   (`consumer-bytes.txt`). The package's `evaluateAt`, `fromComponents` and `amplitudeOrder`
   ship; its transform is shaken out. My first run of this build resolved
   `@mkbabb/glass-ui` to the main checkout's `dist/`, by self-reference: a consumer folder
   inside glass's repo needs its own `package.json`. The build's delta matches my corrected
   run, so its run did not fall into that.
7. **The fit**: the build's 30 rows, re-bundled on my trees. Node 26, Playwright WebKit 26.5
   (JSC) and headless Chromium 149 (V8) agree with the build in each engine. 21 rows are
   bit-identical. The ℱ and the star are within 1.3e-15. The heart keeps the same set and
   values, with its tied terms in the package's order.
8. **The story.** Chromium 149 headless shell with ANGLE on Metal (`story-chromium-metal.json`):
   all 32 rest frames are pixel-identical (reduced motion, t = 0 to 7/8, light and dark, 390
   and 1440). The drawing frames are within the clock's phase, and the clock runs on both
   trees. Every preset is identical except Heart: 402 px differ at t = 0 and 1,696 px at
   t = 3/8. Playwright WebKit (`story-webkit.json`) has no `navigator.gpu`, so both trees show
   the notice with identical frames, and the badge text is identical on all nine presets.
   Neither engine logs a page error. I did not re-run the SwiftShader lane: it shows the notice,
   and the Metal lane is the same headless shell with the GPU on.
9. **Sites.** slides: `npig` at `3cec2cb` pins glass 10.1.4 and mounts the field on Slide01 and
   Slide05, seeded "hero" and "final", with no `spectrum`. fourier: `web/` at `origin/master`
   `8fa4188` pins glass 11.1.0, links the package with `file:`, and `BasisCanvas.vue` calls
   `evaluateAt` over `fromComponents`. SITES reads both correctly.
10. **Writing.** The register lint is clean on ROOT, LANDING, SITES and `cure.patch`. The
    added src comments carry no ids. Both notes are signed and name no internal ids.

### Blocking

**B1. A spectrum with two terms at one index now gets the wrong fit, and the CHANGELOG says
the paint is unchanged.** The package's `fromComponents` writes each term into its frequency's
slot, so a later term at the same index overwrites the earlier one. The GPU still sums every
term as given (`packPhasorTable(minted.terms)`), so the curve drawn and the curve the fit
bounds come apart. My adversarial rows (`adv-node-main.json`) measure it:

| input | 11.x fit against the cure's |
|---|---|
| `makeHarmonicFigure([{1, .6, 0}, {1, .3, .25}, {−2, .25, 0}])` | a fit scalar moves by 233 % |
| the trefoil and the pentafoil crossfaded at 0.5 by concatenating their scaled terms | 39 % |

This input is in 11.x's contract. The public `mintSpectrum` (`./fourier-field`) documented its
input as "anything `dftFromPoints`, `makeHarmonicFigure` or `makeEllipticSpectrum` produced".
The public `HarmonicTerm` requires an integer index, not a unique one. The `spectrum` prop
takes any `BasisComponent[]`. The patch narrows `mintSpectrum`'s doc to "one term per integer
index", while the CHANGELOG line tells sites "Its props, events and paint are unchanged".
That changes a public name's meaning in a minor, which BM.md §2 sends to a major. It is also
a silent wrong answer, which the no-masking law rules out. ROOT §4 records the case, but
"no site passes one" does not settle it: concatenating scaled terms is the plain way to
crossfade two spectra.

The fix is small. The root is the package: `fromComponents` ("Components in any order back to
a spectrum") should add a repeated index's coefficient instead of overwriting it. That is the
only reading under which `evaluateAt(fromComponents(cs), t)` equals the sum of `cs`. The
package's publish is fourier's, not this wave's, so round 2 does one of two things:

- (a) asks fourier for that change in SITES and lands on the `^0.2.x` that carries it, or
- (b) adds repeated indices in `boundCurve` before `fromComponents`. I measured this fold in
  `trees/k1d`, seven lines replacing `const spectrum = fromComponents(terms);`, summing
  coefficients by index in a `Map`. It is bit-identical to the round-1 cure on every glass
  input (the five figures, the story's three package-built shapes, the four seeds, the blank
  input), and it equals 11.x exactly on both duplicate-index inputs (`fold-node.json`).
  The tree is deleted; the fold, in `boundCurve`, was:

  ```ts
  // A spectrum holds one coefficient per frequency, so terms that share an index add.
  const byIndex = new Map<number, BasisComponent>();
  for (const c of terms) {
      const p = byIndex.get(c.index);
      byIndex.set(c.index, p ? { ...c, coefficient: [p.coefficient[0] + c.coefficient[0], p.coefficient[1] + c.coefficient[1]] } : c);
  }
  const spectrum = fromComponents([...byIndex.values()]);
  ```

Either way, the witness gains the duplicate-index rows: RED on the round-1 cure, equal to 11.x
on the fold. And `mintSpectrum`'s doc keeps 11.x's domain rather than "one term per integer
index".

### Not blocking

- **N1. The heart.** I reproduced the analysis: the 11.x order of the exact ties
  `|c₂| = |c₋₂|` and `|c₋₁| = |c₄| = |c₋₄|` comes from glass's DFT rounding them apart, and
  no swap onto the package keeps it. Option 1 (land as built) keeps the field's law: the same
  input paints the same frame. Only the demo's Heart preset moves, and no site mounts it. I
  agree with landing as built. The ruling need not gate the landing. Do say in ROOT §3, beside
  the brief's "no visible change", that the Heart preset is the one frame that moves, and why.
- **N2. The mint's cost now follows the largest |index|, not the term count.** The package's
  spectrum is dense, so `evaluateAt` walks every slot from 0 to the top index. Timed in node's
  main context: three terms with a top index of 64, 512, 4,096 and 32,768 cost 5, 46, 313 and
  2,673 ms, against 0.12 ms before. Dense spectra cost the same as before (the 1,024-sample
  trace: 31 against 37 ms). No glass source goes past index 13 for a figure or past the
  sample count for a trace, so no site meets this. Put a line in ROOT §4, and a line to
  fourier: `amplitudeOrder` could leave out zero-amplitude slots, which would make
  `evaluateAt` cost the nonzero terms.
- **N3. A fractional index.** `slotOf(1.5)` is 2, the −1 slot. A fractional term therefore
  overwrites a real −1 term in the fit, silently. That is outside the documented integer
  contract (`BasisComponent.index`, `HarmonicTerm.index`, the field's closure), so this minor
  may leave it. A loud guard would change a meaning, so it belongs to 12.0.0's removals.
- **N4. The witness for the mint itself.** The 30 parity rows hold whether `mint.ts` calls
  `evaluateAt` or `partialSumAt`, by design, and the heart row bites on the story's transform,
  not on the mint. The cell that reads the mint's swap is structural:
  `dist/fourier-field.js` imports `evaluateAt` and `fromComponents` from the package (absent on
  the base), and the consumer bundle carries the package's evaluator in place of glass's.
  B21's brief asks for a RED-on-base, GREEN-on-cure cell, frame by frame, in Chromium and
  Playwright WebKit. Name these cells in ROOT §3 as that cell, with the Heart preset frames on
  the Metal lane for the story's transform. Say that WebKit cannot draw the field (no
  WebGPU), so its cell is the JSC fit.
- **N5. Record nits.** ROOT §1's reader table gives `fourier-paths.ts` "`spectrumOf`, `coef`,
  `topOf`"; the patch imports `spectrumOf` and `toComponents`. ROOT §2 says "the renderer …
  untouched" while `renderer/mint.ts` and `renderer/uniforms.ts` change; name `wgpu.ts`.
  `scripts/profile-bundle.mjs:655` still says every `libraryExternal` entry is a declared
  peer. The patch amends that sentence's copy in `vite.library.ts` but not this one.
- **N6. slides' deck.** The brief asks for the deck "if it builds on a local glass". The record
  did not try. A build of the deck on k1b against k1c would isolate this change even with the
  deck's own pin at 10.1.4. The consumer reading already gives the field's share, so this is
  a matter of saying it was not tried.
- **N7. The lock hunk's context** includes the root's `@mkbabb/keyframes.js` devDependency
  line, which BM-3's sampler step in the same minor may move. LANDING's
  `npm install --package-lock-only` instruction covers it; name BM-3 beside 11.3.0.

### For round 2

Fold B1, (a) or (b), with its witness rows; N1, N2, N4 and N5 in the record. The rest stands.

## Round 2 (2026-12-05 04:17)

Critic: claude-opus-5-5, independent of the build seat. Read in full: the brief (BM-13.md, BM.md
§2 to §5, RELEASE-TRAIN B21 and F-6), round 1's critique, ROOT.md, LANDING.md, SITES.md,
`cure.patch` (sha256 `a30f96f71cb7ca20…`), `proof/` (`fit-entry.ts`, `story-probe.mjs`, both
configs, `round-1.patch`) and the package's `dist/` from its npm 0.2.0 tarball (integrity
matches the lock's), against fourier-analysis `origin/master` `8fa4188`.

**The base moved.** release/11.2.0 went from `90cb12268` to `544f552aa` (the shadow-root menu
row) at 03:44:55 and was pushed at 03:46:20, inside the build round (03:37 to 04:03). My trees
are at `544f552aa`: `trees/k2b` (the base), `trees/k2c` (with `cure.patch`) and `trees/k2r`
(with `proof/round-1.patch`, for the fit witness only), made by `tools/critic-r2/tree.sh`. The
new commit touches eight files under `_shared/overlay/`, `dialog/`, `sheet/` and their tests,
none of the patch's ten. Readings are in `readings/critic-r2/` and tools in `tools/critic-r2/`.

**Verdict: holds after fixes.** The code holds everywhere I pushed on it. Two record lines
state things that are not so (B1, B2). Each is a one-line fix and changes no code.

### What I re-ran, and what holds

1. **Where it applies.** `git apply` is clean on `544f552aa`. The library and demo build rc 0
   on both trees (`build-k2*.txt`, `demo-build-k2*.txt`). `dist/fourier-field.js` goes from
   31,477 to 32,001 B, the record's figures to the byte. `dist/fourier-math.js` is the same
   file on both trees. Only `fourier-field.js` and three declarations name the package.
   `npm pack --dry-run` gives 3,233,330 → 3,233,935 B, the same +605 the record measured over
   the older base.
2. **After the merge.** At master `4f7b8f339` against release/11.2.0 `544f552aa` (merge base
   `82d8691c8`), eight of the ten files are the same blob on all three. `package.json` and
   `package-lock.json` changed only on release/11.2.0. `git apply --check` is clean on an
   archive of master's ten files. No other live BM or BL patch touches them. The
   blob-1112 row on `useFourierField.ts` landed on release/11.2.0 as `6fc76cd5b`. The
   October engagement and tile patches are history.
3. **The lock.** I copied the base's manifests and ran `npm install --package-lock-only
   @mkbabb/fourier@^0.2.0`. It writes a lock identical to the cure's. Its `package.json`
   differs from the cure's only in key order.
4. **glass's tests.** `tests/components/fourier-field` and `tests/public-surface.spec.ts`: 144
   of 144 pass on the cure (30 smoke tests, 12 splice, 2 enter, 100 surface). The smoke
   test's `./fourier-math` self-import reads the tree's own `dist/`
   (`field-k2c-verbose.txt`). With the gates added and two workers, each tree passes 245 and
   fails 23. The two failure lists are identical, and every failure is an ENOENT under
   `docs/`. The test and root typechecks pass on both trees (`unit-k2*.txt*`).
5. **The fit** (`tools/critic-r2/fit-entry.ts`: the record's `proof/fit-entry.ts` rows on my
   trees, then my own rows). Node 26, Chromium 149 (V8) and Playwright WebKit 26.5 (JSC) give
   the same result on every row. The record's 30 rows give
   27 passes and 21 bit-identical rows. The three heart rows keep the same set, in the new
   order, as ROOT §3 says. The shared-index rows are RED on round 1 and GREEN on the cure.
   Round 1 and round 2 are bit-identical on all 22 glass inputs. My rows:

   | input | round 1 against 11.x | the cure against 11.x |
   |---|---|---|
   | a shared index that cancels: (1, .5), (1, −.5), (2, .3), (−1, .2) | off 0.76 | identical to the bit |
   | the trefoil listed three times | off 4.86 | within 2.2e-16 |
   | a shared index whose first term is the smaller | off 0.55 | identical to the bit |
   | exact ties out of frequency order | within 1.1e-16 | within 1.1e-16 |
   | `amplitude` fields that disagree with the coefficients | identical | identical |
   | a NaN term among good ones | identical | identical |
   | 1,000 seeds × richness 0, 0.5, 1 through `makeEllipticSpectrum` | — | 3,000 of 3,000 identical to the bit |
   | the story's six generated and figure sources × 21 richness steps | — | 126 of 126 identical to the bit |

   The CHANGELOG's "to the bit" holds across that sweep, and the fold is correct where terms
   cancel and where a smaller term comes first.
6. **The story, Chromium 149 headless shell, ANGLE on Metal** (`story-chromium-metal.json`,
   the record's probe on my trees). All 32 rest frames are pixel-identical (reduced motion,
   t = 0 to 7/8, light and dark, 390 and 1440). The drawing frames differ only by the clock's
   phase, and the clock advances 0.065 to 0.072 of the period a second on both trees. Every
   preset is identical except Heart, at 402 px for t = 0 and 1,696 px for t = 3/8. Those are
   the record's numbers. Every badge reads the same, and no cell logs an error. I did not run
   the SwiftShader lane: glass refuses a software adapter there, so it shows the notice.
7. **The story, Playwright WebKit 26.5** (`story-webkit.json`, run under the exclusive lock
   after a wait). It has no `navigator.gpu`, so both trees show the notice. Every rest,
   drawing and preset frame is identical in light and dark, at 390 and 1440, and no cell logs
   an error. WebKit's cell is the JSC fit in item 5. The heart's order (`1, 3, 2, −2, −3, −4,
   4, −1` on the base, `1, 3, −2, 2, −3, −1, −4, 4` on the cure) tells the trees apart there,
   and the shared-index rows are RED on round 1 and GREEN on the cure. This is what ROOT §3
   names as the cell.
8. **The built field.** The runtime `spectrum` prop and the emits list are the same on both
   trees. The `spectrum` prop's declaration type is the package's `BasisComponent`, which
   has the same four fields with the same types as glass's, so the prop accepts the same
   values. The package's `index.js` imports in node with no browser global at its top
   level, so a page that renders the field on a server can still import it.
9. **Sites.** atlas, Home Assistant, value.js, keyframes, daraksha and gaggle at their
   `origin/master` mount neither the field nor `./fourier-math` outside their docs. fourier's
   `web/` links `packages/fourier` at version 0.2.0, which satisfies glass's `^0.2.0`. That
   is what SITES item 4 asks fourier to check.
10. **Writing.** The register lint is clean on ROOT, LANDING, SITES and `cure.patch`. The
   added src comments carry no new ids. `E1/E2` stays from the sentence it amends. Both
   notes are signed and name no internal ids.

### Blocking

**B1. SITES.md says slides' `origin/main` does not import the field, and it does.** At
`a171266` (glass 3.13.0), `src/decks/feedback-coder/slides/Slide01.vue:10` and
`Slide05.vue:23` import `FourierField` from `@mkbabb/glass-ui/fourier-field`. Slide01 mounts it
with `variant="hero"`, and Slide05 with `variant="final"` and `seed="final"`. Both branches
of the deck mount the field. Correct the census line. The note to slides can then say that
`main` (on 3.13.0) meets this change only when it moves to 11.4.0 or later, as `npig` does.
Nothing else in the note changes. The seeds are the ones it already proves.

**B2. LANDING.md and ROOT.md say release/11.2.0 was still at `90cb12268` when the round
ended, and that `ls-remote` agreed.** It moved to `544f552aa` at 03:44:55 (pushed 03:46:20),
inside the round. Name `544f552aa`. Say that it touches none of the ten files, and that the
proof above was re-run on it. The record's pack totals are over `90cb12268`. The +605 B delta
is the same on `544f552aa`, and LANDING step 5 already rebinds at the landing commit.

### Not blocking

- **N1. Memory at a high index.** The fold and the term count fixed round 1's time.
  `fromComponents` still allocates the dense array, and `amplitudeOrder` still sorts every
  slot. Per mint in node: a top index of 262,144 costs 41.5 ms and 39 MB, 1,048,576 costs
  194 ms and 134 MB, and 4,194,304 costs 813 ms and 503 MB. 11.x takes 0.08 to 0.28 ms for
  each (`fit-node.json`, `high`). No glass source goes past index 13, and an index that high
  draws noise on the GPU's f32 angle in 11.x too. ROOT §4 gives the time only; add the
  memory. The root is the package's dense spectrum, so SITES item 2's two suggestions cover
  the walk and not the allocation.
- **N2. A fractional index beside a real term.** `(1, .6), (−1, .2), (1.5, .1)` puts a fit
  scalar off by 0.18 on both rounds. The fold keys on 1.5 and −1 separately, and
  `fromComponents` writes both into slot 2. This is outside the integer contract, as round 1
  said. ROOT §4 says such a term "lands on another frequency". Add that it replaces a real
  term already at that frequency.
- **N3. README wording.** The sentence "The series maths (the transform and the evaluator
  the fit walks) is `@mkbabb/fourier`'s" sits in the field's README. The field never runs
  the transform; only the demo's story does. "The evaluator the fit walks is
  `@mkbabb/fourier`'s" is exact.
- **N4. The heart.** I agree with landing as built, for round 1's reasons.
- **N5. verify:package** was CLEAN on round 1's patch (round 1's critique, item 4). Round 2
  changes only `mint.ts`'s body and a comment in `profile-bundle.mjs`, with no manifest or
  declaration change, so I did not re-run it. It stays LANDING step 6.

### For round 3

Fix B1 and B2 in SITES.md, LANDING.md and ROOT.md. Fold N1 to N3 in the same pass. The code
and the patch need no change.

**Trees left in place.** I took every reading, but the session's permission check refused to
delete or move `trees/` (an `rm -rf` and an `mv` of the two pack readings, both refused, not
retried). These remain, about 105 MB in all:

- `trees/k2b` (37.7 MB), `trees/k2c` (37.8 MB) and `trees/k2r` (29.0 MB). In each,
  `node_modules` is a link to the main checkout, so deleting the tree leaves the target alone.
- `trees/pkg` (the package tarball).
- `trees/node_modules/@mkbabb/fourier` (the tarball extracted).
- `trees/fit-out` (the fit bundle).
- `trees/pack-k2b.json` and `trees/pack-k2c.json` (the pack readings for item 1).

They are safe to delete. Log a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` when they go.
The two scratch trees I could remove, `trees/m2` and `trees/lockcheck`, are logged there.

## Round 3 (2026-12-06 00:17)

Critic: claude-opus-5-5, independent of the build seat. Read in full: the brief (BM-13.md, BM.md
§2 to §5, RELEASE-TRAIN B21 and F-6), rounds 1 and 2 of this critique, ROOT.md, LANDING.md,
SITES.md, `cure.patch` (sha256 `f6ac98cadb6ee13a…`, 279 lines), `proof/fit-entry.ts`, the build's
`tools/r3b/` scripts, and the package at fourier-analysis `origin/master` `8fa4188`, in `src/` and
in its npm 0.2.0 tarball (integrity matches the lock's; still the latest on npm at 23:56).

Base: release/11.2.0 at `24cb192d1`. `git log` and `ls-remote` agreed at 23:52, the head the
build round ended on. My trees are `trees/k3b` (the base) and `trees/k3c` (with `cure.patch`),
made by `tools/critic-r3/tree.sh`. I extracted the eight docs files that CI's sparse checkout
carries (`ci.yml`) into each tree from `24cb192d1` with `git archive`, so the suite runs as CI
runs it. Readings are in `readings/critic-r3/` and tools in `tools/critic-r3/`.

**Verdict: clean.** I found nothing that blocks the landing. Every claim I re-ran holds on
`24cb192d1`, in node, headless Chromium on Metal and Playwright WebKit. The notes below are
lines for the record and the notes, and none of them changes the code.

### What I re-ran, and what holds

1. **Where it applies.** `git apply` is clean on `24cb192d1`. `git apply --check` is clean on an
   archive of master `6abf957be`'s ten files (`origin/master` is `468f382cf`). Eight of the ten
   files are the same blob at the merge base `82d8691c8`, on master and on `24cb192d1`.
   `package.json` and `package-lock.json` moved only on the release line, by rc.5's version line.
   The only other recent patch on disk that touches the field's files is blob-1112's
   `row-127d.patch` (`useFourierField.ts`). It landed as `6fc76cd5b`, an ancestor of
   `24cb192d1`, and this patch leaves that file alone.
2. **Builds and bytes.** The library and the demo build rc 0 on both trees. `npm pack
   --dry-run`: 3,233,902 → 3,234,507 B (+605), tarball +225, 927 files, and the five moves are
   the record's to the byte. `dist/fourier-field.js` and the three changed declarations are
   byte for byte the build seat's `b5`/`c5` builds, so its consumer bundle (+437 B gzipped)
   and the deck reading follow from the same inputs; I did not rebuild them.
   `dist/fourier-math.js` is the same file on both trees. The only other dist difference is
   `dist/fourier-field.css`. Its scoped hash moves (`017224a9` → `7267b440`) because Vue's
   production scope id hashes the SFC's source. The size is the same, and no site selects on
   the hash.
3. **glass's tests, the whole suite, two workers, with CI's docs present.** On both trees,
   345 of 345 files pass: 3,007 tests, 5 expected fails and 1 skipped, the same on each. The
   root and test typechecks are rc 0 on both (`full-k3*.txt*`). The 27 failures every earlier
   round recorded came from the docs files the trees left out, not from either tree (N7).
4. **`verify:package` on `k3c`.** Before the rebind it refuses with LANDING step 5's line,
   `G-BUNDLE-RATCHET: bundle ratchet increase forbidden: 3234507 > 3233902`
   (`verify-k3c-unbound.txt`). With `.bundle-ratchet` rebound to 3,234,507 in a scratch
   commit in the tree, it is CLEAN (`verify-k3c.txt`): 197 claims, 470 declarations, and an
   install sandbox that takes `@mkbabb/fourier` through glass's `dependencies`. The consumer
   typecheck passes in Bundler, Node16 and NodeNext, and every subpath imports at runtime.
   Its temporary folders were removed by the script.
5. **The fit, my own witness** (`tools/critic-r3/fit-entry.ts`). It compares the whole minted
   spectrum, base mint against cure mint: each term by place, the DC and the six fit scalars.
   Node 26 (`fit-node.json`), Chromium 149 on Metal (V8) and Playwright WebKit 26.5 (JSC) (the
   `fit` block of `story-*.json`) agree on every row.

   | input | base against cure |
   |---|---|
   | the five `FOURIER_FIGURES` | identical to the bit |
   | the field's generated figure, seeds `""`, `"smoke"`, `"hero"`, `"final"` and 1,000 more, × richness 0 to 1 in 11 steps | 11,044 of 11,044 identical to the bit |
   | every story preset through each tree's own studio (the generated one at 11 richness steps) | identical to the bit, except the ℱ and the star (within 1.0e-12, in phase) and the heart (the same terms in the tie order ROOT §3 gives) |
   | the story's raw spectra, matched by index | within 9.2e-16, 1.1e-15 and 1.3e-15; the cure adds one term per even-N shape, −N/2 at amplitude 0; frequency order holds |
   | random point sets of 23 sizes from 1 to 512 (odd, even, powers of two), glass's DFT against the cure's transform | coefficients within 5.4e-15; the minted terms in the same order, within 5.0e-13 |
   | shared indices: two terms at index 1; a pair that cancels; the trefoil and pentafoil crossfaded by concatenation | identical to the bit |
   | 4,096 dense terms to \|k\| 2,048; three terms with a top index of 2^20; an Infinity coefficient; zero-amplitude terms; amplitudes of 1e-300; index −0 as the DC | identical to the bit |
   | `amplitude` fields that disagree with the coefficients | within 1.1e-16 (summed in another order) |
   | a NaN coefficient; an untyped string index; a fractional index | N2, N3; the fractional row is §4's |

   The mint's time on the paths a page takes, in node, base → cure: the `"hero"` seed 0.42 →
   0.40 ms, richness 1 0.72 → 0.59 ms, the ℱ 4.3 → 4.5 ms, the trefoil 0.05 → 0.05 ms. The
   comparison bites: a 1e-6 nudge to one term of the `"hero"` figure reads as a difference.
6. **The story in the browsers** (the record's probe pointed at my trees and my fit bundle).
   - Chromium 149 headless shell on Metal (`story-chromium-metal.json`): all 32 rest frames
     are pixel-identical (reduced motion, t = 0 to 7/8, light and dark, 390 and 1440). The
     clock runs on both trees at 0.065 to 0.067 of the period a second. Every preset is
     identical except Heart: 402 px differ at t = 0 and 1,696 px at t = 3/8, with a largest
     channel step of 100/255. Every badge reads the same, and no page logs an error.
   - Playwright WebKit 26.5 (`story-webkit.json`, under the exclusive lock): it has no
     `navigator.gpu`, so both trees show the notice. Every rest, drawing and preset frame is
     identical, and no page logs an error. WebKit's cell is the JSC fit in item 5.
   - The SwiftShader lane was not run: the field refuses a software adapter there and shows its
     notice, as both earlier critics read.
7. **Sites.** Each ref was read with `git show` and `git grep`. slides' import and mount lines
   are exact on `npig` (`3cec2cb`, glass 10.1.4) and `origin/main` (`a171266`, glass 3.13.0).
   fourier's `web/` at `8fa4188` is on glass 11.1.0 and links the package with `file:`, and
   its `BasisCanvas.vue` and `trail.ts` call `evaluateAt` and `fromComponents`. Outside their
   docs, atlas (`bbcbd503`), Home Assistant (`a820751bb`), value.js (`b447e4304`), keyframes
   (`fae4b7c4`), daraksha (`2ae018b`) and gaggle (`648b2b05`) import neither the field nor
   `./fourier-math`.
8. **Writing.** The register lint is clean on ROOT, LANDING, SITES and `cure.patch`. The added
   src comments carry no ids. Both notes are signed and name no internal ids.

### Blocking

None.

### Not blocking

- **N1. Under TypeScript's `node10` resolution, the field's public types become `any`.** glass
  ships `typesVersions` for all 63 subpaths, `fourier-field` included, and that is the path a
  `moduleResolution: node` consumer takes. The cure's `FourierField.vue.d.ts`, `mint.d.ts` and
  `uniforms.d.ts` import `BasisComponent` from `@mkbabb/fourier`, whose manifest has only
  `exports`, with no `types`, no `main` and no root `index.d.ts`, so `node10` cannot resolve
  it. I measured a consumer that imports `mintSpectrum` and `MintedSpectrum` from
  `@mkbabb/glass-ui/fourier-field` and assigns a term's `amplitude` to a `string`.
  - With `skipLibCheck: true`, the base reports that error (the terms are typed). The cure
    reports nothing, because `MintedSpectrum.terms` and the `spectrum` prop's elements are
    `any`.
  - With `skipLibCheck: false`, the cure adds TS2307 for `@mkbabb/fourier` in two declaration
    files. The base already fails there on `@vueuse/core`'s and `reka-ui`'s declarations.

  No site that could mount the field resolves with `node10`: slides, fourier, atlas,
  keyframes and daraksha use `bundler`, and value.js uses `bundler`, `Node16` and `NodeNext`.
  Home Assistant's one `"Node"` config is `engine/tsconfig.json`, which imports nothing of
  glass's. TypeScript 6 deprecates `node10`, and `verify:package` checks the three modes
  above. The root is the package's manifest. Add a fifth item to the note to fourier asking
  for a top-level `"types": "./dist/index.d.ts"`, which `node10` reads, and a line in ROOT §4.
  The CHANGELOG's "Its props … are unchanged" holds at runtime and in every mode
  `verify:package` reads.
- **N2. A lone NaN coefficient.** The walk's cap (`n` = the distinct indices) rests on every
  zero slot sorting after every nonzero one. A NaN amplitude makes the package's comparator
  return NaN, so the NaN slot can sort past the cap and the fit skips it. In 11.x the sum went
  NaN and the fit fell to its zero floor, which keeps every term. With `(1, .6), (−1, .2),
  (2, 1e-4)` and a NaN term at index 9 or 40, 11.x keeps three terms and the cure keeps two:
  the 1e-4 term falls under the floor. With the NaN at index 1 the two agree. V8 and JSC give
  the same rows. No glass source makes a lone NaN term. A NaN point poisons every coefficient
  of a transform, and then both mints agree. ROOT §0 item 1 and the comment above `n` hold
  for finite coefficients; say so in §4.
- **N3. An untyped caller's string index.** With `(1, .6)`, `("1", .3)` and `(−1, .2)`, 11.x sums
  both terms at index 1 (the multiply coerces). The fold keys `"1"` and `1` apart, and
  `fromComponents` writes both into slot 1, so the fit misses one (`halfSpanX` 1.1 → 0.5).
  This is outside the declared type. A line in §4 at most.
- **N4. SITES.md's census sentence** "The only lines that name the field are atlas's audit
  records, a keyframes CHANGELOG line and a comment in fourier's web app" leaves out
  value.js's records (`docs/tranches/V/CONSUMER-CUT.md:148` and transcripts under
  `docs/tranches/V/apotheosis/`). It also leaves out keyframes' docs beyond its CHANGELOG
  (`docs/frontend-design/demo/home.md:76`, `docs/tranches/J/J.md:46`, `FINAL.md:293`). The
  claim that matters, that no other site imports the field or `./fourier-math`, holds. "Outside
  docs and records, no other site names the field" is exact.
- **N5. The note to fourier.**
  - Item 1 says "glass met it in its own spectra". glass's figures and seeds never share an
    index; the row was a test spectrum built with glass's figure helper. "glass met it on a
    spectrum its API accepts" is exact.
  - Item 3 says "`spectrumOf` orders those terms". The order is `toComponents`'s, over
    `spectrumOf`'s spectrum.
- **N6. LANDING, two stack lines.**
  - `package.json`'s hunk carries `"@mkbabb/keyframes.js": "^6.0.0",` (the peer line) in its
    trailing context, as the lock's first hunk carries the devDependency line. If BM-3's
    settle player raises the keyframes.js range first, `git apply` refuses `package.json` as
    well as the lock. `npm install @mkbabb/fourier@^0.2.0` on the tree writes both.
  - After the landing, a lane whose tree links the main checkout's `node_modules` cannot
    typecheck, build the demo or test the field until that `node_modules` has the package. The
    library build alone passes, since the package is external. This record's trees found the
    package at `trees/node_modules` by the ancestor walk. Run step 3's `npm ci` in the
    checkout the lanes link, or say how a lane gets the package.
- **N7. The suite's 27 failures.** ROOT §3 reports 27 failures on each tree, each an ENOENT
  under `docs/`. Those are the eight docs files CI's sparse checkout carries and the trees
  left out. With them present, both trees pass 345 of 345 files. Say so, so the landing seat
  does not take 27 failures as expected.
- **N8. The heart.** I agree with landing as built, for round 1's reasons. The frames move only
  on the demo's Heart preset, and no ordering rule reproduces 11.x's tie order, which is the
  rounding of glass's own DFT.

### Trees

The session's safety check refused the deletion of my trees twice: a scripted `rm -rf`, then
one `rm -rf` of the three literal paths. I did not retry, and since nothing was deleted,
`DELETED.tsv` has no line for them. Every reading is taken. These remain for the owner, and in
each tree `node_modules` is a link to the main checkout, so deleting a tree leaves the
checkout alone:

- `trees/k3b` (37 MB), the base with the eight CI docs files;
- `trees/k3c` (37 MB), the cure with the same files and a scratch ratchet commit;
- `trees/k3fit` (44 KB), the fit bundle.
