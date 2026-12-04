#!/usr/bin/env bash
# sums.sh (round 11): every figure ROOT.md cites, into readings/r11/sums.txt. Painted reads from
# readings/r11/painted/, frame reads from readings/r11/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r11; P=$R/painted; B=$L/tools/r10; C=$L/tools/critic-r10; H=$L/tools/r11
{
for E in chromium webkit; do
  echo "######## $E"
  echo "## PAINTED: a page's own write to its animation during the fade (the critic's sumx.mjs)"
  node $C/sumx.mjs $P/$E-x-seek-lead.json $P/$E-x-restart-lead.json $P/$E-x-rev-lead.json $P/$E-x-seek.json $P/$E-x-restart.json $P/$E-x-rev.json
  echo "## PAINTED: a page's own animation left alone through a change back (sumh.mjs)"
  node $H/sumh.mjs $P/$E-x-hold-lead.json $P/$E-x-hold-lead7.json $P/$E-x-hold-late.json $P/$E-x-hold.json
  echo "## PAINTED: the site cells (sitesum10.mjs)"
  node $B/sitesum10.mjs $P/$E-site-css.json $P/$E-site-css30.json $P/$E-site-pause.json $P/$E-site-fin.json $P/$E-rj8-site.json
  echo "## FRAME READ: the site cells (sitesum10.mjs)"
  node $B/sitesum10.mjs $R/$E-site-css.json $R/$E-site-pause.json $R/$E-site-fin.json $R/$E-rj8-site.json
  echo "## PAINTED: the rim's hand-off (sum9.mjs)"
  node $B/sum9.mjs $P/$E-rj8-site.json $P/$E-rj8-refold2.json $P/$E-rj8-refold3.json
  echo "## FRAME READ: the rim's hand-off (sum9.mjs)"
  node $B/sum9.mjs $R/$E-rj8-site.json $R/$E-rj8-refold2.json $R/$E-rj8-refold3.json
  echo "## the rim's steps per frame from the hand-off, with each frame's length (rimsteps.mjs): painted, then frame read"
  node $H/rimsteps.mjs $P/$E-rj8-refold2.json $P/$E-rj8-refold3.json $P/$E-rj8-site.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json $R/$E-rj8-refold3.json $R/$E-rj8-site.json
  echo "## PAINTED: the fold, a reopen, keyframes' shape (sum.mjs)"
  node $B/sum.mjs $P/$E-fold-refold.json $P/$E-fold-kfade.json | grep -v '^   '
  echo "## FRAME READ: the fold, a reopen, keyframes' shape (sum.mjs)"
  node $B/sum.mjs $R/$E-fold-refold.json $R/$E-fold-kfade.json | grep -v '^   '
done
echo "######## the whole suite, the cure against the round-10 critic's run of the release (suite-diff.mjs)"
node $H/suite-diff.mjs $L/readings/suites/critic-r10-cr10-base.vitest.json $L/readings/suites/r11-cure.vitest.json
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
