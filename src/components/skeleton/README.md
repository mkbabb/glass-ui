# Skeleton

`@mkbabb/glass-ui/skeleton` (also on the package root): one tile of the shape that content
will fill while it loads. Size it with classes, as the content would be.

`shimmer` sweeps a sheen across the tile in place of its breathe. It holds still under
Reduce Motion and pauses while the tile is off-screen.

A skeleton is decorative. Put `aria-busy` and the loading name on the region that owns the
tiles, so a screen reader hears one announcement rather than one per tile.
