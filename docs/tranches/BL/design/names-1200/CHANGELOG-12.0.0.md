## 12.0.0 (removed names)

### Changed

- **A focus ring is an outline everywhere.** The library's last two shadow rings, the demo's
  title and its skip link, now draw as every part has since the last minor: 2 px of the ring's
  colour, 2 px clear of the edge.
- **A Button's press writes no custom property.** It draws the scale and the `:active` tone it
  drew before.
- **The Configurator's stage gives way to its controls.** In one column the controls keep three
  control rows, or 40% of a short Configurator, and scroll in it. The stage takes the rest. In a
  short Configurator the stage used to hold 288 px and push the controls out of it.
- **`EasingCurve`'s marker sits on its stroke.** It is drawn at `progress`, read off the path the
  plot was given, so it cannot leave the line, for a path in absolute `M`, `L`, `H`, `V` and `C`. `progress` is `null` by default: no marker.
- **The constellation's warp rides a named spring**, `world`, in place of two numbers. It lands in
  about 0.45 s where it took 0.51, and still does not overshoot.
- **`HarmonicTerm`**, the type `makeHarmonicFigure` takes, is exported from `./fourier-field`.

### Removed

- **`HandMark`** and `./handmark`, with its pen and the `--hm-ink` and `--hm-band` tokens.
  `TextMark` draws the underline and the highlight.
- **`MetricStack` and `MetricRow`**, from `./metric`. A stack of readings is its page's own grid.
- **`./fourier-math`**, and `dftFromPoints`, `partialSumAt`, `positionsAt` and `BasisComponent`
  from `./fourier-field`. `@mkbabb/fourier` has each.
- **`useLiquidReveal`** and its types, from `./motion`. `useElementMorph` plays the same motion.
- **`Slider`'s `loupe`** and **`EasingCurve`'s `travel`**.
- **`--focus-ring-shadow`, `--shadow-focus-ring`** and the `shadow-focus-ring` utility.
- **`--glass-btn-press-t`** and **`.glass-capsule-hover`**.
- **`--ease-cartoon-punch`**. `--spring-present` takes its place.
- **`--configurator-stage-min`**.
- **`WARP_RESPONSE`, `WARP_ZETA`**, `--constellation-warp-response` and
  `--constellation-warp-zeta`.
- **`DISSOLVE_DIALECTS`, `dissolveDialect`** and their types, from `./motion-core`.
