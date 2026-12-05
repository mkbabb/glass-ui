#!/usr/bin/env bash
# sums.sh (round 16): every figure ROOT.md cites, into readings/r16/sums.txt. The round-15 critic's sum-c15b.py (per
# place, the largest steps; the open place's lowest after the reopen; a CSSTransition on the real dot) and sum-c15.py
# (frame by frame); the round-14 critic's sum-c14.py and sum-c14rt.py; this lane's veil, fold and hand-off sums.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r16; B=$L/tools/r10; H=$L/tools/r11; F=$L/tools/r14; C=$L/tools/critic-r14; M=$L/tools/critic-r15; P=$L/tools/r12
{
for E in webkit chromium; do
  echo "######## $E: a change in or after the fold's first frames (probe-c15.mjs; sum-c15b.py)"
  for f in rf1-1 rf1-2 rf2 rf3 rf1rc1-1 rf1rc1-2 rf3rc2 rf1-region rf3rc2-region; do [ -f $R/$E-$f.json ] && python3 $M/sum-c15b.py $R/$E-$f.json; done
  echo "######## $E: a fold alone (probe-c15.mjs; sum-c15b.py)"
  [ -f $R/$E-plain.json ] && python3 $M/sum-c15b.py $R/$E-plain.json
done
echo; echo "######## held clock (probe-c14.mjs; sum-c14.py), light and dark"
for E in chromium webkit; do python3 $C/sum-c14.py $R/$E-c14.json $R/$E-c14-dark.json; done
echo; echo "######## the page's own clock (probe-c14rt.mjs; sum-c14rt.py)"
python3 $C/sum-c14rt.py $R/chromium-c14rt.json $R/webkit-c14rt.json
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
  echo; echo "######## $E: the veil (sumveil.py, sumhost.py), the fold and the rim's hand-off (sum.mjs, sum9.mjs, rimsteps.mjs)"
  python3 $F/sumveil.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  python3 $F/sumhost.py $R/$E-veil-before.json $R/$E-veil-after3.json | grep -v '^     '
  node $B/sum.mjs $R/$E-fold.json | grep -v '^   '
  node $B/sum9.mjs $R/$E-rj8-refold2.json
  node $H/rimsteps.mjs $R/$E-rj8-refold2.json
  f=$R/$E-x-hold-lead.json; [ -f $f ] && { echo "## a page's animation through a change back (sumh.mjs)"; node $P/sumh.mjs $f | sed -E 's/rj8-0\.3-1-refold([0-9]+)-site-([a-z]+)/refold\1 \2/'; }
done
} > $R/sums.txt 2>&1
wc -l $R/sums.txt
