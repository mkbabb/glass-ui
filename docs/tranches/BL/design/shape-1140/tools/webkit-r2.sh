#!/usr/bin/env bash
# webkit-r2.sh: the seat's round-2 WebKit runs, one after another inside one lock turn
# (run by round-r2b.sh under guarded --exclusive webkit). Each run opens one browser.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
CELLS=controls,theme,bar,seated,reach,opaque,focus
log() { echo "$(date '+%H:%M:%S') webkit $*" >> readings/round-r2.log; }
run() { local name="$1"; shift; log "start $name"; node tools/witness.mjs "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
run r2-cells-cure-webkit --dist trees/dist-cure --engine webkit --label r2-cells-cure --cells $CELLS
run r2-cells-base-webkit --dist trees/dist-base --engine webkit --label r2-cells-base --cells $CELLS
run r2-cells-gate-webkit --dist trees/dist-gate --engine webkit --label r2-cells-gate --cells $CELLS
run r2-cells-r1-webkit --dist trees/dist-r1 --engine webkit --label r2-cells-r1 --cells opaque,focus --widths 1440
run r2-scan-cure-webkit --dist trees/dist-cure --engine webkit --label r2-scan-cure --cells scan --widths 1440 --schemes light
