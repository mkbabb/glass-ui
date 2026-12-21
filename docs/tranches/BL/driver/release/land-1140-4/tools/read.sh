#!/usr/bin/env bash
# The 11.4.0 landing, part 4. read.sh <label> <tree> <cache> <engine> <projects> <grep> [probe]:
# read-inner.sh in one guarded call (g.sh, which waits out a disk refusal), WebKit under
# --exclusive webkit, through the seat's one heavy-run slot (seat.sh).
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
engine=$4
if [ "$engine" = webkit ]; then x=(--exclusive webkit); else x=(); fi
if "$L4/tools/g.sh" ${x[@]+"${x[@]}"} --timeout 40 -- "$L4/tools/seat.sh" bash "$L4/tools/read-inner.sh" "$@"; then rc=0; else rc=$?; fi
echo "$(date '+%H:%M:%S') read.sh $1 $engine rc=$rc" >> "$L4/readings/reads.log"
exit $rc
