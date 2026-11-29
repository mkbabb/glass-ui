#!/usr/bin/env bash
# batch.sh <engine>: the round-4 critic's browser runs for one engine, in sequence, one browser
# at a time, inside one guarded call (WebKit under --exclusive webkit), on trees/c6-base
# (v11.1.1), trees/c6-cure (this patch) and trees/c6-ship (colour-mix's, phone-scroll's and
# overflow's patches with this one, each applied with git apply):
#   this critic's cells (tools/critique5/probe.mjs: quarter, quarterexit);
#   the round-3 critic's (tools/critique4/probe.mjs: stale, stalexit, middrop, keyed);
#   round 3's probe (steady, inframe, ticker, badge, exit, exitreduced, exitlong; then exit,
#   exitreduced and squeeze on c6-ship, and squeeze on c6-base and c6-cure);
#   round 2's (cpu, long: cpu is Chromium's 4x CPU throttle, WebKit as the machine is);
#   round 4's (hoverfade, moved, swapglyph).
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=c6-base,c6-cure
cd "$REC"
node tools/critique5/probe.mjs "$E" "$R/critic5-$E.json" "$T" quarter,quarterexit > "$R/log-critic5-$E.txt" 2>&1; echo "critic5 exit $?"
node tools/critique4/probe.mjs "$E" "$R/critic4-$E.json" "$T" stale,stalexit,middrop,keyed > "$R/log-critic4-$E.txt" 2>&1; echo "critic4 exit $?"
node tools/round3/probe.mjs "$E" "$R/round3-$E.json" "$T" steady,inframe,ticker,badge,exit,exitreduced,exitlong > "$R/log-round3-$E.txt" 2>&1; echo "round3 exit $?"
node tools/round3/probe.mjs "$E" "$R/ship-$E.json" c6-ship exit,exitreduced,squeeze > "$R/log-ship-$E.txt" 2>&1; echo "ship exit $?"
node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" "$T" squeeze > "$R/log-squeeze-$E.txt" 2>&1; echo "squeeze exit $?"
node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long > "$R/log-round2-$E.txt" 2>&1; echo "round2 exit $?"
node tools/round4/probe.mjs "$E" "$R/round4-$E.json" "$T" hoverfade,moved,swapglyph > "$R/log-round4-$E.txt" 2>&1; echo "round4 exit $?"
