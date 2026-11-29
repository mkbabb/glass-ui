#!/usr/bin/env bash
# batch.sh <engine>: this round's browser runs for one engine, in sequence, one browser at a
# time, inside one guarded call (WebKit under --exclusive webkit), on trees/r4-base (v11.1.1)
# and trees/r4-cure (this patch), with the squeeze also on trees/r4-ovf (overflow's patch) and
# trees/r4-stack (overflow's patch with this one):
#   the round-3 critic's cells (tools/critique4/probe.mjs: stale, stalexit, mid, middrop, rm,
#   keyed, prm, prmoff); round 3's probe (steady, inframe, ticker, badge, rest, exit,
#   exitreduced, exitlong, then squeeze on all four trees); round 2's probe (cpu, long,
#   reverse, insert; cpu is Chromium's 4x CPU throttle, WebKit as the machine is); and this
#   round's own (hoverfade, moved, swapglyph).
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=r4-base,r4-cure
cd "$REC"
node tools/critique4/probe.mjs "$E" "$R/critic-$E.json" "$T" stale,stalexit,mid,middrop,rm,keyed,prm,prmoff > "$R/log-critic-$E.txt" 2>&1; echo "critic exit $?"
node tools/round3/probe.mjs "$E" "$R/round3-$E.json" "$T" steady,inframe,ticker,badge,rest,exit,exitreduced,exitlong > "$R/log-round3-$E.txt" 2>&1; echo "round3 exit $?"
node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" r4-base,r4-cure,r4-ovf,r4-stack squeeze > "$R/log-squeeze-$E.txt" 2>&1; echo "squeeze exit $?"
node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long,reverse,insert > "$R/log-round2-$E.txt" 2>&1; echo "round2 exit $?"
node tools/round4/probe.mjs "$E" "$R/round4-$E.json" "$T" hoverfade,moved,swapglyph > "$R/log-round4-$E.txt" 2>&1; echo "round4 exit $?"
