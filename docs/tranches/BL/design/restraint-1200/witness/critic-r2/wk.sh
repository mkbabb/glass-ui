#!/bin/bash
# wk.sh <n>: one hold of the WebKit lock, over the seat's final demo (byte for byte the critic's own build): what the seat did not run
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r2 || exit 1
L=../../readings/critic-r2
case $1 in
1) THEMES=light node buttons.mjs demo/r2 light webkit > $L/buttons-webkit-light.log 2>&1;;
2) THEMES=dark node buttons.mjs demo/r2 dark webkit > $L/buttons-webkit-dark.log 2>&1;;
3) MOTION=no-preference THEMES=dark WIDTHS=1440 TAG=-3 node parts.mjs r2 webkit > $L/parts-webkit-3.log 2>&1; MOTION=no-preference THEMES=light WIDTHS=390 TAG=-4 node parts.mjs r2 webkit > $L/parts-webkit-4.log 2>&1;;
4) MOTION=no-preference THEMES=light WIDTHS=1440 TAG=-5 node parts.mjs r2 webkit > $L/parts-webkit-5.log 2>&1;;
esac
exit 0
