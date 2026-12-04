#!/usr/bin/env bash
# sums.sh <dir> (round 9): every figure ROOT.md cites from one pass's readings, into <dir>/sums.txt.
# readings/r9 is pass 1 (round 8's row, the release and the cure's first cut), readings/r9/c2 pass 2
# (the second cut), readings/r9/c3 pass 3 (the cure as cut, and round 8's row in the busy cells).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9; R="$1"
{
for E in chromium webkit; do
  echo "######## $E"
  refolds=$(ls $R/$E-rj8-refold*.json | sort -V)
  echo "## the page's own animations in a seat (sitesum.mjs)"
  node $C/sitesum.mjs $R/$E-rj8-site.json $R/$E-rj8-site-noreopen.json
  echo "## the reopen cells at the open box (sum9.mjs)"
  node $C/sum9.mjs $R/$E-rj8-site.json $refolds $R/$E-rj8-dark.json $R/$E-rj8-reclose.json $R/$E-rj8-jump2.json $R/$E-rj8-jump2f.json
  echo "## per change, both boxes (the round-8 critic's brief.mjs)"
  node $C/brief.mjs $refolds $R/$E-rj8-dark.json $R/$E-rj8-reclose.json $R/$E-rj8-jump2.json $R/$E-rj8-jump2f.json
  echo "## the busy page (round 8's sum8.mjs)"
  [ -f $R/$E-burn50.json ] && node $C/sum8.mjs $R/$E-burn50.json || echo "no $E-burn50.json"
  busy=$(ls $R/$E-rj8-busy*.json 2>/dev/null | sort -V)
  if [ -n "$busy" ]; then echo "## the busy page, 40 ms of script every frame from the fold (sum9.mjs)"; node $C/sum9.mjs $busy; fi
  echo "## the fold, a reopen two frames in, keyframes' shape (the round-6 critic's sum.mjs)"
  node $C/sum.mjs $R/$E-fold-refold.json $R/$E-fold-kfade.json
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
