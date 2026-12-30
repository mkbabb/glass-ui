#!/bin/bash
# wk4.sh <n>: one hold of the WebKit lock over round 3's builds: the parts and the Buttons round 2 did not reach, then what round 3 touched.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
R=../readings
case $1 in
1) THEMES=light node buttons.mjs demo/r3 r3-light webkit > $R/buttons-r3-webkit-light.log 2>&1;;
2) THEMES=dark node buttons.mjs demo/r3 r3-dark webkit > $R/buttons-r3-webkit-dark.log 2>&1;;
3) MOTION=no-preference THEMES=dark WIDTHS=1440 TAG=-3 node parts.mjs r3 webkit > $R/parts-r3-webkit-3.log 2>&1; MOTION=no-preference THEMES=light WIDTHS=390 TAG=-4 node parts.mjs r3 webkit > $R/parts-r3-webkit-4.log 2>&1;;
4) MOTION=no-preference THEMES=light WIDTHS=1440 TAG=-5 node parts.mjs r3 webkit > $R/parts-r3-webkit-5.log 2>&1; node ha.mjs cure3 new webkit > $R/ha-cure3-webkit.log 2>&1;;
5) node region.mjs cure3 webkit > $R/region-cure3-webkit.log 2>&1; node marks.mjs cure3 webkit > $R/marks-cure3-webkit.log 2>&1;;
esac
echo "wk4 $1 done $(date +%T)" >> $R/wkq3.log
