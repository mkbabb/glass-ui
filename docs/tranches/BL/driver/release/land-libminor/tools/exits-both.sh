#!/bin/bash
# exits-both.sh: exits.sh in WebKit on the rows as they were merged, then as cured. Puts the cured sheet back whatever happens.
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor; F=$L/trees/t/src/styles/accessibility.css; touch $L/trees/.wk; cp $F $L/trees/.cured.css; trap 'cp $L/trees/.cured.css $F; rm -f $L/trees/.wk' EXIT
git -C $L/trees/t show c5d3e7e:src/styles/accessibility.css > $F; echo before; bash $L/tools/exits.sh webkit; cp $L/trees/.cured.css $F; echo after; bash $L/tools/exits.sh webkit
