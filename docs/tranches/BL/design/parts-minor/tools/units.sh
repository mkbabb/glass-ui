#!/bin/bash
# units.sh: the whole unit suite on branch on-lanes; the failing tests' names go to readings.
P=$(cd "$(dirname "$0")/.." && pwd); [ "$(bash "$P/tools/g.sh" branch --show-current)" = on-lanes ] || exit 1
cd "$P/trees/tree" && ~/.claude/guard/guarded --timeout 45 -- node_modules/.bin/vitest run --maxWorkers=2 > "$P/readings/units-on-lanes-full.txt" 2>&1
grep -E '^ *FAIL ' "$P/readings/units-on-lanes-full.txt" | sort -u > "$P/readings/units-on-lanes.txt"; grep -E 'Tests |Test Files ' "$P/readings/units-on-lanes-full.txt"
