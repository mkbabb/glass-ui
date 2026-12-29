## 12.0.0

### Glass and colour

Every glass surface is your `--card` at one alpha a rung, the same number in light and dark.
There is no veil ink and no base under it.

| Token | 11.5 | 12.0.0 |
|---|---|---|
| `--glass-bound` | `0.892` in light, `0.77` in dark | `0.892` in both |
| `--glass-veil-step` | `0.04` | the same |
| wash, quiet, resting | `0.892`, `0.932`, `0.972` in light; `0.10`, `0.14`, `0.18` in dark | the bound, one step over it, two steps over it, in both |
| floating, chassis, dock, crown | the bound in light, `0.10` to `0.22` in dark (menus and popovers at `0.77`) | the bound |
| overlay, sheet | one step over the bound in light, `0.26` in dark | one step over it |
| dialog | `1` in light, `0.22` in dark | `1` |

- **`--glass-veil-ink` is removed.** A plate's colour is `--card`. Where you set the ink on the root
  to your card, delete the line. Where you set it on one surface, set that surface's `--card`:

  ```diff
  - .rail .dock-plate { --glass-veil-ink: var(--rail-paper); }
  + .rail .dock-plate { --card: var(--rail-paper); }
  ```

  Set it on the plate itself. On an ancestor it reaches every Card inside as well.

- **`--glass-veil-base` is removed.** Delete it to take the rungs above. A page that wants the thin
  plates it had sets the three content rungs, and its menus and popovers stay readable:

  ```diff
  - --glass-veil-base: 0.18;
  + --glass-veil-wash: 0.1;
  + --glass-veil-quiet: 0.14;
  + --glass-veil-resting: 0.18;
  ```

  Glass's own words are certified at the bound and over it. On a thinner plate, check yours. For
  solid plates, `--glass-veil-base: 1` becomes `--glass-bound: 1`.

- **A calculation over the base** reads the bound: a rung is `var(--glass-bound)` plus whole
  `var(--glass-veil-step)`s, up to 1.

- **`--input-on-glass` is removed.** A field's fill is `--glass-well`, the card a tone deeper at the
  quiet rung's alpha. Rename the line, set or read. Its `--control-surface-bg` fallback is
  `var(--control-surface-bg, var(--glass-well))`.

- **`--control-surface-blur` is removed.** A field, a trigger and a toggle draw no blur, so a line
  that set it to `none` goes.

- **The blur is lower.** To keep 11.5's, set these on an unlayered `:root`:

  | Token | 11.5 | 12.0.0 |
  |---|---|---|
  | `--glass-blur-wash-radius` | `10px` | `4px` |
  | `--glass-blur-quiet-radius` | `14px` | `6px` |
  | `--glass-blur-resting-radius` | `16px` | `8px` |
  | `--glass-blur-floating` | `blur(20px) saturate(1.5)` | `none` |
  | `--glass-blur-overlay` | `blur(22px) saturate(1.5)` | `none` |
  | `--glass-saturate` | `1.5` | `1` |
  | `--glass-saturate-grasp`, a held plate | `1.75` | `1.1` |
  | `--glass-blur-deep-boost`, `--glass-saturate-deep` | `5px`, `1.8` | `3px`, `1.1` |
  | `--top-layer-backdrop-blur` | `7px` | `var(--glass-blur-quiet-radius)`, `6px` |

  A floating plate has no radius to scale, so give it a whole filter, `--glass-blur-floating:
  blur(20px)`. A site that set these lower values itself can delete them. `.glass-deep` blurs by 5,
  7, 9, 10 and 11px from wash to overlay, where it was 12, 16, 18, 24 and 27, and a held plate opens
  to 1.25 times its radius, where it was 1.625.

- **`--glass-blur-wash`, `-quiet` and `-resting` resolve on the surface.** `--glass-level` set on one
  Card now thins that Card's blur with its plate. To replace a whole filter, set it on the surface
  (`.panel .glass-quiet { --glass-blur-quiet: none; }`); set on an ancestor it no longer reaches one.
  Reading the token in a rule of your own is unchanged.

- **A glass surface inside another draws no blur**, nor does one inside `.fading-scroll` or a solid
  surface. In Chromium a filter inside a plate that blurs, or inside a mask, sees only that plate, so
  it cost a pass and showed nothing. A floating or an overlay plate has no blur now, so a filter in
  one would see the page, though only the tenth of it or less that shows through; it is off there as
  well, so a part looks the same in every plate. We could not draw either in Safari, so look at a
  nested plate there once. A piece that has to blur the page is mounted beside the plate, not in it.

