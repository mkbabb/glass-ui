# Tooltip

`@mkbabb/glass-ui/tooltip`: a hint for a control, shown on hover and on focus.

## The edge

`collisionPadding` on `TooltipContent` is how far the hint keeps from the screen's edges,
in px: one number for every edge, or one per side (`{ top: 8 }`). The default, 16, is the
edge a menu, a select and a popover keep, so a hint over a control at the screen's end
stays whole.

## A hint at a point

`reference` on `TooltipContent` places the hint against an element, or a virtual element
whose `getBoundingClientRect()` names a point or a box (a chart's datum, a place on a
map), instead of its trigger. Side, align and the edge work as they do on a trigger. Open
it with `v-model:open` on `Tooltip`; no `TooltipTrigger` is needed. To move it, pass a
new object.

```vue
<Tooltip v-model:open="open">
    <TooltipContent :reference="datum">{{ label }}</TooltipContent>
</Tooltip>
```

## When a hint opens

The first hint opens 300 ms after the pointer rests on its trigger. For 300 ms after a
hint closes, the next one opens at once, so a pointer moving along a row of triggers
reads each hint without waiting again. `TooltipProvider` takes both as
`delayDuration` and `skipDelayDuration`, and a `Tooltip` can set its own
`delayDuration`. A tap opens no hint; keyboard focus opens one at once.

## A hint gives way

A hint takes no pointer, so a hover or a press where it lies lands on what is under it.
It stays open while the pointer is over its trigger or its box, closes once the pointer
is on neither, and gives way at once when the pointer reaches another hint's trigger.

Two hints take the pointer, as every hint did before 11.4.0, and carry
`data-hoverable`:

- one whose text reaches its height limit, so a wheel or a trackpad scrolls to its end;
- one that lies over another hint's trigger, as in a two-row toolbar or a column of icon
  buttons. Moving onto it keeps it open; the trigger under it answers once the pointer
  leaves it.

A hint that takes the pointer also owns the gap between it and its trigger, so a pointer
crossing the gap reaches the hint and not a trigger the gap leaves showing.

Glass reads this each time the hint is placed, so a hint that moves while open (a caret
with `update-position-strategy="always"`) is judged where it is. Escape closes a hint.
