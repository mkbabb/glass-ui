# BM-13, build round 3: FourierField on `@mkbabb/fourier` 0.2.0

Base: archives of release/11.2.0, docs/ left out. The round started at 04:25 on `544f552aa`
and was stopped at about 04:44 for a reboot before the kernel zone's 16M line. It resumed at
23:27. Three heads, each read with `git log` and `ls-remote` when the round reached it:

| head | committed, pushed | what it is | trees | what was proved there |
|---|---|---|---|---|
| `544f552aa` | 03:44:55, 03:46:20 | the shadow-root menu fix; the head when the round started | `b3`, `c3`, `r3` | everything below, before the stop (`readings/r3/`) |
| `3c9481d29` | 04:36:24, 04:38:36 | `bd36094db` (the dock's run mark) and `3c9481d29` (the caption floor); the head at the resume | `b4`, `c4`, `r4` | everything below again, after the resume (`readings/r3b/`) |
| `24cb192d1` | 23:33:13, 23:33:20 | `f13257fad` (11.2.0-rc.5, version and CHANGELOG) and `24cb192d1` (the bundle ratchet rebound to 3,233,902); the head at the round's end (read at 23:46 and again at 23:51) | `b5`, `c5` | the library build, the pack, the field and surface tests, and `verify:package` (`readings/r3b/*-b5*`, `*-c5*`) |

None of the four commits after `544f552aa` touches the patch's code files. rc.5 changes only
the version line in `package.json` and `package-lock.json`, and the patch applies through it.

The package: `@mkbabb/fourier@0.2.0` from npm (integrity
`sha512-NzgH3wS8cE8zREJledNcGRP2RU4XEGm3OPpQpxlO3toi8svNa814NTXjfnoa+YoP4n0YSJaYSuobhFpIEE04Gw==`,
shasum `fcdf69fe`, 15,289 B packed, 46,121 B unpacked). It is still the latest (0.0.0-stage,
0.1.0, 0.2.0; `npm view` at 23:29), and the tarball on disk hashes to the lock's integrity.
Its `dist/` was read against fourier-analysis `origin/master` (`8fa4188`, unchanged),
`packages/fourier/src/`.

## 0. Round 3: what it cures, and how

**B1, SITES.md said slides' `origin/main` does not import the field.** It does: at `a171266`
(glass 3.13.0), `src/decks/feedback-coder/slides/Slide01.vue:10` and `Slide05.vue:23` import
`FourierField` from `@mkbabb/glass-ui/fourier-field`, and `Slide01.vue:32` mounts it with
`variant="hero"` and seed `"hero"`, `Slide05.vue:43` with `variant="final"` and seed
`"final"`. The root: round 2 wrote `main`'s census line without a `git show` of the ref it
names. The cure: SITES.md's census line now gives both branches' import and mount lines, each
read with `git show origin/main:…` and `git show npig:…`, and the note to slides says that
either branch (`main` on 3.13.0, the production branch on 10.1.4) meets this change only when
it moves to 11.4.0 or later. Both branches mount the two seeds the fit already proves
(`"hero"` and `"final"`, fifteen terms each, identical to the bit), so nothing else in the
note changes.

**B2, round 2's record said release/11.2.0 was still at `90cb12268` when the round ended.** It
moved to `544f552aa` at 03:44:55 (pushed 03:46:20), inside round 2 (03:37 to 04:03). The
root: round 2's record named the head it started on as the head it ended on, and did not read
the log again at its end. This round met the same move twice. Its records, written at
04:37 before the stop, named `544f552aa` as the head when the round started, which was true;
the branch had already moved to `3c9481d29` at 04:36. Then, while the resume ran, it moved
again to `24cb192d1`. The cure is the rule the table above follows: read the log and
`ls-remote` when the round starts, when it resumes and when it ends, name each head it met,
and prove the patch on the newest. `544f552aa` touches eight files (`_shared/overlay/index.ts`,
`leaving-popper.ts`, `outside.ts`, `DialogContent.vue`, `SheetContent.vue` and three tests).
`3c9481d29` touches nine (the dock's README, `useDockRunMark.ts`, `run.css`, `light-dark.css`,
`sizing.css`, `scale.css` and three tests). `24cb192d1` touches four (`.bundle-ratchet`,
`CHANGELOG.md`, and the version line in both manifests). None of the three touches the
patch's eight code files (`git diff --name-only` over them: none), and the patch applies to
the manifests' new version line (`git apply` clean on `24cb192d1`). On `3c9481d29` the proof
reproduces round 2's critic's on `544f552aa`: both trees build rc 0; `dist/fourier-field.js`
goes from 31,477 to 32,001 B, and that file, `dist/fourier-math.js` and the three changed
declarations are byte for byte the round's `544f552aa` builds. The pack grows by the same
+605 B, the field and surface tests pass 144 of 144, the fit rows are the same, and so are
the browser frames (§3). On `24cb192d1` the field's chunk and declarations are again the
same bytes, the pack grows by +605, and the tests pass 144 of 144.

**The 12.0.0 census critic's reading: the package truncates in amplitude order, glass in the
array's order.** The reading is so. `evaluateAt` and `chainAt` take the largest vectors
first (ties in frequency order), `fromComponents` keeps no order, and glass's `partialSumAt`
and `positionsAt` take the array's first terms. A truncated read therefore differs, and only
the full sum agrees. I reproduced it on my own 16-sample curve (§3, "Order"): at t = 0.37
with 3 terms, glass's `partialSumAt` gives (−0.6845, 0.5103) and `evaluateAt` over
`fromComponents` gives (−0.7065, 0.8596). `chainAt(…, { order: "frequency" })` gives
glass's point to the bit, at every term count from 1 to 16. It does not reach this patch, for
three reasons, each measured in every engine:

1. The mint's fit reads only the full sum. 11.x's `boundCurve` calls `partialSumAt(terms, t)`
   with no cap. The cure's `evaluateAt(spectrum, t, n)` takes `n` = the number of distinct
   indices, which covers every nonzero slot of the spectrum. On all 23 inputs (every glass
   input, the shared-index rows and the sparse rows), the walk equals the walk over every
   slot exactly, and it equals glass's uncapped sum over the amplitude-ordered terms. That
   holds to the bit on every glass input and every sparse row, and within 3.1e-15 where
   shared indices add (2.7e-15 in node).
2. The terms kept, and their order, are glass's. `mintSpectrum` sorts and floors with its own
   unchanged lines; the package only bounds the curve. The fit rows compare the kept terms
   place by place. The GPU's partial sum at the slider's N reads `minted.terms` in that
   order, so the witness now also takes, for every row, the worst gap between the two trees'
   drawn partial sums over every N from 1 to the term count. It is 0 on every row whose
   terms match to the bit, and within 1.9e-15 on the ℱ and the star. The story's heart is
   the one exception (0.156 model units, the tie order in §3, "The heart"), and it is 0 when
   glass's heart is minted by either mint.
3. The story's transform keeps glass's order and band. `spectrumOf(flat, N / 2)` floors
   `harmonics` and clamps it to N/2 itself, so `N / 2` is the census critic's
   `floor(N / 2)` for odd N too: the two calls give the same spectrum, bit for bit, at 15,
   16, 17, 160 and 256 samples. Re-sorted, the components run 0, +1, −1, +2, −2, …, glass's
   DFT order, with coefficients within 3.3e-15. The one addition is the zero −N/2 term for
   even N, which the paint floor drops.

The census critic's curve is not banked with its record, so the witness uses its own; the
class of the result is the same.

**N1, memory at a high index.** §4 gives the allocation beside the time, from round 2's
critic's reading (`readings/critic-r2/fit-node.json`, `high`). SITES.md's item 2 to fourier
says the walk's fix does not reach the allocation, which needs a sparse spectrum.

**N2, a fractional index beside a real term.** §4 says that such a term replaces a real term
already at that frequency, with the critic's row (`(1, .6), (−1, .2), (1.5, .1)`, a fit
scalar 0.18 off 11.x's).

**N3, the README sentence.** The field never runs the transform; only the demo's story does.
The patch's README hunk now reads "The evaluator the fit walks is `@mkbabb/fourier`'s." That
is the only change to `cure.patch` this round (sha256 `a30f96f71cb7ca20…` →
`f6ac98cadb6ee13a…`). The README is not in the package's `files` (`dist`, `MIGRATION.md`), so
no build output or pack figure moves.

**N4 and N5** asked for nothing. `verify:package` ran this round on `24cb192d1`, after the
landing's ratchet step, and is CLEAN (§3, "Bytes").

**Trees.** The session's permission check refused the deletion of every tree in `trees/`
(one scripted `rm -rf`, then one plain `rm -rf` of a single tree; not retried). §5 lists what
stays for the owner to delete.

## 0b. Round 2: round 1's critic's items, and how each was cured (they stand)

**B1, a spectrum with two terms at one index got the wrong fit.** The root: the package
keeps one coefficient per frequency, and its `fromComponents` writes each component into its
frequency's slot, so a later component at a repeated index replaces the earlier one. Round
1's `boundCurve` handed the terms straight to `fromComponents`. For such a spectrum the fit
bounded a curve with a term missing, while the GPU sums every term as given
(`packPhasorTable(minted.terms)`). 11.x's `partialSumAt` summed every term, so 11.x was right
and round 1 was the regression.

The cure, in `boundCurve`: terms that share an index add before `fromComponents`, so the fit
bounds the same sum the GPU draws. The terms the mint keeps and hands the GPU are untouched;
only the curve the fit bounds is built from the summed coefficients. The package's own root,
a `fromComponents` that adds, is fourier's to publish, so SITES.md asks fourier for it (a
two-character change, `=` to `+=` twice), and LANDING.md step 9 says the fold may go once a
0.2.x carries it. I did not wait on it: the landing cannot rest on another repo's release,
and the fold is correct whichever way `fromComponents` behaves.

