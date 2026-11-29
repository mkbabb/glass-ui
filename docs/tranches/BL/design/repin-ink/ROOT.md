# The firm plate's muted ink, reduced-motion fades, the tooltip, and daraksha's budget

Base: the tag `v11.1.1`, as a `git archive` (no `docs/`) in a plain directory made its own git root, with `node_modules` linked to the main checkout. Cure: `cure.patch`, 9 files, +152 −26, one of them new (`src/components/_shared/disclosure/DisclosureChevron.vue`).

This is round 2. Round 1's patch, ROOT, SITES and harness are kept in `record/r1/`, and round 2's readings are in `record/r2/`. Every build, unit file, probe and server ran through the guard, and every WebKit run went through `--exclusive webkit`. Each probe serves its dist in-process and closes the server, the contexts and the browser in `finally`.

## Round 2: the critic's block, and how each item was cured

**B1. The dock's menu on the firm plate.** Round 1 measured only the Select. The menu at 390 wears the same plate, and two of its inks read under 4.5:1 on round 1's cure: the label in dark (4.35 over a white page) and the shortcut in both schemes (2.93 to 4.42).

- **The shortcut takes the muted ink at full opacity** (`overlay-plate.css`). Before, it was the row's ink at `opacity: 0.6`, which no plate can reseat. Now `.menu__shortcut` is `color: var(--muted-foreground)` with no opacity, like the label.
- **The witness reads every line on the plate.** `harness/probe-plate.mjs` reads three things, each over nine pages, in light and dark:
  - the Select's descriptions;
  - the menu's label;
  - the menu's four shortcuts, and the first row again once it is highlighted (ArrowDown), the darkest ground the menu takes.
- **The dark arm is set against the brighter ground.** The base readings show that the two firm surfaces take different grounds:
  - in light, the menu's plate composites darker than the Select's (the Select carries the warm floor layer);
  - in dark over a white page, it composites brighter.
  With the plate at 0.35, a muted ink that clears 4.5:1 with margin on both had to come within 1.25:1 of the row's ink in light (a 60 % step toward the foreground) and 1.09:1 in dark (55 %). That is no longer a muted line (`tools/score-ink.py` over `record/r2/ink/base-*.jsonl`).
- **So the plate also firms, from 0.35 to 0.25, in both schemes.** At 0.25, the page moves the ground about 30 % less: in light, a black page and a white page differ by 50 levels behind the menu's rows, against 70 at 0.35. The arms then sit as follows:
  - **dark:** the strong on-glass rung as it stands (`var(--on-glass-muted-strong)`). Its lowest reading is the menu over a white page: 5.13 in Chromium, 5.20 in WebKit.
  - **light:** one plain value, `hsl(28 25% 22%)`, the strong rung (`hsl(28 28% 28%)`) darkened to 22 % lightness. Its lowest reading is the shortcut on the highlighted row over a black page: 5.01 in Chromium, 5.02 in WebKit.
  Both arms keep about the same margin over 4.5. The light ink is further from the foreground than round 1's mix (1.53:1 against 1.39:1).
- **Round 1's claim that firming does not lift dark was wrong.** Its level trials were scoped to `:root:not(.dark)`, so its dark column never moved. Set on the plate in both schemes, the level moves dark as much as light (`record/r2/ink/trial-level-0.25-chromium.jsonl`, `trial-level-0.15-chromium.jsonl`):

  | Dark, white page | Select description | Menu label |
  |---|---|---|
  | level 0.35, v11.1.1's muted rung | 3.47 | 3.28 |
  | level 0.25 | 4.12 | 4.07 |
  | level 0.15 | 5.09 | 5.21 |

- **The comment in `surface-axis.css`** now says that every line on the plate holds 4.5:1, the muted ones included, and why the level is 0.25. The readings below hold it in both engines.

**Should fix, as the critic numbered them:**

