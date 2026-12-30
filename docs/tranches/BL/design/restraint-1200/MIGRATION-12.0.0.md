### The press, the hover and the light

- **A control answers a press in tone, at one size.** By pointer, finger or key, a thin layer in
  the colour of its words fades in over its fill and under those words, and nothing shrinks. The
  layer is glass's own, so a Button, a Select or a Chip you have painted yourself still answers:
  your `background`, the shorthand too, leaves the press where it is, and there is nothing to
  write. While a part is pressed it carries `data-press`, for at least 120 ms so a tap is seen.

- **That layer is the part's `::before`.** If you draw something there, on a Button, a Select's
  button, a Toggle, a Chip, a row, an Accordion's header or the DarkModeToggle, glass's place,
  size and clear opacity now reach it, and it can vanish. Move it to `::after`, with `order: -1`
  where it stood before the words, or start its rule clean and give the press yourself:

  ```diff
  - .mine::before { content: "↑"; }
  + .mine::after { content: "↑"; order: -1; }
  ```

  ```css
  .mine::before { all: unset; content: "↑"; }
  .mine:active { background-color: color-mix(in oklab, currentColor 12%, transparent); }
  ```

  A Chip that is `selectable` draws its light in `::after`, so begin that rule from `all: unset`
  as well. For no press on one control, write `.mine::before { content: none; }`. Each of these
  parts is now a positioned box and a stacking context of its own, a quiet Button included: a
  child you place absolutely stands in it.

- **A control of your own that wore `tap-squish` gives its own answer.** List what it changes in
  its `transition`, so the press eases in:

  ```diff
  - <button class="mine tap-squish">
  + <button class="mine">
  ```

  ```css
  .mine { transition: background-color 180ms var(--ease-standard); }
  .mine:active { background-color: color-mix(in oklab, var(--foreground) 12%, transparent); }
  ```

- **`data-press` on a part of glass's reads as a press**, whatever its value. If you mark a
  Button, a Chip or a menu's row with that name for a reason of your own, it stands pressed all
  the time: give your mark another name.

- **A control of your own built from `chipVariants({ interactive: true })` presses as a Chip
  does.** Take `tap-squish` off it and write nothing in its place. One that is chosen shows it by
  its band, which wants `data-selectable` beside its `data-state="on"`.

- **`useLiquidPress` is removed from `@mkbabb/glass-ui/motion`**, with its types
  `UseLiquidPressOptions` and `UseLiquidPressReturn`. Delete the call, its `handlers` and its
  `pressStyle`, and give the element an `:active` fill as above.

- **`press` is no longer a spring preset.** `springPreset("press")` throws, `SPRING_PRESETS` has
  five rows, and `SpringPresetName` has no `"press"`. The curve `--spring-press` and its clocks
  stay in the stylesheet, for a small part's own change. To keep a spring of your own on that
  pair, write it out:

  ```diff
  - useSpring(target, springPreset("press"));
  + useSpring(target, { response: 0.2, dampingFraction: 0.8 });
  ```

  `engageRung("hover")` and `engageRung("press")` now give `spring: null` and one channel,
  `"luminance"`.

- **`--scale-press-dock` is still declared**, at `0.96`, for the dock's seats. It used to follow
  `--scale-press`; set it by its own name.

- **A hover scales nothing.** A Timeline's mark, a dialog's close button and a PagerDots pip
  answer a pointer by their fill alone.

- **The light that followed the pointer is gone**, and with it the still light on a control that
  is on or open. A glass Button with `aria-pressed="true"`, `aria-current="page"` or
  `aria-expanded="true"` holds the press's fill in its place. A plate of your own that marked one
  of those states by the light (a Card or a Surface, or a `.glass-floating`) needs a fill of its
  own. Delete the directive, the calls and any rule that set one of the tokens to zero:

  ```diff
  - import { useSpecularTracking, vSpecular } from "@mkbabb/glass-ui";
  - <div v-specular class="glass-floating glass-specular-track">
  + <div class="glass-floating">
  ```

| Removed | Write |
|---|---|
| `tap-squish` | nothing; an `:active` fill where the element had no other answer |
| `scale-on-hover` | nothing; a `:hover` fill |
| `--scale-press` | nothing; the literal `0.96` where you mean to keep a press scale of your own |
| `--scale-press-sm` | nothing; the literal `0.97`, as above |
| `--scale-hover` | nothing; the literal `1.08`, as above |
| `useLiquidPress` | an `:active` fill |
| `springPreset("press")` | `{ response: 0.2, dampingFraction: 0.8 }`; in a stylesheet, `--spring-press` as before |
| `vSpecular` | nothing |
| `createSpecularWriter` | nothing |
| `useSpecularTracking` | nothing |
| `.glass-specular-track` | nothing |
| `--glass-specular-size` | nothing |
| `--glass-specular-x` | nothing |
| `--glass-specular-y` | nothing |
| `--glass-specular-intensity` | nothing |
| `--specular-x` | nothing |
| `--specular-y` | nothing |
| `--specular-intensity` | nothing |

### Entrances and exits

