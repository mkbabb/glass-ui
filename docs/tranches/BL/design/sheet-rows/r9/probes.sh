#!/usr/bin/env bash
# probes.sh <engine> <port> <tag>: the witness cells in one browser run (one browser for each of
# the two probe calls, a context a cell): the round-7 critic's S1 groups and round 6's
# uncancelled ones on rel, mb and mb9 (<tag>-s1), then round 5's hold groups on mb9
# (<tag>-hold).
#   guarded --timeout 30 -- bash r9/probes.sh chromium 7311 c
#   guarded --exclusive webkit --timeout 30 -- bash r9/probes.sh webkit 7312 w
set -euo pipefail
R9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9"
bash "$R9/run.sh" "$1" "$2" "$3-s1" dragcancel,ctxcancel,linkplain,linkdrag3,lostall,ctrlfree rel,mb,mb9
bash "$R9/run.sh" "$1" "$2" "$3-hold" freeze,lost,losttouch,sidehold,holdesc mb9
