#!/usr/bin/env bash
# The Select's reversed close, ten times a leg, head 11.4.1 11.4.1 head, and the longest gap of each first film.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
export GLASS_UI_DEMO_OWN=1; R=$D/readings
for leg in "1 head1410" "2 base" "3 base" "4 head1410"; do
    set -- $leg; out=$R/abba-$1-$2.txt; rc=0
    export GLASS_REL_VITE_CACHE=$D/trees/vite-cache-aba-$([ $2 = base ] && echo 1141 || echo head1410)
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" PI_REPORT=$R/abba-$1-$2.json
    (cd "$D/trees/$2/tests-visual" && npx playwright test -c .rel-exits.config.ts --project=webkit-phone --workers=1 --repeat-each=10 -g "a Select closed while it opens turns") > "$out" 2>&1 || rc=$?
    echo "$(date '+%F %T') $1 $2 rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') holes: $(grep -o 'HOLE1 [0-9.]*' "$out" | cut -d' ' -f2 | sort -n | tr '\n' ' ')" >> "$R/abba-select.txt"
done