1. **Specular's shared hunk** (`DockTrigger.vue`, the imports) is named under Patch compatibility, with its resolution.
2. **release/11.1.2's head.** At `5269259a0` the patch applies everywhere except shared hunk 1 (overflow has landed there). This was checked in a scratch index (`git read-tree` and `git apply --cached --check`), with no branch or working file touched. The critic's film of the merged layer stands, and I did not re-film it.
3. **The tw-animate state arms** are now keyed on the active state: `[data-state$="open"][class*="open]:animate-in"]` and `[data-state="closed"][class*="closed]:animate-out"]`. A spinner carrying `animate-spin` and an inactive `data-[state=open]:animate-in` holds still under reduced motion on the cure, as on v11.1.1. The reka-style pair keeps its fade.
4. **No mix of two host-settable tokens.** The firm plate's muted ink is no longer a `color-mix()`. Light is a plain `hsl()`, and dark reads one token, the strong on-glass rung, as ladder.css's chip and tone plates do. The colour-mix endpoint gate passes 3 of 3 beside the colormix patch.
5. **S8 in SITES.** fourier's note says what ContourSettings' Advanced chevron and CoefficientsSpectrum's glyph swap see on 11.1.2: no change. It names the site's own pair as the way for now. See also Open, below.
6. **SITES corrections:**
   - the lowest firm-plate reading is stated as the lowest;
   - the floating-pair skip is named on colour's c62g branch, not master;
   - daraksha's 11.1.1 figures are given beside glass's own build of the tag, with the difference explained.
7. **The jump under the Configurator layer** is named in the readings: under reduced motion, the line under the layer moves 455 px in one frame on open and on close, on both builds.
8. **The chevron's hook is glass's own.** `DisclosureChevron` carries `data-slot="disclosure-chevron"` and no class. The reduced-motion rules key on the slot, so keyframes' own `.disclosure-chevron` idiom no longer meets glass's `rotate: none`.
9. **The turned face is hidden by its own `opacity="0"` attribute**, which holds without any stylesheet. The reduced rule still overrides it, since any author rule beats a presentation attribute. The `components` rule round 1 added to `btn.css` is gone, and `btn.css` is no longer in the patch. That also removes round 1's shared hunk with dock-frames.
10. **The long comment line** in `surface-axis.css` is gone with the rewrite. Each new hunk is prettier-clean at the repo's settings (prettier 3.8.3, read from value.js's install; glass has none). In `ConfiguratorLayer.vue`, prettier re-indents the same block on v11.1.1 and on the cure.

## What changed (the whole patch against v11.1.1)

**1. The firm plate** (`src/styles/glass/surface-axis.css`, `src/styles/glass/overlay-plate.css`):

```css
[data-plate="firm"] {
    --glass-veil-tier: var(--glass-veil-overlay);
    --glass-level: 0.25;               /* was 0.35 */
    backdrop-filter: var(--glass-blur-overlay);
}
:where([data-plate="firm"]) {
    --muted-foreground: hsl(28 25% 22%);
    --muted-foreground-strong: var(--muted-foreground);
}
:where(.dark [data-plate="firm"]) {
    --muted-foreground: var(--on-glass-muted-strong);
}
.menu__shortcut { color: var(--muted-foreground); /* opacity: 0.6 removed */ }
```

- The plate keeps its glass: still the overlay rung's veil and blur, tinted by what is behind it. Over a blue page in light the menu's ground reads (192, 186, 228).
- The a11y brackets are unchanged: more contrast takes the plate to 0.1, and reduced transparency or forced colours to the solid card.
- `:where()` keeps the seat at zero specificity, so the bright-backdrop lift and the `contrast-color()` flip in `ladder.css` still win where they engage.
- The plate's only writers are the narrow Select's sheet (`SelectContent`) and a dock's menu (`DropdownMenuContent`). No test pins the level.

