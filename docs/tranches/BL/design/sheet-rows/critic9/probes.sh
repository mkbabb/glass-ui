#!/usr/bin/env bash
# probes.sh <engine> <port> <tag>: one engine's cells, one browser per probe call, a context a
# cell: the S1 groups on rel, mb6 and mb9 (<tag>-s1), the critic's ctxmore and dragmore on rel,
# mb6 and mb9 (<tag>-more), and the hold, header, wheel, close and reversal groups on mb9
# (<tag>-reg).
#   guarded --timeout 40 -- bash critic9/probes.sh chromium 7391 c
#   guarded --exclusive webkit --timeout 40 -- bash critic9/probes.sh webkit 7392 w
set -euo pipefail
C9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9"
bash "$C9/run.sh" "$1" "$2" "$3-s1" dragcancel,ctxcancel,linkplain,linkdrag3,lostall,ctrlfree rel,mb6,mb9
bash "$C9/run.sh" "$1" "$2" "$3-more" ctxmore,dragmore rel,mb6,mb9
bash "$C9/run.sh" "$1" "$2" "$3-reg" freeze,lost,losttouch,sidehold,holdesc,select,hs3,wheel,wclose,rev,flip,refuse mb9
