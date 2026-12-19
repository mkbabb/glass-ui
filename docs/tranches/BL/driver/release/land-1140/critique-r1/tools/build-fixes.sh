#!/usr/bin/env bash
# build-fixes.sh: every red and green artefact for the fixes' witnesses, in turn: the rows
# harness on the rows cure and fix, the player on BM-3's cure and fix, BM-5's page on its cure
# and fix. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
"$L/critique-r1/tools/build-rows.sh" rows-cure rows-red
"$L/critique-r1/tools/build-rows.sh" rows-fix rows-green
"$L/critique-r1/tools/build-player.sh" bm3-cure bm3-red
"$L/critique-r1/tools/build-player.sh" bm3-fix bm3-green
"$L/critique-r1/tools/build-bm5.sh" bm5-cure lane
"$L/critique-r1/tools/build-bm5.sh" bm5-fix fix
