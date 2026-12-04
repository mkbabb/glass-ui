#!/usr/bin/env bash
# sums-alt.sh (the round-11 critic): the alternative's cells (engine-alt.sh), the cure beside it, into
# readings/critic-r11/sums-alt.txt. sumh.mjs's px column is right for the lead and late cells and wrong for
# busy4 (3000 ms too): px = 6 x ms / 3000.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r11; B=$L/tools/r10; H=$L/tools/r11
{
for E in chromium webkit; do
  echo "######## $E"
  node $H/sumh.mjs $R/$E-alt-x-hold-lead.json $R/$E-alt-x-hold-late.json $R/$E-alt-x-hold-busy4.json
  node $B/sum9.mjs $R/$E-alt-rj8-refold2.json
  node $B/sitesum10.mjs $R/$E-alt-site-css.json
done
} > $R/sums-alt.txt 2>&1
wc -l $R/sums-alt.txt
