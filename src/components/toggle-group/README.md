# ToggleGroup

`@mkbabb/glass-ui/toggle-group`: a set of options, one chosen (`type="single"`, a radio
group) or any number (`type="multiple"`, toggle buttons).

## The options' form

`shape`, on the group, says what an option holds.

| `shape` | An option is | Past the row |
| --- | --- | --- |
| unset | one control | its label wraps between words |
| `"cell"` | a tile of more than one row: a name over its settings, a picture over a name | its text wraps |
| `"line"` | one control, its label held to one line | its label ends in an ellipsis |

`"line"` holds the text you write in the item, straight or in a fragment, and any element
you put there; text that a component of yours renders with no element round it isn't held.
A label that is cut keeps its whole text for a screen reader; give the item a Tooltip if
people need to read the rest.

## Your own look for a chosen item

Read `[aria-checked="true"]` (`type="single"`) or `[aria-pressed="true"]` (`type="multiple"`). A
Tooltip or Popover trigger round an item writes its own `data-state` over the item's.

## Tiles

```vue
<ToggleGroup v-model="spring" type="single" shape="cell" aria-label="Spring" class="grid grid-cols-2">
    <ToggleGroupItem v-for="s in springs" :key="s.name" :value="s.name">
        <span>{{ s.name }}</span>
        <span class="text-caption text-muted-foreground">{{ s.settings }}</span>
    </ToggleGroupItem>
</ToggleGroup>
```

The grid and its gap are yours. The tile brings the rest: a column of text, its padding, the
field corner, one height to a row, and one flat tint on the selected one that moves nothing. Set
`--selection-tone` on the group or an item to colour that tint. A tile with no tone of its own takes a
`--toggle-tint` set there. Under more contrast and forced colours the selected tile also draws a 2px
perimeter in the tone, darkened in light and lightened in dark until it reads at 3:1. The words take
the page's ink.

Every arrow key moves among tiles: Left and Right in order, Up and Down to the nearest tile
in the next row. Headings and wrappers between the group and its tiles are fine.

A control that belongs to a tile stands beside it, since a tile is a button and holds none:

```vue
<div v-for="l in lights" :key="l.name" class="grid grid-cols-2 items-center gap-3">
    <ToggleGroupItem :value="l.name">…</ToggleGroupItem>
    <Slider v-model="l.level" :aria-label="`${l.name} brightness`" />
</div>
```

The Slider keeps its own arrow keys.

## The focus ring's room

A focus ring stands `--focus-ring-reach` past its control (4px). A group with a `shape`
pads itself by that much, so a scrolling or clipping box around it cuts no ring.

Such a group works its room out from the `--focus-ring-offset` it sees, set on the group or
on anything around it. To give it another room, set `--focus-ring-reach` on the group itself
(`class="[--focus-ring-reach:12px]"`). A value set on the page, or on a box round the group,
isn't read.

Everywhere else the token follows the page's own offset, the one on `:root`. A host of your
own that clips can pad itself by it. Where you set an offset on part of a page, pad a
clipping host there by `calc(var(--focus-ring-width) + var(--focus-ring-offset))`.
