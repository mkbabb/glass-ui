#!/usr/bin/env bash
# "a Select closed while it opens turns from where it is", webkit-phone, four times a leg: the
# head, 11.4.1, the head, 11.4.1, inside one call under the lock.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142; T=$D/trees/base
export GLASS_UI_DEMO_OWN=1
n=0
for leg in "head $W" "1141 $T" "head $W" "1141 $T"; do
    set -- $leg; n=$((n + 1)); out=$D/readings/aba-select-$n-$1.txt; rc=0
    export GLASS_REL_VITE_CACHE=$D/trees/vite-cache-aba-$1
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" PI_REPORT=$D/readings/aba-select-$n-$1.json
    (cd "$2/tests-visual" && npx playwright test -c .rel-exits.config.ts --project=webkit-phone --workers=1 --repeat-each=4 -g "a Select closed while it opens turns|a press on a leaving Select's trigger") > "$out" 2>&1 || rc=$?
    echo "$(date '+%F %T') $n $1 rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $(grep -E '^\s+[0-9]+ (passed|failed|flaky)' "$out" | tr -s ' ' | tr '\n' ';')" >> "$D/readings/aba-select.txt"
done
