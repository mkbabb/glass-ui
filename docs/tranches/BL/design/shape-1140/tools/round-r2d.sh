#!/usr/bin/env bash
# round-r2d.sh: the gate again on the WCAG lane's 05:30:11 patch (branch gate3): its build,
# its Chromium cells, its unit suite, then its WebKit cells in one lock turn. One guarded run
# at a time; a step the guard refuses or stops is logged with its code, never retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
CELLS=controls,theme,bar,seated,reach,opaque,focus
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-r2.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step r2-build-gate3 $G --timeout 30 -- tools/build.sh gate3 gate3
step r2-cells-gate3-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate3 --engine chromium --label r2-cells-gate3 --cells $CELLS
step r2-unit-gate3 $G --timeout 30 -- tools/unit.sh gate3 r2-unit-gate3
step r2-cells-gate3-webkit $G --exclusive webkit --timeout 30 -- node tools/witness.mjs --dist trees/dist-gate3 --engine webkit --label r2-cells-gate3 --cells $CELLS
log "round done (r2d)"
