# Motion ownership

`@mkbabb/glass-ui/motion` publishes Glass-owned Vue bindings and the semantic
spring register. It does not republish the keyframes.js engine.

```ts
import {
    SPRING_PRESETS,
    springPreset,
    useSpring,
    useElementMorph,
} from "@mkbabb/glass-ui/motion";
```

Engine primitives come directly from their authority:

```ts
import { NumericAnimation, SpringProgress } from "@mkbabb/keyframes.js";

const preset = springPreset("dock");
const spring = new SpringProgress(preset);
```

There is intentionally no CSS-token-to-JavaScript curve table. CSS recipes read
their `--spring-*` and `--ease-*` tokens; JavaScript consumers read
`SPRING_PRESETS` or import an upstream callable directly.

`@mkbabb/glass-ui/motion-core` contains the engine-free helpers. The published
`@mkbabb/glass-ui/easing` family is the separate authoring boundary: `EasingCurve`
displays a curve and `EasingPicker` authors one, both accessible Vue chrome, while
value.js owns their curve math.

Source leaves are grouped by mechanism under `spring/`, `scroll/`, `number/`,
`reveal/`, `pointer/`, `morph/`, and `core/`. Those directories are internal;
consumers use the two package entries above.

## The scroll latch

`v-latch`, on `@mkbabb/glass-ui/motion-core`, shows a unit as it arrives from either
edge and hides it once it is out of view, so a page read back up comes in again from
the top:

```vue
<script setup>
import { useScrollLatch, vLatch } from "@mkbabb/glass-ui/motion-core";

// The page's top bar, 56 px tall, and a phone's bar at the foot, 64: units under them are
// out of view.
useScrollLatch({ inset: 56, foot: 64 });
</script>

<template>
    <article v-for="card in cards" :key="card.id" v-latch>…</article>
    <figure v-latch="'fade'">…</figure>
</template>
```

- A unit comes in from the foot once a quarter of it shows, or a quarter of the root's
  height for a unit taller than the root, and from the top once it reaches 64 px under
  the bar (`line`). It goes out once it is wholly out of view by either edge.
  With `upward: false` only the foot sends a unit out, so a page read back up finds its
  units in.
- `foot` is the height of a bar stuck at the root's foot, as `inset` is the top bar's:
  a unit under it is out of view, and the quarter that brings a unit in is counted above
  it. It is 0 by default, and takes a ref, so a bar that comes and goes passes its height
  while it stands.
- `rise` (the default) moves 6 px (`--scroll-reveal-rise`) from the edge it comes in by,
  with a fade, over 120 ms; siblings that come in together follow 40 ms apart, the sixth
  and later together. `fade` is opacity alone over 200 ms. The way out fades where the
  unit is. Every move starts from what is on screen, so a unit turned mid-way goes back
  from where it is, and a unit keeps its own `translate`. The clocks follow
  `--motion-tempo`.
- The state is `data-latch="in"` or `"out"`, and `data-latch-from` names the edge
  (`start` or `end`). Each is written once a flip, never while the page merely scrolls.
- The state is written under Reduce Motion, in print and in forced colours too, where
  glass hides nothing. A rule of yours that leaves a part undrawn while its unit is out
  needs the media query glass's own rule has, or the part stays blank there:

  ```css
  @media screen and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
      [data-latch="out"] .bars {
          scale: 1 0;
      }
  }
  ```
- A unit that is out is hidden and takes no pointer, nor does anything in it, whatever
  `pointer-events` a part inside sets, `::before` and `::after` included, so the part
  of it still on screen is neither hovered nor
  pressed. A control there that takes the keyboard focus brings its unit in where it
  is; a unit the focus reaches while wholly out of view (a focus that does not scroll,
  as an overlay's returning focus is) comes in once any of it shows. A unit that holds
  the focus stays in until the focus leaves; it is then read again, so one wholly out
  of view goes out and arrives with its siblings. A unit in view at first paint is in at
  once; nothing moves. Under Reduce Motion, in print and in forced colours no unit is
  hidden.
- A unit you hold stays in the same way: `v-latch="{ held: pinned }"` (with
  `kind: 'fade'` for the fade), or `observe(el, listener, { held })`, where `held` is a
  boolean, a ref or a getter (a figure with a pinned card, an open menu or a drag under
  way). A hold taken while the unit is out brings it in once any of it shows; when the
  hold turns false the unit is read again, so one wholly out of view goes out and arrives
  with its siblings. The hold writes no attribute and reads no style.
- The options belong to the scroll root. Each call sets the ones it passes, over those
  another call set, until its component unmounts; then the root goes back to what the
  calls still mounted set. A shell can set `inset` and `foot`, and a page `upward: false`.
- For a scrolling box rather than the page, `useScrollLatch({ root: boxRef, inset })` in
  the component that owns the box; the units inside it find it.
- The motion is a Web Animation on the unit, so the unit's own `transition` list (a
  Card's hover, a surface's theme change) stays whole. The hidden state is in the
  `components` layer, so a site's own `opacity` on a unit, unlayered or in
  `utilities`, shows it while it is out, as does an entrance that holds its opacity
  (an Alert's). Such a unit is on screen while it is out, so the latch neither fades
  nor moves it. To reveal an Alert, latch a box around it.
- A latched unit that is out takes no pointer, nor does any box in it, whatever
  `pointer-events` a normal declaration of the site's gives it or its parts; a unit that
  must stay live is held.
- Headless: `useScrollLatch().observe(el, ({ state, from, first, step, room }) => …)`
  gives the same flips to a motion of your own, under the root the unit belongs to, as
  `v-latch` finds it (pass `root` to choose one). `room` is how far a unit that comes in
  can move toward its edge and still show; a motion that starts farther out takes it out
  of view again. An element can carry `v-latch` and a listener of yours at once, and
  each is told; a listener that throws is reported and the others are still told.

## Motion law

- Spatial motion uses a named spring and its matching
  `--spring-<name>-duration`.
- Effects motion uses `--ease-*`.
- Enters couple spatial motion with a fade; exits never overshoot.
- Reduced motion keeps meaning and final state while dropping spatial travel.

The live `/motion/curve-gallery` route is a Glass motion lab: it exercises the
real preset table, direct keyframes.js playback, the shipped overlay transition
register, and the `/easing` authoring components without mirroring either
upstream catalogue.