`mintSpectrum`'s doc is 11.x's again, word for word ("anything `dftFromPoints`,
`makeHarmonicFigure` or `makeEllipticSpectrum` produced"). Round 1's "one term per integer
index" is gone, so the public name's domain is unchanged. The witness gains the shared-index
rows, RED on round 1's cure and GREEN on this one against 11.x (§3).

**N2, the mint's cost followed the largest |index|.** Cured in the same lines rather than
only recorded: `boundCurve` passes the folded term count to `evaluateAt` as its `terms`
argument. The package orders a spectrum's slots by amplitude, and every slot the terms do not
name is zero, so the first `count` vectors in that order carry the whole sum and the walk
stops there (§0, the census critic's reading, item 1, measures this on every input). Dense
spectra are unchanged. A line to fourier (SITES.md item 2) offers the same in `evaluateAt`
itself.

**N1, the heart.** §3 says, beside the brief's "no visible change", that the demo's Heart
preset is the one frame that moves, and why.

**N3, a fractional index.** Left as round 1 had it: outside the integer contract, recorded in
§4, a reading in the witness (both rounds give it the same fit, a scalar 0.24 off 11.x's).

**N4, the cells that read the mint's swap.** Named in §3, "The cells".

**N5, record nits.** §1's reader table names `spectrumOf` and `toComponents` for
`fourier-paths.ts`. §2 names `wgpu.ts` as the renderer file that does not change. The patch
amends `scripts/profile-bundle.mjs`'s sentence that every `libraryExternal` entry is a
declared peer, as it amends the same sentence in `vite.library.ts`.

**N6, slides' deck.** Built in round 2 on both trees; §3, "Bytes", gives the result.

**N7, the lock's context.** LANDING.md names BM-3's keyframes.js step beside 11.3.0.

## 1. The map, written before any code moved

Glass's maths leaf is `src/components/fourier-field/math.ts` (published as `./fourier-math`,
re-exported by the `./fourier-field` barrel). Each of its names against the package's root
exports (`packages/fourier/src/index.ts`):

| glass name | what it does | the package's counterpart | after the swap |
|---|---|---|---|
| `BasisComponent` (interface) | one phasor: `index`, `coefficient: [re, im]`, `amplitude`, `phase` | `BasisComponent` (type), the same four fields and types | `mint.ts`, `uniforms.ts` and `FourierField.vue` (the `spectrum` prop) read the package's type. The two are structurally the same type, so the prop accepts the same values. Glass's stays exported, untouched |
| `comp(index, re, im)` | one phasor from its rectangular form | none for one term; `toComponents(spectrum)` builds the same objects from a whole spectrum | the mint's one use (the term it emits for a blank input) becomes the literal it evaluated to, `{ index: 1, coefficient: [0.5, 0], amplitude: 0.5, phase: 0 }`. The generators keep `comp` inside `math.ts` |
| `partialSumAt(components, t, maxTerms?)` | the sum of the first `maxTerms` phasors at `t`, in array order | `evaluateAt(spectrum, t, terms?)`, the first `terms` vectors in amplitude order (ties in frequency order). A truncated read agrees with glass's only as `chainAt(spectrum, t, k, { order: "frequency" })`'s last pair over a list in frequency order. `partialSum(spectrum, level, m)` is a different sum (the band to a fractional level, weighted, at `m` points by one inverse FFT) | the mint's bound walk sums every term, so the order does not change the set summed: `evaluateAt(fromComponents(folded), t, count)` at the same 720 samples, where `folded` adds the terms that share an index |
| `positionsAt(components, t, maxCircles?)` | the chain's running tips as `[x, y][]`, array order | `chainAt(spectrum, t, terms?, { order, out })`, a flat `Float64Array` `[0, 0, x1, y1, ...]`, amplitude or frequency order | no reader in glass's source or demo, before or after (only the barrel, `./fourier-math` and the smoke test's subpath check) |
| `dftFromPoints(points)` | the forward DFT by direct sum, O(N²), every harmonic to Nyquist in the order 0, +1, −1, +2, …, Nyquist once, each `c_k = (1/N) Σ z_n e^{−2πikn/N}` | `spectrumOf(points: Float64Array, harmonics)`: the same `c_k`, by FFT when N is a power of two and by direct sum for the kept band otherwise, stored flat in the same order; `harmonics` is floored and clamped to N/2; at N/2 the −N/2 slot stays zero, as glass leaves it out. `toComponents` lists the result by amplitude | the story's three shapes: `toComponents(spectrumOf(flat, N/2))`, put back in frequency order |
| `makeEllipticSpectrum(rng, richness)` | the generated figure | none | stays glass's (content) |
| `HarmonicTerm`, `makeHarmonicFigure(terms)` | a figure recipe in polar form, to components | none (`fromComponents` takes rectangular components, not recipes) | stays glass's (content) |
| `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS` | the figure table and its order | none | stays glass's (content) |

The package's names with no glass counterpart: `fft`, `ifft`, `coef`, `topOf`, `weight`,
`fromComponents`, `resampleArcLength`, `convergingLevel`, `partialSum`, `samplesFor`,
`alignStart`, `circleBetween`, `morphSpectra`, `lensBlend`, `nearestParam`, `svgPathOf`,
`tracePath`, `frameLoop`, and the types `Spectrum`, `ChainOptions`, `Scratch`, `FrameLoop`.

Every reader of the leaf, on release/11.2.0 at `24cb192d1` (the same lines at `3c9481d29`,
`544f552aa`, `90cb12268` and on master):

| reader | what it reads | after the swap |
|---|---|---|
| `src/components/fourier-field/renderer/mint.ts:21` | `comp`, `partialSumAt`, `BasisComponent` | `evaluateAt`, `fromComponents`, `BasisComponent` from the package |
| `src/components/fourier-field/FourierField.vue:8-13` | `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES` (content); `BasisComponent` (the prop's type) | the content from `./math`, the type from the package |
| `src/components/fourier-field/renderer/uniforms.ts:22` | `BasisComponent` (type) | the package's |
| `src/components/fourier-field/constants.ts:11` | `typeof FOURIER_FIGURES` (content) | unchanged |
| `src/components/fourier-field/index.ts:2-11` | the barrel's re-exports | unchanged (the public names stay glass's until 12.0.0) |
| `src/components/fourier-field/shaders/compute.wgsl.ts:38` | a comment naming `partialSumAt` as the WGSL sum's CPU twin | unchanged (the shaders stay glass's; `math.ts` keeps `partialSumAt`) |
| `src/components/fourier-field/useFourierField.ts` | no maths: the `MintedSpectrum` type only | unchanged; it hands the minted spectrum to the renderer and computes nothing |
| `demo/stories/substrates/fourier-field/fourier-paths.ts:14-17`, `:133` | `dftFromPoints`, `BasisComponent` | `spectrumOf`, `toComponents`, `BasisComponent` from the package |
| `demo/stories/substrates/fourier-field/studio.ts:4-10` | `FOURIER_FIGURES`, `makeEllipticSpectrum`, `makeHarmonicFigure` (content), `mintSpectrum` | unchanged |
| `tests/components/fourier-field/FourierField.smoke.test.ts:18-19` | the `./fourier-math` subpath (`dftFromPoints`, `makeEllipticSpectrum`, `positionsAt`, `comp`) | unchanged: it tests the published subpath, which stays |

The partial sums and the epicycles the field draws run in WGSL (`compute.wgsl.ts:39`), so the
swap reaches the CPU fit that mints the terms and bounds the figure, not the shaders.

## 2. The swap

`cure.patch` (10 files, +73 −35), on the base above:

- `package.json`: `"dependencies": { "@mkbabb/fourier": "^0.2.0" }`, glass's first runtime
  dependency, placed after `engines`. `package-lock.json`: the root's `dependencies` and the
  `node_modules/@mkbabb/fourier` entry (0.2.0, the registry tarball and its integrity), as
  `npm install --package-lock-only` wrote them; nothing else in the lock moved.
- `vite.library.ts`: `@mkbabb/fourier` joins `libraryExternal`, so `dist/fourier-field.js`
  imports `evaluateAt` and `fromComponents` from the package rather than carrying a copy, and
  a page that imports the package itself loads one copy. The comment above the list names
  it as glass's one runtime dependency; `scripts/profile-bundle.mjs`'s copy of that sentence
  says the same.
- `renderer/mint.ts`: `boundCurve` adds the terms that share an index (one `Map` keyed by
  index; a unique index passes its own object through), builds the package's spectrum with
  `fromComponents`, and walks `evaluateAt(spectrum, t, count)` at the same 720 samples, where
  `count` is the number of distinct indices. The term it emits for a blank input is the object
  `comp(1, 0.5, 0)` evaluated to; the module imports nothing from `../math`. `mintSpectrum`'s
  doc, the paint floor, the amplitude order, the fit and the ring law are unchanged lines.
- `FourierField.vue`: the `spectrum` prop's `BasisComponent` is the package's type; the
  generators and the figure table still come from `./math`.
- `renderer/uniforms.ts`: the phasor table's `BasisComponent` is the package's type.
- `demo/stories/substrates/fourier-field/fourier-paths.ts`: each shape's spectrum is
  `toComponents(spectrumOf(points, N/2))`, put back in frequency order (the smoke test's
  ordering claim reads the story's spectrum as the frequency-order baseline); its comments
  and `fGlyphPoints.ts`'s name the package's transform.
- `src/components/fourier-field/README.md`: one sentence, that the evaluator the fit walks is
  the package's.

`useFourierField.ts` computes nothing (it passes the minted spectrum to the renderer), so it
has nothing to move. `math.ts`, `index.ts`, `constants.ts`, `renderer/wgpu.ts`, both shaders
and the clock are untouched. After the patch nothing in glass's source or demo calls
`dftFromPoints`, `partialSumAt`, `positionsAt` or `comp` except `math.ts` itself (the
generators call `comp`) and the smoke test's check of the published `./fourier-math`.

## 3. The proof

The figures below are this round's, on `3c9481d29` (`readings/r3b/`), unless a line says
otherwise. Before the stop, the round took the same readings on `544f552aa`
(`readings/r3/`); each one matches the figure given here, except the timings and the drawing
frames' clock phase.

### The fit, 11.x's mint against the package's (`proof/fit-entry.ts`)

One bundle (`tools/r3b/vite.fit.config.mjs`, the entry `proof/fit-entry.ts`) holds three
trees' mints on `3c9481d29`: 11.x (`trees/b4`), the cure (`trees/c4`) and round 1's cure
(`trees/r4`, `proof/round-1.patch`), with their maths leaves, prng and story modules, and the
package the cure tree resolves (one copy). Node 26 ran it (`readings/r3b/fit-node.json` and
`fit-node.txt`). So did headless Chromium 149 on Metal and on SwiftShader, and Playwright
WebKit 26.5, each in a blank page of its story run (the `fit` block of
`readings/r3b/story-*.json`). 30 rows, 27 passing, 21 bit-identical, the same as every
earlier run on `90cb12268` and `544f552aa`. Every engine agrees with node on every row's
pass, order and bit-identity. Each differs from node by at most 2.2e-16 on the ℱ and the
star, whose transforms round in each engine's own way. On the order rows below, every engine
gives node's figures except in the last bits (named in that table). A row passes
when the kept terms match place by place (index, `coefficient`, `amplitude`, `phase`) and the
DC term and the six fit scalars (`halfSpanX`, `halfSpanY`, `centerX`, `centerY`, `diagonal`,
`chainReach`) are within 1e-9.

| source | terms | 11.x against the cure |
|---|---|---|
| each of `FOURIER_FIGURES` (trefoil, quatrefoil, pentafoil, hexafoil, spiro) | 2, 2, 2, 2, 3 | identical to the bit |
| the story's generated figure at richness 0.5, 0 and 1 | 15, 4, 26 | identical to the bit |
| the field's generated figure for seed `""`, `"smoke"`, `"hero"`, `"final"` (glass's default, the smoke test's, slides' cover and closing slide) | 15 each | identical to the bit |
| a blank input | 1 | identical to the bit |
| the mint alone: glass's own DFT spectrum of the ℱ, the heart and the star through both mints | 61, 8, 18 | identical to the bit |
| the story's ℱ (160 points; the package's direct sum) | 61 | same terms in the same order; values within 4.0e-16, phases 1.0e-12, fit 1.3e-15 |
| the story's star (256 points; the package's FFT) | 18 | same terms in the same order; values within 4.6e-16, phases 4.9e-13, fit 2.2e-16 |
| the story's heart (256 points; the package's FFT) | 8 | **the same 8 terms with the same values (2.2e-16 matched by index) and the same fit (4.4e-16), in another order inside two groups of equal amplitude**: 11.x `1, 3, 2, −2, −3, −4, 4, −1`, the cure `1, 3, −2, 2, −3, −1, −4, 4` |

