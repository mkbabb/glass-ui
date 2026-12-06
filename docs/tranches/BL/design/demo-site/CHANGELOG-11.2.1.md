# 11.2.1 changelog lines, from the demo lane

One line per library row, in landing order.

- **A scroll chrome paints no shadow at rest.** The `.scroll-chrome` recipe's separation shadow now grows from none as content scrolls under the bar. Fully collapsed it is as before: 8 px down, 20 px of blur, at the same strength. A bar at rest used to show a faint band under it, square on a bar with no radius. The recipe paints no plate and sets no corner, so the chrome that composes it brings both.
- **A loading Button grows and shrinks over its mark.** When `loading` turns on, the in-flight mark's slot opens from no width as the ring forms. When it turns off, the slot closes as the ring draws in and fades. If `loading` turns on again before the slot has closed, the same mark turns back from where it is. The Button and its neighbours no longer jump by the mark and its gap in one frame, with or without reduced motion: under reduced motion the slot still eases its width, and the ring fades in and out at its full size within 150 ms. A Button with `asChild` that is loading stays its child and shows no mark. Before, the mark took the Button's attributes and the child rendered bare beside it.
