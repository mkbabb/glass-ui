# The orchestrator's rulings for the 11.2.1 dock lane

## DOCK-BYTES (2026-12-06 08:28), on the round-2 build seat's ask

- **Granted:** the two script costs route to 11.3.0 with the dock redesign. These are GM-12's fade (+3,426 B gzipped in dock.js, `dockMorphMeasure.ts`'s `fade()`) and the capsule's script (+1,688 B gzipped). The redesign on `bl/dock/wi8` deletes `dockMorphMeasure.ts`. Slimming either by hand in 11.2.1 would be a redesign of a row that took 16 and 4 critic rounds to hold, and its witnesses would have to be read again. That trade belongs to the redesign, not a patch.
- **The tenth dock pass records them as inputs.** Its budget lines count what 11.2.0-rc.5's fade and capsule cost, and read what the redesign's own fade and capsule cost against them.
- **The capsule's CSS slim lands in 11.2.1** as built: \-158 B gzipped dock CSS and \-152 B packed, with corners identical in both engines.
- **The axis fold** (at most 239 B) needs no row.
- **LANDING** marks DOCK-BYTES "CSS slimmed in 11.2.1; the script costs routed to 11.3.0 (the dock redesign)".
