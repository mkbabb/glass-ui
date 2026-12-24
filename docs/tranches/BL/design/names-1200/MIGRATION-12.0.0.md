## 12.0.0

### Marks

- **`HandMark` and `@mkbabb/glass-ui/handmark` are removed.** Use `TextMark` from
  `@mkbabb/glass-ui/text-mark`, in every release since 11.3.0.

  ```diff
  - import { HandMark } from "@mkbabb/glass-ui/handmark";
  + import { TextMark } from "@mkbabb/glass-ui/text-mark";
  - <HandMark shape="underline" color="var(--focal)" trigger="in-view">get online</HandMark>
  + <TextMark style="--mark-ink: var(--focal)">get online</TextMark>
  ```

  | HandMark | TextMark |
  |---|---|
  | `shape="underline"`, `shape="highlight"` | the same |
  | `shape="strike"`, `shape="circle"` | no successor |
  | `color` | `--mark-ink`, on the mark or an ancestor. A highlight also took a bare hue, `:color="145"`; give `--mark-ink` a colour of that hue, or set the band itself with `--mark-band` |
  | `weight` | `--mark-weight`, a length. The default, `max(0.07em, 2px)`, already follows the type's size, so most sites delete the prop |
  | `trigger` | delete it: a mark draws when any part of it comes into view |
  | `seed` | delete it |
  | `play()` | delete the call. To draw again on each entry, `retrigger`; to draw on your own cue, mount the mark then |
  | `draw`, `retrigger`, `@drawn` | the same |
  | `--hm-ink` | `--mark-ink` |
  | `--hm-band` | `--mark-band` |
  | `.hm`, `.hm[data-shape="highlight"]` in a rule | `.mark-underline`, `.mark-highlight` |
  | `.hm` in a test | `.mark-underline`, once the mark is at rest (below) |
  | `.hm-ink`, `.hm-reveal` | gone. The mark is a text decoration, not a path |

  Four things to check where you swap it:

  - The mark wraps the words themselves. A text decoration does not reach into an
    `inline-block`, so put the TextMark inside such a box and not around it.
  - A mark that is itself a flex or grid item stands drawn and never draws in. Put it in a
    `<span>` and move the item's class to the span.
  - The underline breaks around a descender. For a phrase with many, `seat="clear"` sets one
    unbroken rule under them; it wants a line height of 1.15 or more where the text wraps.
    Rules that lowered or clipped the old stroke can go.
  - While a mark draws it holds a copy of each of its lines, with the mark's own class, so in
    that moment a selector finds more than one and `textContent` gives the words twice. A test
    waits for `data-ink="rest"` before it counts or reads. The attribute is on the mark and
    never on a copy:

    ```ts
    await vi.waitFor(() =>
        expect(host.querySelector('.mark-underline:not([data-ink="rest"])')).toBeNull(),
    );
    ```

    A mark that is out of view waits to draw, so scroll it into view first. Under reduced
    motion, and with `:draw="false"`, it is at rest from the start.

  The pen (`handLine`, `handRing`, `handBand`, `strokeRibbon`, `minJerk`, `markDuration`,
  `serialize`, `SHAPES`) and its types `Point`, `Frame` and `HandShape` have no successor. A
  page that inks its own path copies `src/components/handmark/stroke.ts` from the v11.4.0 tag;
  its one import is the `mulberry32` generator.

### Readouts

