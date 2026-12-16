#!/usr/bin/env bash
# builds.sh <label>:<patch,patch,...>... : for each pair, put the tree at v11.3.0 plus the
# patches and build the harness into dist-<label>; the tree ends at the last state named.
# Run INSIDE a guarded run.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
for spec in "$@"; do
  label="${spec%%:*}"; list="${spec#*:}"
  IFS=, read -r -a ps <<< "$list"
  state ${ps[@]+"${ps[@]}"}
  build "$label"
done