Terms that share an index, inside 11.x's contract (the `spectrum` prop takes any
`BasisComponent[]`; `HarmonicTerm` asks for an integer index, not a unique one):

| input | terms | round 1 against 11.x | the cure against 11.x |
|---|---|---|---|
| `makeHarmonicFigure([{1, .6, 0}, {1, .3, .25}, {−2, .25, 0}])` | 3 | RED: a fit scalar off by 233 % | GREEN: identical to the bit |
| the trefoil and the pentafoil crossfaded at 0.5 by concatenating their scaled terms | 4 | RED: 39 % | GREEN: identical to the bit |
| the `"hero"` seed's figure listed twice | 30 | RED: 50 % | GREEN: same terms, fit within 2.7e-15 |

Round 1 against the cure on every glass input (the five figures, the story's three shapes
from either transform, the story's generated figure at three richnesses, the four seeds, the
blank input, the story's own mints): identical to the bit, 22 of 22. The fold and the count
change nothing where each index is unique.

A sparse spectrum, three terms with a top index of k (`[comp(1, .6, 0), comp(−1, .2, .1),
comp(k, .01, 0)]`): the cure's fit is identical to 11.x's to the bit for every k. The mint's
time in node, per call:

| top index | 11.x | round 1 | the cure |
|---|---|---|---|
| 64 | 0.21 ms | 5.7 ms | 0.14 ms |
| 512 | 0.17 ms | 35.8 ms | 0.27 ms |
| 4,096 | 0.20 ms | 256.1 ms | 0.87 ms |
| 32,768 | 0.13 ms | 2,062 ms | 8.1 ms |

The raw spectra the two transforms give the shapes agree to 9.2e-16 (ℱ), 1.1e-15 (heart)
and 1.3e-15 (star) in every coefficient, in the same order. The package also lists the −N/2
slot, at zero, which glass leaves out, and the paint floor drops it.

### Order: the census critic's reading, checked against the fit

The witness's `order` block (the same bundle, every engine; `readings/r3b/fit-node.txt`):

| reading | result |
|---|---|
| a 16-sample curve, `x = cos θ + 0.4 cos 2θ + 0.2 sin 3θ`, `y = 0.7 sin θ − 0.3 sin 2θ + 0.15 cos 5θ`, at t = 0.37, 3 terms | glass's `partialSumAt` and `positionsAt` tip (−0.68455, 0.51028); the package's `evaluateAt` over `fromComponents` and its amplitude-order `chainAt` tip (−0.70652, 0.85959); its frequency-order `chainAt` tip (−0.68455, 0.51028), glass's to the bit; the full sums (−0.58218, 0.89785) on both, to the bit |
| the same curve, every term count k from 1 to 16, 720 samples | the frequency-order chain against glass's sum: 0 at every k. The amplitude-order evaluator against glass's sum: 0.85, 0.35, 0.35, 0.48, 0.25, 0.20, 0.20, 0.15, 0.15, 0.075 for k = 1 to 10, and within 1.0e-15 from k = 11, once both hold every nonzero term |
| the two orders of that curve's spectrum | glass's DFT `0, 1, −1, 2, −2, 3, −3, …, 8`; `toComponents(spectrumOf(…))` `1, −2, −1, 3, −3, −5, 5, 2, 4, 0, …` in node and Chromium. WebKit lists the same first eight and then `0, 4`: the harmonics the curve lacks come out of the FFT at about 1e-17, and they sort by each engine's rounding |
| the mint's walk on all 23 inputs (the glass inputs, the shared-index rows, the sparse rows) | its term count ≥ the spectrum's nonzero slots on every input; against the walk over every slot, exactly 0; against glass's uncapped `partialSumAt` over the amplitude-ordered terms, 0 on every glass input and sparse row, and within 2.7e-15 on the shared-index rows in node (3.1e-15 in the browsers) |
| the field's drawn partial sums, every N from 1 to the term count, each of the 30 rows | 0 on the 21 bit-identical rows, within 1.9e-15 on the ℱ and the star; 0.156 model units on the three rows that carry the package's heart (§3, "The heart") |
| `spectrumOf(flat, N / 2)` against `spectrumOf(flat, floor(N / 2))`, and against glass's DFT, at 15, 16, 17, 160 and 256 samples | the same spectrum, bit for bit, at every N; re-sorted, glass's index order exactly, coefficients within 3.3e-15; for even N one more term, −N/2, at amplitude 0 |

### The heart: the one frame that moves

The brief asks for no visible change. Every frame of the field's own figures holds that
(below). The one frame that moves is the demo's Heart preset, because its spectrum now comes
from the package's transform, not because the mint changed.

The heart is a trigonometric polynomial: `x = 16 sin³θ` and
`y = −(13 cos θ − 5 cos 2θ − 2 cos 3θ − cos 4θ)`, so `|c₂| = |c₋₂|` and
`|c₋₁| = |c₄| = |c₋₄|` exactly. Sampled and transformed, each tie comes out a few units in
the last place apart, and which side of it a term falls on is the transform's rounding.
Glass's direct sum put them `2, −2` and `−4, 4, −1`; the package's FFT puts them `−2, 2`
and `−1, −4, 4`. Glass's 11.x mint, given the package's heart, orders it the same new way
(the "transform only" rows), and either mint given glass's heart orders it the 11.x way (the
"mint alone" rows). What it changes on screen, at the reference stage (856 px diagonal): the
full sum, at the preset's N of 8, is the same curve. At N = 3 the partial sum takes `−2`
where 11.x took `2` (the curves part by up to 99.2 px), and at N = 6 and 7 the other member
of the triple (19.8 px). At N = 1, 2, 4, 5 and 8 the curves are the same. The machine draws
the equal rings of each group in the other order, so their joints sit elsewhere (19.8 px at
t = 0).

