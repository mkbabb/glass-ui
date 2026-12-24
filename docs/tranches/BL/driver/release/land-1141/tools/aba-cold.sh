#!/usr/bin/env bash
# aba-cold.sh <label> <project> <grep>: as aba.sh, each leg on a new empty Vite cache, exits cells on v11.4.0 (trees/base, branch v1140),
# the head, v11.4.0, the head, one Playwright process a leg, through the private-cache
# wrappers. Called inside one guarded call (WebKit under --exclusive webkit).
set -euo pipefail
label=$1; g=$3; IFS=, read -r -a ps <<< "$2"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
A=$D/trees/base; B=/Users/mkbabb/Programming/.glass-release-1141; T=$D/../../private-vite-cache
case $2 in *webkit*) ON=$D/readings/wk.on; touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 8 ;; esac
test "$(git -C "$A" rev-parse --show-toplevel)" = "$A"
git -C "$A" checkout -q v1140
for t in "$A" "$B"; do cp "$T/rel-vite.config.ts" "$t/.rel-vite.config.ts"; cp "$T/rel-exits.config.ts" "$t/tests-visual/.rel-exits.config.ts"; done
P=(); for p in "${ps[@]}"; do P+=("--project=$p"); done
one() {
    local port rc=0 log=$D/readings/aba-$label-$1; port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    cd "$2/tests-visual"
    env "GLASS_REL_VITE_CACHE=$D/trees/cold-$1" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$log.json" npx playwright test -c .rel-exits.config.ts "${P[@]}" --workers=1 -g "$g" > "$log.log" 2>&1 || rc=$?
    echo "$label $1 $2 $(date +%T) rc=$rc $(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$log.log" | tr -s ' ' | tr '\n' ';' || true)" | tee -a "$D/readings/aba-summary.txt"
}
for i in 1 2; do one "A$i-1140" "$A" x; one "B$i-head" "$B" x; done
