#!/bin/bash
# roster.sh: land-1200's roster check, with 11.5.0's roster against this tree's, and the removed names' first cells
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; L=$D/design/tile-1200
sed "s#\"../trees/t\"#\"../trees/t\"#" "$D/driver/release/land-1200/tools/roster.mjs" > "$L/tools/roster.mjs"
git -C /Users/mkbabb/Programming/glass-ui show release/11.5.0:.published-roster > "$L/trees/x/roster-1150" 2>/dev/null || git -C "$L/trees/t" show "$(git -C "$L/trees/t" rev-list --max-parents=0 HEAD):.published-roster" > "$L/trees/x/roster-1150"
wc -l < "$L/trees/x/roster-1150"; OUT="$L/trees/x" node "$L/tools/roster.mjs" "$L/trees/x/roster-1150"