No swap onto the package keeps 11.x's order: it is the last bit of glass's own DFT. The
three ways on: (1) land as built, the heart's tied terms in the package's order; (2) keep
glass's DFT for the story's three shapes until 12.0.0, which keeps the story on glass's
series maths, against the order; (3) order equal amplitudes by frequency in the mint, which
still differs from 11.x in the triple and changes the field's own paint for any input with
near-ties. Round 1 built (1) and recommended it; both critics agreed and said the ruling
need not gate the landing. SITES.md tells fourier about the tie order.

### The cells that read the swap

The B21 brief asks for a cell that reads the package's output, RED on glass's own field and
GREEN on the cure, frame by frame, in Chromium and Playwright WebKit. The fit rows above hold
on both trees by design (that is the parity the brief asks for), so they cannot be that
cell. The cells that can:

1. **The built chunk** (structural, engine-free): `dist/fourier-field.js` imports
   `evaluateAt` and `fromComponents` from `@mkbabb/fourier` on the cure and imports nothing
   from it on the base. A consumer's bundle of the field carries the package's `evaluateAt`,
   `fromComponents` and `amplitudeOrder` on the cure and none of them on the base
   (`readings/r3b/consumer-bytes.txt`).
2. **The story's transform, frame by frame, in Chromium** (ANGLE on Metal, the lane that
   draws): the Heart preset's frames at t = 0 and t = 3/8 are the package's order on the
   cure and 11.x's on the base (the fit rows give the order behind each frame). They differ
   in 402 px at t = 0 and 1,696 px at t = 3/8. Every other preset and all 32 rest frames are
   pixel-identical (`readings/r3b/story-chromium-metal.json`).
