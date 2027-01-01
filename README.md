# glass-ui

Glassmorphic design system for Vue 3.5. Shared components, design tokens, and composables built on reka-ui and Tailwind CSS v4, with a golden-ratio typography scale.

## Install

```bash
npm install @mkbabb/glass-ui
```

## Usage

```ts
// vueuse-FREE root barrel — core primitives + core composables
import { Button, Card, Dialog } from "@mkbabb/glass-ui";

// vueuse-bearing surfaces ship as flat subpaths (the SCC-trap closure)
import { useGlobalDark } from "@mkbabb/glass-ui/dark";
import { registerShortcut, useRegisteredShortcuts } from "@mkbabb/glass-ui/keyboard";
import { useCarousel } from "@mkbabb/glass-ui/carousel";
import { Input } from "@mkbabb/glass-ui/input";
import { Textarea } from "@mkbabb/glass-ui/textarea";

// per-package subpaths — one component family per dist chunk
import { GlassDock, DockLayerGroup, DockLayer } from "@mkbabb/glass-ui/dock";
import { DarkModeToggle } from "@mkbabb/glass-ui/dark-mode-toggle";
import { Configurator, useConfiguratorState } from "@mkbabb/glass-ui/configurator";
import { Popover, PopoverTrigger, PopoverContent } from "@mkbabb/glass-ui/popover";

// public types + constants live on their OWNING subpath (the 5.0.0 export reshape
// dropped the `/api` discovery layer — every symbol re-homes to its family subpath)
import type { AuroraConfig } from "@mkbabb/glass-ui/aurora";
import type { ButtonEmphasis, ButtonProps } from "@mkbabb/glass-ui/button";
import type { CardTier } from "@mkbabb/glass-ui/card";
import { DEFAULT_AURORA_CONFIG, MAX_NUCLEI } from "@mkbabb/glass-ui/aurora";
```

```vue
<Popover trigger="hover" :open-delay="120">
    <PopoverTrigger as-child>
        <Button emphasis="primary" size="lg">Run audit</Button>
    </PopoverTrigger>
    <PopoverContent>Quicker reveal for chassis actions</PopoverContent>
</Popover>
```

```css
@import "tailwindcss";
@import "@mkbabb/glass-ui/styles";
@import "@mkbabb/glass-ui/styles/fonts";
@variant dark (&:where(.dark, .dark *));

/* override tokens locally for your project */
:root {
    /* the resting blur's radius, 16px unless you set it. The composed --glass-blur-resting
       reads it with --glass-level and the saturation, so set this one and not that. */
    --glass-blur-resting-radius: 12px;
}
```

`styles` is the foundation: the tokens, the theme, the type, the glass material and the shared
utilities. Each part brings its own stylesheet: the script you import a part from imports it,
with every utility the part's markup wears already compiled, so your Tailwind needs no
`@source` over this package.

Where a script's own CSS import does not reach (a shadow root, a sheet you build by hand),
import the part's sheet by name after the foundation, and the sheet of each part drawn inside
it:

```css
@import "@mkbabb/glass-ui/styles";
@import "@mkbabb/glass-ui/styles/button";
@import "@mkbabb/glass-ui/styles/card";
```

The sheets may come in any order, before your own CSS or after it. Import each without a
`layer()`: it names its own. `scripts/lib/part-sheets.mjs` lists them.

A Slider's colours have tokens of their own: `--slider-range-bg` paints the fill and
`--slider-thumb-bg` the knob (`--background` when unset), which a range draws at each end and a
single value draws only with `knob`. Set either on the Slider or on any ancestor.

A Slider with few values can draw each as a dot: `stops`, or `stops="auto"` for 16 or fewer. Its `stop`
slot puts a mark in a dot's seat and its `word` slot a word under it:

```vue
<Slider v-model="detail" :max="2" stops :value-text="(v) => LEVELS[v]" aria-label="Detail">
    <template #word="{ value }">{{ LEVELS[value] }}</template>
</Slider>
```

A horizontal Slider's `plot` slot draws over its track, from the centre of the knob at one end to the centre
of the knob at the other, `--slider-plot-height` tall (2.5rem). It gets the current `values`:

