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
