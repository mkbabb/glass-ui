#!/bin/bash
# setup-w.sh: copies of the six lanes' witnesses into w/<lane>, each pointed at this folder's one tree and its own readings.
set -euo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
put() { local l=$1 sub=$2 t=$3; mkdir -p "$L/w/$l/trees" "$L/readings/$l"; rsync -a --exclude node_modules --exclude builds --exclude '*.pyc' "$D/$l-minor/$sub/" "$L/w/$l/$sub/"
  ln -sfn ../../../trees/t "$L/w/$l/trees/$t"; ln -sfn "../../readings/$l" "$L/w/$l/readings"; ln -sfn ../../../trees/t/node_modules "$L/w/$l/trees/node_modules"
  grep -rlE "design/$l-minor" "$L/w/$l/$sub" | xargs -I{} sed -i '' "s|docs/tranches/BL/design/$l-minor|docs/tranches/BL/driver/release/land-libminor/w/$l|g" {} || true; }
put upkeep witness t; put a11y witness a; put defaults harness w; put parts witness tree; put material witness mm; put tile tools t
for l in upkeep a11y parts; do ln -sfn ../../../trees/t/node_modules "$L/w/$l/witness/node_modules"; done