```vue
<Slider v-model="range" aria-label="Students">
    <template #plot="{ values: [from, to] }">
        <i v-for="bar in bars" :key="bar.at" :style="{ flex: 1, height: bar.share, background: 'currentColor',
            opacity: bar.at >= from && bar.at <= to ? 1 : 0.3 }" />
    </template>
</Slider>
```

A page can lie on ruled paper, on a Constellation, or on both. `v-ground-clear` keeps the nodes and links
out of bare words, and `useGrounds().paused` holds every ground still:

```vue
<script setup lang="ts">
import { GridPaper, vGroundClear } from "@mkbabb/glass-ui/grounds";
</script>

<template>
    <main class="relative">
        <GridPaper class="absolute inset-0" />
        <h1 v-ground-clear class="relative">A page on ruled paper</h1>
    </main>
</template>
```

The fonts come in two optional entries. `styles/fonts` declares Plus Jakarta Sans and Fira
Code; `styles/font-files` declares those and IBM Plex Sans. Each face points at its WOFF2 file,
so your bundler copies the files and the browser downloads a face only when your text uses it.
Both draw with `font-display: swap`: the text shows at once in a face the machine has, scaled to
the brand face's width, and changes when the file lands. Import the sheet from CSS or from a
script, not with `?url`: a `?url` import copies the sheet and not the files it points at. With
`@tailwindcss/postcss`, import it from a script: that plugin inlines an `@import` and leaves its
URLs as they were.

To have the brand face land sooner, preload its Latin file. With Vite:

```ts
import jakarta from "@mkbabb/glass-ui/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2?url";
```

```html
<link rel="preload" as="font" type="font/woff2" crossorigin href="<the jakarta URL>" />
```

The files are at `@mkbabb/glass-ui/fonts/*` if you declare the faces yourself. If you link the
package with `file:` in development, add the linked package's `dist` to Vite's
`server.fs.allow` so the dev server may serve them.

To set your text in IBM Plex Sans:

```css
:root {
    --font-stack-text: "IBM Plex Sans", system-ui, sans-serif;
}
```

Plus Jakarta Sans and Fira Code are upright only. IBM Plex Sans ships an
upright and an italic face. Three utilities ask for an italic anyway — `text-math`, `text-math-body` and
`fourier-f`, because mathematical italic is notation — so they are
SYNTHESIS-DEPENDENT: the browser obliques the roman face for them. The library
declares no `font-synthesis`, so the UA default (`auto`) applies and they paint.
If your app sets `font-synthesis: none` at the root, those three lose their slant.
`text-caption` is upright; add `italic` beside it if you want the slant back.

## Documentation

The authoritative canon lives under [`docs/canon/`](./docs/canon/), with the
consumer-facing migration path in [`MIGRATION.md`](./MIGRATION.md):

- [`docs/canon/structure.md`](./docs/canon/structure.md) — the `src/` tree map
- [`docs/canon/glass-system.md`](./docs/canon/glass-system.md) — the glass tier ladder + adaptive-legibility axes
- [`docs/canon/exports-and-subpaths.md`](./docs/canon/exports-and-subpaths.md) — the public-surface layering + the `manualChunks` recipe
- [`docs/canon/dependencies.md`](./docs/canon/dependencies.md) — the peer set + the keyframes/value.js spine
- [`docs/canon/conventions.md`](./docs/canon/conventions.md) — TypeScript / token / ring conventions
- [`docs/canon/motion-system.md`](./docs/canon/motion-system.md) — the spring/bezier motion canon
- [`DESIGN.md`](./DESIGN.md) — the storybook category index

Of that, only `MIGRATION.md` ships. `package.json` declares `files: ["dist", "MIGRATION.md"]`, so an install carries `dist/`, `MIGRATION.md`, this README and the licence — nothing else; the migration guide for the version you pinned is at `node_modules/@mkbabb/glass-ui/MIGRATION.md`. Read `DESIGN.md` and `docs/` on GitHub.

## Build