3. **WebKit**: Playwright WebKit has no `navigator.gpu`, so the field shows its notice on both
   trees and draws no frame to compare. Its cell is the fit bundle run in JSC
   (`readings/r3b/story-webkit.json`, the `fit` block): the same rows, with the shared-index
   rows RED on round 1 and GREEN on the cure, and round 1 against the cure identical to the
   bit on every glass input. The heart's order tells the trees apart there
   (`1, 3, 2, −2, −3, −4, 4, −1` on the base, `1, 3, −2, 2, −3, −1, −4, 4` on the cure). The
   order rows give node's figures there too, apart from the last bits named in "Order".

### glass's tests

On each tree, with `dist/` and `dist-demo/` built (`readings/r3b/build-*.txt`,
`readings/r3b/demo-build-*.txt`, rc 0 on `b4` and `c4`; the library alone on `b5` and `c5`,
rc 0):

- `tests/components/fourier-field/` (`FourierField.smoke.test.ts`, 30, its `./fourier-math`
  self-import read from the tree's own `dist/`, since each tree is its own package root;
  `wgsl-splice-contract.test.ts`, 12; `fourier-enter.test.ts`, 2) and
  `tests/public-surface.spec.ts` (100: the manifest and lock roots in agreement, with the new
  `dependencies` in both): 144 of 144 pass on the base and on the cure, the same test list
  (`readings/r3b/field-b4.txt`, `field-c4.txt`), and 144 of 144 on the cure over
  `24cb192d1` (`field-c5.txt`).
