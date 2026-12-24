#!/bin/bash
# a11y.sh: a11y-minor's own witnesses (a copy in trees/a11yw) on this lane's build over the lanes
# ahead. edges-parts.mjs is its edges.mjs with the Select's new heights on touch.
P=$(cd "$(dirname "$0")/.." && pwd); cd "$P/trees/a11yw/witness" || exit 1
for s in edges edges-parts parts text forms; do ~/.claude/guard/guarded --timeout 25 -- node $s.mjs --build on-lanes > "$P/readings/a11y-$s-on-lanes-chromium.txt" 2>&1; echo "a11y $(tail -1 "$P/readings/a11y-$s-on-lanes-chromium.txt") $(date +%H:%M:%S)"; done
