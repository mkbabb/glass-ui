#!/usr/bin/env bash
# matrix.sh: round 6's browser reads, one guarded run after another (never two at once): the base
# (r6b0) and the cure (r6) over round 5's sixteen cells and tipleave and the six B9 cells, and round
# 5's cure on this head (r6x) over the B9 cells. WebKit light/full first (its lock is contended),
# then Chromium light/full, Chromium dark/reduce, WebKit dark/reduce. engine.sh logs a refused or
# stopped run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r6/engine.sh
B=sweep+d4800+rest+focus+escape+outside+kbreturn+clickleave+menupick+selpass+dogleg+field+menunohold+modkey+cmdkey+tipexit+tipleave
H=infodone+surfpick+ratepick+ratepass+persface+tipstay
C=$(echo "$B+$H" | tr '+' ',')
T="r6b0#$B+$H,r6x#$H,r6#$B+$H"
$E webkit lf "$T" "$C" light full
$E chromium lf "$T" "$C" light full
$E chromium dr "$T" "$C" dark reduce
$E webkit dr "$T" "$C" dark reduce
echo MATRIXDONE $(date '+%H:%M:%S')
