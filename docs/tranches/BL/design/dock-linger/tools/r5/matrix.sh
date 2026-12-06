#!/usr/bin/env bash
# matrix.sh: round 5's browser reads, one guarded run after another (never two at once), on the
# base (r5b0) and the cure (r5): WebKit light/full first (its lock is contended), then Chromium
# light/full, Chromium dark/reduce, WebKit dark/reduce. Each run's log notes a refusal; none retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r5/engine.sh
C=sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,menupick,selpass,dogleg,field,menunohold,modkey,cmdkey,tipexit
$E webkit lf r5b0,r5 "$C" light full
$E chromium lf r5b0,r5 "$C" light full
$E chromium dr r5b0,r5 "$C" dark reduce
$E webkit dr r5b0,r5 "$C" dark reduce
echo MATRIXDONE $(date '+%H:%M:%S')
