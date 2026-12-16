#!/usr/bin/env bash
# round-r2.sh: the build seat's round 2. The cells (with the round-2 focus cell and the
# opaque cell's new plates and page scan) on v11.3.0, the round-2 cure and round 1's cure;
# the opaque scan of the demo's story pages; the corner census on the round-2 cure; then
# the WebKit runs under the machine-wide lock. One guarded run at a time; a step the guard
# refuses or stops is logged with its code and the round moves on, never retrying.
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
step r2-cells-cure-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine webkit --label r2-cells-cure --cells $CELLS
step r2-cells-base-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine webkit --label r2-cells-base --cells $CELLS
step r2-cells-r1-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-r1 --engine webkit --label r2-cells-r1 --cells opaque,focus --widths 1440
step r2-scan-cure-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine webkit --label r2-scan-cure --cells scan --widths 1440 --schemes light
log "round done"
