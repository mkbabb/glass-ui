#!/usr/bin/env bash
# round-r2c.sh: the rest of round 2, one guarded run at a time. The two Chromium scans
# again (the first pair read the pages without the switch), the cure's pictures for the
# owner, then the seat's WebKit turn (tools/webkit-r2.sh). A step the guard refuses or
# stops is logged with its code and the round moves on, never retrying.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
cd "$L" || exit 2
G=~/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> readings/round-r2.log; }
step() { local name="$1"; shift; log "start $name"; "$@" > "readings/$name.log" 2>&1; log "end $name rc=$?"; }
step r2-scan-cure-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-cure --engine chromium --label r2-scan-cure --cells scan --widths 1440
step r2-scan-base-chromium $G --timeout 25 -- node tools/witness.mjs --dist trees/dist-base --engine chromium --label r2-scan-base --cells scan --widths 1440 --schemes light
step r2-capture-cure $G --timeout 25 -- node tools/capture.mjs --dist trees/dist-cure --out captures/cure
step r2-webkit $G --exclusive webkit --timeout 60 -- bash tools/webkit-r2.sh
log "round done (r2c)"
