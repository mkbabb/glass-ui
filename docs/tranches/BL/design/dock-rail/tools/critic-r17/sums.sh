#!/usr/bin/env bash
# sums.sh (the round-17 critic, after the round-16 critic's): every figure of my critique, into readings/critic-r17/sums.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r17; C16=$L/tools/critic-r16; C15=$L/tools/critic-r15; C14=$L/tools/critic-r14; M=$L/tools/critic-r17
{
for E in webkit chromium; do
  echo "######## $E: a site's own style through Vue bindings (probe-c17v.mjs; sum-c17v.py)"
  for f in v alt-v; do [ -f $R/$E-$f.json ] && python3 $M/sum-c17v.py $R/$E-$f.json; done
  echo "######## $E: a box-shadow the page writes into the open root's style (probe-c16s.mjs; sum-c16s.py)"
  for f in shadow alt-shadow; do [ -f $R/$E-$f.json ] && python3 $C16/sum-c16s.py $R/$E-$f.json; done
  echo "######## $E: the page writes the seat's own filter during the fade (probe-c16w.mjs; sum-c16w2.py, sum-c16w.py)"
  w=(); for f in write0 write1 write4 write1-rf alt-write1; do [ -f $R/$E-$f.json ] && w+=($R/$E-$f.json); done
  [ ${#w[@]} -gt 0 ] && python3 $C16/sum-c16w2.py "${w[@]}"
  for f in "${w[@]}"; do python3 $C16/sum-c16w.py $f; done
  echo "######## $E: a change in the fold's first frame (probe-c16.mjs; sum-c15b.py)"
  for f in rf1 rf1rc1; do [ -f $R/$E-$f.json ] && python3 $C15/sum-c15b.py $R/$E-$f.json; done
  echo "######## $E: held clock (probe-c14.mjs; sum-c14.py), light and dark"
  [ -f $R/$E-c14.json ] && python3 $C14/sum-c14.py $R/$E-c14.json $R/$E-c14-dark.json
  echo "######## $E: the veil three frames after the fold (tools/r14/probe-veil.mjs)"
  [ -f $R/$E-alt-veil-after3.json ] && { python3 $L/tools/r14/sumveil.py $R/$E-alt-veil-after3.json | grep -v "^     "; python3 $L/tools/r14/sumhost.py $R/$E-alt-veil-after3.json | grep -v "^     "; }
done
} > $R/sums.txt 2>&1
echo "wrote $R/sums.txt"
