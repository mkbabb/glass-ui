#!/bin/bash
# head-wit.sh <label>: once the lanes' own runs have ended, every lane's witnesses in Chromium on the finished head.
cd "$(dirname "$0")" || exit 1; L=$(cd .. && pwd); n=$1; while pgrep -f "tools/lanes-wit.sh" >/dev/null; do sleep 5; done
G=$HOME/.claude/guard/guarded; O=$L/readings/head
{ $G --timeout 15 -- node "$L/w/cures/cures.mjs" --build "$n" > "$O/$n-cures-chromium.log" 2>&1; tail -1 "$O/$n-cures-chromium.log"
$G --timeout 15 -- node "$L/tools/place.mjs" "$L/w/a11y/trees/out-$n/demo" "$n" chromium > "$O/$n-place-chromium.log" 2>&1; echo "place $?"
for l in upkeep material defaults tile parts a11y; do bash ./wit.sh $l "$n"; done; } > "$O/$n-witness.txt" 2>&1
