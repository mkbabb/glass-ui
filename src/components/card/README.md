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

## A Card is not an option

A Card has no selected state and no press of its own. Where a reader chooses one of a set,
use a ToggleGroup of tiles (`<ToggleGroup type="single" shape="cell">`), which brings the
roles, the arrow keys and the selected edge.

Where the Cards sit in a list you drive yourself, such as search results under a field that
keeps the focus, write the `role`, `tabindex` and `aria-selected` on each Card. They land as
you write them, and glass adds none. In a list whose field keeps the focus
(`aria-activedescendant`) the options take no `tabindex`; in one whose arrow keys move the
focus, one option has `tabindex="0"` and the rest `-1`.

## The corner it publishes

Every Card publishes its corner as `--radius-ctx` and its padding as `--radius-inset`, so
whatever inside it reads that pair follows the Card, and not a Dialog or a Sheet the Card
sits in, which publish their own. A box at the Card's padding takes the concentric corner
with `max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))`.

## A ruled Card

An inner rule is the Card's `::after`, drawn a few pixels in. Its corner is the Card's less
that inset, so the rule stays concentric with the Card at either size, at either corner, and
inside a Dialog or a Sheet:

```css
.ruled::after {
    content: "";
    position: absolute;
    inset: 6px;
    border: 1px solid color-mix(in oklab, var(--foreground) 30%, transparent);
    border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - 6px));
    pointer-events: none;
}
```

## The room's padding

A Card that floats over the page, such as a tray at the screen's foot or a panel over a
canvas, sets `pad="room"`. Its padding is then the room's, 20 px on a wide screen and
12 px on a narrow one (12 px and 8 px at `size="sm"`), where a Card's is 12 px and 8 px.
Every Card, a room Card included, draws the surface corner, `--radius-surface` (10 px), as a
Dialog and a Sheet do, and publishes its corner and padding like any Card. `pad` sets the
padding only: the plate's material is still `tier`'s, so `tier="floating"` and
`pad="room"` are two choices, and a Card may take either or both.

```vue
<Card pad="room" tier="floating" size="sm">…</Card>
```
