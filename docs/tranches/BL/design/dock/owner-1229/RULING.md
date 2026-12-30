# The owner on the dock, 2026-12-29 about 22:21 EST

Typed in this session, on the demo servers (5611 to 5613), with `square.png`:

> The dock should never ever be sqaure like this. [picture] --we should not have two concentric rings like this, too. Dock animtions and glass-items should all be IOS 27 inspiried with the latest web facilities that are widely aviable on ios safari, too, and highly performant always

Relayed by the house session the same evening, about the live house dashboard:

> the dock animations could be smoother and more fluid and glass-like. Communicate with glass-ui.
> scrolling somttimes expands the dock and jitters the page.
> each item should be coloured when on it
> The background of each item should be a true aurora object from glass-ui that's a different, warm, and theme specific colour. Not too visible, deft and well designed.

## What it settles

1. **A dock is never square.** One row is a capsule, always: at rest, open, folded and between. A taller dock keeps the capsule's end radius. This overrides the redesign's `rounded` default (10 px, `useDockShellProps.ts:171` at ff630cb33) and its 6 px seats (`dock.css`, `--_dock-seat-corner`). It goes back to the ruling of 2026-11-09 ("Rounded"). The words of 12-15 (less rounded, no full pills) stand for items on a page, not for docks.
2. **One mark, one edge.** A selected or pressed seat is one shape. No ring round a disc, no disc in a disc, no framed glyph in a framed button. The keyboard's focus ring is the one exception, and it must not make a second ring round a selected seat.
3. **Motion and glass follow iOS 27**, built on what Safari on iOS runs widely, and always fast.

## The double ring's cause (read in source)

`src/styles/glass/glass-capsule.css` clips a dock icon button's fill to its content box (`background-clip: content-box`, with `--dock-control-safe-inset` as padding), while `.glass-capsule` draws its rim and shadow at the border box. One seat therefore paints two outlines. The redesign adds `--_dock-current-edge`, an inset 1 px ring round the current fill.

## What it reverses in the 12.0.0 plan

`v1200/PLAN.md`, "Question 7, the dock's half", removed `shape="pill"` and put every dock on the 10 px surface corner. That is reversed: the capsule stays the default. Atlas was told on 2026-12-29 to pass no `shape` on a one-row dock (v11.4.1's default is the capsule, `useDockShellProps.ts:175`), and `--radius-dock: 28px` on a dock that opens to a second row, because there the corner is half the measured height (`run.css:801`). The design must keep both of those working, or say what atlas changes.
