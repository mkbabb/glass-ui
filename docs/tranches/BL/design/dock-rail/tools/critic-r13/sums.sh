#!/usr/bin/env bash
# sums.sh (the round-13 critic): every figure the critique cites, into readings/critic-r13/sums.txt (painted reads),
# with the builder's summarisers as they stand and this critic's for its own cells.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r13; A=$R/alt; B=$L/tools/r10; C=$L/tools/critic-r10; H=$L/tools/r11; M=$L/tools/r12; K=$L/tools/critic-r13
short() { sed -E 's/rj8-0\.3-1-refold([0-9]+)-site-([a-z]+)/refold\1 \2/'; }
{
for E in webkit chromium; do
  echo "######## $E, painted read"
  echo "## a page's animation through a change back (tools/r12/sumh.mjs)"
  node $M/sumh.mjs $R/$E-x-hold-lead.json $R/$E-x-hold-late.json $R/$E-x-hold-busy4.json | short
  echo "## the same as a CSS animation (sumh.mjs)"
  node $M/sumh.mjs $R/$E-x-cssrun-lead.json | short
  echo "## a page's seek and reverse after the reopen (sumx.mjs)"
  node $C/sumx.mjs $R/$E-x-seek-lead.json $R/$E-x-rev-lead.json | short
  echo "## the site cells (sitesum10.mjs)"
  node $B/sitesum10.mjs $R/$E-site-css.json $R/$E-site-pause.json | short
  echo "## the rim's hand-off (sum9.mjs, rimsteps.mjs)"
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
  echo "## an ended CSS entrance (sume.mjs)"
  node $M/sume.mjs $R/$E-x-ended.json
  echo "## the fold in dark (sum.mjs)"
  node $B/sum.mjs $R/$E-fold-dark.json | grep -v '^   '
  echo "## this critic's cells: pseudo and restyle (sum-pseudo.py)"
  python3 $K/sum-pseudo.py $R/$E-c13-pseudo.json $R/$E-c13-restyle-color.json $R/$E-c13-restyle-dur.json $R/$E-c13-restyle-state.json | grep -v 'copy CSS'
  echo "## rate and reverse, a transition (sum-rate.py)"
  python3 $K/sum-rate.py $R/$E-c13-rate.json $R/$E-c13-rate-refold2.json | grep -E '==|cr13|largest'
  python3 $K/sum-rate.py $R/$E-c13-trans.json $R/$E-c13-trans-refold2.json
  echo "## the copies' animations after the copies are gone (leak)"
  for k in inf fin glide; do for f in $R/$E-c13-leak-$k.json $A/$E-c13-leak-$k.json; do [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
for kk,v in d['cells'].items(): print(kk, json.dumps({x:v.get(x) for x in ['twins','heap','copies','error'] if v.get(x) is not None}))
" $f; done; done
  if [ -f $A/$E-rj8-refold2.json ]; then
    echo "## the alternative (cr13-alt) beside the cure: the rim's hand-off, a page's animation, the ended entrance, the fold in dark"
    node $B/sum9.mjs $A/$E-rj8-refold2.json; node $H/rimsteps.mjs $A/$E-rj8-refold2.json
    node $M/sumh.mjs $A/$E-x-hold-lead.json | short
    node $M/sume.mjs $A/$E-x-ended.json
    node $B/sum.mjs $A/$E-fold-dark.json | grep -v '^   '
  fi
done
echo "######## the veil cell at the folded place (sum-veil2.py): set 60 ms before the fold; Chromium three frames after"
python3 $K/sum-veil2.py $A/chromium-c13-veil.json $A/webkit-c13-veil.json
for f in $A/chromium-c13-veil-after3.json $A/webkit-c13-veil-after3.json; do [ -f $f ] && python3 $K/sum-veil2.py $f; done
echo "######## Chromium: the page after the copies are gone (probe-idle.mjs; the first version, then three reads)"
for f in $A/chromium-idle.json $A/chromium-idle2-wa.json $A/chromium-idle2-css.json; do [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
print('==', sys.argv[1].split('/')[-1], d['version'], 'cycles', d['cycles'])
for k,v in d['cells'].items(): print(k, json.dumps(v))
" $f; done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
