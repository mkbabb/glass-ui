#!/usr/bin/env bash
# Round 4's WebKit runs, each short and through the WebKit lock: the round-4 cells, then the
# round-3 cells in two halves, on v11.3.0 and the round-4 cure, then the browser unit files.
# Name steps (r4 a b units) to run only those; no name runs them all.
set -uo pipefail
STEPS=" ${*:-r4 a b units} "
on() { [[ "$STEPS" == *" $1 "* ]]; }
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/witness
G=/Users/mkbabb/.claude/guard/guarded
cd "$W" || exit 2
on r4 && { $G --exclusive webkit --timeout 30 -- node probe4.mjs webkit --out results/r4-webkit.json > results/r4-webkit.log 2>&1; echo "r4 webkit rc=$?"; }
on a && { $G --exclusive webkit --timeout 40 -- node probe.mjs webkit --states base,cure --cells drift,fill,float,form,knobs,layout,press,pressfade,readout,reduced,ring,swipe,tap,thumbless,track,travel,tween --out results/webkit-a.json > results/webkit-a.log 2>&1; echo "webkit a rc=$?"; }
on b && { $G --exclusive webkit --timeout 40 -- node probe.mjs webkit --states base,cure --cells composite,counts,cover,endring,fold,follow,forced,ground,idle,labeled,lens,masks,neighbour,padded,ringcut,scroll,spectrum --out results/webkit-b.json > results/webkit-b.log 2>&1; echo "webkit b rc=$?"; }
on units && { $G --exclusive webkit --timeout 20 -- bash units-browser.sh webkit > /dev/null 2>&1; echo "units webkit rc=$?"; }
