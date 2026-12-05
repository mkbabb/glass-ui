#!/usr/bin/env bash
# sums.sh (the round-15 critic): every figure of my critique, into readings/critic-r15/sums.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r15; B=$L/tools/r10; H=$L/tools/r11; F=$L/tools/r14; C=$L/tools/critic-r14; M=$L/tools/critic-r15
{
for E in webkit chromium; do
  echo "######## $E: a change back n frames into the fold (probe-c15.mjs)"
  python3 $M/sum-c15b.py $(ls $R/$E-c15-rf*.json 2>/dev/null)
  echo "######## $E: a fold alone (probe-c15.mjs)"
  [ -f $R/$E-c15-plain.json ] && python3 $M/sum-c15b.py $R/$E-c15-plain.json
done
echo; echo "######## the trial reads by hand (try-*.json)"
python3 $M/sum-c15b.py $R/try-chromium.json $R/try-webkit.json $R/try-webkit-r14.json
echo; echo "######## the round-14 critic's probe-c14 (held clock, pixels and the model), light and dark"
for E in chromium webkit; do python3 $C/sum-c14.py $R/$E-c14.json $R/$E-c14-dark.json; done
echo; echo "######## the round-14 critic's probe-c14rt (the page's own clock)"
python3 $C/sum-c14rt.py $R/chromium-c14rt.json $R/webkit-c14rt.json
echo; echo "######## S3 (the builder's probe-s3.mjs)"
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
  echo; echo "######## $E: the veil (sumveil.py, sumhost.py), the fold and the rim's hand-off (sum.mjs, sum9.mjs, rimsteps.mjs)"
  python3 $F/sumveil.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  python3 $F/sumhost.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  node $B/sum.mjs $R/$E-fold.json | grep -v '^   '
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
