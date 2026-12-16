#!/usr/bin/env bash
# census-r3.sh: the corner census again on v11.3.0 and the cure with round 3's classifier,
# which judges list rows (a menu row, a Command row, a Select option) as their own role
# against the relay at their place. One guarded run at a time; a refused or stopped run is
# logged with its code and not retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-r3.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step r3-census-base-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label r3-census-base --cells census
step r3-census-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure3 --engine chromium --label r3-census-cure --cells census
log "census done (r3)"
