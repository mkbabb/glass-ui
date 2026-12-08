# Tooltip

`@mkbabb/glass-ui/tooltip`: a hint for a control, shown on hover and on focus.

## The edge

`collisionPadding` on `TooltipContent` is how far the hint keeps from the screen's edges,
in px: one number for every edge, or one per side (`{ top: 8 }`). The default, 16, is the
edge a menu, a select and a popover keep, so a hint over a control at the screen's end
stays whole.
