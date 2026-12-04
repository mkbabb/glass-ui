#!/usr/bin/env bash
# suites.sh (critic round 7): atlas's line's whole unit suite (vitest, two workers) on one archive
# with both ports (trees/cr7-o29) and on one without (trees/cr7-o29b), each its own guarded run,
# one after the other, to readings/critic-r7/suites/<tree>.vitest.json.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
OUT=$L/readings/critic-r7/suites
for t in cr7-o29 cr7-o29b; do
    T=$L/trees/$t
    [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
    echo "$(date +%T) suite $t"
    (cd "$T" && $G --timeout 20 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/$t.vitest.json" > "$OUT/$t.vitest.txt" 2>&1); echo "rc=$?"
done
echo "$(date +%T) suites done"
