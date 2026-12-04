#!/usr/bin/env bash
# sums.sh (round 14): every figure ROOT.md cites, into readings/r14/sums.txt. All browser reads are painted reads.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r14; B=$L/tools/r10; H=$L/tools/r11; M=$L/tools/r12; F=$L/tools/r14
short() { sed -E 's/rj8-0\.3-1-refold([0-9]+)-site-([a-z]+)/refold\1 \2/'; }
{
echo "######## no dock: filter opacity() against opacity on glass (probe-glass.mjs), and how each way of fading composes with a site's opacity fade (summech.py)"
for E in chromium webkit; do [ -f $R/glass-$E.json ] && python3 -c "import json,sys; d=json.load(open(sys.argv[1])); print(d['engine'], d['version'], json.dumps(d['boxes']))" $R/glass-$E.json; done
python3 $F/summech.py $R/mech-chromium.json $R/mech-webkit.json
for E in webkit chromium; do
  echo "######## $E"
  echo "## the veil at the folded place: set 60 ms before the fold, and three frames after it (sumveil.py)"
  python3 $F/sumveil.py $R/$E-veil-before.json $R/$E-veil-after3.json
  echo "## the fold in light and in dark, keyframes' shape (sum.mjs)"
  node $B/sum.mjs $R/$E-fold.json $R/$E-fold-dark.json $R/$E-kfade.json | grep -v '^   '
  echo "## the rim's hand-off (sum9.mjs, rimsteps.mjs)"
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
  echo "## an ended CSS entrance (sume.mjs)"
  node $M/sume.mjs $R/$E-x-ended.json
  echo "## a page's animation through a change back (sumh.mjs)"
  node $M/sumh.mjs $R/$E-x-hold-lead.json | short
  echo "## the copies' animations after the copies are gone (leak)"
  for k in inf fin glide; do f=$R/$E-leak-$k.json; [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
for kk,v in d['cells'].items(): print(kk, json.dumps({x:v.get(x) for x in ['twins','heap','copies','error'] if v.get(x) is not None}))
" $f; done
done
echo "######## Chromium: the page after the copies are gone (the round-13 critic's probe-idle.mjs)"
f=$R/chromium-idle.json; [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
print('==', d['version'], 'cycles', d['cycles'])
for k,v in d['cells'].items(): print(k, json.dumps(v))
" $f
echo "######## B3: the capsule critic's veil cell, the dock alone, on the release, the row at 14:55 and the cure (sumvcap.py)"
python3 $F/sumvcap.py $R/chromium-vcap.json $R/webkit-vcap.json
echo "## the same cell with the main band parted, static backdrop (VEIL_BANDS=1)"
for E in chromium webkit; do f=$R/$E-vband.json; [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
for k,v in d.items():
    if not k.startswith('veil '): continue
    if 'error' in v: print(k, v['error'][:200]); continue
    print(sys.argv[2], k.replace('veil ','').replace(' cap0',''), 'folded', v.get('folded'))
    for act in ('expand','collapse'):
        print('   ', act[:4], ' | '.join(f\"{b} {m['most']}/{m['travel']} ({m['share']}) @{m['at']}\" for b,m in ((b, v[act][b]) for b in ('main','in','out'))))
" $f $E; done
echo "## B3: the fade's own cells again on the final cure (sum.mjs, sumveil.py, sumhost.py)"
for E in webkit chromium; do
  node $B/sum.mjs $R/$E-final-fold.json $R/$E-final-fold-dark.json | grep -v '^   '
  python3 $F/sumveil.py $R/$E-final-veil-before.json $R/$E-final-veil-after3.json | grep -v '^     '
  python3 $F/sumhost.py $R/$E-final-veil-before.json $R/$E-final-veil-after3.json | grep -v '^     '
done
echo "######## the whole suite, the cure against the release (suite-diff.mjs)"
[ -f $L/readings/suites/r14-cure.vitest.json ] && node $H/suite-diff.mjs $L/readings/suites/r12-base.vitest.json $L/readings/suites/r14-cure.vitest.json
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
