# The owner on the growing (2026-12-31 07:41; typed in this session. This wins over DESIGN.md where they differ)

> When it grows it needs to still be rounded or maintain it's shape, too, mark. and the dock flashes on open and close; the expanded area is not properly rounded off

He had the first page (port 5622, the build of 07:23) and the still rail (5623, the new dock) before him; he did not say which. So both are read.

1. **The shape holds.** Every frame, open and close, all four corners are round, in fill, blur and edge alike, in Chrome and in Safari. No square corner shows past a round one, in any frame, at rest or in flight. A capsule that grows stays the same family of shape: its corner is never less round than the dock's own while it is small.
2. **No flash.** From the last frame of the dock at rest to the first of the panel, and back, nothing blinks: no frame without glass, none with two glasses, no step in brightness that turns back on itself. It is read frame by frame from what the browser paints, not from held frames.
3. **The panel at rest is rounded off** at all four corners, its rows, its scrolling list and its search inside the corner with it.

These three come before every other gate, and before the patches.

## Leads, read from the source by the orchestrator (nothing filmed yet)

- Safari is this Mac's default browser, so he may well have looked in it, and there the piece takes another road than in Chrome (`WINDOWS`: nested windows that move, where Chrome gets one `clip-path`). A blur inside moving, rounded, clipping boxes may be cut square by WebKit, or drawn for a frame unclipped: gate 1 asks exactly this and has not been read there. Read it FIRST, with the page's own glass, from painted frames.
- The hand-over hides the dock's glass (`data-lent`) in the same task that starts the plate's animations. If the plate's blur is ready a frame later, that frame has no glass: a flash. The way back has the same seam in `gone()`, and `land()` strips every animation at once and shows the plate's own edge. A cure to weigh: let both stand for the one frame, the dock's glass leaving only once the plate has been painted, so long as two glasses never read as darker.
- The plate's content: a list that scrolls, a head and a field inside a 28 px corner must be cut by it at rest too, after `strip()`.
- If the windows cannot hold a round, blurred corner in WebKit, take the one `clip-path` in both engines now. A right shape at 60 frames a second beats a broken one at 120.
