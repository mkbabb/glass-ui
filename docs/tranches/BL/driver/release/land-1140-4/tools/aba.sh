#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (the release seat's rel-final/aba.sh; the log, script and cache paths changed, the v11.3.1 archive is the release seat's):
# A-B-A one exits cell, an archive of v11.3.1 (A) against the candidate (B, the release
# worktree): 11.3.1, candidate, 11.3.1, each tree on its own private Vite cache. EXTRA=n adds n more
# candidate legs after. The archive tree: git archive v11.3.1 without docs/, its own git root,
# node_modules linked (made by the seat before the first call).
# Usage: aba.sh <label> <project[,project...]> <grep>; one Playwright process a leg runs every
# project named. Each leg its own guarded call (through g.sh; WebKit under --exclusive webkit)
# through seat.sh. The reduce spec changed between the two; a cell from it is read on each tree's
# own spec, which the record says.
set -euo pipefail
label=$1 project=$2 grep=$3
IFS=, read -r -a projects <<< "$project"
pflags=(); for p in "${projects[@]}"; do pflags+=("--project=$p"); done
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings
G=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/tools/g.sh
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/tools/seat.sh
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
B=/Users/mkbabb/Programming/.glass-release-1140
A=/Users/mkbabb/.dev-logs/glass-1140/rel-final/v1131-tree
test "$(git -C "$A" rev-parse --show-toplevel)" = "$A"
test "$(git -C "$B" rev-parse --show-toplevel)" = "$B"
cp "$T/rel-vite.config.ts" "$A/.rel-vite.config.ts"
cp "$T/rel-exits.config.ts" "$A/tests-visual/.rel-exits.config.ts"
test -f "$B/.rel-vite.config.ts" && test -f "$B/tests-visual/.rel-exits.config.ts"
S=$L/aba-summary.txt
free_port() { node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});'; }
one() {
    local leg=$1 tree=$2 cache=$3
    local port; port=$(free_port)
    local log=$L/aba-$label-$leg.log
    local cmd=(env "GLASS_REL_VITE_CACHE=$cache" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$L/aba-$label-$leg.json" npx playwright test -c .rel-exits.config.ts "${pflags[@]}" --workers=1 -g "$grep")
    local t0; t0=$(date +%H:%M:%S)
    cd "$tree/tests-visual"
    case $project in
        *webkit*) if "$G" --exclusive webkit --timeout 30 -- "$P" "${cmd[@]}" > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
        *) if "$G" --timeout 30 -- "$P" "${cmd[@]}" > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
    esac
    local tally; tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run)' "$log" | tr -s ' ' | tr '\n' ';' || true)
    echo "$label $leg project=$project start=$t0 end=$(date +%H:%M:%S) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally" >> "$S"
}
mkdir -p "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-1131" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-head"
one A1-1131 "$A" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-1131"
one B1-cand "$B" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-head"
one A2-1131 "$A" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-1131"
for i in $(seq 2 $((1 + ${EXTRA:-0}))); do one "B$i-cand" "$B" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-head"; done