```bash
npm run dev             # storybook demo (multi-page, dock + carousel navigation)
npm run build           # library → dist/glass-ui.js + index.d.ts + per-subpath chunks
npm run typecheck       # vue-tsc --noEmit
npm run payload         # what each entry loads, against its bound (after a build)
```

## Storybook

`npm run dev` launches a Vue 3 storybook under `demo/` covering every primitive, container, navigation element, data component, feedback pattern, motion demo, composable, and composition. A vertical `GlassDock` rail drives category navigation; a horizontal `Carousel` pager drives stories within a category. Keyboard: `[`/`]` prev/next story, `{`/`}` prev/next category, `,` configurator, `?` keyboard help. A dismissible right-side `Sheet` lets you live-edit font/scale/hue/grain/radius/density/cartoon-shadow/dark tokens against `:root`. See `DESIGN.md#storybook-demo` for the full category index.

## Structure

The source tree follows the concise ownership map in [`docs/canon/structure.md`](./docs/canon/structure.md):

```
src/
├── index.ts          # curated root barrel
├── components/       # flat, owner-colocated component families + _shared
├── composables/      # shared composable families
├── styles/           # global tokens, glass substrate, and utilities
├── fonts/            # packaged font assets
└── html-attributes.d.ts
```

## Subpath imports

Beyond the vueuse-free root barrel, the library ships flat, independently
tree-shakable JS subpaths plus CSS and font entries. The semantic entry graph in
`scripts/lib/subpath-policy.mjs` feeds the build and generated `package.json`
exports; `scripts/verify-export-types.mjs` checks the emitted declaration paths.

```ts
// vueuse-bearing subpaths (the SCC-trap closure — the root barrel does not
// re-export these symbols)
import { useGlobalDark } from "@mkbabb/glass-ui/dark";
import { registerShortcut, useRegisteredShortcuts } from "@mkbabb/glass-ui/keyboard";
import { useCarousel } from "@mkbabb/glass-ui/carousel";
import { Input } from "@mkbabb/glass-ui/input";
import { Textarea } from "@mkbabb/glass-ui/textarea";

// per-package subpaths — substrate isolation
import { GlassDock, DockLayerGroup, DockLayer } from "@mkbabb/glass-ui/dock";
import { DarkModeToggle } from "@mkbabb/glass-ui/dark-mode-toggle";
import { Aurora, useAurora } from "@mkbabb/glass-ui/aurora";
import { GridPaper, useGrounds, vGroundClear } from "@mkbabb/glass-ui/grounds";
import { Configurator, useConfiguratorState } from "@mkbabb/glass-ui/configurator";
import { Popover, PopoverTrigger, PopoverContent } from "@mkbabb/glass-ui/popover";
```

There is no `/clipboard` subpath. `useClipboard` and `writeClipboard` ship on `/dom` and on
the root barrel; `useClipboard` returns `{ status, copy, invalidate }`, where `status` is a
`ComputedRef<ClipboardStatus>` — the `copied` boolean was removed at 7.0.0, and the
equivalent is `status.value === "success"`.

`useRootScrollLock(active)` also ships on `/dom` and on the root barrel. It holds the page
still while `active()` is true, through the one counted lock glass's own holders take: the
modal scrim, `ExpandableContainer`, and, opened by touch, a menu, a select, a popover or a
non-modal Sheet or Dialog. So a site's hold and glass's never undo each other: the page moves
again once the last hold lets go. If a finger is on the screen then, the page waits for it to
lift, so a press that closes a view mid-swipe does not scroll the page under it. Inside a
component the hold also ends when the component unmounts.

Two presses do not wait, and the page lets go under the finger as it did before:
- a press the lock hears too late. A site's own `pointerdown` listener on `window`, in the
  capture phase and put on before the page's hold began, runs before the lock's, so a view
  it closes lets go before the lock knows of the finger;
- a press inside a closed shadow root whose pressed element leaves the page on the press.
  The lock cannot follow an element inside a closed root. If that element leaves once the
  touch has begun, the page stays held after the lift until the next touch begins.

```ts
import { useRootScrollLock } from "@mkbabb/glass-ui/dom";

useRootScrollLock(() => filtersOpen.value);
```

