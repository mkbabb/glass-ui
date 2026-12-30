#!/bin/bash
# wk2.sh <n>: one hold of the WebKit lock for a share of the parts, over the final demo.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
case $1 in
1) MOTION=no-preference THEMES=dark WIDTHS=390 TAG=-1 node parts.mjs r2 webkit > ../readings/parts-r2-webkit-1.log 2>&1; MOTION=reduce THEMES=light WIDTHS=1440 TAG=-2 node parts.mjs r2 webkit > ../readings/parts-r2-webkit-2.log 2>&1; node rows.mjs r2 webkit > ../readings/rows-r2-webkit.log 2>&1;;
2) MOTION=no-preference THEMES=dark WIDTHS=1440 TAG=-3 node parts.mjs r2 webkit > ../readings/parts-r2-webkit-3.log 2>&1; MOTION=no-preference THEMES=light WIDTHS=390 TAG=-4 node parts.mjs r2 webkit > ../readings/parts-r2-webkit-4.log 2>&1;;
3) THEMES=light node buttons.mjs demo/r2 r2 webkit > ../readings/buttons-r2-webkit-light.log 2>&1;;
4) THEMES=dark node buttons.mjs demo/r2 r2 webkit > ../readings/buttons-r2-webkit-dark.log 2>&1;;
esac
exit 0