- The field, surface and gate suites with two workers (`readings/r3b/unit-*.txt`): 245 pass
  and 23 fail on each tree, the same 23, each an ENOENT under `docs/`, which the trees leave
  out (the gate register's 22 and the sparse checkout's 1). The test typecheck
  (`vue-tsc -p tsconfig.test.json`) passes on both (`readings/r3b/unit-*.txt.typecheck`).
- The root typecheck (`vue-tsc --noEmit`) passes on the cure
  (`readings/r3b/typecheck-c4-root.txt`).
- The whole unit suite, two workers (`readings/r3b/full-*.txt`): 2,975 pass and 27 fail on
  each tree, and the two failure lists are identical. These are the same 27 in the same 7
  files as round 2's run on `90cb12268`. Each opens a file under `docs/`: the gate
  register's 22, the sparse checkout's 1, the consumer prose's 2, the easing contract's 1
  and the dissolve's 1; and the consumer-paths and drive-tokens suites fail to load for the
  same reason.

### The story in the browsers (`tools/r3b/story-probe.mjs`)

Each lane opened the built demo of both trees (served by the probe) on the Fourier Field
story's default preset, light and dark, 390 and 1440. At rest (reduced motion, so the clock
holds) it read t = 0, then moved the head with the field's own keys to t = 1/8 through 7/8.
Drawing (the clock live), it read the field's parameter twice, a second apart. Then all nine
presets at 1440 light, at t = 0 and 3/8. Each frame is the canvas box's pixels, read as a
SHA-1, an ink count, the ink's box and its mean colour. One browser per lane, a new context
per cell, everything closed in `finally`; each lane through `guarded`, WebKit's under its
exclusive lock.