The v0.9.x nested subpaths `@mkbabb/glass-ui/composables/dark` and
`.../composables/keyboard` were flattened to `/dark` and `/keyboard` at v1.0.
The demo-only `/pagination` and `/virtual` subpaths are retired. The 5.0.0 export
reshape also dropped the pure-types `/api` discovery layer; see `MIGRATION.md`
for the owning-family re-home table.

## Glass Token System

Five tiers with 1:1 alignment across opacity, blur, background, border, and shadow. Each tier defines `--glass-{opacity,blur,bg,border,shadow}-{tier}`; consumers override the primitives at `:root` to tune intensity. `--glass-level` (a typed inheriting `@property`) is the ONE opacity+blur knob — `level=1` is the hand-tuned ladder, `level=0` is the opaque escape.

| Tier     | Class             | Use                                           |
| -------- | ----------------- | --------------------------------------------- |
| Wash     | `.glass-wash`     | Dock backgrounds, input fills, hover overlays |
| Quiet    | `.glass-quiet`    | Inline workspace chrome                       |
| Resting  | `.glass-resting`  | Cards, content containers                     |
| Floating | `.glass-floating` | Popovers, tooltips, dropdowns                 |
| Overlay  | `.glass-overlay`  | Dialogs, command palette, modals              |

A tier class paints. It sets no position and no corner, so an element of yours that is `fixed`, `absolute` or `sticky` wears one as it is, with its own radius (`rounded-card` is the corner a plate takes). `Surface` is the same plate with both: the card's corner, and a box that holds a positioned child.

**Seated controls.** A plate that hosts controls as its chrome carries `data-seats`: a SegmentedTabs track, a ToggleGroup item, an Input or Textarea and a Select trigger inside it draw no plate of their own (no fill, rim, recess or backdrop). A field or a Select trigger there is one edge in the perimeter ink, so a field shown with neither a placeholder nor an icon still reads as a field. A selected tab and a selected toggle item stand by their flat tint and a heavier word. The seat carries the perimeter rung at 0.55, the page's own value, so every edge in it that reads the rung (a checkbox's, a radio's and a switch's too) holds 3:1 or more against a glass plate. The Popover's content and the GlassDock seat their controls; put `data-seats` on a plate of your own to seat glass controls in it.

**A toggle's own colour.** `--toggle-tint` on a ToggleGroupItem, or on the group, colours the item while it is on: the fill at 20%, 13% in dark, and the words in the same hue, with a rim at 55% under `prefers-contrast: more`. The words' lightness and chroma are bounded, so any colour reads 4.5:1 or more, hovered too, on the page and inside a Popover over any ground. Unset, a pressed item takes the warm tint, `--control-tint`, under words in the page's ink. Your own `background-color` on a pressed item replaces the fill; `--toggle-tint` spares you the rule.

**The dark toggle's colour.** `DarkModeToggle` draws a gold star by day and a gold crescent by night. `--toggle-tone` on it, or on anything round it, is its colour: `var(--foreground)` draws both in the page's ink.

**The lens.** A SegmentedTabs' mark lifts as a small lens while it is dragged or pressed, and lands on the nearest tab. `:lens="false"` slides it flat.

**Glass with no GPU.** Where a browser composites on the CPU, one full-bleed blurred plate halves the frame rate. Add `glassPowerSyncScript()` (from `@mkbabb/glass-ui/dark`) to your document head beside `darkModeSyncScript()`, and call `confirmGlassPower()` once your app has mounted. A browser with neither WebGL nor WebGPU then carries `data-glass-power="low"` on `<html>`, and every plate paints as the solid card with no blur, as it does under Reduce Transparency. A browser that draws WebGL in software reads as capable and keeps the blur. The mark does not reach a shadow root: its rules start at `:root`, which matches nothing in there. Set `--glass-level: 0` on the host for solid cards inside one; set on the page round it, it stops at the host in some WebKit builds.

