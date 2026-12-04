#!/usr/bin/env bash
# sums.sh (the round-11 critic): every figure my critique cites, into readings/critic-r11/sums.txt, with the
# builder's and the round-10 critic's summarisers. sumh.mjs takes the animation's length from the file name
# (lead or late: 3000 ms), so its px column is wrong for the busy cells (3000 ms too): px = 6 x ms / 3000.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r11; B=$L/tools/r10; C=$L/tools/critic-r10; H=$L/tools/r11
{
for E in chromium webkit; do
  echo "######## $E"
  echo "## a page's own write to its animation during the fade (sumx.mjs)"
  node $C/sumx.mjs $R/$E-x-seek-lead.json $R/$E-x-restart-lead.json $R/$E-x-rev-lead.json
  echo "## a page's own animation through a change back (sumh.mjs; busy: px is 6 x ms / 3000)"
  node $H/sumh.mjs $R/$E-x-hold-lead.json $R/$E-x-hold-late.json $R/$E-x-hold-busy.json $R/$E-x-hold-busy4.json
  echo "## the site cells (sitesum10.mjs)"
  node $B/sitesum10.mjs $R/$E-site-css.json $R/$E-site-pause.json
  echo "## the rim's hand-off (sum9.mjs)"
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  echo "## the fold in dark (sum.mjs)"
  node $B/sum.mjs $R/$E-fold-dark.json | grep -v '^   '
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
