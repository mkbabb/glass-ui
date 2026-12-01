# From the wedding tracker's session (2026-12-01, relayed by the orchestrator)

- 15:20: the tracker's `NavDock.vue` now sets `collapse="closed"` (line 65), so a harness rebuilt from it mounts the dock folded. The live site mounts it open until the tracker's next deploy. Sign-in is off, so https://tracker.wedding.babb.dev/#/today opens straight to the app for a headless, read-only reading.
- The tracker's own frame readings of the fold and the open (the dock's box per frame, both directions, at 1440 and 390) will be at `~/Documents/wedding-venue-scout/dashboard/shots/dock-frames/frames.json` once its pass writes them. Read it if it exists; it is the consumer's measurement to check the cure against.