- **`MetricStack` and `MetricRow` are removed from `@mkbabb/glass-ui/metric`**, with the types
  `MetricRowProps`, `MetricStackProps` and `MetricDensity`. `Metric`, `coalesceMetric` and
  `metricPolarity` stay, `posture="row"` with them. To keep the pair, copy these three files
  and import them from your own source:

  ```vue
  <!-- MetricStack.vue -->
  <script setup lang="ts">
  import "./metric-stack.css";

  withDefaults(defineProps<{ density?: "default" | "compact" }>(), { density: "default" });
  </script>

  <template>
      <div class="metric-stack" :data-density="density"><slot /></div>
  </template>
  ```

  ```vue
  <!-- MetricRow.vue -->
  <script setup lang="ts">
  import "./metric-stack.css";
  </script>

  <template>
      <div class="metric-row"><slot /></div>
  </template>
  ```

  ```css
  /* metric-stack.css */
  .metric-stack {
      container: metric-stack / inline-size;
      display: grid;
      grid-template-columns: minmax(7rem, 1fr) minmax(0, auto);
      inline-size: 100%;
      gap: 0.75rem 1.25rem;
  }

  .metric-stack[data-density="compact"] {
      gap: 0.5rem 1rem;
  }

  .metric-row {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: subgrid;
      align-items: baseline;
      padding-block: 0.25rem;
  }

  .metric-row > .metric[data-posture="row"] {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: subgrid;
  }

  @container metric-stack (max-width: 24rem) {
      .metric-row,
      .metric-row > .metric[data-posture="row"] {
          grid-template-columns: minmax(0, 1fr);
          gap: 0.25rem;
      }

      .metric[data-posture="row"] > .metric__reading {
          justify-self: start;
      }
  }
  ```

### Focus rings

- **`--focus-ring-shadow`, `--shadow-focus-ring` and the `shadow-focus-ring` utility are
  removed.** Put the `focus-ring` class on the element, or draw the ring as an outline. The
  `outline: none` beside the old shadow goes too:

  ```diff
    .thing:focus-visible {
  -     outline: none;
  -     box-shadow: var(--focus-ring-shadow);
  +     outline: var(--focus-ring-width) solid var(--focus-ring-color);
  +     outline-offset: var(--focus-ring-offset);
    }
  ```

  For a ring drawn inside the box (`inset var(--focus-ring-shadow)`), the offset is
  `calc(-1 * var(--focus-ring-width))`. A site that declares `--focus-ring-shadow` itself
  keeps it. `--focus-ring-offset` is not in 11.4.0, so make this change with the upgrade.

  **A ring that eases rests as a clear outline.** Where the rule had a transition on
  `box-shadow`, move the outline to the element itself, transparent, and change only its colour
  on focus. An outline that is absent at rest cannot ease: it appears in one frame, in the
  text's colour, and goes in one. The same holds wherever the element's `transition` covers
  `outline-color`, as `all`, Tailwind's `transition-colors` and Glass's own slider track do.

  ```diff
    .thing {
  +     outline: var(--focus-ring-width) solid transparent;
  +     outline-offset: var(--focus-ring-offset);
  -     transition: box-shadow var(--duration-fast) var(--ease-standard);
  +     transition: outline-color var(--duration-fast) var(--ease-standard);
    }
    .thing:focus-visible {
  -     outline: none;
  -     box-shadow: var(--focus-ring-shadow);
  +     outline-color: var(--focus-ring-color);
    }
  + @media (forced-colors: active) {
  +     .thing:not(:focus-visible) { outline-style: none; }
  + }
  ```

  Forced colours paint a transparent outline in the system's colour, so the last rule takes it
  away at rest. The `focus-ring` class does all of this by itself, on an element with no
  `transition` of its own.

### Buttons and capsules

- **A Button no longer writes `--glass-btn-press-t`**, and the property is no longer
  registered. To react to a press, read the Button's `:active` state, and list what your
  `:active` rule changes in that element's `transition`, so the press eases in. The property
  also ran while Enter was held; a browser sets `:active` for a pointer and the space bar and
  not for Enter, so a press by that key no longer reaches your rule:

  ```css
  @property --press { syntax: "<number>"; inherits: false; initial-value: 0; }
  .mine > * { transition: --press var(--duration-fast) var(--ease-standard); }
  .mine:active > * { --press: 1; }
  ```

- **`.glass-capsule-hover` is removed.** No part outside the dock wears it, and it paints
  nothing. Delete it from your own class lists.

### Motion

- **`--ease-cartoon-punch` is removed.** Read `--spring-present`, which lands without passing
  its mark.

  ```diff
  - transition: translate var(--duration-fast) var(--ease-cartoon-punch);
  + transition: translate var(--duration-fast) var(--spring-present);
  ```

