#!/usr/bin/env bash
# The 11.4.0 landing, part 4. aba-browser.sh <test file>: one test:browser file (Chromium,
# the suite's own config through an untracked wrapper that keeps each tree's Vite cache under
# trees/) read on the head and on e107a8169 (trees/base) in turn: head, base, head, base,
# head. Each leg its own guarded call (g.sh) through the seat's slot. Logs
# readings/abab-<leg>.txt, a line each in readings/abab-summary.txt.
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
G=$L4/tools/g.sh; P=$L4/tools/seat.sh; R=$L4/readings
file=$1
leg() {
    local name=$1 tree=$2 cache=$3
    test "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree"
    local t0; t0=$(date +%H:%M:%S)
    cd "$tree"
    if "$G" --timeout 15 -- "$P" env "LAND4_CACHE=$cache" npx vitest run --config .land4-browser.config.ts "$file" --maxWorkers=2 > "$R/abab-$name.txt" 2>&1; then rc=0; else rc=$?; fi
    echo "$name start=$t0 end=$(date +%H:%M:%S) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $(grep -E 'Tests ' "$R/abab-$name.txt" | tr -s ' ' | tr '\n' ' ')" >> "$R/abab-summary.txt"
    if [ "$rc" -eq 75 ]; then exit 75; fi
}
leg B1-head /Users/mkbabb/Programming/.glass-release-1140 "$L4/trees/vite-cache-head-vitest"
leg A1-e107 "$L4/trees/base" "$L4/trees/vite-cache-base-vitest"
leg B2-head /Users/mkbabb/Programming/.glass-release-1140 "$L4/trees/vite-cache-head-vitest"
leg A2-e107 "$L4/trees/base" "$L4/trees/vite-cache-base-vitest"
leg B3-head /Users/mkbabb/Programming/.glass-release-1140 "$L4/trees/vite-cache-head-vitest"
