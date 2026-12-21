#!/usr/bin/env bash
# queue-round3b.sh: round 3's second queue, after queue-round3.sh: the exits gate's part 4 on
# the head through the private-cache wrappers (tools/exits/part4-round3.sh), Chromium then
# WebKit, and the corners captures retaken on the head's page. One heavy run of this seat at a
# time; WebKit under --exclusive webkit. Log: readings/round3/queue.log.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings/round3; Q=$R/queue.log
cd "$L" || exit 2
log() { echo "$(date '+%H:%M:%S') $*" >> "$Q"; }
step() { local s=$1; shift; log "start $s"; "$@" > "$R/$s.txt" 2>&1; log "end $s rc=$?"; }
[ $# = 0 ] && set -- w-exits c-exits c-captures
for s in "$@"; do case $s in
w-exits) step w-exits "$G" --exclusive webkit --timeout 20 -- bash tools/exits/part4-round3.sh webkit-phone webkit-desktop ;;
c-exits) step c-exits "$G" --timeout 20 -- bash tools/exits/part4-round3.sh chromium-phone chromium-desktop ;;
c-captures) step c-captures "$G" --timeout 20 -- node tools/shape/capture.mjs --dist trees/shape-dist-head3 --out "$L/captures/head" ;;
*) log "no step $s" ;;
esac; done
log "queue b done ($*)"
