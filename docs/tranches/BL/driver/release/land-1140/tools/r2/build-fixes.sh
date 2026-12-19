#!/usr/bin/env bash
# build-fixes.sh: round 2's red and green artefacts for the three cures, in turn: the rows
# harness on the head the critic read (r1head) and on the dip's cure (fix-dip), the player on
# r1head and on the fade's cure (fix-fade), BM-5's page on r1head and on the room's cure
# (fix-room). Each script leaves the tree back on `land`. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
"$L/tools/build-rows.sh" r1head rows-head
"$L/tools/build-rows.sh" fix-dip rows-fix
"$L/tools/build-player.sh" r1head head
"$L/tools/build-player.sh" fix-fade fix
"$L/tools/build-bm5.sh" r1head head
"$L/tools/build-bm5.sh" fix-room fix
