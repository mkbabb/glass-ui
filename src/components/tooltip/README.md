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
