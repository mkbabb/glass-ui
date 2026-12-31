# The owner on the growing (2026-12-31 07:41; typed in this session. This wins over DESIGN.md where they differ)

> When it grows it needs to still be rounded or maintain it's shape, too, mark. and the dock flashes on open and close; the expanded area is not properly rounded off

He had the first page (port 5622, the build of 07:23) and the still rail (5623, the new dock) before him; he did not say which. So both are read.

1. **The shape holds.** Every frame, open and close, all four corners are round, in fill, blur and edge alike, in Chrome and in Safari. No square corner shows past a round one, in any frame, at rest or in flight. A capsule that grows stays the same family of shape: its corner is never less round than the dock's own while it is small.
2. **No flash.** From the last frame of the dock at rest to the first of the panel, and back, nothing blinks: no frame without glass, none with two glasses, no step in brightness that turns back on itself. It is read frame by frame from what the browser paints, not from held frames.
3. **The panel at rest is rounded off** at all four corners, its rows, its scrolling list and its search inside the corner with it.

These three come before every other gate, and before the patches.

## FILMED (2026-12-31 08:46, the orchestrator; Chromium, GPU lane, 1200x860, dark ground; the build of 07:23 that he saw). Both faults are there

1. **The square corner is the edge line at rest.** In flight all four corners are round. In the first frame after landing (`film-0843/corner-at-rest.png`) a 1 px line stands as a full square around the rounded plate, all four corners, and stays until the close begins. It was `.grow-edge` with no radius once its cut is taken off. grow-1150.patch of 08:04 gives it `--grow-corner` at rest: film it at rest, 900 ms after the press, both engines, and look at each corner at 500%.
2. **The flash is the page behind, not the glass** (`film-0843/closing.png`, `film-0843/red.txt`). On the way back the wash leaves over the whole trip while the blur still covers the red brick, so a blurred red patch lights up inside the plate, from 73 to about 200 of 255 in 105 ms, before the sharp brick is uncovered. It goes one way at that spot (`red.txt`), so a test for a step that turns back does not see it; the eye does. That this is the flash he means is my reading of the film; he did not say. The new dock's page (`newdock-menu`) and Safari are not read yet, so look there for another. The patch of 08:04 still fades the wash by `holds(q)` over the trip. The cure to try first: the plate keeps its own strength (wash whole) until the cut is within about two dock-heights of the dock, and only then takes the dock's; read, in every frame, the brick's red as it shows through the plate (only pixels still inside the cut): it stays at its value at rest until that last stretch. A plate that lets that much of a red block through at rest is also worth a thicker wash.
3. My `light` cell was dark (the page's own Ground switch stands at Dark), so light and Paper are not read. Safari is not read.

## Leads, read from the source by the orchestrator

- Safari is this Mac's default browser, so he may well have looked in it, and there the piece takes another road than in Chrome (`WINDOWS`: nested windows that move, where Chrome gets one `clip-path`). A blur inside moving, rounded, clipping boxes may be cut square by WebKit, or drawn for a frame unclipped: gate 1 asks exactly this and has not been read there. Read it FIRST, with the page's own glass, from painted frames.
- The hand-over hides the dock's glass (`data-lent`) in the same task that starts the plate's animations. If the plate's blur is ready a frame later, that frame has no glass: a flash. The way back has the same seam in `gone()`, and `land()` strips every animation at once and shows the plate's own edge. A cure to weigh: let both stand for the one frame, the dock's glass leaving only once the plate has been painted, so long as two glasses never read as darker.
- The plate's content: a list that scrolls, a head and a field inside a 28 px corner must be cut by it at rest too, after `strip()`.
- If the windows cannot hold a round, blurred corner in WebKit, take the one `clip-path` in both engines now. A right shape at 60 frames a second beats a broken one at 120.
