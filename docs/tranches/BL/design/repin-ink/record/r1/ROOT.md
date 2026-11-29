# The firm plate's muted ink, reduced-motion fades, the tooltip, and daraksha's budget

Base: the tag `v11.1.1`, as a `git archive` (no `docs/`) in a plain directory made its own git root, with `node_modules` linked to the main checkout. Cure: `cure.patch`, 9 files, +143 −25, one of them new (`src/components/_shared/disclosure/DisclosureChevron.vue`). The witness page is `harness/app/` (built into each tree's demo by `harness/build-tree.sh`). Every build, unit file, probe and server ran through the guard, and every WebKit run went through `--exclusive webkit`.

## What changed

**1. The firm plate seats a muted ink of its own** (`src/styles/glass/surface-axis.css`). At level 0.35 the plate lets the page through. A dark page darkens the ground in light, a light page lifts it in dark, and the on-glass muted rung falls to about 2.4:1 to 3.5:1 against it. The plate now sets:

```css
:where([data-plate="firm"]) {
    --muted-foreground: color-mix(in oklab, var(--foreground) 45%, var(--on-glass-muted-strong));
    --muted-foreground-strong: var(--muted-foreground);
}
:where(.dark [data-plate="firm"]) {
    --muted-foreground: color-mix(in oklab, var(--foreground) 25%, var(--on-glass-muted-strong));
}
```

The plate keeps its glass. `:where()` keeps the seat at zero specificity, so the bright-backdrop lift and the `contrast-color()` flip in `ladder.css` still win where they engage. glass's bridges are `@theme inline`, so `text-muted-foreground` writes `var(--muted-foreground)` and picks the seat up inside the plate.

Five alternatives were measured first (`record/ink/trials-chromium.jsonl`, `trials-mix-chromium.jsonl`; each the lowest description over six pages):

| Trial | Light | Dark |
|---|---|---|
| the strong muted rung alone | 3.29 | 4.37 |
| the strong rung, plate at level 0.20 | 4.47 | 4.37 |
| the strong rung, plate at level 0.15 | 4.91 | 4.37 |
| plate at level 0.15 alone | 3.64 | 3.47 |
| foreground mix 30 / 40 / **45** % (light) | 4.17 / 4.51 / **4.68** | |
| foreground mix 15 / **25** % (dark) | | 4.51 / **4.60** |

Firming the plate does not lift dark at all, and in light it needs the plate at 0.15, which is close to solid. The mix keeps 0.35 in both schemes. Light uses 45 % and dark 25 %, because 40 % and 15 % leave 0.01 of margin.

**2. Reduced motion: nothing cuts, nothing travels.** The changes are in `src/styles/utilities/a11y-overrides.css`, `btn.css`, `disclosure.css` and the four chevron sites.

- **tw-animate.** In the `reduced-motion` layer, `:is(.animate-in, .animate-out, .sheet-animate, [class*=":animate-in"], [class*=":animate-out"])` keeps its animation on `min(its own clock, 150ms)` and sets every `--tw-enter-*` and `--tw-exit-*` translate, scale and rotate to rest. The fade is all that is left (a blur stays too, since it does not travel). The rule is a normal declaration that beats the fallback by specificity, so the `!important` carves in `components` still win over it.
- **The chevrons.** The Accordion trigger, the Select trigger, the dock's select trigger and the Configurator layer now draw `DisclosureChevron` instead of lucide's `ChevronDown`. It is one `<svg>` with two paths: the rest face, and the same path turned 180°. It carries `data-turned` while its control is open:
  - the Accordion reads reka's item context;
  - the two Select triggers read `injectSelectRootContext(null)`;
  - the Configurator reads its own `open`.

  With motion, the glyph turns on `transition-disclosure` as before and the turned face stays at opacity 0. Under reduced motion the glyph's `rotate` is `none`, and the two faces cross-fade on `--duration-control` (120 ms) with `--ease-standard`. The old reduced `.disclosure-icon { transition-duration: 0.01ms }` is gone.
- **The Configurator layer.** `motion-reduce:transition-none` is gone from the region. Its scoped reduced rule now does two things. Opening, the row takes its new height in one frame and the body fades in at that height. Closing, the body fades where it stands and the row gives up its height after a `--duration-control` delay. The body's opacity clock is `!important`, because the reduced-motion layer zeroes every normal clock. The row's change is a zero-length transition held by a delay, which that layer leaves alone.

**3. The tooltip: no change.** At v11.1.1, `reveal.css` already keys the open rule and its `@starting-style` on `[data-state$="open"]`, which covers `delayed-open` and `instant-open`. The witness shows the first painted frame at opacity 0 on hover (`delayed-open`) and on focus (`instant-open`), in both engines, both schemes, both motion settings, and on both builds.

**4. daraksha's budget: nothing in the eager graph could be shed without new API.**

- **leave-finished.** Its static closure (`tools/closure.mjs` over the built dist) shows it already reaches the entry only through the tooltip (618 B gzip), and the tooltip emits it. The dock's closure (27 modules, 40,533 B gzip) does not import it.
- **Dead code.** The dock entry's one unused module, `useDockSearch` with the fuzzy matcher, is exported but never called by `GlassDock`. It is already tree-shaken out of daraksha's build: none of its strings are in daraksha's chunks.
- **The rest.** Everything else daraksha's entry pulls from the dock, tooltip and motion-core is live code on the paths daraksha uses.

The cure itself is byte-neutral there: the rendered entry is identical, and gzip moves +5 B on Scripture and −55 B in total.

## Readings

### Ink at 390: the lowest row description on the firm plate, painted pixels

The method is colour's plate-ink method: the description's computed colour against the median of its row's pixels with the row's text made transparent (`harness/probe-ink.mjs`). The pages:

- dark = oklch(0.25 0.1 260) and light = oklch(0.92 0.06 95), colour's two pages;
- spec = oklch(35% 0.12 250), the space-sheet spec's light colour;
- spec-dark = oklch(90% 0.1 95);
- black and white.

The highlighted row is included. Records are in `record/ink/{base,cure}-{chromium,webkit}.jsonl`.

| Scheme, page | Chromium base | Chromium cure | WebKit base | WebKit cure |
|---|---|---|---|---|
| light, dark | **2.61** | 5.01 | **2.58** | 4.95 |
| light, light | **4.15** | 7.96 | **4.12** | 7.90 |
| light, spec | **2.79** | 5.36 | **2.73** | 5.24 |
| light, spec-dark | **4.08** | 7.83 | **4.05** | 7.77 |
| light, black | **2.44** | 4.68 | **2.42** | 4.64 |
| light, white | **4.37** | 8.38 | **4.34** | 8.32 |
| dark, dark | 7.41 | 9.82 | 7.40 | 9.81 |
| dark, light | **3.79** | 5.03 | **3.74** | 4.96 |
| dark, spec | 6.86 | 9.09 | 6.85 | 9.08 |
| dark, spec-dark | **3.86** | 5.12 | **3.80** | 5.04 |
| dark, black | 7.89 | 10.46 | 7.80 | 10.34 |
| dark, white | **3.47** | 4.60 | **3.42** | 4.53 |

Chromium also ran glass's default page and a striped page. Base read 4.26 and 3.01 in light, 7.18 and 3.68 in dark; the cure read 8.17, 5.78, 9.51 and 4.88. Row names do not change: the lowest is 6.43 in light over black and 5.31 in dark over white, on both builds.

**Colour's space-sheet case, in the spec's own model.** The spec composites each line's ancestors' background colours over the page and reads the ink against that. These are the lowest caption and the lines under 4.5:1, of 12 (`record/ink/*-census.jsonl`, and the WebKit lines in `*-webkit.jsonl`):

| Case | Chromium base | Chromium cure | WebKit base | WebKit cure |
|---|---|---|---|---|
| light, oklch(35% 0.12 250) | **2.65, 6 under** | 5.09, none | **2.68, 6 under** | 5.14, none |
| light, spec-dark page | **4.13, 1 under** | 7.93, none | **4.17, 1 under** | 8.00, none |
| dark, spec page | 7.17, none | 9.51, none | 7.15, none | 9.48, none |
| dark, oklch(90% 0.1 95) | **3.75, 6 under** | 4.96, none | **3.73, 6 under** | 4.95, none |

### Motion: per-frame readings, sampled in the page on every animation frame

Records are in `record/motion/{base,cure}-{chromium,webkit}.jsonl`, summarised by `harness/analyze-motion.py` (Chromium in `record/motion/chromium-summary.txt`). Each cell ran light and dark, reduced and normal motion. A cut is the whole change landing in one frame.

| Under reduced motion | v11.1.1, both engines | Cure, Chromium | Cure, WebKit |
|---|---|---|---|
| tw-animate slide, zoom, spin: show, hide | opacity 0→1 and 1→0 in **one frame**; box jumps 8, 24, 16 px | fade 150 ms in 18 frames; transform at rest; box moves 0 px | fade 149–152 ms in 9 frames; box 0 px |
| dock trigger chevron | rotate 0→180° in **one frame** | rotate held; faces cross-fade 115–120 ms in 14 frames | rotate held; faces 116–143 ms in 7–9 frames |
| Accordion chevron | same cut | faces 116–119 ms | faces 114–135 ms |
| Select chevron | same cut | faces 115–119 ms | faces 117–140 ms |
| Configurator layer | chevron cut; row height 0↔455 px in **one frame**, body at opacity 1 throughout | chevron faces cross-fade; opening, the row takes 455 px at once and the body fades 0→1 over 110 ms; closing, the body fades 1→0 over 122 ms and the row drops at 150–158 ms | the same, body 115–119 ms, the row drops at 169–183 ms |

With normal motion both builds read the same in both engines:

- the tw-animate boxes slide, zoom and spin;
- the chevrons turn 0→180° over 124–220 ms, and on the cure the turned face stays at opacity 0 through every turn;
- the Configurator row grows over 210–222 ms.

The Dialog's scrim was read as a check: it reads the same on both builds.

### The tooltip's first frames (`record/motion/*-chromium.jsonl`, `*-chromium-delay.jsonl` with a 700 ms provider delay, `*-webkit.jsonl`)

On every cell of both builds, in both engines, both schemes and both motion settings:

- hover (`delayed-open`), focus (`instant-open`) and the dock seat's tooltip (`delayed-open`) each paint their first frame at opacity 0 and reach 1 over 193–217 ms in 12–25 frames;
- the tip moves 0 px;
- leaving takes about 115 ms.

The witness does not read RED on v11.1.1, so nothing was built for this item.

### daraksha (origin/master c2d0bb8), gzip -9 as `scripts/check-budget.mjs` reads it

Built with `vite-ssg build` through the guard: glass is a real copy of each built package, daraksha's other dependencies are links. Records are in `record/budget/`.

| Set | Cap | glass 11.0.2 | 11.1.1 | cure | cure, run mark out (estimate) |
|---|---|---|---|---|---|
| Name (eager) | 128,000 | 122,070 | 123,895 | 123,892 | 123,228 |
| Portraits (eager) | 128,000 | 123,744 | 125,578 | 125,570 | 124,897 |
| Colour (eager) | 128,000 | 113,683 | 115,517 | 115,514 | 114,840 |
| Motion (eager) | 128,000 | 110,640 | 112,465 | 112,467 | 111,795 |
| **Scripture (eager)** | **129,024** | 127,944 | **129,769 (745 over)** | **129,774 (750 over)** | **129,088 (64 over)** |
| **Total JS** | **491,520** | 489,586 | **493,608 (2,088 over)** | **493,553 (2,033 over)** | **492,869 (1,349 over)** |
| `check-budget.mjs` | | pass | 2 FAIL | 2 FAIL | 2 FAIL |

**What returned.** Nothing. The cure's JS is neutral, and the shed that needs no API was already in place.

**What remains.** 750 B on Scripture and 2,033 B in total. The entry's growth from 11.0.2 is in glass's dock (+6,197 rendered bytes), plus leave-finished (+1,046, through the tooltip) and smaller motion helpers (motionTempo +224, writeVelocityWeight +92).

**Opt-in splits, named for the dock-redesign minor and not built:**

- **The run mark.** Measured with a stubbed build: −3,276 rendered bytes, −681 B gzip on Scripture and −739 B in total against 11.1.1. Alone it leaves Scripture 64 B over and the total 1,349 B over.
- **Three features daraksha does not use.** The gliding `aria-current` plate (daraksha marks its seats with `active`), the collapsed dock made only of its persistent controls (daraksha always passes `#collapsed`), and the collapsed glyph with a reading. Not measured.

### glass's stylesheet

The `./styles` entry with every import inlined, 114 files (`record/budget/styles.txt`), grows from 277,598 to 278,599 bytes: +1,001, or +228 gzip. Most of it is the reduced-motion layer: `a11y-overrides.css` grows from 868 to 1,498 bytes minified. daraksha's budget counts JS only. keyframes' embed reads the whole sheet against a bound of 400,000 bytes. On 11.1.1 it was already 1,779 bytes over, and this adds 1,001.

### Tests

- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: exit 0 (`record/logs/typecheck-cure-src.log`).
- 18 unit files that read the changed sources ran one at a time with `--maxWorkers=2` (`record/unit/cure.txt`). Seventeen pass: prm-no-resurrection, Surface, focus-visible, sheet-plate, the accordion and select contracts, picker-lane, the ConfiguratorLayer model, five dock files, DropdownMenuTrigger, component-sheets, contrast-computed (99) and spring-authority. `dissolve.test.ts` fails one case on both base and cure (`record/unit/base.txt`), because it reads a `docs/` file the archive leaves out.
- The colour-mix endpoint gate (`tests/styles/color-mix-endpoints.test.ts`) passes 3 of 3 with the colormix patch and this one applied together (`record/logs/gate-colormix-with-cure.log`). The firm plate's new mixes have one mixed endpoint each.

### WebKit needs the colour-mix cure underneath

Playwright WebKit aborted the page on v11.1.1 ("Target crashed") as the ink probe opened the Select. This is the 26.5 abort on a mix of two mixes, which the colormix patch cures. Both WebKit trees therefore carry the colormix patch: base is v11.1.1 + colormix, and the cure is v11.1.1 + colormix + this patch. Chromium ran on the trees without it.

## Patch compatibility (`harness/apply-check.sh`, `record/logs/apply-check.txt`)

Each check runs on a clean v11.1.1 tree: the patch alone, then beside each sibling 11.1.2 patch in both orders.

| Sibling | Sibling, then this | This, then sibling |
|---|---|---|
| colormix-crash | ok | ok |
| phone-scroll cure | ok | ok |
| phone-scroll scrim | ok | ok |
| overflow v12 | **shared hunk** | **shared hunk** |
| dock-frames (as of 01:44 today) | **shared hunk**, merges with `git apply -3` | **shared hunk** |
| carousel | ok | ok |
| atlas-rows | ok | ok |
| repin-leave | no patch at its path yet | |

**Shared hunk 1: overflow v12, `ConfiguratorLayer.vue`, the region element.** This patch drops `motion-reduce:transition-none` from the class line. Overflow changes the `:style` line under it to `minmax(0, 1fr)` and `minmax(0, 0fr)`. `git apply -3` leaves one two-line conflict, which resolves by hand to:

```html
            class="configurator-layer-region grid"
            :style="{ gridTemplateRows: open ? 'minmax(0, 1fr)' : 'minmax(0, 0fr)' }"
```

The merged file is recorded in `record/logs/overflow-plus-mine-ConfiguratorLayer.diff`. The reduced rule's zero-length row transition behind a delay needs the two row values to interpolate, and `minmax(0, 0fr)` and `minmax(0, 1fr)` do. The merged layer was not filmed.

**Shared hunk 2: dock-frames, `btn.css`, the disclosure register's comment.** Dock-frames rewrites the clock sentence and moves `transition-disclosure` to `calc(var(--duration-fast) * var(--motion-tempo))`. This patch rewrites the reduced-motion sentence after it and adds the turned-face rule below. With dock-frames applied first, `git apply -3` merges cleanly and keeps both: dock-frames' clock, and this patch's faces.

**All together.** One stack applies without a conflict: phone-scroll's cure, colormix, dock-frames, carousel and atlas-rows, then this patch (three-way). Overflow cannot join that stack because of sibling-to-sibling collisions: it collides with phone-scroll's cure in `sheet/styles.css`, and dock-frames does not apply after it. phone-scroll's `scrim.patch` is already carried by its cure. A second stack (colormix, overflow, carousel, atlas-rows, then this) conflicts only on shared hunk 1.

## Open, and not run

- **The reveal's reduced fade.** It runs on `--duration-fast`, 200 ms: the tooltip, menus, selects and popovers fade in over 193–217 ms. The Dialog scrim's reduced fade runs 234–325 ms. Neither cuts or travels, but both exceed the 150 ms clock of the reduced-motion rule. Both live in `reveal.css` and the dialog's mount, outside this patch, and dock-frames' patch also edits `reveal.css`.
- **Not run:**
  - the full unit suite;
  - the `tsconfig.test.json` half of `typecheck`;
  - lint;
  - glass's Playwright suites;
  - the consumers' own suites, including colour's `space-sheet.spec.ts` on colour's build;
  - a film of the overflow-merged Configurator layer.
- **Trees.** `trees/` still holds eight trees, 273 MB: apply, base, base-wk, cure, cure-wk, daraksha, s1 and s2, with sizes in `record/logs/tree-sizes.txt`. Their readings are taken, but the delete was refused by the permission check, so they are left for the owner to remove. No deletion line was written for them. The one tree removed earlier (`trees/split-runmark`) is logged.