- **`--glass-focus-veil-blur` is removed.** The veil behind a modal Dialog dims and does not blur:
  `--glass-focus-veil-filter`, `none` in light and `contrast(1.03) brightness(0.8)` in dark. For the
  blur, set `--glass-focus-veil-filter: blur(20px);`.

- **`--glass-well-tone`, `--glass-backdrop` and `--aurora-ceiling-a11y` are removed**, with nothing to
  put in their place. Under reduced transparency an Aurora now paints `--background` and no field.

- **The quieter inks on glass.**

  | Token, in dark | 11.5 | 12.0.0 |
  |---|---|---|
  | `--on-glass-muted-strong` | `hsl(36 13% 81%)` | `oklch(0.835 0.0117 78.27)` |
  | `--ink-seam`, `--ink-edge`, `--ink-perimeter` | as in light | `0.09`, `0.18`, `0.6` |
  | `--destructive` | `oklch(0.702 0.184 27.5)` | `oklch(0.708 0.184 27.5)` |

  Under `prefers-contrast: more` the two muted inks are the foreground at 84% and 92%. In dark, the
  words you paint with `--primary`, `--destructive` or `--info` inside a wash, a quiet, a floating or
  an overlay plate, a Sheet included, are lifted to 4.5:1 in their own hue. A resting plate and a
  solid one leave them as your theme has them. `--success` and `--warning` read 4.5:1 without a lift.
  On a highlighted, held or current-page row of a menu, a Select's list or a Command, those three and
  `--warning` are lifted further, whatever the list stands on, a Card, a Dialog and
  `data-surface="opaque"` included. A colour of your own set on the word is left alone.

- **A fill made of `--primary`, `--destructive` or `--info` is lifted with the word**, to lightness 0.8,
  inside those same dark plates. Its words have to be the matching token, `--primary-foreground`,
  `--destructive-foreground` or `--info-foreground`, which goes dark with it. White on such a fill reads
  1.9 to 2:1 there. On 11.5 it read 2.45 to 2.87:1, already under 4.5:1:

  ```diff
  - .badge { background: var(--primary); color: white; }
  + .badge { background: var(--primary); color: var(--primary-foreground); }
  ```

- **A menu row held under Reduce Motion** paints every coloured word on it in the row's own ink. On 11.5
  only the quieter ink and the red did.

- **A primary destructive Button takes more red in dark**, 29% of a red a fifth darker and stronger,
  where it took 18% of `--destructive`. So it stands off the page, a Card and a resting plate
  further than the secondary one does, over your theme's own page. Over another page, such as a
  white one, the words and the red edge hold, and that order isn't promised, for the neutral pair
  either.

- **A field in error draws its placeholder in `--on-glass-muted-strong`.** A `::placeholder` colour of
  your own, unlayered or a utility, still wins.

- **An Alert's and a Toast's `--tone`** is the tone's colour, darkened in light and lifted in dark so
  that a glyph in it reads 3:1 or more. For the plain colour, read `--success` and its kin. In light
  those are for glyphs and rules: as words they read about 3.3:1 on the solid card, as before.

- **A field's edge follows `--ink-perimeter` from the root.** Glass set it again, at `0.55`, on every
  field and capsule Button. If you lower it on the root, those edges now go down with it.

- **Selected text has glass's colours**, `::selection` in the base layer: `--foreground` on a 20%
  tint of itself, over the whole page. A `::selection` rule of your own outside a layer still wins.

- **The `material` list in `semanticTokens`** (`@mkbabb/glass-ui/tokens`) loses `--glass-veil-ink` and
  `--glass-veil-base`, and gains `--glass-veil-tier`, which a surface declares and the root does not.
  A check that looks every name up on the root has to leave that one out.

- **`--vap-rest-blur`, `--vap-rest-saturate`, `--vap-blur` and `--vap-saturate` are removed**, with the
  `glass-vaporize-saturate` keyframes. A `.glass-vaporize` surface that leaves clears the filter it
  had at rest, and one that had none draws none.

- **`--shadow-card` has a value of its own**, `0 4px 20px` of `--shadow-color` at 12%, the same shadow
  as before. It no longer follows `--shadow-lg` or `--glass-shadow-resting`: a line that moved your
  Cards through either sets `--shadow-card`.

- **`--shadow-modal` is one soft layer in both themes**, `0 24px 64px` of `--shadow-color` at 22%. The
  offset cartoon stamp in front of it is gone. To keep it, set
  `--shadow-modal: -4px 4px 0 0 var(--cartoon-ink-lead), 0 24px 64px color-mix(in srgb, var(--foreground) 12%, transparent);`
  (18% in dark).
