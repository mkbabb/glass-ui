# FourierField computes through `@mkbabb/fourier`, from glass-ui 11.4.0

The sites it serves, read at each site's own ref on 2026-12-05 (again at 23:52, with
`git show` and `git grep` on each ref named):

- **glass's demo**: the Fourier Field story (ROOT.md §3).
- **slides**: both branches of the feedback-coder deck mount the field twice, on the cover
  with seed `"hero"` and on the closing slide with seed `"final"`, with a colour and no
  spectrum. The production branch that serves slides.friday.institute (`npig` at `3cec2cb`,
  local only, on glass 10.1.4) imports it at `Slide01.vue:10` and `Slide05.vue:25` and mounts
  it at `Slide01.vue:35` and `Slide05.vue:44`, each `:interactive="false"`. `origin/main`
  (`a171266`, on glass 3.13.0) imports it at `Slide01.vue:10` and `Slide05.vue:23` and mounts
  it at `Slide01.vue:32` (`variant="hero"`) and `Slide05.vue:43` (`variant="final"`), each
  with a `color-resolver`. Neither branch meets this change until it moves to glass 11.4.0
  or later.
- **fourier**: gains a consumer of its package. Its web app (`origin/master` `8fa4188`) is on
  glass 11.1.0 and links the package as `file:../packages/fourier`.
- No other site imports the field or `./fourier-math`: atlas (`bbcbd503`), Home Assistant
  (`a820751bb`), value.js (`b447e4304`), keyframes (`fae4b7c4`), daraksha (`2ae018b`, whose
  own art engine mirrors the package's names in its own code) and gaggle (`648b2b05`), each
  at its `origin/master`. The only lines that name the field are atlas's audit records, a
  keyframes CHANGELOG line and a comment in fourier's web app.

One note per site follows.

## slides

Hi slides,

From glass 11.4.0, FourierField does its series maths through `@mkbabb/fourier`, the
package fourier.babb.dev runs on. glass lists it as a dependency, so npm installs it with
glass and the deck has nothing to add.

The feedback-coder deck mounts the field on the cover (seed "hero") and on the closing slide
(seed "final"), both drawing the generated figure, on main and on the production branch
alike. I minted both seeds through the old code and through the package, and they come out
the same: fifteen terms each, the same values and the same fit to the last bit. The deck will
draw exactly what it draws now, and nothing about `freeze` or reduced motion changes.

Your bundle grows by about 0.4 KB gzipped where the field loads (a build of the field alone
went from 21,600 to 22,037 bytes gzipped), since the package's evaluator now ships in place
of glass's. I also built the production deck against glass with and without the change, and
its JavaScript grows by 406 bytes gzipped in all, nearly all of it in the vendor chunk, where
your chunking puts the package.

The production branch is on glass 10.1.4 and main is on 3.13.0. Either one meets this change
only when it moves to 11.4.0 or later, and it asks nothing of you before then.

Thanks,
Mike

## fourier

Hi fourier,

glass's FourierField runs on `@mkbabb/fourier` 0.2.0 from glass 11.4.0. The field's mint
bounds each figure with `evaluateAt` over `fromComponents`, the same pair your `BasisCanvas`
uses, and glass's demo builds its traced shapes with `spectrumOf` and `toComponents`. glass
depends on the package at `^0.2.0` and keeps it out of its own bundle, so a page that
imports both glass's field and the package can load one copy. Every figure glass generates
mints the same terms and the same fit as it did on glass's own maths, to the bit, and the
traced shapes agree with glass's old DFT to about 1e-15.

A few things the build turned up, in the order I'd take them:

1. `fromComponents` writes each component into its frequency's slot, so when two components
   share an index the later one replaces the earlier. A list like that is a sum (it's what
   you get by concatenating two scaled spectra to crossfade them), and
   `evaluateAt(fromComponents(cs), t)` then draws a different curve from the one `cs`
   describes. glass met it in its own spectra: a figure with two terms at index 1 moved its
   fit by more than double. Adding instead of writing fixes it, and since the array starts
   at zero it's two characters:

   ```ts
   c[2 * i] += coefficient[0];
   c[2 * i + 1] += coefficient[1];
   ```

   glass adds the shared indices itself before it calls `fromComponents`, so nothing waits
   on you, and those lines in glass can go once a 0.2.x release adds.
2. `evaluateAt` walks every slot up to the top index, zeros included, so a sparse spectrum
   costs its top index rather than its terms. Three terms with a top index of 32,768 took
   2 to 4 s for glass's 720-point bound walk. glass passes its term count as `terms`, which
   stops the walk once the nonzero slots are summed. If `evaluateAt` stopped at the first
   zero amplitude in `amplitudeOrder` (or the order left zero slots out), every caller would
   get that for free. That fixes the walk but not the memory: `fromComponents` still
   allocates every slot up to the top index, and `amplitudeOrder` sorts all of them. With the
   walk cut short, the same three terms with a top index of 1,048,576 still take about 134 MB
   and 0.2 s a call. A spectrum that holds only the slots it's given would cover both. No
   glass figure goes past index 13, so this only matters to other callers.
3. `toComponents` and the amplitude order in `evaluateAt` and `chainAt` say that ties keep
   the frequency order. That holds when two amplitudes are equal to the last bit. A curve
   whose harmonics are equal exactly but come out of the transform a few units in the last
   place apart sorts by rounding instead. glass's heart (x = 16 sin³θ, y = −(13 cos θ −
   5 cos 2θ − 2 cos 3θ − cos 4θ), 256 samples) has |c₂| = |c₋₂| and |c₋₁| = |c₄| = |c₋₄|, and
   `spectrumOf` orders those terms 1, 3, −2, 2, −3, −1, −4, 4 rather than 1, 3, 2, −2, −3, −1,
   4, −4. A sum over every term is the same either way; a partial sum or a chain cut inside a
   tie is not. Comparing amplitudes on a quantized key (or within a relative tolerance) in
   `amplitudeOrder` and `toComponents` would make the stated order hold there.
4. Your web app links the package with `file:../packages/fourier` and is on glass 11.1.0.
   When it moves to glass 11.4.0 or later, could you check that `npm ls @mkbabb/fourier`
   shows a single copy? If npm puts a registry copy under glass beside your link, the field
   still works, and the page carries the evaluator twice (about 1 KB).

I haven't changed anything on your side, and glass works with the package as it is.

Thanks,
Mike
