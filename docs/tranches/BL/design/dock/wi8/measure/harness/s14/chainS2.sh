#!/usr/bin/env bash
# chainS2.sh: MEASURE-14 part S, S2's cells, one guarded run at a time: `long` on the 11.2.1 critic page (cpage-s2-dist)
# and `dblpress`, `expandpress`, `menupress`, `pressprobe` on the 11.2.1 lane page (ref-s2/lpage-dist), both built over
# .s13-tree laid at S2's commit, three contexts (light 1440, light 390 touch, light 1440 Reduce Motion), both engines;
# `hold` on the critic page. The probes route page.local to the built files, so no server runs. VOID runs taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/s14/w1121; mkdir -p $L
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
P3="light-1440-full,light-390-full,light-1440-reduce"
for E in chromium webkit; do
  r s2-long $E $T - 0 -- env W12_TREE=$T W12_SHOTS=$L/shots TREES=s2 CTXS=$P3 node m14/longpress14.mjs $E $L/long.$E.json > $L/long.$E.log 2>&1
  r s2-hold $E $T - 0 -- env W12_TREE=$T W12_SHOTS=$L/shots TREES=s2 CTXS=$P3 node m12/w1121b/holdpress.mjs $E $L/hold.$E.json > $L/hold.$E.log 2>&1
  for cell in dblpress expandpress menupress pressprobe; do
    if [ $cell = dblpress ]; then r s2-$cell $E $T - 0 -- env W12_TREE=$T W12_SHOTS=$L/shots TREE=s2 CTXS=$P3 node m12/w1121b/dblpress.mjs $E $L/dblpress.$E.json > $L/dblpress.$E.log 2>&1
    else r s2-$cell $E $T - 0 -- env W12_TREE=$T W12_SHOTS=$L/shots TREES=s2 CTXS=$P3 node m12/w1121b/$cell.mjs $E $L/$cell.$E.json > $L/$cell.$E.log 2>&1; fi
  done
done
echo done > ../logs/s14/chainS2.done
