#!/usr/bin/env bash
# round-r3.sh: round 3's runs, one guarded run at a time. The builds (v11.3.0, the cure,
# the gate, each with the harness pages); then the WebKit turn, queued early because the
# lock is contended; then the Chromium runs: the sites page on the cure, v11.3.0 and the
# gate, the witness cells on the cure and the gate, the census on the cure; the unit suite
# on the cure and the gate; the cure's pictures. A step the guard refuses or stops is
# logged with its code and the round moves on, never retrying.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
CELLS=controls,theme,bar,seated,reach,opaque,focus
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-r3.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step r3-build $G --timeout 30 -- tools/build.sh master base cure3 cure3 gate4 gate4
step r3-webkit $G --exclusive webkit --timeout 45 -- bash tools/webkit-r3.sh
step r3-sites-cure-chromium $G --timeout 20 -- node tools/sites-probe.mjs --dist trees/dist-cure3 --engine chromium --label r3-sites-cure
step r3-sites-base-chromium $G --timeout 20 -- node tools/sites-probe.mjs --dist trees/dist-base --engine chromium --label r3-sites-base
step r3-cells-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure3 --engine chromium --label r3-cells-cure --cells $CELLS
step r3-census-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure3 --engine chromium --label r3-census-cure --cells census
step r3-cells-gate-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate4 --engine chromium --label r3-cells-gate --cells $CELLS
step r3-sites-gate-chromium $G --timeout 20 -- node tools/sites-probe.mjs --dist trees/dist-gate4 --engine chromium --label r3-sites-gate
step r3-capture-cure $G --timeout 25 -- node tools/capture.mjs --dist trees/dist-cure3 --out captures/cure
step r3-unit-cure $G --timeout 30 -- tools/unit.sh cure3 r3-unit-cure
step r3-unit-gate $G --timeout 30 -- tools/unit.sh gate4 r3-unit-gate
log "round done (r3)"
