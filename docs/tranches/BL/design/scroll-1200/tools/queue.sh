#!/usr/bin/env bash
# queue.sh: round 3's builds and readings, each step run once, after the disk flag has cleared. Steps and exit codes in
# readings/queue-r3.log.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; G=~/.claude/guard/guarded; L=$S/readings/queue-r3.log; cd "$S" || exit 1; : > "$L"
clear() { for _ in $(seq 1 400); do [ -e ~/.claude/guard/DISK-LOW ] || return 0; sleep 15; done; return 1; }
step() { local n=$1; shift; clear || { echo "== not run, disk $n $(date +%T)" >> "$L"; return; }; "$@" >> "$L" 2>&1; echo "== exit $? $n $(date +%T)" >> "$L"; }
w() { $G --exclusive webkit --timeout 9 -- node tools/witness.mjs --engine webkit --dist "trees/dist-$1" --cells "$2" --label "$1-$3"; }
c() { $G --timeout 9 -- node tools/witness.mjs --engine chromium --dist "trees/dist-$1" --cells "$2" --label "$1-$3"; }
step build $G --timeout 25 -- tools/build.sh onpaths onpaths
step types $G --timeout 15 -- bash -c "tools/g.sh checkout -q onpaths && cd trees/t && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json"
step units-paths $G --timeout 30 -- tools/unit.sh paths paths
step units-onpaths $G --timeout 30 -- tools/unit.sh onpaths onpaths
tools/g.sh checkout -q cure
step chromium-a c onpaths sites,rules,bar a
step chromium-b c onpaths fade,quiet b
step chromium-c c onpaths strip c
step webkit-a w onpaths sites,rules,bar a
step webkit-b w onpaths fade,quiet b
step webkit-c w onpaths strip c
echo ALLDONE >> "$L"
