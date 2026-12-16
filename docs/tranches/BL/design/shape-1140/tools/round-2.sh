#!/usr/bin/env bash
# round-2.sh <round-1 pid>: the lane's WebKit round, after round 1 has ended (one heavy run
# a seat). Each step is one short guarded run under the machine-wide WebKit lock; a step the
# guard refuses or stops is logged with its code and the round moves on, never retrying.
# Steps: the witness cells on v11.3.0 (the earlier run was stopped while it waited for the
# lock), the corner census on the cure and on v11.3.0, the cells on the gate.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-2.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
log "waiting for round 1 (pid $1)"
while kill -0 "$1" 2>/dev/null; do sleep 15; done
log "round 1 ended: $(tail -1 readings/round-1.log)"
git -C "$L/trees/t" checkout -q cure
step cells-base-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine webkit --label cells-base
step census-cure-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine webkit --label census-cure --cells census
step census-base-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine webkit --label census-base --cells census
step cells-gate-webkit $G --exclusive webkit --timeout 25 -- node tools/witness.mjs --dist trees/dist-gate --engine webkit --label cells-gate
log "round done"
