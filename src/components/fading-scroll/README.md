# FadingScroll

A scroll port whose two ends feather. `<FadingScroll>` is the port and its default slot the
content: a chip strip on `axis="x"`, a column on `axis="y"`. It ships on
`@mkbabb/glass-ui/fading-scroll`.

```vue
<script setup lang="ts">
import { FadingScroll } from "@mkbabb/glass-ui/fading-scroll";
</script>

<template>
    <FadingScroll axis="x" aria-label="Filters" class="flex gap-2 scrollbar-hidden">
        <button v-for="c in chips" :key="c.id">{{ c.label }}</button>
    </FadingScroll>

    <FadingScroll axis="y" class="flex-1 min-h-0 scrollbar-thin">
        <ConfiguratorLayer v-for="s in sections" :key="s.id" v-bind="s" />
    </FadingScroll>
</template>
```

## Props

| Prop | Type | Default | Meaning |
|---|---|---|---|
| `axis` | `"x"` \| `"y"` | `"x"` | the axis the port scrolls on |
| `fadeStart` | `boolean` | `true` | feather the start edge; `false` draws a hard edge there |
| `fadeEnd` | `boolean` | `true` | feather the end edge; `false` draws a hard edge there |
| `ariaLabel`, `ariaLabelledby` | `string` | none | name the port, which makes it a `role="region"` |

Classes and attributes land on the port. It is a Tab stop; pass `tabindex="-1"` where its
content already takes the focus. A port with no name stays an ordinary focusable scroller, so
a page does not fill with regions nobody can tell apart.

## The feather

The feathers never change. On each side that feathers the port pads itself by
`--fade-scroll-width` (1rem, set on any ancestor) and reaches out of its place by as much, so:

- at rest at an end, that feather covers empty padding, and the content stands where it would
  with no feather, whole;
- content that scrolls passes under the feather and fades;
- content that fits is never touched.

It is a mask and native scroll: no script, no scroll listener, no animation, in every browser
and under Reduce Motion alike. A strip that runs right to left feathers from the right.

A port's width, height or cap measures its content (`box-sizing: content-box`), so
`max-h-80` is 80 of content, and the feathers stand outside it.

### Where the port has no room to reach

The port reaches `--fade-scroll-width` past its place at each feathering end. That is right
inside a padded card, or in a column whose `gap` is at least as wide. Where the port fills a
plate from edge to edge, or a neighbour stands closer than that, take the reach back on that
side with a margin of 0. The feather then lies over the port's own padding, inside its place,
and the content rests that much further in. That room is now the plate's: a card that fits its
content is two feathers taller, and in one of a set height the port shows that much less. Take it
off the card's own padding, or narrow the feather:

```vue
<FadingScroll axis="y" class="my-0 flex-1 min-h-0">…</FadingScroll>
```

A port sized to 100% of a plate that clips (`h-full` in a card with `overflow: hidden`) also
takes `box-sizing: border-box`, or it runs past the plate by its own padding and the plate
cuts the feather off:

```vue
<FadingScroll axis="y" class="my-0 box-border h-full min-h-0">…</FadingScroll>
```

Where there is some room but less than the feather, narrow it. A `ConfiguratorLayer`'s body
clips 8px above and below its content, so a port in one sets `--fade-scroll-width: 0.5rem`.

Or draw a hard edge there with `:fade-start="false"`: under a sticky header, for example,
whose own edge already says that more is above.

### Set each side once

`fadeStart` and `fadeEnd` say which ends have a feather, for as long as the port is on the
page. A side takes its room with its feather, so switching one as the port scrolls moves the
rows and what stands beside the port by that width in one frame.

A feather lies over empty padding only while the port rests at that end. Anywhere else it
fades what stands at the edge: at the top, the end feather lies over the row there, since more
is below. That is the cue that the content goes on. Where your script brings the port to rest
with a whole row at an edge and you want that row whole, keep the prop on and set the width the
mask reads to 0 on the port itself, for as long as it rests there. The feather eases off, its room
stays, and nothing moves:

```vue
<FadingScroll axis="y" :style="{ '--fade-end': landed ? '0px' : undefined }">…</FadingScroll>
```

`--fade-start` does the same at the other end. The width is a transition of the port's, so a
`transitionend` listener on the port or round it hears `--fade-start` and `--fade-end` too: test
`event.propertyName`.

### Margins, sizes and padding of your own

The reach is a negative margin, so a margin of yours on the scroll axis takes it away and the
content moves by one feather. Tailwind's `space-y-*` and `space-x-*` are such margins: they
set both on every child but the last. Space the column with `gap`, or put the port in a plain
`<div>` and let the margin fall on that:

```vue
<div class="space-y-4">
    <div><FadingScroll axis="y" class="max-h-80">…</FadingScroll></div>
    <p>…</p>
</div>
```

A `ConfiguratorLayer`'s body is a `space-y-2` column, so a port with rows after it in one
takes the `<div>` too. For a margin on the port alone, take the feather off it:
`margin-block-start: calc(1rem - var(--fade-scroll-width))`.

`content-box` holds on the other axis as well. A column with `w-full` and side padding comes
out wider than its host by that padding, and a strip with a set height and block padding
taller by it. Drop the `w-full`, since a block fills its host without it, or set
`box-sizing: border-box`. With `border-box` a size or cap on the scroll axis counts the
feathers too, so add their two widths to it.

Padding of your own on the port's scroll axis replaces the feather's, and the feather never
passes it: over 8px of padding a 1rem feather fades for those 8px and stops. Keep it at
`--fade-scroll-width` or more, with the margin at 0, or put it on the content.

A block whose text or tracks run past its own box, such as a `<pre>`, a formula or a grid of
fixed columns, leaves its end under the feather, since the port's padding follows the
block's box. Size the block by its content: `width: max-content; min-width: 100%`.

### Bringing something into view

`scrollIntoView()` and the browser's own scroll to a focused control stop clear of the
feather: the port sets `scroll-padding` to its width. Script that measures by hand has to
leave the same room, since `getBoundingClientRect()`, `clientWidth` and `clientHeight` all
take in the padding under the feathers:

```ts
const box = port.getBoundingClientRect(), style = getComputedStyle(port);
const left = box.left + parseFloat(style.paddingLeft);
const right = box.right - parseFloat(style.paddingRight);
```

### A feather on a scroller you cannot wrap

Put the classes and the two attributes on the element; the stylesheet does the rest:

```html
<ul class="fading-scroll fading-scroll--x" data-fade-start data-fade-end>…</ul>
```

`--fade-scroll-width` is the feather's width and its room, set on the port or any ancestor.
`--fade-start` and `--fade-end` are the widths the mask reads. They don't inherit; the one value
to give them is `0px`, on the port, as above.

The recipe is in `src/styles/utilities/base-misc.css`, and the token in
`src/styles/tokens/offsets.css`.
