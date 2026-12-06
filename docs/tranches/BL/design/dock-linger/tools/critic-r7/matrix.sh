#!/usr/bin/env bash
# matrix.sh: the round-7 critic's browser reads, one guarded run after another (never two at
# once), base (k7b0, 24cb192d1) and cure (k7) each: WebKit dark/reduce and Chromium light/full
# over the brief's witnesses (A), the keyboard rule's cells (B) and the five Escape cells (C);
# then Chromium dark/reduce and WebKit light/full over A and C. engine.sh logs a refused or
# stopped run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/critic-r7/engine.sh
A=sweep,d4800,rest,focus,escape,outside
B=scrollkey,k1-Space,k1-PageDown,k1-ArrowRight,k2-Escape,escpers,keypers,refocus,kbreturn,field
C=menuesc,menuescin,viewsesc,rateesc,shareesc
$E webkit dr "k7b0,k7" "$A,$B,$C" dark reduce
$E chromium lf "k7b0,k7" "$A,$B,$C" light full
$E chromium dr "k7b0,k7" "$A,$C" dark reduce
$E webkit lf "k7b0,k7" "$A,$C" light full
echo MATRIXDONE $(date '+%H:%M:%S')