| lane | adapter | what the field shows | before against after |
|---|---|---|---|
| headless Chromium 149, ANGLE on Metal, GPU on (`readings/r3b/story-chromium-metal.json`; the headless shell, not full Chrome) | Apple metal-3 | the field, drawing: the clock runs (0.059 to 0.067 of the period a second) on both trees; at rest ink 3,472 (390 light), 7,264 (1440 light), 3,405 (390 dark), 7,377 (1440 dark), the same frames as rounds 1 and 2 | all 32 rest frames pixel-identical; drawing frames within 0.30 % ink (the clock's phase, both trees reading 30 to 31 % through the period); presets pixel-identical except Heart (402 px at t = 0, 1,696 px at t = 3/8, largest channel step 100/255) |
| Playwright WebKit 26.5 (`readings/r3b/story-webkit.json`) | none: no `navigator.gpu` | its notice, "This browser cannot draw the Fourier field."; at rest ink 1,602, 2,137, 2,107, 2,431 | every rest, drawing and preset frame identical |
| headless Chromium 149, SwiftShader (`readings/r3b/story-chromium.json`) | Google SwiftShader | its notice: glass refuses a software WebGPU adapter, and the field has no WebGL path; at rest ink 1,559, 2,128, 2,027, 3,050 | every frame identical |

No lane logs a page error. Each cell's one console line is the demo's own `[capture] ready`
info. The badge reads the same on both trees for every preset (Generated N 6/15, Script F
24/61, Heart 8/8, Star 18/18, the four foils 2/2, Spirograph 3/3). Before the stop, the
SwiftShader lane on `544f552aa` died at 04:42 on a closed page (`readings/r3/story-chromium.log`);
this round's run is its one rerun, on `3c9481d29`.

### Bytes (G-4)

- `npm pack --dry-run --ignore-scripts` of each tree: on `3c9481d29`
  (`readings/r3b/pack-delta.json`) the unpacked total goes from 3,233,902 to 3,234,507 B
  (+605) and the tarball from 1,171,040 to 1,171,265 B (+225), 927 files each. On
  `24cb192d1` (`pack-delta-rc5.json`) the figures are the same: rc.5's version line is the
  same length. The moves: `dist/fourier-field.js` 31,477 → 32,001 (+524: the import line,
  the fold and the blank term written out; 11,339 → 11,511 B gzipped), `package.json` +65,
  `FourierField.vue.d.ts` +6, `mint.d.ts` +5, `uniforms.d.ts` +5. `dist/fourier-math.js` is
  the same file on both trees. These are the same five moves, to the byte, as on `90cb12268`
  and `544f552aa`.
- **The ratchet.** `24cb192d1` binds `.bundle-ratchet` to 3,233,902, which is the base's
  pack exactly. The patch takes the pack to 3,234,507, so `verify:package` refuses it
  (`G-BUNDLE-RATCHET: bundle ratchet increase forbidden`) until the ratchet is rebound,
  which is LANDING step 5. On `trees/c5` I committed that rebind (3,233,902 → 3,234,507) and
  ran `verify:package` (`readings/r3b/verify-c5.txt`): CLEAN. It ran `npm pack` and the
  install sandbox. The consumer typecheck passed in Bundler, Node16 and NodeNext, and so did
  the runtime import of every subpath. That includes `./fourier-field`, whose chunk imports
  `@mkbabb/fourier`, so the sandbox had the package from glass's `dependencies`. The ratchet
  read equal at 3,234,507.
- What a site ships (`tools/r3b/consumer.sh`: one import, `FourierField` from
  `@mkbabb/glass-ui/fourier-field`, unpacked from each tree's packed tarball into a folder
  with its own `package.json`; glass's peers external, glass and the package bundled):
  minified 65,109 → 66,455 B, gzipped 21,600 → 22,037 B (+437; on `544f552aa` +436, on
  `90cb12268` +434). After, the bundle carries the package's `fromComponents`,
  `amplitudeOrder` and `evaluateAt` in place of glass's evaluator. The package's transform
  and glass's `dftFromPoints` and `positionsAt` are shaken out. (Glass's own dist is
  minified, so its function names cannot be read off the base bundle; the package's dist is
  not minified.) (`readings/r3b/consumer-bytes.txt`.)
- glass's demo: the story's chunk carries the package's FFT and component code in place of
  glass's shorter direct sum; the demo is not published.
- slides' feedback-coder deck (`tools/deck.sh`): round 2's reading on `90cb12268`, not re-run.
  The patch's whole output (the field's chunk and the three declarations) is byte for byte
  the same on `90cb12268`, `544f552aa`, `3c9481d29` and `24cb192d1`, so the deck's
  difference cannot move. Round 2 built `npig` at `3cec2cb` with vite on each tree's packed
  glass (its own `node_modules` for the rest). The deck's `vue-tsc` step was left out, since
  it reads glass 10.1.4's types, which the deck was written for. Both build, rc 0
  (`readings/r2/deck-*.txt`). The deck's whole JS goes from 952,670 to 953,549 B (+879) and
  from 295,651 to 296,057 B gzipped (+406). The `glass-ui` chunk grows by 125 B (+36
  gzipped), and the `vendor` chunk, where the deck's chunking puts the package, by 760 B
  (+382 gzipped). Every other chunk is the same size (`readings/r2/deck-bytes.json`). Both
  trees were 11.2.0-rc.4, so this is this change alone, not the 10.1.4 to 11.x move the deck
  has ahead of it.

