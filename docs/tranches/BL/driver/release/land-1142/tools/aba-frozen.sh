#!/usr/bin/env bash
# webkit-phone's part 2 once more, then the three of its cells that failed under load, three
# times a leg: the head, 11.4.1, the head. One call under the lock.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142; T=$D/trees/base
export GLASS_UI_DEMO_OWN=1; H=$D/trees/head1410
for leg in "1 head1410 $H" "2 1141 $T" "3 head1410 $H"; do
    set -- $leg; out=$D/readings/aba-frozen-$1-$2.txt; rc=0
    export GLASS_REL_VITE_CACHE=$D/trees/vite-cache-aba-$2
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" PI_REPORT=$D/readings/aba-frozen-$1-$2.json
    (cd "$3/tests-visual" && npx playwright test -c .rel-exits.config.ts --project=webkit-phone --workers=1 --repeat-each=3 -g "a Select closed while it opens turns|a disclosure reopened while it closes|a press on a leaving Sheet's trigger") > "$out" 2>&1 || rc=$?
    echo "$(date '+%F %T') $1 $2 rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $(grep -E '^\s+[0-9]+ (passed|failed|flaky)' "$out" | tr -s ' ' | tr '\n' ';')" >> "$D/readings/aba-frozen.txt"
done
