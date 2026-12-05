#!/usr/bin/env bash
# sums.sh (round 17, after round 16's and the round-16 critic's): every figure ROOT.md cites, into
# readings/r17/sums.txt. The round-16 critic's sum-c16w2.py and sum-c16w.py (the page's write of a seat's filter during
# the fade) and sum-c16s.py (a site's own box-shadow on the dock root); the round-15 critic's sum-c15b.py (per place,
# the largest steps; the open place's lowest after the reopen; a CSSTransition on the real dot); the round-14 critic's
# sum-c14.py and sum-c14rt.py; this lane's veil, fold and hand-off sums.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r17; B=$L/tools/r10; H=$L/tools/r11; F=$L/tools/r14; C=$L/tools/critic-r14; M=$L/tools/critic-r15; W=$L/tools/critic-r16
{
for E in webkit chromium; do
  echo "######## $E: the page writes the seat's own filter during the fade (probe-c16w.mjs; sum-c16w2.py, sum-c16w.py)"
  w=(); for f in write0 write1 write4 write1-rf; do [ -f $R/$E-$f.json ] && w+=($R/$E-$f.json); done
  [ ${#w[@]} -gt 0 ] && python3 $W/sum-c16w2.py ${w[@]+"${w[@]}"}
  for f in ${w[@]+"${w[@]}"}; do python3 $W/sum-c16w.py $f; done
  echo "######## $E: a site's own box-shadow on the dock root (probe-c16s.mjs; sum-c16s.py)"
  [ -f $R/$E-shadow.json ] && python3 $W/sum-c16s.py $R/$E-shadow.json
  echo "######## $E: a change in the fold's first frame (probe-c16.mjs; sum-c15b.py)"
  for f in rf1 rf1rc1; do [ -f $R/$E-$f.json ] && python3 $M/sum-c15b.py $R/$E-$f.json; done
  echo "######## $E: a fold alone (probe-c16.mjs; sum-c15b.py)"
  [ -f $R/$E-plain.json ] && python3 $M/sum-c15b.py $R/$E-plain.json
done
echo; echo "######## held clock (probe-c14.mjs; sum-c14.py), light and dark"
for E in chromium webkit; do [ -f $R/$E-c14.json ] && python3 $C/sum-c14.py $R/$E-c14.json $R/$E-c14-dark.json; done
echo; echo "######## the page's own clock (probe-c14rt.mjs; sum-c14rt.py)"
[ -f $R/chromium-c14rt.json ] && [ -f $R/webkit-c14rt.json ] && python3 $C/sum-c14rt.py $R/chromium-c14rt.json $R/webkit-c14rt.json
echo; echo "######## S3 (probe-s3.mjs): the hold's --dock-t, background alpha and strength per frame"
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
  [ -f $R/$E-fold.json ] || continue
  echo; echo "######## $E: the veil (sumveil.py, sumhost.py), the fold and the rim's hand-off (sum.mjs, sum9.mjs, rimsteps.mjs)"
  python3 $F/sumveil.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  python3 $F/sumhost.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  node $B/sum.mjs $R/$E-fold.json | grep -v '^   '
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
