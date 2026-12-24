#!/bin/bash
# again3.sh: after the chosen row's cure, the Chromium cells that read a selected part or a list.
cd "$(dirname "$0")" || exit 1; L=$(cd .. && pwd); G=$HOME/.claude/guard/guarded; O=$L/readings/head/head3.txt
hold() { while [ -e "$HOME/.claude/guard/DISK-LOW" ] || [ -e "$L/trees/.wk" ] || [ -e "$L/trees/.building" ]; do sleep 5; done; }
{ hold; (cd "$L/w/upkeep/witness" && $G --timeout 15 -- node edge.mjs --build head1 2>&1 | tail -1); bash ./wit.sh tile head1; PARTS="look base" bash ./wit.sh parts head1; hold; $G --timeout 15 -- node "$L/w/cures/cures.mjs" --build head1 | tail -1
hold; $G --timeout 15 -- node "$L/tools/place.mjs" "$L/w/a11y/trees/out-head1/demo" head1 chromium | grep "at least"; } > "$O" 2>&1
