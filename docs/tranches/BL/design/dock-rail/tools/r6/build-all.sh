#!/usr/bin/env bash
# build-all.sh: round 6's witness page into b6-cure, then b6-base. Run it under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
for t in b6-cure b6-base; do echo "$(date +%T) build $t"; bash "$L/tools/r6/build.sh" "$L/trees/$t"; done
echo "$(date +%T) builds done"