**The glass bound.** `--glass-bound` is the least alpha at which glass's own words on a plate read 4.5:1 over any ground: the page's ink, its quieter inks, the error red, `--primary` and `--info`, which menus, popovers, hints and a Select's list lift in dark to hold it, in their own hue. Those plates stand on the bound. In light `--success`, `--warning` and `--info` are for a glyph or a rule, not for words: they read about 3.4:1 on a card. A text colour of your own is yours to check. The bound follows `--glass-veil-base` up: `1` makes every plate solid, menus included. Give it to a glass surface of your own that carries text over a picture or a chart: `--glass-veil-tier: var(--glass-bound)`.

**The opaque tier.** `data-glass="opaque"` on `<html>` (`document.documentElement`) turns every glass surface solid, a dock included, with no backdrop blur and no under-shadow, through the rules a reader's reduced-transparency setting uses; the deep rung and the veil, which that setting leaves a zero-radius blur, lose their backdrop filter too. It sets custom properties only, so the page's own background stays as it is, and a flip while the page is shown eases over the effect clock: the level tweens at the root, and a blur leaves the page once the level reaches 0. Set it on the root element: the plate tokens are declared there, and on any other element the attribute does nothing. It differs from `data-surface="opaque"`, which paints the one element that carries it as a card.

Convenience classes bundle a tier with a shape: `.glass-card` (resting + offset card shadow, with your own corner) and `.glass-pill` (resting + pill radius + press feedback). Commands use `<Button>` so geometry, semantics, focus, and press behavior retain one owner. See [`docs/canon/glass-system.md`](./docs/canon/glass-system.md) for the adaptive-legibility axes (`--glass-tint-*`, `--glass-accent`, the dark transmissive-material arm).

## Design Tokens

`src/styles/tokens/` defines the shared `:root` properties consumed by all style modules and components — duration, easing (`--spring-{smooth,snappy,bouncy,gentle}` + `--spring-<name>-duration` clocks, and `--spring-<name>-arrival-duration`, the time to within 1 % of the end, for work that waits on a motion to land), z-index, radius (primitive + semantic), shadows (composed via `color-mix(in srgb, var(--shadow-color) N%, transparent)`), the 5-tier glass ladder, paper/grain textures, the `--surface-tint-*` family, and the warm-chroma color palette. These are declared in a plain unlayered `:root`, which beats every layered consumer `:root`: re-declare one in an unlayered `:root` of your own, or on an element below `:root` in any layer, and every reader downstream follows; a `:root` inside `@theme` or any `@layer` loses to the package root. Font registers are the one exception and live in the theme layer — re-declare `--font-serif-math` in your own `@theme`, and rebrand `--font-text` / `--font-display` there or through `--font-stack-text` / `--font-stack-display` on an unlayered `:root` (`MIGRATION.md`, _The token-root contract_ under 10.0.0).

**Every other rule the package ships sits in `@layer components.glass` or `@layer utilities.glass`**, inside your `components` and `utilities`, and `./styles` and each part's sheet open with `@layer theme, base, components.glass, utilities, reduced-motion, print;`. So a rule of yours in `@layer components` beats every rule of a part's stylesheet and every component class of `./styles`, at any specificity and whichever sheet loads first. What a part sets with a utility class of its own, such as a Badge's weight or a SelectTrigger's side padding, stands over all of `components`: change it with a class on the part, or with a rule in no layer, which beats both. The rules for a disabled or an invalid control are the exception: they sit in `utilities` and outweigh a class you write for no state or for one other. What stays outside the layer: the token roots above, the `@utility` / `@theme` / `@property` / `@font-face` / `@keyframes` at-rules. `!important` runs the other way across layers: a library `!important` beats yours unless yours sits in a layer ordered before `components`.

**Bridge names are not tokens, and overriding one does nothing.** `src/styles/theme/bridges.css` is a single `@theme inline` block mapping Tailwind theme keys onto those tokens: `--shadow-glass-*`, `--color-*`, `--text-*`, `--spacing-icon-*`, `--blur-glass-*` and nine more families (`--z-*`, `--font-*`, `--leading-*`, `--tracking-*`, `--transition-*`, `--ease-*` among them). Their job is to generate utilities — `shadow-glass-quiet`, `blur-glass-wash`, `size-icon-md` — with the referenced value substituted in place, and `inline` is what stops them minting a second spelling of the same value. A theme key reaches your built CSS as a custom property only when something in that build reads it with `var()`; nothing in this library's own build reads the shadow, blur or icon bridges, so none of them emits here; the shadow family also measures zero in four independently compiled consumer bundles. `var(--shadow-glass-quiet)` therefore resolves to nothing. Override the `tokens/` spelling instead:

