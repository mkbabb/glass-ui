#!/usr/bin/env bash
# sums.sh (the round-14 critic): every figure of the critique, to readings/critic-r14/sums.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r14
{
  echo "## probe-c14 (held clock, pixels and model)"
  python3 $L/tools/critic-r14/sum-c14.py $R/chromium-c14.json $R/chromium-c14-dark.json $R/webkit-c14.json $R/webkit-c14-dark.json
  [ -f $R/chromium-alt-c14.json ] && python3 $L/tools/critic-r14/sum-c14.py $R/chromium-alt-c14.json $R/webkit-alt-c14.json
  echo; echo "## probe-c14rt (the page's own clock, the painted read, model)"
  python3 $L/tools/critic-r14/sum-c14rt.py $R/chromium-c14rt-1.json $R/chromium-c14rt-2.json $R/webkit-c14rt-1.json $R/webkit-c14rt-2.json
  [ -f $R/chromium-alt-c14rt-1.json ] && python3 $L/tools/critic-r14/sum-c14rt.py $R/chromium-alt-c14rt-*.json $R/webkit-alt-c14rt-*.json
  echo; echo "## the builder's probe-veil (tools/r14/sumveil.py)"
  python3 $L/tools/r14/sumveil.py $R/chromium-veil-before.json $R/chromium-veil-after3.json $R/webkit-veil-before.json $R/webkit-veil-after3.json
  [ -f $R/chromium-alt-veil-before.json ] && python3 $L/tools/r14/sumveil.py $R/chromium-alt-veil-*.json $R/webkit-alt-veil-*.json
  echo; echo "## the round-13 critic's leak cell (inf)"
  for f in $R/chromium-leak-inf.json $R/webkit-leak-inf.json; do python3 -c "
import json,sys
d=json.load(open(sys.argv[1])); print('==', sys.argv[1].split('/')[-1], d['engine'], d['version'])
for k,c in d['cells'].items(): print(' ', k, json.dumps({x: c.get(x) for x in ('twins','heap','copies')}))
" $f; done
} > $R/sums.txt 2>&1
echo "wrote $R/sums.txt"
