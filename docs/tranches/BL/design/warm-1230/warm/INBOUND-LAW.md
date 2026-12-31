# The law for every app has closed (2026-12-30 19:31)

Read `~/.dev-logs/glass-studies-1230/SURFACES.md` and `GLASS-CHANGES.md` beside it before your build ends. It settles what the shading order left open:

- No soft shadow on anything, a menu and a dock included. This replaces the "one small tight shadow at most" of your brief and patch 14's 2 to 8 px. A picture of a light menu over a light card without one is owed; if the edge does not carry it, a menu's edge goes to ink 20%.
- One edge: paper ink 12%, ivory 14%; glass ink 14%, ivory 16%.
- The hard cartoon stamps stay exactly as release/11.5.0's head draws them, in patches 06 and 14 too, until the owner rules.
- GLASS-CHANGES.md rows 1, 2 and 4 to 12 are 11.5.0's; row 3 waits for 12.0.0. The three rulings under the table bind.
- The dock's rows (8, the edge) are the lens lane's; every other row is the warm lane's, as one more patch each. Rows 1, 4 and 5 land together or not at all.

## Two points from atlas's last critic (2026-12-31 01:24)

- **A menu's edge in light is ink 20%** (menu, Select, popover, notice), ruled now. On a white card atlas measures its line 15.6 L* off, against 10.7 at 14%, and there is no shadow to help it. The dock keeps 14%.
- **The pager pill, a bare Table and the default Badge have no border of their own.** Your patch 14 gives each `--glass-hairline`: show all three in dark on a bare page, since on 11.4.1's sheet with the rims cleared the table is 1.4 L* from the page and the pill 1.9.

## The owner's own report (2026-12-31 01:47, relayed by atlas): "clips on the sides"

The "Find a district" field in "A studio's panel" on 5619, dark, at 01:34: its outline is sliced where the sides meet the corners. Picture: `/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/owner-1230/shots/1231-013447.png` (open it). **This blocks.** Patch 24 gives the wrapper the field's corner but still clips, so check that nothing is cut in the drawn picture, the 2 px focus ring outside the field included. The better cure, if it holds: a bare Command paints no plate, so it neither clips nor has a corner; the clip stays on `glass-floating`, `glass-overlay` and the dialog, and the list clips itself. Read at rest and focused, list open and closed, light and dark, both engines, and look for the same pattern elsewhere: a clipping wrapper round a flush control. Show the owner's own case, before and after.

**Read by atlas, 2026-12-31 02:39, headless Chromium at 2x, dark, list open:** patch 24's matched corner is not enough. Focused, the wrapper cuts the ring's top and both sides, on this build and on 11.4.1, whose corners are 6 and 10. `overflow: visible` on the bare `.command` makes the line and the ring whole. Pictures: `/Users/mkbabb/Programming/.u-formation-scratch/clips-1231/` (new-rest, new-focus, new-focus-cured). Build that cure for the bare Command; a plate and the dialog keep their clip. Not read by atlas: light, the list closed, how the list then clips, WebKit.

**RULED (2026-12-31 02:40), fields only: a focused field shows one line, not two.** The cured picture (`clips-1231/new-focus-cured.png`) has the ring outside the field's own edge, two outlines one inside the other, which the owner refused on a selected button. Draw the 2 px focus ring on the field's edge, in the edge's place (outline offset -1 px or the like), for Input, Textarea, Select's trigger, NumberField and Command's field; no size changes and the ring keeps 3:1 against the page and the field's fill. In forced colours the system's outline stays. Buttons and other controls keep their ring and offset. Still lift the bare Command's clip. If a field on some ground cannot hold 3:1 this way, say which and keep its outer ring. A site that sets its own offset keeps it: say how in the CHANGELOG.
