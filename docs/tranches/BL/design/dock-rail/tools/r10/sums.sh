#!/usr/bin/env bash
# sums.sh (round 10, after round 9's): every figure ROOT.md cites from this round's readings, into
# readings/r10/sums.txt: the animation-frame read (readings/r10/) and the painted read
# (readings/r10/painted/). The summers are copies of the round-9 critic's (sitesum10.mjs adds the css
# cell's hold time), round 9's sum9.mjs, round 8's sum8.mjs and the round-6 critic's sum.mjs.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r10; R=$L/readings/r10; P=$R/painted
rims() { local d="$1" e="$2"; node $C/sum9.mjs $d/$e-rj8-site.json $d/$e-rj8-refold2.json $d/$e-rj8-refold3.json $d/$e-rj8-refold7.json $d/$e-rj8-jump2.json $d/$e-rj8-jump2f.json $d/$e-rj8-j2after3.json $d/$e-rj8-j2after4.json $d/$e-rj8-busy.json; }
{
for E in chromium webkit; do
  echo "######## $E"
  echo "## a site's own animations in the seats (sitesum10.mjs)"
  node $C/sitesum10.mjs $R/$E-site-css.json $R/$E-site-css30.json $R/$E-site-pause.json $R/$E-site-fin.json $R/$E-rj8-site.json
  echo "## the rim's cells at the open box, the painted read (sum9.mjs)"
  rims $P $E
  echo "## the busy reopen, the painted read (sum8.mjs)"
  node $C/sum8.mjs $P/$E-burn50.json
  echo "## the rim's cells at the open box, the animation-frame read (sum9.mjs)"
  rims $R $E
  echo "## the fold, a reopen two frames in, keyframes' shape, the animation-frame read (sum.mjs)"
  node $C/sum.mjs $R/$E-fold-refold.json $R/$E-fold-kfade.json
  echo "## the fold reopened two frames in, the painted read (sum.mjs)"
  node $C/sum.mjs $P/$E-fold-refold.json
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
