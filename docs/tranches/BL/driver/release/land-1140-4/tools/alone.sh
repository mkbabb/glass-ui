#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (the release seat's rel-final/alone.sh; the log, script and cache paths changed): read failed exits cells alone on the candidate (the release
# worktree), one Playwright process for every project named, through the private-cache wrappers,
# before the A-B-A (aba.sh). Usage: alone.sh <label> <project[,project...]> <grep>. One guarded call
# (WebKit under --exclusive webkit) through seat.sh. Log aba-<label>-alone.log, report
# aba-<label>-alone.json, a line in aba-summary.txt.
set -euo pipefail
label=$1 project=$2 grep=$3
IFS=, read -r -a projects <<< "$project"
pflags=(); for p in "${projects[@]}"; do pflags+=("--project=$p"); done
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings
G=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/tools/g.sh
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/tools/seat.sh
B=/Users/mkbabb/Programming/.glass-release-1140
test "$(git -C "$B" rev-parse --show-toplevel)" = "$B"
test -f "$B/.rel-vite.config.ts" && test -f "$B/tests-visual/.rel-exits.config.ts"
free_port() { node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});'; }
port=$(free_port)
log=$L/aba-$label-alone.log
cmd=(env "GLASS_REL_VITE_CACHE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-head" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$L/aba-$label-alone.json" npx playwright test -c .rel-exits.config.ts "${pflags[@]}" --workers=1 -g "$grep")
t0=$(date +%H:%M:%S)
cd "$B/tests-visual"
case $project in
    *webkit*) if "$G" --exclusive webkit --timeout 30 -- "$P" "${cmd[@]}" > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
    *) if "$G" --timeout 30 -- "$P" "${cmd[@]}" > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
esac
tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run)' "$log" | tr -s ' ' | tr '\n' ';' || true)
echo "$label alone project=$project start=$t0 end=$(date +%H:%M:%S) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally" >> "$L/aba-summary.txt"