## 4. Boundary

- **Terms that share an index** add in the fit, as the GPU adds them, so their fit matches
  11.x's (§3) and the paint.
- **A truncated read through the package** keeps the package's amplitude order, not the
  array's. Neither the patch nor the field makes one: the fit reads the full sum, and the GPU
  truncates glass's own ordered terms (§3, "Order"). The 12.0.0 migration rows for
  `partialSumAt` and `positionsAt` (BM-9's) need `chainAt(…, { order: "frequency" })` and
  its last pair, as the census critic says. That work is not this wave's.
- **A fractional index** is outside the contract: glass's `BasisComponent.index` is "the
  integer frequency", `HarmonicTerm.index` is an integer, and the field's closure needs one.
  The package's slot for 1.5 is the −1 slot, so such a term lands on another frequency in
  the fit; both rounds give the same fit for `[comp(1, .6, 0), comp(1.5, .2, 0)]`, 0.24 off
  11.x's. Where a real term already sits at that frequency, the fractional term replaces it
  in the fit. The fold keys 1.5 and −1 apart, and `fromComponents` writes both into the −1
  slot, so `(1, .6), (−1, .2), (1.5, .1)` puts a fit scalar 0.18 off 11.x's on both rounds
  (round 2's critic's row, `readings/critic-r2/fit-node.json`, `adv`). A loud guard would
  change a public name's meaning, which belongs in 12.0.0 (with BM-9's removals), so this
  minor leaves it.
- **The cost** follows the number of distinct indices, plus the package's dense slot array:
  `fromComponents` allocates every slot up to the top index, and `amplitudeOrder` sorts all
  of them, once per spectrum. Time, three terms with a top index of 32,768: 8.1 ms on the
  cure, against 0.13 ms in 11.x. Time and memory per mint at higher indices, from round 2's
  critic (`readings/critic-r2/fit-node.json`, `high`): 41.5 ms and 39 MB at 262,144, 194 ms
  and 134 MB at 1,048,576, 813 ms and 503 MB at 4,194,304, against 0.08 to 0.28 ms in 11.x.
  No glass source goes past index 13 for a figure or past the sample count for a trace, and
  an index that high already draws noise on the GPU's f32 angle in 11.x. The root is the
  package's dense spectrum, so SITES.md's item 2 to fourier names the walk and the
  allocation apart.

## 5. Trees, tools, readings

- `tools/tree.sh <name> <commit> [patch]` makes a tree. This round's tools after the resume
  are in `tools/r3b/`: `build.sh`, `unit.sh` and `full.sh` (the builds and suites, to
  `readings/r3b/`), `rc5.sh` (the build, pack and field tests on `24cb192d1`),
  `vite.fit.config.mjs` and `run-fit-node.mjs` (the fit), `story-probe.mjs` (the three
  lanes), and `consumer.sh` with `vite.consumer.config.mjs` and `consumer-bytes.mjs`. The
  pre-stop tools are in `tools/r3/`.
- `proof/fit-entry.ts` is the witness, now with the `order` block and the drawn partial sums.
  `proof/` also keeps round 2's story probe and round 1's patch.
- `readings/r3b/`: every number taken after the resume. `readings/r3/` holds the pre-stop
  readings on `544f552aa`. `readings/` (round 1), `readings/r2/`, `readings/critic-r1/` and
  `readings/critic-r2/` stand as they were.
- **Trees left for the owner to delete.** The session's permission check refused both
  removals I tried (one scripted `rm -rf` over the list, then one plain `rm -rf` of
  `trees/m4`). I did not retry them, and nothing was logged in `DELETED.tsv`, since nothing
  was deleted. In each tree `node_modules` is a link to the main checkout, so deleting a tree
  leaves the main checkout alone. Every reading listed above is taken. Sizes at 23:44 and
  23:50:
  - this round: `b4` (37 MB), `c4` (37 MB), `r4` (28 MB), all on `3c9481d29`; `b5` (33 MB)
    and `c5` (34 MB), on `24cb192d1`, `c5` carrying the scratch ratchet commit; `m4`
    (332 KB); `pkg4` (14 MB: both packed tarballs and the consumer builds); `fit-r3b` (the
    fit bundle);
  - before the stop: `b3` (37.7 MB), `c3` (37.8 MB), `r3` (29.0 MB), `m3`, `pkg3` (14.1 MB),
    `fit-r3`;
  - round 2's critic's, which it asked to be deleted: `k2b` (37.7 MB), `k2c` (37.8 MB),
    `k2r` (29.0 MB), `fit-out`, `pack-k2b.json`, `pack-k2c.json`;
  - shared by every tree here, to go last: `pkg` (the package tarball) and
    `node_modules/@mkbabb/fourier` (it extracted, so the trees resolve the package by the
    ancestor walk; the main checkout's `node_modules` was never written).
