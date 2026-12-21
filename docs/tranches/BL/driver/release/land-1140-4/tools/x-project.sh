#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (copied from the release seat's rel-final/x-project.sh; the log and cache paths changed):
# x-project.sh <project> <part>... runs gate:exits' parts (1 to 4, release-11-1-1/gate.sh's
# four greps) for one project, each part its own Playwright process on a free port with its own
# server (GLASS_UI_DEMO_OWN=1), --workers=1, through the untracked private-cache wrappers. It is
# called inside one guarded call (WebKit under --exclusive webkit) through seat.sh, and runs past
# any failure. Logs b-x-<project>-<part>.log, reports x-<project>-<part>.json, a line each in
# b-summary.txt.
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1140
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test -f "$W/.rel-vite.config.ts" && test -f "$W/tests-visual/.rel-exits.config.ts"
project=$1; shift
parts=(
    ""
    "(form|glass|exit|routes|round|weight|lift|sheet) · "
    "(reverse|tooltip|expand|leave) · "
    "standing · "
    "(site|fade|fold|mark|press|still) · "
)
export GLASS_REL_VITE_CACHE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/vite-cache-head GLASS_UI_DEMO_OWN=1
mkdir -p "$GLASS_REL_VITE_CACHE"
free_port() { node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});'; }
cd "$W/tests-visual"
for i in "$@"; do
    port=$(free_port)
    export GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port"
    log=$L/b-x-$project-$i.log
    t0=$(date +%H:%M:%S)
    if env "PI_REPORT=$L/x-$project-$i.json" npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "${parts[$i]}" > "$log" 2>&1; then rc=0; else rc=$?; fi
    tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run|interrupted)' "$log" | tr -s ' ' | tr '\n' ';' || true)
    echo "x-$project-$i start=$t0 end=$(date +%H:%M:%S) rc=$rc port=$port load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally" >> "$L/b-summary.txt"
done
