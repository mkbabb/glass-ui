#!/usr/bin/env bash
# matrix.sh: the critic's round-4 browser reads, one guarded run after another (never two at
# once): Chromium light/full (with a minute inside), Chromium dark/reduce, WebKit light/full,
# WebKit dark/reduce, over the base (k4b0), the cure (k4) and the probe tree (k4p, its cells only).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/critic-r4/engine.sh
FULL=sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,menupick,selpass,dogleg,menunohold,modkey,cmdkey,tipexit,tipleave
P="k4p#sweep+focus+kbreturn+clickleave+menupick+selpass+dogleg+menunohold+modkey+cmdkey+tipexit+tipleave+escape"
DR=sweep,d4800,rest,focus,escape,outside,kbreturn,selpass,dogleg,menunohold,cmdkey,tipexit
PDR="k4p#sweep+kbreturn+selpass+dogleg+menunohold+cmdkey+tipexit"
$E chromium lf "k4b0,k4,$P" "$FULL" light full
$E chromium minute "k4b0,k4" d60000 light full
$E chromium dr "k4b0,k4,$PDR" "$DR" dark reduce
$E webkit lf "k4b0,k4,$P" "$FULL" light full
$E webkit dr "k4b0,k4,$PDR" "$DR" dark reduce
echo MATRIXDONE $(date '+%H:%M:%S')
