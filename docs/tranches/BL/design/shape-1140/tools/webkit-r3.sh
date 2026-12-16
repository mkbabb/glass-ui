#!/usr/bin/env bash
# webkit-r3.sh: round 3's WebKit runs, one after another inside one lock turn (run by
# round-r3.sh under guarded --exclusive webkit). Each run opens one browser and closes it.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
CELLS=controls,theme,bar,seated,reach,opaque,focus
log() { echo "$(date '+%H:%M:%S') webkit $*" >> readings/round-r3.log; }
run() { local name="$1"; shift; log "start $name"; node "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
run r3-sites-cure-webkit tools/sites-probe.mjs --dist trees/dist-cure3 --engine webkit --label r3-sites-cure
run r3-sites-base-webkit tools/sites-probe.mjs --dist trees/dist-base --engine webkit --label r3-sites-base
run r3-cells-cure-webkit tools/witness.mjs --dist trees/dist-cure3 --engine webkit --label r3-cells-cure --cells $CELLS
run r3-cells-gate-webkit tools/witness.mjs --dist trees/dist-gate4 --engine webkit --label r3-cells-gate --cells $CELLS
run r3-sites-gate-webkit tools/sites-probe.mjs --dist trees/dist-gate4 --engine webkit --label r3-sites-gate
