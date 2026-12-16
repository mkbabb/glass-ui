#!/usr/bin/env bash
# round-1.sh: the lane's Chromium round, one guarded run at a time, each step's exit code
# logged to readings/round-1.log. Builds the gate and stack trees, runs the unit suite on
# stack, cure and gate (the harness out of the tree), the corner census of the demo's story
# pages on v11.3.0 and the cure, the witness cells on the gate, and the owner's pictures.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-1.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step build-gate $G --timeout 30 -- tools/build.sh gate gate stack stack
step unit-stack-2 $G --timeout 40 -- tools/unit.sh stack unit-stack-2
step unit-cure-3 $G --timeout 40 -- tools/unit.sh cure unit-cure-3
step unit-gate $G --timeout 40 -- tools/unit.sh gate unit-gate
git -C "$L/trees/t" checkout -q cure
step census-cure-chromium $G --timeout 45 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label census-cure --cells census
step census-base-chromium $G --timeout 45 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label census-base --cells census
step cells-gate-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate --engine chromium --label cells-gate
step capture-base $G --timeout 30 -- node tools/capture.mjs --dist trees/dist-base --out captures/v11.3.0
step capture-cure $G --timeout 30 -- node tools/capture.mjs --dist trees/dist-cure --out captures/cure
log "round done"
