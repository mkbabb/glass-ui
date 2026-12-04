#!/usr/bin/env bash
# sums.sh (the round-10 critic): every figure the round-10 critique cites, into readings/critic-r10/sums.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r10; B=$L/tools/r10; C=$L/tools/critic-r10
{
for E in chromium webkit; do
  echo "######## $E"
  echo "## a page's own write to its animation during the fade (sumx.mjs)"
  node $C/sumx.mjs $R/$E-x-rev-lead.json $R/$E-x-seek-lead.json $R/$E-x-restart-lead.json $R/$E-x-rev.json $R/$E-x-seek.json $R/$E-x-restart.json
  echo "## the builder's site cells (sitesum10.mjs)"
  node $B/sitesum10.mjs $R/$E-site-css.json $R/$E-site-css30.json $R/$E-site-pause.json $R/$E-site-fin.json $R/$E-rj8-site.json
  echo "## the rim's hand-off, painted (sum9.mjs)"
  node $B/sum9.mjs $R/$E-rj8-site.json $R/$E-rj8-refold2.json $R/$E-rj8-refold3.json $R/$E-rj8-j2after3.json
  echo "## the fold, a reopen, keyframes' shape, dark (sum.mjs)"
  node $B/sum.mjs $R/$E-fold-refold.json $R/$E-fold-kfade.json $R/$E-fold-dark.json | grep -v '^   '
  echo "## the chevron"
  node -e 'const j=require(process.argv[1]); for (const [k,v] of Object.entries(j.cells)) { if (v.error) { console.log(k, v.error); continue; } console.log(k, v.transition.property, v.transition.duration, "open", v.open.most, v.open.framesMoving, "close", v.close.most, v.close.framesMoving); }' $R/$E-chev.json
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
