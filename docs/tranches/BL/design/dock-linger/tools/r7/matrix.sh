#!/usr/bin/env bash
# matrix.sh: round 7's browser reads, one guarded run after another (never two at once). The
# base (r6b0, 24cb192d1, round 6's build of the same page) over the fifteen new cells; the cure
# (r6) over them and the twenty-five cells of rounds 1 to 6 the brief and the round-6 critic name;
# round 6's cure (r6@slim-dist-r6) over the new cells in Chromium light and WebKit dark. WebKit
# light/full first (its lock is contended), then Chromium light/full, Chromium dark/reduce, WebKit
# dark/reduce. engine.sh logs a refused or stopped run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r7/engine.sh
N=k1-Space+k1-Enter+k1-PageDown+k1-ArrowRight+k1-k+k1-Tab+k1-Escape+k2-Space+k2-Enter+k2-PageDown+k2-ArrowRight+k2-k+k2-Tab+k2-Escape+refocus
O=sweep+d4800+rest+focus+escape+outside+kbreturn+field+clickleave+modkey+cmdkey+menunohold+tipexit+infodone+surfpick+ratepick+ratepass+persface+tipstay+scrollkey+persseat+escpers+keypers+tabpers+escsum
C=$(echo "$O+$N" | tr '+' ',')
$E webkit lf "r6b0#$N,r6#$O+$N" "$C" light full
$E chromium lf "r6b0#$N,r6@slim-dist-r6#$N,r6#$O+$N" "$C" light full
$E chromium dr "r6b0#$N,r6#$O+$N" "$C" dark reduce
$E webkit dr "r6b0#$N,r6@slim-dist-r6#$N,r6#$O+$N" "$C" dark reduce
echo MATRIXDONE $(date '+%H:%M:%S')
