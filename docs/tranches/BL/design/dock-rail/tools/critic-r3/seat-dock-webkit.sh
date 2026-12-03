#!/usr/bin/env bash
# seat-dock-webkit.sh: the build seat's own dock cells (tools/r3/probe.mjs, dock) in WebKit on
# its trees r4-base and r4-cure (the same source as the critic's), and its analyzer's
# figures, to readings/critic-r3/. Run it under guarded --exclusive webkit.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
cd "$L/tools/r3" || exit 1
node probe.mjs webkit "$L/readings/critic-r3/webkit-seatprobe-dock.json" dock r4-base,r4-cure; echo "dock exit $?"
node analyze.mjs "$L/readings/critic-r3/webkit-seatprobe-dock.json" "$L/readings/critic-r3/webkit-seatprobe-dock-figures.json" > "$L/readings/critic-r3/webkit-seatprobe-dock.txt" 2>&1; echo "analyze exit $?"
