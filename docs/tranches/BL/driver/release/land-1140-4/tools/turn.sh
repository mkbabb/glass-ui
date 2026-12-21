#!/usr/bin/env bash
# The 11.4.0 landing, part 4, round 2. turn.sh <label> <tree> <vite-wrapper> <cache-env> <cache> <project>:
# the turn cell (turn.spec.ts) on one tree and one phone project, one guarded call through g.sh
# (WebKit under --exclusive webkit), --workers=1, its own server on a free port. The spec and
# config are copied into the tree's tests-visual untracked and removed after the run.
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
R=$L4/readings/r2
label=$1 tree=$2 vite=$3 cacheenv=$4 cache=$5 project=$6
test -d "$tree/tests-visual" && test -f "$tree/$vite" && test -L "$tree/node_modules"
mkdir -p "$R" "$cache"
cp "$L4/tools/turn.spec.ts" "$tree/tests-visual/land4-turn.spec.ts"
cp "$L4/tools/turn.config.ts" "$tree/tests-visual/.land4-turn.config.ts"
cleanup() { rm -f "$tree/tests-visual/land4-turn.spec.ts" "$tree/tests-visual/.land4-turn.config.ts"; }
trap cleanup EXIT
case $project in webkit-*) x=(--exclusive webkit) ;; *) x=() ;; esac
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();})')
echo "$(date '+%H:%M:%S') start $label $project tree=$tree head=$(git -C "$tree" rev-parse --short HEAD 2>/dev/null || echo archive) load=$(sysctl -n vm.loadavg)" >> "$R/runs.log"
cd "$tree/tests-visual" && {
    if env "$cacheenv=$cache" "LAND4_VITE=$vite" "LAND4_OUT=$(dirname "$cache")/out-$label" "LAND4_JSON=$R/$label.json" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" \
        "$L4/tools/g.sh" ${x[@]+"${x[@]}"} --timeout 20 -- npx playwright test -c .land4-turn.config.ts --project="$project" --workers=1 > "$R/$label.log" 2>&1; then rc=0; else rc=$?; fi
}
echo "$(date '+%H:%M:%S') end $label $project rc=$rc $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' "$R/$label.log" | tr -s ' ' | tr '\n' ';' || true)" >> "$R/runs.log"
exit $rc
