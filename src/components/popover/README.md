# Popover

`@mkbabb/glass-ui/popover`: a panel placed against its trigger, opened by a press or, with
`trigger="hover"`, by a hover.

## The edge

`collisionPadding` on `PopoverContent` is how far the panel keeps from the screen's edges,
in px: one number for every edge, or one per side, where a side left out is 0. The default
is 16, the edge a hint, a menu and a select keep. A bar stuck at the foot of a phone's
screen passes its own height there, and the panel turns or slides clear of it:

```vue
<PopoverContent :collision-padding="{ top: 16, right: 16, bottom: 80, left: 16 }">
    …
</PopoverContent>
```

The panel's largest size is what is left inside that edge, so a tall one scrolls above the
bar.

A Popover that grows out of what was pressed lies over it, so it keeps that control's own distance
from the edge, up to 16, and doesn't read `collisionPadding`.
