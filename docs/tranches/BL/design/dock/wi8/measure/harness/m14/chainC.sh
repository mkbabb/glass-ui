#!/usr/bin/env bash
# chainC.sh: MEASURE-14 part H.4, RU-388's cause: `long` on the 11.2.1 critic page (cpage) on the tip, the tip with the
# arm diag (d14lp) and the tip with 790b07b54's exemption back (pat, with the diag), and `dblpress` on the 11.2.1 lane
# page (ref-<lab>/lpage-dist) on the tip and on pat, three contexts each (light 1440, light 390 touch, light 1440 Reduce
# Motion), both engines. The probes route page.local to the built files, so no server runs. VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/m14/w1121; mkdir -p $L
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
P3="light-1440-full,light-390-full,light-1440-reduce"
for E in chromium webkit; do
  r long $E $T - 0 -- env W12_TREE=$T TREES=tip,d14lp,pat CTXS=$P3 node m14/longpress14.mjs $E $L/long.$E.json > $L/long.$E.log 2>&1
  for lab in tip pat; do r dblpress-$lab $E $T - 0 -- env W12_TREE=$T TREE=$lab CTXS=$P3 node m12/w1121b/dblpress.mjs $E $L/dblpress.$lab.$E.json > $L/dblpress.$lab.$E.log 2>&1; done
done
echo done > ../logs/m14/chainC.done
