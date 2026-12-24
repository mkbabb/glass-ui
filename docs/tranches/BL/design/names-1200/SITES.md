# The removed names in 12.0.0: the sites

Read 2026-12-24, each site read-only with `git grep` and `git show` at the refs in `tools/refs.txt`, and gregg's working tree with `git grep --no-index`. Every hit is in `readings/census.tsv`; the table with the counts is in `LANDING.md`.

No letter goes to slides (no hit), parkway (its loupe is its own part), or the daraksha site's owner beyond the note below, which asks for nothing. The wedding tracker's source is closed to this session, so its letter goes to the wedding desk with what to look for.

## Letters

### atlas

Hi atlas,

HandMark leaves in Glass 12.0.0, and TextMark takes over. It's in every release since 11.3.0, so you can make this change before you upgrade. TextMark draws the underline with the browser's own text decoration, so there's no path to measure, and it draws in by itself when it comes into view.

In all four files the import becomes `import { TextMark } from "@mkbabb/glass-ui/text-mark"`, and `trigger` goes:

- `src/charts/frame/PlateReading.vue:16` and `:95`: `<TextMark v-if="lead.mark" :draw="false">{{ lead.mark }}</TextMark>`.
- `src/editorial/DashboardHero.vue:52` and `:456-459`: `<TextMark class="dashboard-hero__mark">…</TextMark>`, with the span inside it as it is.
- `src/editorial/EssayTitle.vue:25`, `:77` and `:78`: `<TextMark>{{ picked?.marked }}</TextMark>`, twice.
- `src/editorial/CrownFigure.vue:36` and `:150-152`: the caption is a flex column, and a mark that is itself a flex item stands drawn without drawing in. So the class moves to a span around it:

```vue
<span v-if="unit" class="crown-figure__unit"><TextMark>{{ unit }}</TextMark></span>
```

At `src/design/tokens/color.css:670`, `--hm-ink: var(--hero-ink)` becomes `--mark-ink: var(--hero-ink)`. The sci dashboards set the same token on one page, so please land it with theirs.

`src/charts/glyph/InkStroke.vue:12` imports the pen itself (`handLine`, `handRing`, `strokeRibbon`, `Point`), and that has no successor. Copy `src/components/handmark/stroke.ts` from Glass's v11.4.0 tag next to InkStroke and import from there. Its one import is `mulberry32`, and you already have that in `src/motion/seededVariety.ts`.

Your tests that look for the old mark:

- The two browser specs read the page while the mark is drawing, and for that moment TextMark holds a second copy of the words inside itself, with the same class. So both wait for the mark to rest first. This line does it, with `vi` added to the import from `vitest`:

  ```ts
  await vi.waitFor(() => expect(host.querySelector('.mark-underline:not([data-ink="rest"])')).toBeNull(), { timeout: 2000 });
  ```

  - `tests/browser/editorial/EssayTitle.browser.spec.ts`: add it after the two frames at `:19`. At `:49` and `:57`, `.hm` becomes `.mark-underline`. A title with no mark passes the wait at once.
  - `tests/browser/editorial/DashboardHero.mark.browser.spec.ts`: it replaces the 200 ms at `:37`, with `host!`. At `:38` and `:60`, `.hm` becomes `.mark-underline`, and the check on `data-shape` at `:40` goes, since the class says it.
- `tests/component/editorial/fold-a1.spec.ts:10-20` and `tests/component/editorial/w-lift-primitives.spec.ts:14-23`: delete the mock and its comment, and `vi` from the import, which nothing else in either file uses. TextMark renders on the server as it is.
- `fold-a1.spec.ts:43`: `--hm-ink` becomes `--mark-ink`. `:44` can go.
- `fold-a1.spec.ts:54`: the import it matches becomes `import \{ TextMark \} from "@mkbabb\/glass-ui\/text-mark";`.
- `fold-a1.spec.ts:60` looks for `hm`, or for `data-shape="underline"`, beside `crown-figure__unit`. With the class on a span around the mark, it becomes:

  ```ts
  expect(html).toMatch(/class="crown-figure__unit"[^>]*>\s*<span class="[^"]*\bmark-underline\b/);
  ```
- `fold-a1.spec.ts:108`: `<HandMark trigger="in-view">` becomes `<TextMark>`.

`hm[-_]` in the list of Glass's prefixes at `tests/unit/laws/glass-contract.spec.ts:328` matches nothing from here on, so it can go too.

Thanks,
Mike

### sci-report

Hi sci,

HandMark leaves in Glass 12.0.0. TextMark replaces it, and it's already in the version you're on if that's 11.3.0 or later. You have one mark:

