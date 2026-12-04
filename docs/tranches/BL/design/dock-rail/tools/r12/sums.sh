#!/usr/bin/env bash
# sums.sh (round 12): every figure ROOT.md cites, into readings/r12/sums.txt. Painted reads from
# readings/r12/painted/, frame reads from readings/r12/. Each section names its read.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r12; P=$R/painted; B=$L/tools/r10; C=$L/tools/critic-r10; H=$L/tools/r11; M=$L/tools/r12
short() { sed -E 's/rj8-0\.3-1-refold([0-9]+)-site-([a-z]+)/refold\1 \2/'; }
{
for E in chromium webkit; do
  for RD in painted frame; do
    if [ $RD = painted ]; then D=$P; else D=$R; fi
    echo "######## $E, $RD read"
    echo "## $RD: a page's animation through a change back (tools/r12/sumh.mjs)"
    node $M/sumh.mjs $D/$E-x-hold-lead.json $D/$E-x-hold-lead7.json $D/$E-x-hold-late.json $D/$E-x-hold.json $D/$E-x-hold-busy.json $D/$E-x-hold-busy4.json $D/$E-x-hold-pend.json | short
    echo "## $RD: the same 3000 ms animation as a CSS animation from the page's stylesheet, reopened two frames in (sumh.mjs)"
    node $M/sumh.mjs $D/$E-x-cssrun-lead.json | short
    echo "## $RD: a page's own seek, restart or reverse after the reopen (the round-10 critic's sumx.mjs)"
    node $C/sumx.mjs $D/$E-x-seek-lead.json $D/$E-x-restart-lead.json $D/$E-x-rev-lead.json | short
    echo "## $RD: the site cells (sitesum10.mjs)"
    node $B/sitesum10.mjs $D/$E-site-css.json $D/$E-site-pause.json $D/$E-rj8-site.json | short
    echo "## $RD: the rim's hand-off (sum9.mjs)"
    node $B/sum9.mjs $D/$E-rj8-site.json $D/$E-rj8-refold2.json $D/$E-rj8-refold3.json
    echo "## $RD: the rim's steps per frame from the hand-off, with each frame's length (rimsteps.mjs)"
    node $H/rimsteps.mjs $D/$E-rj8-refold2.json $D/$E-rj8-refold3.json $D/$E-rj8-site.json
    echo "## $RD: a page's CSS entrance that has ended before the fold (tools/r12/sume.mjs)"
    node $M/sume.mjs $D/$E-x-ended.json
    echo "## $RD: the fold in dark (sum.mjs)"
    node $B/sum.mjs $D/$E-fold-dark.json | grep -v '^   '
  done
done
echo "######## the whole suite, the cure against the release (suite-diff.mjs)"
[ -f $L/readings/suites/r12-base.vitest.json ] && node $H/suite-diff.mjs $L/readings/suites/r12-base.vitest.json $L/readings/suites/r12-cure.vitest.json
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