```css
/* the override point — a plain :root token, always emitted */
:root {
    --glass-shadow-quiet: 0 1px 3px rgb(0 0 0 / 0.08);
    --glass-shadow-resting: 0 4px 12px rgb(0 0 0 / 0.1);
}
```

Five of the six shadow rungs are bridged: `--glass-shadow-capsule` has no `--shadow-glass-capsule` and no utility, only the token.

**Shadow tokens.** These are the shadow tokens you can set, and each is stable within a major version. Re-declare one on an unlayered `:root`, or on any element to scope it to that subtree. No tier casts a soft shadow by itself: each is clear (`0 0 #0000`) until you set it, and only the cartoon stamps draw. A dock has none to set.

| token | what it shadows |
| --- | --- |
| `--shadow-color` | the colour every elevation shadow mixes from |
| `--glass-shadow-wash`, `--glass-shadow-quiet`, `--glass-shadow-resting`, `--glass-shadow-floating`, `--glass-shadow-overlay` | the five glass tiers, one complete `box-shadow` list each |
| `--glass-shadow-capsule` | capsule chrome (segmented pills); it defaults to the floating tier |
| `--glass-under-shadow-quiet`, `--glass-under-shadow-default`, `--glass-under-shadow-vivid` | the small shadow under the liquid fill; a glass tier's shadow is its `--glass-shadow-<tier>` |
| `--shadow-cartoon`, `--shadow-cartoon-hover`, `--shadow-cartoon-sm`, `--shadow-cartoon-md`, `--shadow-cartoon-lg` | the offset stamp of cartoon cards |

Every other `--shadow-*` name in the stylesheets is internal and may change in a minor release.

**The easing seam.** `<EasingCurve>` writes `--easing-curve-accent: var(--motion-accent, var(--viz-legendre))` on its own wrapper, so that name is already bound on the curve's subtree and an ancestor's `--easing-curve-accent` never reaches it. The one free arm is `--motion-accent`: set it on or above the curve to re-point the accent.

**The plate pads.** A plate's padding belongs to its role and is the same at every width: `--pad-room` (20px) in a Dialog, a Sheet and a room Card, `--pad-plate` (12px) in a Card, a menu, a popover and a toast, `--pad-plate-sm` (8px) in a small Card and a hint. Both of the larger two follow `--radius-surface` once it passes them. The `--space-*` rungs are the gaps, and they step down under 768px, so content that bleeds to a plate's edge pulls out by the pad, `margin-inline: calc(-1 * var(--pad-room))`.

**The base size.** `--ui-base-size` is the one length glass is drawn from: every size, gap, corner and type step glass states in `rem` ships as a multiple of it. Unset, it is `1rem`, so glass follows the page's root and the reader's own text size. A page whose root is not 16px sets one line and glass keeps its size there:

```css
:root {
    --ui-base-size: 16px;
}
```

Set it where the tokens resolve, on `:root`, or on `:host` in a shadow root that loads the sheet; on an element below that it reaches the parts' own rules and not the tokens. `14px` draws glass as a 14px root would. Write it as one `px` or `rem` length. Your own Tailwind spacing utilities follow it too, since they and glass's parts read one `--spacing` step: under a 14px root and a 16px base your `p-4` goes from 14px to 16. Leave `--spacing` alone, or glass's parts leave the base with yours; a length of your own that should stay on the root is written out, `p-[1rem]`. Three things don't follow it: a `@media` or `@container` width, the 44px touch target, which never goes under 44px, and what glass states in `px` (hairlines, and the 4, 6 and 12px corners). A base in `px` no longer follows the reader's text-size setting, so prefer `rem` wherever your root allows it.

## Typography

