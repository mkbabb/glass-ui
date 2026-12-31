# Grounds

What a page stands on. Two grounds, `GridPaper` here and [`Constellation`](../constellation/), with
[`Aurora`](../aurora/), share one ink law, one answer to a hand and one switch.

```vue
<script setup lang="ts">
import { GridPaper, useGrounds, vGroundClear } from "@mkbabb/glass-ui/grounds";
import { Constellation } from "@mkbabb/glass-ui/constellation";
const { paused } = useGrounds();
</script>

<template>
    <main class="relative">
        <GridPaper class="absolute inset-0" :offset="point" />
        <Constellation class="absolute inset-0" :nodes="places" :aspect="2.68" fit="fill" :spacing="36" />
        <h1 v-ground-clear class="relative">Words the nodes keep out of</h1>
    </main>
    <button @click="paused = !paused">{{ paused ? "Move" : "Hold still" }}</button>
</template>
```

## GridPaper

| Prop | Default | |
|---|---|---|
| `step` | `1.5rem` | one square, laid on whole device pixels |
| `major` | `5` | every how many squares a line is stronger |
| `offset` | `0` | the paper's place in squares; a change turns the page that many, the way it went, five at the most |
| `opacityCeiling` | `1` | the lines' strength, as a share of what they stand off the paper |
| `pointerReactive` | `true` | lines within 120px of the page's pointer bow toward it by 6px at the most |
| `freeze` | | the whole sheet from the first frame, with no entrance and no answer |

It is `pointer-events: none` and hidden from a screen reader. At rest it runs no script. A
`--ground-paper` with any alpha lays the lines over what is behind; they are ruled in and turn, and
do not bow. Nor do they at a browser zoom where a square is not whole device pixels, such as 110%:
there the browser spreads a line over two pixels and most fine lines are fainter than at 100%.

### No paper in one theme

Hide the part, and nothing is left: no line, no paper, no lens, and no frame for a moving pointer.

```vue
<GridPaper class="page-paper" />

<style>
[data-theme="white"] .page-paper { display: none }
</style>
```

What is behind it shows, which is the page's own `--background`. When the theme changes back the
sheet is ruled in again, and it bows once the last line has landed. A `v-if` does the same.

## The inks

An ink is a contrast against the paper, and the part finds the opacity (`law.ts`). The page's
`--foreground` keeps 4.5:1 over every ink. Its `--muted-foreground` keeps 4.5:1 over a fine line. A
fifth line, a link and a node are stronger than that, so:

- Mark a bare quiet word with `v-ground-clear`, or stand it on a plate. Nodes and links stay 24px out
  of a marked word, a node left with no link goes too, no line runs from the hand across it, and fifth
  lines pass behind it at the fine weight.
- Mark a control with a see-through track, such as a row of tabs, the same way: a browser that does
  not blur what is behind it shows a link through its labels.
- Lay a ground where it scrolls with its words. One that stays put while words scroll over it goes
  behind words on a plate: a marked word's box is read again 150ms after a scroll stops, not in it.
  A word that moves with no scroll, in an entrance or because something opened above it, is followed
  too: its box is read again within 200ms, and once more where it comes to rest.

A site sets the hue with `--ground-ink` and the paper with `--ground-paper`. Unset, a Constellation
takes the page's `--background` and GridPaper a warm paper of glass's own. A page that lays one on
the other sets `--ground-paper` once, where both can read it. The colours are read on mount, at the
window's `load`, when the theme changes, when a hand arrives, and when the ground or the page's body changes
size.

## One shape

| | Aurora | Constellation | GridPaper |
|---|---|---|---|
| strength | `opacityCeiling` | `opacityCeiling` | `opacityCeiling` |
| answers the page's pointer | `pointerReactive`, off | `pointerReactive`, on | `pointerReactive`, on |
| still | `renderMode="css"` | `freeze` | `freeze` |
| `useGrounds().paused` | eases to a stop | eases to a stop | stops answering |

`useGrounds()` gives a page the control WCAG 2.2.2 asks for over anything that moves by itself. Glass
keeps the state; the page places the control.