- **A surface enters and leaves sharp, by one motion and its fade.** Nothing blurs its own
  pixels or stretches on the way in or out. A dismissed Toast fades without the blur over its
  words. `--enter-overlay-slide` stays: a Popover, a hover card and a Toast move by that slide
  alone. A menu grows from its trigger and never read a slide, so `--enter-menu-slide` goes.

- **`.liquid-enter` rises and fades**, and takes `--lq-enter-rise`, `--lq-enter-duration`,
  `--lq-enter-step` and `--i` as before. For an entrance that stretches, write a keyframe of
  your own.

- **`.glass-reveal` with `data-motion="reduced"` scales from 0.97 and no longer slides as well.**

- **`inkBlurFraction` leaves `@mkbabb/glass-ui/motion-core`**, and `VAPORIZE_CONSTANTS` loses
  `inkBlurHeightRatio`. They described the Toast's blur.

| Removed | Write |
|---|---|
| `--lq-enter-blur` | nothing |
| `--lq-enter-origin` | nothing |
| `--lq-stretch-x` | nothing |
| `--lq-stretch-y` | nothing |
| `--glass-reveal-blur` | nothing |
| `--enter-overlay-blur` | nothing |
| `--enter-menu-blur` | nothing |
| `--enter-menu-slide` | nothing |
| `--enter-tooltip-blur` | nothing |
| `--top-layer-enter-blur` | nothing |
| `--vap-ink-blur` | nothing |
| `--vap-height` | nothing |
| `.is-cel` | nothing, with a `.cartoon-cast` child it held; the element keeps `.liquid-enter` |
| `gl-cel-slam` | a keyframe of your own |
| `inkBlurFraction` | nothing |

### Collapsible and Accordion

- **One engine opens and closes the Collapsible, the Accordion and the Configurator's sections**:
  the region is a grid whose one row goes from `0fr` to `1fr`. Nothing is measured, and a press
  part-way turns the motion round where it stands.

- **`CollapsibleContent` holds its slot in a box of its own**, `.disclosure-content-body`, as
  `AccordionContent` has since 10.0.0, and its `class` lands on that box. A rule that reached the
  slot's children from the region now goes through it, and a state you read on the class's
  element is on its parent:

  ```diff
  - [data-slot="collapsible-content"] > .row { … }
  + [data-slot="collapsible-content"] > .disclosure-content-body > .row { … }
  - .my-content[data-state="open"] { … }
  + [data-state="open"] > .my-content { … }
  ```

  Any other attribute, `style` and `id` among them, still lands on the region. Padding, `gap` and
  a grid or a flex row given by `class` lay the slot's children out as they did, from a
  `<style scoped>` too: glass puts your scope on the box that wears the class. It does the same
  for `AccordionContent`, where a scoped rule for its class has matched nothing since 10.0.0, so
  one you left there starts to apply. Read it once.

- **A class that placed or sized the region does so no longer**, since it is one box in. Put a
  `grid-area`, a `grid-column` or a `flex` on the region by `style`. Where a capped panel held
  the region and its content scrolled, cap the box. The edge travels to the box's own height, so
  under a cap on the panel it would head for all of the content and be there in three frames:

  ```diff
  - .panel { max-height: 35dvh; }
  - .panel > .body { flex: 1; min-height: 0; }
  + .body { max-height: calc(35dvh - 2rem); }
  ```

- **Give a fold its padding by `class`, never by `style`.** `style` lands on the region, whose
  height goes to 0, and padding there can't close: with 12px all round the fold opens at 24px in
  its first frame and ends with a cut of as much.

- **The region runs a transition, not an animation.** Code that waited for its `animationend`
  waits for `transitionend`, and reads `event.target === event.currentTarget`. The keyframes
  `disclosure-open` and `disclosure-close` are gone.

- **A region with `force-mount` closes.** It rests at no height and `inert`; it used to come back
  to its full height once the close had run. Its content is laid out at full size inside, so a
  measurement of `.disclosure-content-body` still reads it. To show it closed, hold it open and
  draw your own state. If you skipped a closed one's drawing yourself, drop the `block-size: 0`
  and skip it once it rests. The region carries `data-armed` while its edge travels, and content
  skipped before then takes the height with it in one frame:

  ```diff
  - .rooms[data-state="closed"] { content-visibility: hidden; block-size: 0; }
  + [data-state="closed"]:not([data-armed]) > .rooms { content-visibility: hidden; }
  ```

- **To open and close with no motion**, write `transition: none` on the region,
  `[data-slot="collapsible-content"]`, where it used to be `animation: none`.

- **A Configurator's section moves on `--spring-present`**, the clock the other two use, where it
  read `--spring-dock`.

| Removed | Write |
|---|---|
| `--reka-collapsible-content-height` | nothing: the row takes the content's own height; for the number, the height of `.disclosure-content-body` |
| `--reka-collapsible-content-width` | nothing, as above |
| `--reka-accordion-content-height` | nothing, as above |
| `--reka-accordion-content-width` | nothing, as above |
| `--disclosure-content-size` | nothing |
