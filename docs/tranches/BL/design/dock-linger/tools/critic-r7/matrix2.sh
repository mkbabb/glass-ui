#!/usr/bin/env bash
# matrix2.sh: after matrix.sh. Builds the page on k7h (the cure with probe-k7h.diff, a probe,
# never a patch to land), then one guarded run per engine, one after another: the four
# Escape-before-leave cells on the base and the cure, and on k7h those, the four
# Escape-after-leave cells and the keyboard rule's cells.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
C=$L/tools/critic-r7; E=$C/engine.sh
~/.claude/guard/guarded --timeout 15 -- bash $C/build.sh k7h > $L/readings/critic-r7/build-k7h.log 2>&1; echo "build k7h rc=$?"
IN=menuescin+viewsescin+rateescin+shareescin
OUT=menuesc+viewsesc+rateesc+shareesc
K=sweep+d4800+focus+escape+outside+kbreturn+field+k1-ArrowRight+k1-Tab+k1-Space+k1-Enter+scrollkey+k2-Escape+escpers+keypers+tabpers+refocus
ALL=$(echo "$IN+$OUT+$K" | tr '+' ',')
$E chromium x "k7b0#$IN,k7#$IN,k7h#$IN+$OUT+$K" "$ALL" light full
$E webkit x "k7b0#$IN,k7#$IN,k7h#$IN+$OUT+$K" "$ALL" dark reduce
echo MATRIX2DONE $(date '+%H:%M:%S')