**2. Reduced motion: nothing cuts, nothing travels** (`src/styles/utilities/a11y-overrides.css`, `disclosure.css`, the four chevron sites, `ConfiguratorLayer.vue`):

- **tw-animate.** In the `reduced-motion` layer, `.animate-in`, `.animate-out`, `.sheet-animate` and the two state-keyed arms keep their animation on `min(its own clock, 150ms)`. Every `--tw-enter-*` and `--tw-exit-*` translate, scale and rotate is set to rest. What is left is the fade (and a blur, which does not travel). The rule is a normal declaration that beats the fallback by specificity, so the `!important` carves in `components` still win over it.
- **The chevrons.** The Accordion trigger, the Select trigger, the dock's select trigger and the Configurator layer draw `DisclosureChevron` instead of lucide's `ChevronDown`. It is one `<svg>` with two paths: the rest face, and the same path turned 180°, which carries `opacity="0"`. The svg has `data-turned` while its control is open:
  - the Accordion reads reka's item context;
  - the two Select triggers read `injectSelectRootContext(null)`;
  - the Configurator reads its own `open`.

  With motion, the glyph turns on `transition-disclosure` as before, and the turned face stays at 0. Under reduced motion, the glyph's `rotate` is `none` and the faces cross-fade on `--duration-control` (120 ms) with `--ease-standard`. The old reduced `.disclosure-icon { transition-duration: 0.01ms }` is gone.
- **The Configurator layer.** `motion-reduce:transition-none` is gone from the region, and its scoped reduced rule does two things:
  - opening, the row takes its new height in one frame and the body fades in at that height;
  - closing, the body fades where it stands, and the row gives up its height after a `--duration-control` delay.

  The body's clock is `!important`, because the reduced-motion layer zeroes every normal clock. The row's change is a zero-length transition held by a delay, which that layer leaves alone.

**3. The tooltip: no change.** At v11.1.1, `reveal.css` already keys the open rule and its `@starting-style` on `[data-state$="open"]`, which covers `delayed-open` and `instant-open`. Both builds paint the first frame at 0.

**4. daraksha's budget: the cure moves no rendered byte of its JS,** and nothing in the eager graph sheds without new API (below).

## Readings

### Every ink on the firm plate at 390, off painted pixels

The method is colour's plate-ink method. Each line's ink is its computed colour, through its own alpha and its opacity up to the row. Its ground is the median of its row's pixels with every text in the row made transparent, read off an element screenshot. The highlighted row is included in both cells.

The pages:

- dark = oklch(0.25 0.1 260) and light = oklch(0.92 0.06 95), colour's two pages;
- spec = oklch(35% 0.12 250), the space-sheet spec's light colour;
- spec-dark = oklch(90% 0.1 95), the spec's dark colour;
- black, white, `#00f`, `#ff0`;
- glass's default page.

Records: `record/r2/ink/{base,cure}-{chromium,webkit}.jsonl`, with each row's ink and ground, tabulated in `record/r2/ink/table.txt`. Base for WebKit is v11.1.1 with the colormix patch underneath: WebKit 26.5 aborts the page on v11.1.1 without it, as round 1 recorded.

Each cell gives the lowest Select description, menu label and menu shortcut:

| Scheme, page | v11.1.1 Chromium | v11.1.1 WebKit | Cure Chromium | Cure WebKit |
|---|---|---|---|---|
| light, dark | **2.61 / 2.84 / 3.07** | **2.58 / 2.83 / 3.07** | 5.46 / 6.30 / 5.27 | 5.45 / 6.30 / 5.29 |
| light, light | **4.15** / 5.05 / **3.93** | **4.12** / 5.06 / **3.93** | 7.51 / 9.28 / 7.68 | 7.51 / 9.30 / 7.70 |
| light, spec | **2.79 / 3.09 / 3.16** | **2.73 / 3.05 / 3.16** | 5.71 / 6.63 / 5.52 | 5.69 / 6.62 / 5.54 |
| light, spec-dark | **4.08** / 4.97 / **3.86** | **4.05** / 4.97 / **3.86** | 7.44 / 9.18 / 7.60 | 7.43 / 9.21 / 7.61 |
| light, black | **2.44 / 2.60 / 2.92** | **2.42 / 2.60 / 2.92** | 5.23 / 5.93 / 5.01 | 5.23 / 5.94 / 5.02 |
| light, white | **4.37** / 5.40 / **4.00** | **4.34** / 5.40 / **4.00** | 7.81 / 9.72 / 8.06 | 7.81 / 9.74 / 8.08 |
| light, `#00f` | **2.56 / 2.79 / 3.03** | **2.54 / 2.79 / 3.03** | 5.39 / 6.19 / 5.21 | 5.39 / 6.20 / 5.23 |
| light, `#ff0` | **4.24** / 5.21 / **3.95** | **4.21** / 5.21 / **3.95** | 7.64 / 9.46 / 7.85 | 7.64 / 9.48 / 7.87 |
| light, default | **4.26** / 5.24 / **3.94** | **4.22** / 5.23 / **3.94** | 7.68 / 9.50 / 7.91 | 7.68 / 9.51 / 7.93 |
| dark, dark | 7.41 / 7.93 / 5.38 | 7.40 / 7.95 / 5.38 | 8.94 / 9.61 / 9.73 | 9.08 / 9.84 / 9.84 |
| dark, light | **3.79 / 3.65 / 3.17** | **3.74 / 3.64 / 3.16** | 5.53 / 5.54 / 5.55 | 5.60 / 5.63 / 5.63 |
| dark, spec | 6.86 / 7.25 / 5.13 | 6.85 / 7.37 / 5.13 | 8.46 / 9.09 / 9.13 | 8.69 / 9.23 / 9.23 |
| dark, spec-dark | **3.86 / 3.74 / 3.22** | **3.80 / 3.74 / 3.22** | 5.61 / 5.62 / 5.62 | 5.69 / 5.70 / 5.70 |
| dark, black | 7.89 / 8.67 / 5.65 | 7.80 / 8.64 / 5.65 | 9.34 / 10.29 / 10.29 | 9.57 / 10.40 / 10.40 |
| dark, white | **3.47 / 3.28 / 2.95** | **3.42 / 3.27 / 2.94** | 5.20 / 5.13 / 5.13 | 5.27 / 5.20 / 5.20 |
| dark, `#00f` | 7.39 / 7.85 / 5.25 | 7.37 / 7.83 / 5.25 | 8.99 / 9.71 / 9.71 | 9.19 / 9.80 / 9.80 |
| dark, `#ff0` | **3.58 / 3.42 / 3.01** | **3.53 / 3.40 / 3.00** | 5.33 / 5.29 / 5.29 | 5.41 / 5.37 / 5.37 |
| dark, default | 7.18 / 7.72 / 5.31 | 7.18 / 7.71 / 5.29 | 8.69 / 9.47 / 9.47 | 8.92 / 9.59 / 9.59 |

- **The lowest muted line anywhere on the plate:**
  - light: 2.44 (Chromium) and 2.42 (WebKit) on v11.1.1; 5.01 and 5.02 on the cure;
  - dark: 2.95 and 2.94 on v11.1.1; 5.13 and 5.20 on the cure.
- **Row names rise with the firmer plate.** The lowest name on either cell is 5.10 on v11.1.1 (Chromium, dark over white) and 6.33 on the cure.
- **`prefers-contrast: more`** (black and white pages):
  - v11.1.1 reads 4.16 in light and 4.40 in dark (Chromium; the shortcut);
  - the cure reads 8.34 and 6.97 in Chromium, 8.33 and 7.07 in WebKit.

**Colour's space-sheet case, in the spec's own model.** The spec composites each line's ancestors' background colours over oklch(L 0 0), L being the page's ambient (0.35 for the light colour, 0.90 for the dark), and reads the ink through its alpha and opacity chain against that. Each cell gives the lowest caption, then how many of the 12 lines read under 4.5:1:

| Case | v11.1.1 Chromium | v11.1.1 WebKit | Cure Chromium | Cure WebKit |
|---|---|---|---|---|
| light, oklch(35% 0.12 250) (the spec's light case) | **2.65, 6 under** | **2.68, 6 under** | 5.63, none | 5.67, none |
| light, spec-dark page | **4.13, 1 under** | **4.17, 1 under** | 7.61, none | 7.64, none |
| dark, spec page | 7.17, none | 7.15, none | 8.94, none | 9.05, none |
| dark, oklch(90% 0.1 95) (the spec's dark case) | **3.75, 6 under** | **3.73, 6 under** | 5.65, none | 5.73, none |

**The wide menu (1024, the overlay plate, not firm).** The shortcut change reaches every menu, so the witness also read the menu at 1024 over four pages. Each cell gives the label, shortcut and names in Chromium; WebKit reads within 0.25 of it:

| Scheme, page | v11.1.1 | Cure |
|---|---|---|
| light, white | 4.62 / **3.78** / 10.28 | 4.62 / **3.86** / 10.28 |
| light, light | **3.74 / 3.44** / 8.37 | **3.74 / 3.15** / 8.37 |
| dark, dark | 8.63 / 5.63 / 13.78 | 8.63 / 8.86 / 13.78 |
| dark, black | 10.65 / 6.08 / 16.38 | 10.65 / 10.53 / 16.38 |

The shortcut now reads what the plate's label reads:

- In dark it rises by 3 to 4.5 points.
- Over white in light it rises a little.
- Over colour's light page in light, the overlay plate's muted ink is under 4.5:1 on v11.1.1 already (the label at 3.74). The highlighted row's shortcut follows it there, from 3.44 to 3.15.

That is the overlay plate's muted ink, outside this patch (see Open). Over a page of the other scheme (light over a dark page, dark over a light one), the wide plate's row names read 1.08 to 1.63 on both builds. The overlay plate at full level shows the page almost unchanged, and that is outside this patch too.

### Motion: per-frame readings, sampled in the page on every animation frame

Records: `record/r2/motion/{base,cure}-{chromium,webkit}.jsonl`, summarised by `harness/analyze-motion.py` into `record/r2/motion/{chromium,webkit}-summary.txt`. Each cell ran light and dark, reduced and normal motion, at 1280×800. A cut is the whole change landing in one frame.

The anim cell has six boxes:

- keyframes' timeline host classes (`animate-in fade-in slide-in-from-right-2 duration-fast`);
- a slide, a zoom and a spin;
- a reka-style pair, `data-[state=open]:animate-in … slide-in-from-top-2`, with `data-state` toggled;
- a spinner, `animate-spin data-[state=open]:animate-in`, with `data-state="idle"`, mounted on the press.

| Under reduced motion | v11.1.1, both engines | Cure, Chromium | Cure, WebKit |
|---|---|---|---|
| tw-animate host, slide, zoom, spin, state pair: show, hide | opacity 0→1 and 1→0 in **one frame**; boxes jump 6.4 to 24 px | fade 142–150 ms in 17–18 frames; transform at rest; 0 px | fade 148–154 ms in 9 frames; transform at rest; 0 px |
| the spinner with an inactive state variant | held still (1 angle) | held still (1 angle) | held still (1 angle) |
| dock trigger, Accordion and Select chevrons | rotate 0→180° in **one frame** | rotate held; faces cross-fade 116–127 ms in 14–15 frames | rotate held; faces cross-fade 114–146 ms in 7–9 frames |
| Configurator layer | chevron cut; row height 0↔455 px in **one frame** with the body at opacity 1 throughout | chevron faces 109–119 ms; opening, the row takes 455 px at 36 ms and the body fades 0→1 over 109–119 ms; closing, the body reaches 0 at 128–134 ms and the row drops at 146–151 ms with the body at 0 | chevron faces 114–137 ms; opening, the row takes 455 px on the first frame after the press (61–111 ms) and the body fades 0→1 over 114–137 ms; closing, the body reaches 0 at 154–206 ms and the row drops at 186–222 ms with the body at 0 |
| the line under the layer | moves 455 px in one frame, on open and close | the same: 455 px in one frame, on open and close | the same |

The line under the layer is the brief's model: the row takes its new height at once. Whether size tweens under reduced motion should ease instead is S2, the owner's open P6 question, and this patch does not answer it.

With normal motion both builds read alike:

- the tw-animate boxes slide, zoom and spin (keyframes' host over 200–206 ms with 23 transform frames in Chromium), and the spinner turns;
- the chevrons turn 0→180° over 124–209 ms, and on the cure the turned face stays at 0 through every turn (all 16 turns in WebKit, and every one in Chromium);
- the Configurator row grows over 210–234 ms.

### The tooltip's first frames

From the same records, in both schemes and both motion settings, on both builds:

- **hover** opens as `delayed-open`, the dock seat's hover the same, and **focus** opens as `instant-open`;
- each paints its first frame at opacity 0 and reaches 1 over 193–208 ms in 24–25 frames (Chromium), moving 0 px;
- leaving takes about 113 ms.

WebKit reads the same on both builds: the first frame at 0 on hover, focus and the dock seat, then 0→1 over 201–217 ms in 12–13 frames, 0 px. WebKit's focus cell opened here, where the critic's did not. The witness does not read RED on v11.1.1, so nothing was built for this item.

### daraksha (origin/master c2d0bb8), gzip -9 as `scripts/check-budget.mjs` reads it

Built with `vite-ssg build` through the guard, with glass seated as a real copy of each built package (`harness/daraksha-budget.sh`). daraksha's other dependencies are links. Both columns were built in this round from the same tree. Records are in `record/r2/budget/`.

| Set | Cap | 11.1.1 (daraksha's own reading, npm tarball) | 11.1.1 (glass built from the tag) | Cure |
|---|---|---|---|---|
| Name (eager) | 128,000 | 123,881 | 123,892 | 123,897 |
| Portraits (eager) | 128,000 | 125,548 | 125,573 | 125,575 |
| Colour (eager) | 128,000 | 115,496 | 115,510 | 115,515 |
| Motion (eager) | 128,000 | 112,449 | 112,463 | 112,467 |
| **Scripture (eager)** | **129,024** | **129,753 (729 over)** | **129,768 (744 over)** | **129,773 (749 over)** |
| **Total JS** | **491,520** | **493,456 (1,936 over)** | **493,584 (2,064 over)** | **493,592 (2,072 over)** |
| `check-budget.mjs` | | 2 FAIL | 2 FAIL | 2 FAIL |

- **The difference between the two 11.1.1 columns** (15 B on Scripture, 128 B in total) comes from glass's build of the tag in a plain tree against the published tarball. Both stand on the same source.
- **The cure moves no rendered byte of daraksha's JS.** Every chunk's rendered module total is identical between the two builds (`record/r2/budget/entry-diff.txt`, and the select, film and veil chunks read the same). The gzip moves of 1 to 23 B per chunk are chunk-hash noise (`chunk-diff.txt`). daraksha imports no Select trigger, Accordion, Configurator or dock trigger, so `DisclosureChevron` is not in its graph.
- **What returned.** Nothing.
- **What remains.** 749 B on Scripture and 2,072 B in total, the same as 11.1.1.

**What sheds without API: nothing was left.** These were read from the cure's built dist (`tools/closure.mjs`) and the entry's attribution:

- **leave-finished** reaches daraksha's entry only through the tooltip (618 B gzip), and the tooltip emits it. The dock entry's closure (27 modules, 40,532 B gzip) and motion-core's (19 modules, 18,477 B) do not import it.
- **Dead code.** The dock's search (`useDockSearch` and its matcher) is exported but never called by `GlassDock`, and it is already tree-shaken out. None of the entry's 29 glass modules is search code. Everything else daraksha's entry pulls from the dock, tooltip and motion-core is live on the paths daraksha uses.

**Opt-in splits, named for the dock-redesign minor and not built** (they are API):

- **The run mark.** Measured in round 1 with a stubbed build: −681 B gzip on Scripture and −739 B in total. Alone, it leaves Scripture 64 B over and the total 1,349 B over.
- **Three dock features daraksha does not use.** Their bytes are not measured:
  - the gliding `aria-current` plate (daraksha marks its seats with `active`);
  - the collapsed dock made only of its persistent controls (daraksha always passes `#collapsed`);
  - the collapsed glyph with a reading.

### glass's stylesheet

The `./styles` entry with every relative `@import` inlined, 114 files (`tools/styles-bytes.mjs`, `record/r2/budget/styles.txt`), grows from 277,618 to 278,573 bytes: +955, or +220 gzip.

- **By file:**
  - `a11y-overrides.css` 868 → 1,605;
  - `surface-axis.css` 1,436 → 1,636;
  - `overlay-plate.css` 5,135 → 5,153.
- **keyframes' embed.** It loads the whole sheet against a bound of 400,000 bytes, and on 11.1.1 it was already 1,779 bytes over. This patch adds 955.
- **daraksha's budget** counts JS only.

### Tests

- **Typecheck.** `vue-tsc --noEmit` on `tsconfig.src.json` and on `tsconfig.test.json`, both on the cure: exit 0, no errors (`record/r2/logs/typecheck-cure-*.log`).
- **Unit files.** 24 unit files that read the changed sources ran one at a time with `--maxWorkers=2` (`record/r2/unit/cure.txt`). 23 pass: round 1's 18 files, plus the menu click-family graph, the two overlay-plate bound files, the orphan-partial and trap gates, and dialog-dismiss. `dissolve.test.ts` fails one case, as on base in round 1, because it reads a `docs/` file the archive leaves out.
- **The colour-mix endpoint gate.** `tests/styles/color-mix-endpoints.test.ts` passes 3 of 3 on the tree that carries the colormix patch and this one, with contrast-computed (99) and prm-no-resurrection (7) (`record/r2/unit/colormix-with-cure.txt`). The firm plate now writes no mix.

## Patch compatibility (`harness/apply-check.sh`, `record/r2/logs/apply-check.txt`)

Each check runs on a clean v11.1.1 tree: the patch alone, then beside each sibling 11.1.2 patch in both orders. A refused second patch is retried with `git apply -3`.

| Sibling | Sibling, then this | This, then sibling |
|---|---|---|
| colormix-crash | ok | ok |
| phone-scroll cure | ok | ok |
| phone-scroll scrim | ok | ok |
| overflow v12 | **shared hunk 1** | **shared hunk 1** |
| dock-frames (`cure-11.1.2.patch` as it stands) | ok | ok |
| carousel | ok | ok |
| atlas-rows | ok | ok |
| repin-leave | ok | ok |
| specular | **shared hunk 2** | **shared hunk 2** |

**Shared hunk 1: overflow v12, `ConfiguratorLayer.vue`, the region element.** This patch drops `motion-reduce:transition-none` from the class line, and overflow rewrites the `:style` line under it. `git apply -3` leaves one two-line conflict, which resolves to:

```html
            class="configurator-layer-region grid"
            :style="{ gridTemplateRows: open ? 'minmax(0, 1fr)' : 'minmax(0, 0fr)' }"
```

The reduced rule's zero-length row transition behind a delay needs the two row values to interpolate, and `minmax(0, 0fr)` and `minmax(0, 1fr)` do. The round-1 critic filmed the merged form in both engines: the body fades over 115 to 126 ms, and no frame shows a visible body jumping. On release/11.1.2's head, where overflow has landed, this is the only hunk that does not apply.

**Shared hunk 2: specular, `DockTrigger.vue`, the imports.** Specular deletes `import { vSpecular } from "../../composables/glass";` next to where this patch replaces lucide's import with `DisclosureChevron`'s. `git apply -3` leaves one conflict, which resolves by keeping `import DisclosureChevron from "../_shared/disclosure/DisclosureChevron.vue";` and dropping the `vSpecular` line. The patch's other two `DockTrigger.vue` hunks merge clean.

**Round 1's shared hunk with dock-frames is gone.** This patch no longer touches `btn.css`. Its comment's reduced-motion sentence still describes the `transition-disclosure` utility, which a consumer's own glyph can wear: under reduced motion, the layer zeroes its clock.

**Stacks:**

- **Six siblings together.** Phone-scroll's cure, colormix, overflow, dock-frames, carousel and atlas-rows now apply together, which they did not in round 1. This patch on top leaves only shared hunk 1, with the resolution above.
- **Clean:**
  - the same stack without overflow, then this patch;
  - colormix and repin-leave, then this patch.
- **Specular:** colormix, specular, carousel and atlas-rows, then this patch, leaves only shared hunk 2.
- **Sibling against sibling, which no change here can resolve:**
  - specular after phone-scroll's cure, dock-frames, carousel and atlas-rows: `slider/styles.css`;
  - repin-leave and atlas-rows: `SheetContent.vue`;
  - repin-leave and phone-scroll's cure: `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue` and `sheet/detents/use.ts`.

## Open, and not run

- **The overlay plate's muted ink (wide menus, 1024).** In light, over colour's light page, the label reads 3.74:1 on v11.1.1 and on the cure, and the highlighted row's shortcut now reads 3.15 with it (3.44 before). The overlay plate's on-glass muted rung is under 4.5:1 where the bright-backdrop darken engages. That is outside this lane's firm plate. With the shortcut now on the muted ink, one fix to that rung reaches both lines.
- **S8 on fourier.** ContourSettings' Advanced chevron turns by utilities (`transition-transform rotate-90`), and the reduced-motion layer zeroes it to a cut. A single glyph has no second face, so no layer rule can fade its turn. The fade needs the glyph to draw both faces, which is what `DisclosureChevron` does for glass's own chevrons. Exporting it is API, for a minor. On 11.1.2 the site's own pair, as in its S1 repair, is the way. CoefficientsSpectrum's glyph swap is the site's.
- **The reveal's reduced fade.** It runs on `--duration-fast` (200 ms). Under reduced motion the tooltip fades in over 194–208 ms here, and round 1 read menus, selects and popovers at 193–217 ms. That is not a cut and not travel, but it is over P6's 150 ms. It lives in `reveal.css`, which dock-frames' patch also edits, and this patch leaves it alone.
- **Not run:**
  - the full unit suite (the critic ran it on round 1's cure);
  - lint (glass's shared `node_modules` has no prettier or eslint run for this tree; each new hunk was checked with prettier 3.8.3 as above);
  - glass's Playwright suites;
  - the consumers' own suites, including colour's `space-sheet.spec.ts` and plate-ink tool on colour's build;
  - WebKit `prefers-contrast: more` on v11.1.1;
  - a new film of the overflow-merged layer (the critic's stands).
- **Trees.** `trees/` holds 12 trees, 295 MB in all, with sizes in `record/r2/logs/tree-sizes.txt`:
  - eight are this seat's: apply, base, base-wk, cure, cure-wk, daraksha, s1 and s2 (262 MB);
  - four are the round-1 critic's (95 MB).

  Every reading from them is taken. The permission check refused my deletion of daraksha, s1 and s2, so I wrote no line to the deletion log and did not retry, and did not attempt the other five. All twelve are left for the owner to remove.
