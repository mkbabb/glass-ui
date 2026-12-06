#!/usr/bin/env bash
# chain2.sh (round 2, after the deck's fix): the cells the final cure changed since chain.sh's Chromium run, in
# Chromium; every cell in WebKit in two short parts under the machine's WebKit lock; then the cure's unit suite
# and its src type-check. One guarded run at a time; a refused or stopped run is logged and the chain goes on.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r2b; T=$L/trees/c3
NEW=c-ctl,toggle,toggle-still,menurow,pair,cb,field,tab,trig,deck,deck-clocks,staff,le,vt-rerank,vt-zoom,c-vtd,dock-vs,dock-vf,c-vsi
OLD=dialog,sheet,dsheet,tooltip,accordion,fadeless,scrim,aurora,c-ground,specular,expand,dock-ps,submenu,theme
cd "$L/tools/r2b" || exit 1
echo "$(date '+%F %T') chromium (changed cells) queued"
$G --timeout 15 -- node probe.mjs chromium "$R/chromium-2.json" b2,c3 cb,trig,deck,deck-clocks,expand,pair,toggle,toggle-still,menurow,c-ctl,dock-vs,dock-vf,c-vsi light,dark reduce,no-preference > "$R/chromium-2.log" 2>&1
echo "$(date '+%F %T') chromium rc=$?"
echo "$(date '+%F %T') webkit A queued"
$G --exclusive webkit --timeout 25 -- node probe.mjs webkit "$R/webkit-a.json" b2,c3 "$NEW" light,dark reduce,no-preference > "$R/webkit-a.log" 2>&1
echo "$(date '+%F %T') webkit A rc=$?"
echo "$(date '+%F %T') webkit B queued"
$G --exclusive webkit --timeout 25 -- node probe.mjs webkit "$R/webkit-b.json" b2,c3 "$OLD" light,dark reduce,no-preference > "$R/webkit-b.log" 2>&1
echo "$(date '+%F %T') webkit B rc=$?"
echo "$(date '+%F %T') suite c3"
$G --timeout 30 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default 2>&1" > "$R/suite-c3.txt" 2>&1
echo "$(date '+%F %T') suite rc=$?"
grep -E '^ (FAIL|×)| FAIL ' "$R/suite-c3.txt" | sed 's/ [0-9]*ms$//' | sort -u > "$R/suite-c3-fails.txt"
comm -13 "$L/readings/units/suite-base-fails.txt" "$R/suite-c3-fails.txt" > "$R/suite-c3-only.txt"
comm -23 "$L/readings/units/suite-base-fails.txt" "$R/suite-c3-fails.txt" > "$R/suite-base-only.txt"
grep -E 'Test Files|Tests ' "$R/suite-c3.txt" | tail -2
echo "only on the cure: $(wc -l < "$R/suite-c3-only.txt"); only on the base: $(wc -l < "$R/suite-base-only.txt")"
echo "$(date '+%F %T') tsc src c3"
$G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1" > "$R/tsc-src-c3.txt" 2>&1
echo "$(date '+%F %T') tsc rc=$?"