- `dashboards/home/HomeView.vue:17`: `import { TextMark } from "@mkbabb/glass-ui/text-mark";`
- `:45`: `<TextMark style="--mark-ink: var(--ncsu-red)">get online</TextMark>`. The underline is the default shape, and it draws in on its own.
- `:134`: `.home__lede :deep(.hm)` becomes `.home__lede :deep(.mark-underline)`.

At `dashboards/sci/DashboardBody.vue:300`, `--hm-ink: var(--foreground)` becomes `--mark-ink: var(--foreground)`. That one colours atlas's marks, so land it with the atlas version that sets `--mark-ink`.

Then the tests:

- `tests/browser/hf15-r2-design.browser.spec.ts:66` reads `.hm-ink`, a path that no longer exists. Select `.mark-underline` there, and at `:75` read its `textDecorationColor` in place of `fill`. That mark stands from the start, so there's nothing to wait for.
- `tests/unit/u-dp5-sci.spec.ts:24` and `tests/unit/u-fold-s1.spec.ts:196` match the `<HandMark …>` tag; match `<TextMark style="--mark-ink: var(--ncsu-red)">`.
- `tests/unit/u-b8-demand-highlight-band.spec.ts:16-23` reads Glass's `dist/handmark.css` and `dist/handmark.js`, which are gone. Delete those checks. At `:31` count `<TextMark` tags with `shape="highlight"`.
- `tests/unit/u-b4-plate-chase.spec.ts:125-126` can go; it looks for props of a part that no longer exists.

Thanks,
Mike

### gregg

Hi gregg,

Three Glass parts you use leave in 12.0.0. Each has a way across, and most of it takes code away.

**HandMark becomes TextMark** (`@mkbabb/glass-ui/text-mark`, in 11.3.0 and later). The import changes at `src/components/Section.vue:3` and `src/sections/HeroSection.vue:3`, to `import { TextMark } from "@mkbabb/glass-ui/text-mark"`. It's the browser's own underline, so it stops where the words stop, breaks around a descender, and follows the text through a resize. That retires most of what you built around the old stroke.

In `src/components/Section.vue`, `:110` becomes:

```vue
<TextMark v-if="marked" :shape="shape"><Whole :text="parts[1]" /></TextMark
```

with `--mark-ink: var(--focal-ink)` on `.statement__mark`. At `:140-141`, set `--mark-band` on `.statement__mark` with the value you give `--hm-band` now. Then these can go: the import at `:6` and `src/components/handMarkRefit.ts` with it, `markWeight` (the default weight follows the type), `midLine` and its clip, and `lowMark` with the rules at `:182-187`.

In `src/sections/HeroSection.vue`, `:178`, your `.hero-word` is an `inline-block`, and a text decoration doesn't reach into one. So the mark goes inside the word:

```vue
<span class="hero-word"><component :is="marked ? TextMark : 'span'" v-bind="marked ? { style: '--mark-ink: var(--focal-ink)' } : {}">…</component></span>
```

The two rules at `:271-276` go, and so does the refit at `:6` and `:104`. The comma's tail in 4,485 now breaks the rule instead of touching it.

**useLiquidReveal becomes useElementMorph**, same subpath. In `src/figures/where/PlaceDetail.vue:3` and `:73`:

```ts
const { play: reveal } = useElementMorph(body, {
    source,
    destination: "self",
    preset: menuSpring.name as "bloom",
    channels: { opacity: true, blur: 4 },
});
```

It's the same motion, frame for frame, and your box in `placeSource` stays.

**MetricStack and MetricRow** go too, since a stack of readings is really a page's own grid. If you'd like to keep them as they are, copy the two small files and their stylesheet from the 12.0.0 migration guide into `src/components/` and change the import at `src/figures/where/HomeStrip.vue:5`. The markup at `:165-169` and your `@container metric-stack` rule at `:265` then work unchanged.

Thanks,
Mike

### value.js

Hi value.js,

A few Glass names you read leave in 12.0.0.

**The focus ring is an outline now**, and `--focus-ring-shadow` goes. Six rules draw it, each with an `outline: none` beside it. In five of them, swap the pair for:

```css
outline: var(--focus-ring-width) solid var(--focus-ring-color);
outline-offset: var(--focus-ring-offset);
```

- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:409-410`
- `demo/picker/debug/PointerDebugOverlay.vue:219-220`. This one is inset, so its offset is `calc(-1 * var(--focus-ring-width))`.
- `demo/picker/display/ColorComponentDisplay/ColorComponentDisplay.vue:247-248`
- `demo/shared/ui/ColorSpaceSelector.vue:460-461`. Keep the `border-radius`; the outline follows it.
- `demo/workbenches/gradient/GradientVisualizer/GradientEasingEditor.vue:375-376`

The sixth, at `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:316-322`, eases its ring in and out. An outline only eases if it's already there at rest, in a clear colour, so the plane carries it all the time and focus changes the colour alone. Both rules there become:

```css
.spectrum-picker {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
    transition: outline-color var(--duration-fast) var(--ease-standard);
}
.spectrum-picker:focus-visible {
    outline-color: var(--focus-ring-color);
}
@media (forced-colors: active) {
    .spectrum-picker:not(:focus-visible) { outline-style: none; }
}
```

The last rule is for forced colours, where the browser can paint a clear outline in a system colour.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

Your `--focus-ring-color` still sets the colour of all of them. Anywhere the ring's box is cut by a parent that clips, use the inset offset. The ring is 4px outside the edge in all, where the shadow's glow reached 8.

**A Button no longer writes `--glass-btn-press-t`.** `demo/shared/ui/SwatchButton.vue:175` reads it for the wet edge. A second number beside your `--swatch-hover` does the same job:

```css
@property --swatch-press { syntax: "<number>"; inherits: false; initial-value: 0; }
.swatch-button:active :deep(.watercolor-swatch[data-variant="solid"]) { --swatch-press: 1; }
```

At `:175` read `max(var(--swatch-hover), var(--swatch-press))`, and add `--swatch-press var(--duration-fast) var(--ease-standard)` to the transition below it, so the edge wets and dries in place of jumping.

This follows a mouse, a touch and the space bar. Glass's number also ran on Enter, and a browser sets no `:active` for that key, so an Enter press no longer wets the edge. The comment at `:150-154` says there's no `:active`; it changes with the code.

**`--ease-cartoon-punch` goes.** `demo/palettes/inspector/PaletteInspector.vue:531` reads `var(--spring-present)`. The strip lands without overshooting.

The other mentions of these names, `.glass-capsule-hover` and HandMark among them, are in comments and can go when you're next in those files.

Thanks,
Mike

### keyframes.js

Hi keyframes.js,

Four small changes for Glass 12.0.0.

**The focus ring is an outline**, and `--focus-ring-shadow` leaves. In each of these, drop `outline: none` and the `box-shadow` for:

```css
outline: var(--focus-ring-width) solid var(--focus-ring-color);
outline-offset: var(--focus-ring-offset);
```

- `demo/styles/design-idioms.css:112-115`, your `.kf-focus-ring`
- `demo/scenes/spring/SpringHeatmap.vue:799-802`
- `demo/components/instrument/timeline/components/SequenceLanes.vue:343-346`. Here the ring is on the ball inside, so the `outline: none` at `:341` stays.

`test/demo/instrument/playback-ribbon-contract.test.ts:624` matches the old `box-shadow` line. Its pattern becomes `/outline:\s*var\(--focus-ring-width\) solid var\(--focus-ring-color\)/`.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

**`--ease-cartoon-punch` leaves.** `demo/scenes/spring/SpringPhysicsFacet.vue:532` reads `var(--spring-present)`.

**`.glass-capsule-hover` leaves.** Delete it from the class list at `demo/components/instrument/pane/channel-controls/EasingField.vue:40`. It hasn't painted anything there.

Your `EasingCurve` in `EasingSidebar.vue` keeps working as it is: you pass neither `travel`, which leaves, nor `progress`.

Thanks,
Mike

### fourier-analysis

Hi fourier,

Nothing to change for these removals. Glass's own copies of `dftFromPoints`, `partialSumAt` and `positionsAt` go in 12.0.0, along with the `./fourier-math` entry, so `@mkbabb/fourier` is the one place that maths lives. You already use it directly.

The Configurator's single column changes in 12.0.0: in a short one the stage now gives way to the controls. Your phone and rail layouts set their own rows over Glass's, so they keep the boxes they have.

Your two `EasingCurve` plots (`MorphPhaseConfig.vue:109` and `AnimationControls.vue:328`) draw as before. The comment at `web/src/style.css:595` names `--focus-ring-shadow`, which also leaves; the ring is an outline now.

Thanks,
Mike

### gaggle

Hi gaggle,

Two things leave in Glass 12.0.0 that you use.

**MetricStack and MetricRow.** `dashboard/src/roles/total/NowView.vue:157-159` uses them for the narrow split by tier. The 12.0.0 migration guide has the two components and their stylesheet, about 60 lines in all. Copy them into `dashboard/src/parts/`, and at `:11` import only `Metric` from Glass and the pair from there. The rows draw exactly as they do now.

**`--focus-ring-shadow`.** In `dashboard/proto/F3/style.css`, the spine's ring eases in and out, so it becomes an outline that's there at rest in a clear colour. In `.spine`, these three lines take the place of the `outline: none` at `:44` and the transition at `:45`:

```css
outline: var(--focus-ring-width) solid transparent;
outline-offset: var(--focus-ring-offset);
transition: outline-color var(--duration-instant) var(--ease-out);
```

At `:48`, `box-shadow: var(--focus-ring-shadow)` becomes `outline-color: var(--focus-ring-color)`, and the longer `transition-duration` at `:49` stays. Then add this after the rule, since forced colours paint a clear outline:

```css
@media (forced-colors: active) {
    .spine:not(:focus-visible) { outline-style: none; }
}
```

The offset token is new since 11.4, so make this change with the upgrade and not before it.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

Two removals in Glass 12.0.0 reach you.

**The focus ring is an outline**, and `--focus-ring-shadow` goes. The rule is the unset rail's, at `frontend/src/tiles/css/device.css:106-108`. Glass's slider track eases its outline's colour by itself, and a spectrum track has no outline at rest, so an outline added only on focus would show in the text's colour for a moment. Give the track a clear one at rest and change the colour alone:

```css
.rail[data-variant="spectrum"][data-unset] .slider-track {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
}
.rail[data-variant="spectrum"][data-unset]:has(:focus-visible) .slider-track {
    outline-color: var(--focus-ring-color);
}
@media (forced-colors: active) {
    .rail[data-variant="spectrum"][data-unset]:not(:has(:focus-visible)) .slider-track { outline-style: none; }
}
```

The ring fades in and out over a tenth of a second, where the shadow came and went at once.

The offset token is new since 11.4, so make this change with the upgrade and not before it.

**The Slider's `loupe` goes.** It has done nothing since 11.4.0: a held slider shows its expanded view and puts nothing on the body. Two tests still expect the old veil and lens:

- `tests/frontend/component/core/unstyled.component.ts:104-133` holds a slider with `loupe: true` and expects three spans on the body. Append a span of your own with the class `glass-focus-veil` and check that the detector reports it.
- `tests/frontend/e2e/witness/r11/u7/rails_probe.ts:178-181` uses a bare slider to prove its detector sees a veil. Mount that same span as the control. The reads after it still hold, and they should find nothing.

The metric stylesheet you import at `frontend/src/core/sheet.css:66` loses the rules for MetricStack and MetricRow, and your own MetricRow in `quick.ts` doesn't use them. That sheet also moves to a new path in 12.0.0; my note about stylesheets has the line. The comment at `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5` names `.glass-capsule-hover`, which is gone too.

Thanks,
Mike

### The invitation

Hi,

One change for Glass 12.0.0, in two files. `MetricStack` and `MetricRow` leave Glass, and `admin/pages/MessagesPage.vue:77-80` and `admin/pages/RepliesPage.vue:96-99` each use them for the small ledger beside the big count.

The 12.0.0 migration guide has both components and their stylesheet. Copy the three files into `admin/parts/`, then in `MessagesPage.vue:10` and `RepliesPage.vue:9` import `Metric` from Glass and the other two from `../parts/`. The ledgers look exactly the same.

Thanks,
Mike

### The wedding tracker (by way of the wedding desk)

Hi,

I can't read the tracker's source from here, so here's what to search for before it moves to Glass 12.0.0.

- `MetricStack` or `MetricRow`: copy the two components and their stylesheet from the 12.0.0 migration guide into `admin/parts/` and import them from there.
- `--focus-ring-shadow`: draw the ring as an outline, `outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset);`. If the rule has a transition for the ring, use the form in the guide that rests on a clear outline, or it will stop easing. Make this one with the upgrade, since the offset token is new.
- `HandMark` or `handmark`: use `TextMark` from `@mkbabb/glass-ui/text-mark`.
- `--ease-cartoon-punch`: use `--spring-present`.
- `glass-capsule-hover` or `--glass-btn-press-t`: delete them.

If none of those turn up, there's nothing to do.

Thanks,
Mike

### speedtest

Hi speedtest,

Nothing breaks for you in this set of removals. Two comments name things that leave in Glass 12.0.0: `--focus-ring-shadow` at `src/design/tokens.css:813`, where the ring is an outline now, and HandMark at `src/features/speedtest/ui/CompleteBadge.vue:40`, which TextMark replaces.

Thanks,
Mike

### daraksha

Hi daraksha,

Nothing to change here. Glass stops declaring `--focus-ring-shadow` in 12.0.0, and you declare your own at `src/styles.css:124`, so your rings stay as they are. If you'd like them to match Glass's, which are outlines now, put the `focus-ring` class on the element.

The check at `e2e/dock.spec.ts:121` that no `.glass-loupe` appears will always pass from here on, so you can delete it.

Thanks,
Mike
