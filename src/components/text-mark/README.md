# TextMark — an underline or a highlight, from the type

A mark tells a reader which words carry the weight. It is the browser's own text
decoration, placed from the font: it stops where the words stop, breaks around descenders,
wraps line by line, reads right to left in an RTL run, prints, and holds under forced
colours. The mark is three classes and needs no script. `<TextMark>` adds one thing, the
draw: the ink is laid once along the line, on the `present` spring, when any part of the
run comes into view. Under reduced motion, in print, under forced colours and with no
script, the mark is simply there.

It reaches consumers via `@mkbabb/glass-ui/text-mark`; the classes ship in
`@mkbabb/glass-ui/styles`.

```html
<!-- no component, no script -->
<span class="mark-underline">4,485</span>
<mark class="mark-highlight">Wake County</mark>
<span class="mark-underline mark-clear">by program</span>
```

```vue
<script setup lang="ts">
import { TextMark } from "@mkbabb/glass-ui/text-mark";
</script>

<template>
    <h1>Schools at <TextMark>4,485</TextMark> sites</h1>
    <p>Funds by <TextMark seat="clear">by program</TextMark></p>
    <p><TextMark shape="highlight">Wake County</TextMark> leads the state.</p>
</template>
```

## Props and event

| prop, event | type | default | meaning |
| --- | --- | --- | --- |
| `shape` | `"underline"` \| `"highlight"` | `"underline"` | the highlight renders `<mark>` |
| `seat` | `"skip"` \| `"clear"` | `"skip"` | underline only; `clear` adds `.mark-clear` |
| `draw` | `boolean` | `true` | `false` stands drawn |
| `retrigger` | `boolean` | `false` | undraw on leaving the viewport, draw on each entry |
| `@drawn` | | | once per draw, one frame after the last line lands; at mount when nothing will move; at the first observation for a host that is not inline |

## Tokens

Set on the mark or any ancestor (a route's root, say). `.mark-clear` sets its own
`--mark-offset` on the mark, so a clear seat's offset is set on the mark itself.

| token | default | what it is |
| --- | --- | --- |
| `--mark-ink` | `var(--primary)` | the underline's colour, and the hue the band takes |
| `--mark-band` | the ink's hue at L 0.86 light and 0.44 dark, chroma `min(0.16, c × 40)` of the ink's own | the highlight's colour, and its ground when selected |
| `--mark-weight` | `max(0.07em, 2px)` | the underline's thickness |
| `--mark-offset` | `0.08em`; `0.26em` under `.mark-clear` | baseline to the underline's top edge |

## Two seats

The default seat sits 0.08em under the baseline and lets the browser break the rule around
each descender. A phrase dense with descenders ("by program", "typography") then reads as
dashes. For such a phrase choose `seat="clear"`: one unbroken rule 0.26em under the
baseline, below every descender, with nothing skipped. The choice is the author's, per
phrase. Seats of 0.10 to 0.16em are not supported: both engines' skip fails there. 0.26em
is a constant, not a font metric, so a face whose descenders run deeper sets a deeper
`--mark-offset` on the clear mark itself.

## Use

- A mark sits inside the heading's text as an inline box. A mark that is itself a flex or
  grid item, or `inline-block`, stands drawn with no draw, and a site's development build
  says so.
- Not inside a link: a link's underline is the same device, and in WebKit the highlight's
  copy paints over it until the draw lands.
- The clear seat wants leading of 1.15 or more on a run that wraps; at tighter leading the
  rule meets the next line's capitals.
- On letter-spaced type the mark runs one letter-space past the last glyph: the decoration
  covers the run's advance, and no engine can trim it.
- In glass's light theme the default ink is the text colour, so an unstyled underline reads
  like a link. Set `--mark-ink` to the page's focal colour.
- An ink with no hue gives a neutral band; set `--mark-band` for a coloured one.
- One mark a section, on one to three words of a heading, reads as emphasis. More reads as
  noise.

## What the draw costs

While a mark draws, each line holds a transparent copy of its text in a clipped window
behind the real text, `aria-hidden` and `inert`, so a selection or a screen reader reads the
words once. The host's `textContent` holds the copies too until the draw lands, one frame
before `drawn`. At rest the copies are gone and the host is the class alone. The draw reads
layout once, inside its observer's callback, and animates `transform` alone.

## HandMark

`TextMark` succeeds `HandMark` (`./handmark`), which stays unchanged through 11.x and leaves
in 12.0.0 with its strike and ring shapes. `color` becomes the token `--mark-ink`, `weight`
the token `--mark-weight`, and `--hm-band` becomes `--mark-band`. `seed`, `trigger` and
`play()` have no successor: the rule is straight and the draw runs on entry.
