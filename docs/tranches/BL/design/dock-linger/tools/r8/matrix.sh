#!/usr/bin/env bash
# matrix.sh: round 8's browser reads, one guarded run after another (never two at once), on the
# base (k7b0, 24cb192d1) and the cure (k7h, round 8 in its working tree). A: the brief's
# witnesses; B: the keyboard rule's cells, the key-after-mouse sweep on both face types and the
# second dock's cells; C: the eight Escape cells and esctab; D (the cure alone): the hint cells,
# ratepass, modkey, cmdkey and the earlier overlay cells. WebKit dark with Reduce Motion and
# Chromium light with full motion read A to D; Chromium dark and WebKit light read A and C.
# Chromium runs first: the WebKit lock was held by another lane's run when this round began.
# engine.sh logs a refused or stopped run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/r8/engine.sh
A=sweep+d4800+rest+focus+escape+outside
B=k1-Space+k1-Enter+k1-PageDown+k1-ArrowRight+k1-k+k1-Tab+k1-Escape+k2-Space+k2-Enter+k2-PageDown+k2-ArrowRight+k2-k+k2-Tab+k2-Escape+refocus+scrollkey+kbreturn+field+tabpers+escpers+keypers+persseat+escsum+persface
C=menuesc+viewsesc+rateesc+shareesc+menuescin+viewsescin+rateescin+shareescin+esctab
D=menunohold+tipexit+tipstay+infodone+surfpick+ratepick+ratepass+modkey+cmdkey+clickleave
ALL=$(echo "$A+$B+$C+$D" | tr '+' ',')
$E chromium lf "k7b0#$A+$B+$C,k7h#$A+$B+$C+$D" "$ALL" light full
$E chromium dr "k7b0#$A+$C,k7h#$A+$C" "$ALL" dark reduce
$E webkit dr-cure "k7h#$A+$B+$C+$D" "$ALL" dark reduce
$E webkit dr-base "k7b0#$A+$B+$C" "$ALL" dark reduce
$E webkit lf "k7b0#$A+$C,k7h#$A+$C" "$ALL" light full
echo MATRIXDONE $(date '+%H:%M:%S')
