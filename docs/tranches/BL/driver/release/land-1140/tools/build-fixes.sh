#!/usr/bin/env bash
# build-fixes.sh: every red and green artefact for the fixes' witnesses, in turn: the rows
# harness on the rows cure and fix, the player on BM-3's cure and fix, BM-5's page on its cure
# and fix. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
"$L/tools/build-rows.sh" rows-cure rows-red
"$L/tools/build-rows.sh" rows-fix rows-green
"$L/tools/build-player.sh" bm3-cure bm3-red
"$L/tools/build-player.sh" bm3-fix bm3-green
"$L/tools/build-bm5.sh" bm5-cure lane
"$L/tools/build-bm5.sh" bm5-fix fix
