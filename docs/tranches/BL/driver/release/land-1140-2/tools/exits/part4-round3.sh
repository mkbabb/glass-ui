#!/usr/bin/env bash
# The build seat's round 3 copy of part4.sh: logs in readings/round3/exits/ (round 2's stay in readings/exits/).
# part4.sh <project>...: gate:exits' part 4 ("(site|fade|fold|mark|press|still) · ", the
# 11.2.1 release's release-11-1-1/gate.sh) for each project, on the landing's tree at `land`,
# each its own Playwright process on a free port with its own server (GLASS_UI_DEMO_OWN=1),
# --workers=1, through the private-cache wrappers (copied untracked into the tree). Call it
# inside one guarded run (WebKit under --exclusive webkit). Logs readings/exits4-<project>.log.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/t
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
cp "$L/tools/exits/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$L/tools/exits/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
export GLASS_REL_VITE_CACHE=$L/trees/vite-cache-exits GLASS_UI_DEMO_OWN=1
mkdir -p "$GLASS_REL_VITE_CACHE"
free_port() { node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});'; }
mkdir -p "$L/readings/round3/exits"; cd "$T/tests-visual" || exit 2
for project in "$@"; do
    port=$(free_port)
    export GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port"
    log=$L/readings/round3/exits/exits4-$project.log
    t0=$(date +%H:%M:%S)
    npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "(site|fade|fold|mark|press|still) · " > "$log" 2>&1; rc=$?
    tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run|interrupted)' "$log" | tr -s ' ' | tr '\n' ';')
    echo "exits4 $project start=$t0 end=$(date +%H:%M:%S) rc=$rc $tally" | tee -a "$L/readings/round3/exits/exits4-summary.txt"
done
rm -f "$T/.rel-vite.config.ts" "$T/tests-visual/.rel-exits.config.ts"