- **`useLiquidReveal` is removed from `@mkbabb/glass-ui/motion`**, with its types
  `UseLiquidRevealOptions`, `UseLiquidRevealReturn` and `LiquidRevealPreset`. The same motion is
  one call to `useElementMorph`:

  ```diff
  - import { useLiquidReveal } from "@mkbabb/glass-ui/motion";
  + import { useElementMorph } from "@mkbabb/glass-ui/motion";
  - const { reveal } = useLiquidReveal(surface, { trigger, preset: "bloom" });
  + const { play: reveal } = useElementMorph(surface, {
  +     source: trigger,
  +     destination: "self",
  +     preset: "bloom",
  +     channels: { opacity: true, blur: 4 },
  + });
  ```

  Its `blur` is `channels.blur`, `respectReducedMotion` is the same option, and `conceal()` is
  the returned `cancel()` followed by `clear(element)`.

- **`DISSOLVE_DIALECTS`, `dissolveDialect` and the types `DissolveDialect` and
  `DissolveDialectRow` are removed** from `@mkbabb/glass-ui/motion-core`. They described
  dismissals the library does not build. The one it builds is the `.glass-vaporize` class, and
  `VAPORIZE_CONSTANTS` stays.

- **The constellation's warp takes a spring.** `WARP_RESPONSE` and `WARP_ZETA` are removed from
  `@mkbabb/glass-ui/constellation`, with `--constellation-warp-response` and
  `--constellation-warp-zeta`. `ConstellationWarpConfig` is `{ spring }`, a spring preset's
  name, where it was `{ response, zeta }`. The default is `world`: still no overshoot, and a
  warp lands in about 0.45 s where it took 0.51.

### Fields and editors

- **`Slider`'s `loupe` is removed.** Delete the prop. A held slider shows its expanded view, and
  nothing is teleported to the body. A test that waited for `.glass-loupe` or for a held
  slider's `.glass-focus-veil` finds neither.

- **`EasingCurve`'s `travel` is removed.** The marker sits on the drawn stroke at `progress`,
  0 to 1, and there is none while `progress` is absent or `null`. A plot that passed `progress`
  alone drew no marker and now draws one.
  The height is read from the path, which must be written in absolute `M`, `L`, `H`, `V` and
  `C`; a stroke with any other command draws as before, with no marker. Glass's own curves use
  only these.

- **`--configurator-stage-min` is removed.** In one column the stage gives way: the controls
  keep three control rows, or 40% of a short Configurator, and scroll within that. Delete the
  token. To hold a stage taller, give the stage's own content a `min-block-size`.

### FourierField's maths

- **`@mkbabb/glass-ui/fourier-math` is removed, and `@mkbabb/glass-ui/fourier-field` no longer
  exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`.** They are
  `@mkbabb/fourier`'s; add `"@mkbabb/fourier": "^0.2.0"` to your own dependencies and call it.
  Glass's terms ran in frequency order (0, +1, −1, +2, −2, …), and the package's default is
  amplitude order, so ask `chainAt` for frequency order to get the same truncated sums:

  | Removed | From `@mkbabb/fourier` |
  |---|---|
  | `dftFromPoints(points)` | `spectrumOf(flat, Math.floor(points.length / 2))`, the points as one flat `Float64Array` (`x0, y0, x1, y1, …`). For an even count its last slot, −N/2, holds zero |
  | `partialSumAt(components, t, k)` | the last pair of `chainAt(spectrum, t, k, { order: "frequency" })` |
  | `positionsAt(components, t, k)` | `chainAt(spectrum, t, k, { order: "frequency" })`, the same points as one flat `Float64Array` |
  | `type BasisComponent` | `import type { BasisComponent } from "@mkbabb/fourier"` |

  `toComponents` sorts by amplitude and `fromComponents` forgets the order, so neither stands in
  for a frequency-ordered list. A list kept in some other order is summed by your own loop.

  The figures stay on `./fourier-field`: `makeEllipticSpectrum`, `makeHarmonicFigure`,
  `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`, and now `HarmonicTerm`, the type `makeHarmonicFigure`
  takes. The one-line helper `comp`, which only the removed entry exported, is the object
  `{ index, coefficient: [re, im], amplitude: Math.hypot(re, im), phase: Math.atan2(im, re) }`.
