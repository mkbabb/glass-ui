#!/usr/bin/env bash
# sums.sh (round 15): every figure ROOT.md cites, into readings/r15/sums.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r15; B=$L/tools/r10; H=$L/tools/r11; M=$L/tools/r12; F=$L/tools/r14; C=$L/tools/critic-r14
short() { sed -E 's/rj8-0\.3-1-refold([0-9]+)-site-([a-z]+)/refold\1 \2/'; }
{
echo "######## B1 and B2: the round-14 critic's probe-c14 (held clock, pixels and the model), light, the release's contents cell, dark"
python3 $C/sum-c14.py $R/chromium-c14.json $R/chromium-c14-base.json $R/chromium-c14-dark.json $R/webkit-c14.json $R/webkit-c14-base.json $R/webkit-c14-dark.json
echo; echo "######## B1 and B2: the round-14 critic's probe-c14rt (the page's own clock, the painted read, the model)"
python3 $C/sum-c14rt.py $R/chromium-c14rt-1.json $R/chromium-c14rt-2.json $R/chromium-c14rt-dark.json $R/webkit-c14rt-1.json $R/webkit-c14rt-2.json $R/webkit-c14rt-dark.json
echo; echo "######## S3: a change during a fade that is not a change back (probe-s3.mjs): the hold's --dock-t, background alpha and strength per frame"
for E in chromium webkit; do f=$R/$E-s3.json; [ -f $f ] && python3 -c "
import json,re,sys
d=json.load(open(sys.argv[1])); print('==', d['engine'], d['version'])
for k,rows in d['cells'].items():
    if isinstance(rows, dict): print(' ', k, rows); continue
    print(' ', k)
    for r in rows:
        hs = r['holds']
        a = lambda bg: (re.search(r'/ ([0-9.]+)\)', bg) or [None, '1'])[1]
        print('     %-14s plate %-11s copies %2d  %s' % (r['f'], r['plate'], r['copies'], '; '.join('t %.3f alpha %.4f k %.3f' % (float(h['t'] or 'nan'), float(a(h['bg'])), h['k']) for h in hs) or '-'))
" $f; done
for E in webkit chromium; do
  echo; echo "######## $E: the fade's own cells"
  echo "## the veil at the folded place: set 60 ms before the fold, and three frames after it (sumveil.py, sumhost.py)"
  python3 $F/sumveil.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  python3 $F/sumhost.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  echo "## the fold in light and in dark, keyframes' shape (sum.mjs)"
  node $B/sum.mjs $R/$E-fold.json $R/$E-fold-dark.json $R/$E-kfade.json | grep -v '^   '
  echo "## the rim's hand-off (sum9.mjs, rimsteps.mjs)"
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
  echo "## an ended CSS entrance (sume.mjs)"
  node $M/sume.mjs $R/$E-x-ended.json
  echo "## a page's animation through a change back (sumh.mjs)"
  node $M/sumh.mjs $R/$E-x-hold-lead.json | short
  echo "## the copies' animations after the copies are gone (leak, inf)"
  f=$R/$E-leak-inf.json; [ -f $f ] && python3 -c "
import json,sys
d=json.load(open(sys.argv[1]))
for kk,v in d['cells'].items(): print(kk, json.dumps({x:v.get(x) for x in ['twins','heap','copies','error'] if v.get(x) is not None}))
" $f
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
