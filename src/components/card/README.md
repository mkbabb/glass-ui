# Card

`<Card>` is a group of related content on a glass plate: `CardHeader` (with `CardTitle` and
`CardDescription`), `CardContent` and `CardFooter`. It reaches consumers via
`@mkbabb/glass-ui/card`.

## The pseudo-elements

A Card's `::after` is yours. No glass rule writes `::after` on a Card or on the plate it
sits on, so a frame, a rule or an ornament drawn there is not overwritten by the library.
`::before` carries the plate's light (`styles/glass/material.css`), so leave it to glass.

## What the plate clips

The default plate (`glass-resting`, like `glass-wash`, `glass-quiet` and `glass-card`) sets
`contain: paint`. That clips the Card's children and pseudo-elements to its rounded padding
box, and leaves the Card's own border, `border-image` and shadow unclipped. So a frame drawn
by `border-image-outset` on the Card itself draws outward, and one drawn by a child is cut
at the Card's edge. The `tier="floating"` and `tier="overlay"` plates do not clip.

## The title's size

`CardTitle` reads `--type-card-title`, √φ above the body (`calc(var(--type-body) * 1.272)`,
about 24 px at 1440). Set it on `:root` for every Card, or on one Card for its title alone.

## The room's corner

A Card that floats over the page, such as a tray at the screen's foot or a panel over a
canvas, sets `corner="room"`. Its corner is then 24 px (`--radius-3xl`), the corner a Dialog
and a Sheet have. The Card publishes it as `--radius-ctx`, with its padding as
`--radius-inset`, so whatever reads that pair inside it follows. `corner` sets the corner
only: the plate's material is still `tier`'s, so `tier="floating"` and `corner="room"` are
two choices, and a Card may take either or both.

```vue
<Card corner="room" tier="floating" size="sm">…</Card>
```
