#!/usr/bin/env bash
# after.sh: what a disk refusal left. Before each run it waits for the disk flag to clear; each run is tried once.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; L=$S/readings/.after.log; cd "$S" || exit 1; : > "$L"
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; date >> "$L"; }
c() { clear; $G --timeout 20 -- node tools/witness.mjs --build "$1" --eng chromium --only "$2" >> "$L" 2>&1; echo "exit $? chromium $1 $2" >> "$L"; }
w() { clear; $G --exclusive webkit --timeout 15 -- node tools/witness.mjs --build "$1" --eng webkit --only "$2" >> "$L" 2>&1; echo "exit $? webkit $1 $2" >> "$L"; }
c cure '^demo-ring.*/390$'; w cure '^demo-ring.*/390$'; c cure '^demo-ring.*/1440$'; w cure '^demo-ring.*/1440$'; w base '^ring/'; w base '^demo-ring'; c base '^demo-ring'
echo ALLDONE >> "$L"