Type scale based on √φ ≈ 1.272 (modulated golden ratio); each step is φ^(n/2) of the base. Semantic classes run `.text-micro` → `.text-body` → `.text-heading` → `.text-title` → the audacious `.text-display-*` ladder. `text-xs`, `text-sm`, `text-base` and the rest of Tailwind's own steps keep Tailwind's sizes in your site (`text-sm` is 14px on a 20px line); glass's parts use none of them, so your theme's `--text-*` never resizes a part.

## Target size

Three mechanisms carry the WCAG-2.5.5 44px floor, and a consumer reaches all
three. `--control-floor` is the clamp seam in the height cohort: `0px` at
desktop, lifted to `--touch-target` (`2.75rem`) under `pointer: coarse`, and
every `--control-h-xs|sm|md|lg` rung is a `max()` against it, so no `--ui-scale`
below 1 can drop a control under the floor. `[data-control-target]` is the
attribute opt-in — one shared rule in `styles/utilities/responsive.css` floors
both axes of any element wearing it under coarse pointer, and you can put it on
your own interactive faces. Glass's own controls (Button, the Select trigger,
Timeline's marks, ExpandableContainer's toggle, SortableList's handle, the Slider) take the target
as a hit area around them instead. On touch each keeps the size its own tokens or your
`height` give it, a finger lands on it up to 22px from its centre, and the area adds
nothing to a scroller's width. Beside another control the area stops at that control's
edge, so a press on what a control paints is always that control's; leave 44px between
centres where each should have its full target. A `label` that names the control doesn't stop it.
A Slider at `sm` is 12px tall, so its area is most of its target: give a slider's row
`min-block-size: var(--touch-target)` where a button or a link stands closer than that, or where
the row clips. `LabeledField` holds that room for you. A scroller or an
`overflow: hidden` box cuts the area where it cuts the control, and so does `overflow: hidden`
on the control itself. A Button is never shorter than its `size`,
on touch as with a mouse (50px and 40px at `md`), so `h-8` alone doesn't shrink one:
take a smaller `size`, or set `min-h-8` with it. A Button drawn `as-child` holds nothing but your element,
so it keeps the attribute's floor. `.control-bit` is the binary-control register
(checkbox · switch · radio): the host itself is the ≥44 seat, in flow, and the
paint sits on the smaller `.control-bit__face` child — so the rect the pointer
hits is the rect `getBoundingClientRect` reads, and the paint stays small.

## Growing from what was pressed

What a press opens can start as the box that was pressed and go back into it. Nothing is scaled, a
press in flight turns it round from where it is, and Reduce Motion fades it in place. A bigger move
takes longer: 227 ms up to 395px, by the edge that goes farthest, 267 at 756px, and 334 from 1846px on.
The way back keeps the same clock, and a plate that rests away from what was pressed is home sooner on it.
It's off until you ask:

| Part | Write | It grows from |
|---|---|---|
| `Popover`, `DropdownMenu`, `Select` | `grow`; from a dock, nothing | its trigger; a Select lays the chosen option where the value stood. `:grow="false"` turns it off in a dock |
| `Popover`, `DropdownMenu` | `:origin="button"` | an element of yours, a rect, or a function that returns either; its trigger or its `reference` still places it |
| `Dialog`, and a `SheetContent` in it | `grow` | its `DialogTrigger` |
| | `:origin="row"` | a row, a card or a mark of yours; a rect; or a function that returns either |
| `ExpandableContainer` | `:origin="card"` | the card, whose content moves into the enlarged plate |

An `origin` is read at the open and again at the close. One that is gone or out of view leaves a
Dialog, a Popover or a menu to fade where it stands and a Sheet to slide to its edge. A Popover or a menu that rests
beside its `origin` leaves it in its place, and one that covers it keeps it away until the plate is back. A Select's phone sheet and a Sheet
with `detents` keep their own opening. See the [Dialog](./src/components/dialog/README.md) and
[ExpandableContainer](./src/components/expandable-container/README.md) pages.

## Placing what opens

`PopoverContent`, `DropdownMenuContent`, `SelectContent` and `TooltipContent` take the same props:

| Prop | Default | What it says |
|---|---|---|
| `side` | `bottom`; a hint `top` | the side of the trigger it opens on |
| `side-offset` | 4; a hint 8 | its gap to the trigger, in px |
| `align`, `align-offset` | `start`, 0; a popover and a hint `center`, 0 | which edge of the trigger it lines up with, and how far off |
| `:collision-padding` | 16 | how far it keeps from the window's edges, in px: one number, or one per side (`{ top: 8, bottom: 4 }`), where a side left out keeps none |

With `grow` a `Popover` or a `DropdownMenu` lies over its trigger: `side` is the way it grows, `align` the
corner it shares, and it keeps the trigger's own distance from the window's edge, up to 16px. An `origin`
changes none of them. A `Select` with `grow` lays its chosen row over the value and keeps 16px from the
window's edges. None of these props moves it, or a Select's phone sheet; on a phone `side-offset` and
`:collision-padding` still count in whether a short list fits or takes the sheet.

## Closing a surface

Close a dialog, sheet, popover, menu, select, tooltip or toast through its `open`
state and leave it mounted: it stays on screen through its exit and removes itself
when the exit has finished. Unmounting it with `v-if` in the same tick as the close
cuts the exit, so the surface vanishes in one frame. A surface reopened during its
exit turns back from where it is.

To act once a surface is gone, listen for `leave-finished`. `Dialog`, `Sheet`,
`Popover` (and its hover card), `DropdownMenu` (and `ContextMenu`), `Select`,
`Tooltip` and `Toast` content emit it once per close, after the exit's last frame, and never for a close
that a reopen turned back. The content element also dispatches it as a DOM
`CustomEvent` that bubbles and is composed, so a listener on a shadow host hears a
surface mounted inside its shadow root, with the surface's kind in
`detail.kind` (`dialog`, `sheet`, `popover`, `hover-card`, `menu`, `select`,
`tooltip` or `toast`). If the surface is unmounted before its exit ends, it fires at
the unmount.

```vue
<DialogContent @leave-finished="selection = null">…</DialogContent>
```

## Conventions

- TypeScript `strict:true`, `verbatimModuleSyntax:true`; `moduleResolution:bundler`, `target:ES2022`, `lib:ES2023`
- `import type` for all type-only imports; named exports only, no defaults
- reka-ui primitives for polymorphic/accessibility behavior; typed semantic props and owner-colocated CSS for component appearance
- Color tokens are **complete `hsl()` colors** — `--primary: hsl(24 10% 10%)`, consumed directly as `var(--primary)`. NEVER `hsl(var(--token))` (double-wrapping is invalid and never paints); for an alpha derivative use `color-mix(in srgb, var(--token) N%, transparent)`
- `cn()` normalizes Vue-compatible class values and applies a small conflict-bucket deduplicator

See [`docs/canon/conventions.md`](./docs/canon/conventions.md) for the full set.

## Dependencies

All runtime deps are peer — glass-ui declares them in `peerDependencies` and ships none in its own `dependencies` bundle, so the consumer's single Vue / Tailwind / reka-ui spine is reused rather than re-vendored.

| Package                             | Role                                                              |
| ----------------------------------- | ----------------------------------------------------------------- |
| `vue` ^3.5.25                       | Framework                                                         |
| `reka-ui` ^2.10.1                   | Headless UI primitives                                            |
| `tailwindcss` ^4.0                  | Utility CSS                                                       |
| `@lucide/vue` ^1.16.0               | Icon set (the renamed v1 package; was `lucide-vue-next` pre-v1.0) |
| `@mkbabb/keyframes.js` ^6.6.1       | Spring/keyframe runtime                                           |
| `vue-component-type-helpers` ^3.0.3 | Emitted-declaration helper types                                  |
| `@vueuse/core` ^14.0                | useDark, createGlobalState, useEventListener                      |
| `@mkbabb/value.js` ^4.0.0           | Color and easing capabilities (optional peer)                     |
| `typescript` >=6.0                  | The declarations read its DOM library (optional peer)             |

npm refuses an install beside TypeScript 5, optional peer or not. See [`docs/canon/dependencies.md`](./docs/canon/dependencies.md).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The README shape follows the perimeter-level
[canonical README shape](./docs/precepts/canonical-readme-shape.md).

## License

[MIT](./LICENSE) © 2026 Mike Babb.
