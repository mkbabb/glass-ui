#!/usr/bin/env bash
# matrix.sh: the round-5 critic's browser reads, one guarded run after another (never two at
# once). Base k5b0 and cure k5 over the build's sixteen cells and tipleave; k5h (the cure with
# hints left out of portalOpen) over the hint cells and the cells a hint or portal touches.
# A refused or stopped run is logged by engine.sh; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/critic-r5/engine.sh
B=sweep+d4800+rest+focus+escape+outside+kbreturn+clickleave+menupick+selpass+dogleg+field+menunohold+modkey+cmdkey+tipexit+tipleave
H=infodone+surfpick+ratepick+ratepass+tipexit+tipleave+menunohold+dogleg+selpass+sweep+kbreturn+escape+outside
C=$(echo "$B+$H" | tr '+' '\n' | awk '!s[$0]++' | paste -sd, -)
$E chromium lf "k5b0#$B,k5#$B,k5h#$H" "$C" light full
$E webkit dr "k5b0#$B,k5#$B" "$C" dark reduce
$E chromium dr "k5b0#$B,k5#$B,k5h#$H" "$C" dark reduce
$E webkit lf "k5b0#$B,k5#$B,k5h#$H" "$C" light full
echo MATRIXDONE $(date '+%H:%M:%S')
