#!/usr/bin/env bash
# round-3.sh: after the demo-entry fix (demo-entry.mts; the first census and captures read
# empty demo routes), the corner census and the owner's pictures again in Chromium on the
# rebuilt v11.3.0 and cure trees, then the WebKit round: the cells on v11.3.0, the census on
# the cure and v11.3.0, and the cells on the gate. One guarded run at a time; WebKit runs
# under the machine-wide lock. A step the guard refuses or stops is logged with its code and
# the round moves on, never retrying.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-3.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step census-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label census-cure --cells census
step census-base-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label census-base --cells census
step capture-base $G --timeout 20 -- node tools/capture.mjs --dist trees/dist-base --out captures/v11.3.0
step capture-cure $G --timeout 20 -- node tools/capture.mjs --dist trees/dist-cure --out captures/cure
step cells-base-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine webkit --label cells-base
step census-cure-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine webkit --label census-cure --cells census
step census-base-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine webkit --label census-base --cells census
step cells-gate-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate --engine webkit --label cells-gate
log "round done"
