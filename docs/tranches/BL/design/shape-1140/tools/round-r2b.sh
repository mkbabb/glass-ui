#!/usr/bin/env bash
# round-r2b.sh: round 2 reordered so the seat's WebKit runs share one lock turn at the end.
# The Chromium cells on the cure, v11.3.0 and round 1's cure, the scans and the census, the unit suite on the cure, the gate's build, its
# Chromium cells and unit suite, and one guarded --exclusive webkit call that runs the
# WebKit cells on the cure, v11.3.0, round 1's cure and the gate, and the WebKit scan.
# One guarded run at a time; a step the guard refuses or stops is logged with its code and
# the round moves on, never retrying.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
CELLS=controls,theme,bar,seated,reach,opaque,focus
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-r2.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step r2-cells-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label r2-cells-cure --cells $CELLS
step r2-cells-base-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label r2-cells-base --cells $CELLS
step r2-cells-r1-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-r1 --engine chromium --label r2-cells-r1 --cells seated,opaque,focus
step r2-scan-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label r2-scan-cure --cells scan --widths 1440
step r2-scan-base-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label r2-scan-base --cells scan --widths 1440 --schemes light
step r2-census-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label r2-census-cure --cells census
step r2-unit-cure $G --timeout 30 -- tools/unit.sh cure r2-unit-cure
step r2-build-gate $G --timeout 30 -- tools/build.sh gate2 gate
step r2-cells-gate-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate --engine chromium --label r2-cells-gate --cells $CELLS
step r2-unit-gate $G --timeout 30 -- tools/unit.sh gate2 r2-unit-gate
step r2-webkit $G --exclusive webkit --timeout 60 -- bash tools/webkit-r2.sh
log "round done"
