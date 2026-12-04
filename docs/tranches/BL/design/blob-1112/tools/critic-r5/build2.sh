#!/usr/bin/env bash
# build2.sh: the round 5 critic's two page builds, c5base (trees/c5-base) and c5land
# (trees/c5-stack), by the seat's tools/r3/build.sh, one after the other. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
bash "$D/tools/r3/build.sh" "$D/trees/c5-base" c5base
bash "$D/tools/r3/build.sh" "$D/trees/c5-stack" c5land
