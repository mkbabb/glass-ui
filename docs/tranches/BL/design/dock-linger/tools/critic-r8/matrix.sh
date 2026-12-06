#!/usr/bin/env bash
# matrix.sh: the round-8 critic's browser reads, one guarded run after another, on the base
# (k8b0, 24cb192d1) and the cure (k8, cure.patch 126421447c89 on it). FULL: the brief's
# witnesses, five Escape cells, five keyboard cells and the two new cells; SHORT: the brief's
# witnesses, menuescin, esctab and menuarrowesc. WebKit dark with Reduce Motion and Chromium
# light with full motion read FULL; Chromium dark with Reduce Motion and WebKit light with full
# motion read SHORT. engine.sh logs a refused or stopped run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/critic-r8/engine.sh
A=sweep+d4800+rest+focus+escape+outside
C=menuesc+rateesc+menuescin+shareescin+esctab
B=kbreturn+k1-ArrowRight+k1-Space+k2-Escape+field
N=menuarrowesc+menutype
FULL="$A+$C+$B+$N"; SHORT="$A+menuescin+esctab+menuarrowesc"
ALL=$(echo "$FULL" | tr '+' ',')
$E webkit dr "k8b0#$FULL,k8#$FULL" "$ALL" dark reduce
$E chromium lf "k8b0#$FULL,k8#$FULL" "$ALL" light full
$E chromium dr "k8b0#$SHORT,k8#$SHORT" "$ALL" dark reduce
$E webkit lf "k8b0#$SHORT,k8#$SHORT" "$ALL" light full
echo MATRIXDONE $(date '+%H:%M:%S')
