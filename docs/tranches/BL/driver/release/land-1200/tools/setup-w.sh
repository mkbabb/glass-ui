#!/bin/bash
# setup-w.sh: copies of the five lanes' witnesses in w/<lane>, each pointed at this folder's one tree and its own readings.
source "$(dirname "$0")/env.sh"
put() { local l=$1 t=$2; shift 2; mkdir -p "$L/w/$l/trees" "$L/readings/$l"
  for sub in "$@"; do rsync -a --exclude node_modules --exclude __pycache__ "$D/$l-1200/$sub/" "$L/w/$l/$sub/"; { grep -rlE "design/$l-1200" "$L/w/$l/$sub" || true; } | while read -r f; do sed -i '' "s|docs/tranches/BL/design/$l-1200|docs/tranches/BL/driver/release/land-1200/w/$l|g" "$f"; done; done
  ln -sfn ../../../trees/t "$L/w/$l/trees/$t"; ln -sfn "../../readings/$l" "$L/w/$l/readings"; ln -sfn "$T/node_modules" "$L/w/$l/node_modules"; }
put paths t witness tools; put names t tools witness; put scroll t tools; put corners t tools; put overlay w witness
