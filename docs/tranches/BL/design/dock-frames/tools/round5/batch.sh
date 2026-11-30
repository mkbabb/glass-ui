#!/usr/bin/env bash
# batch.sh <engine>: round 5's browser runs for one engine, in sequence, one browser at a time,
# inside one guarded call (WebKit under --exclusive webkit), on trees/r5-base (v11.1.1),
# trees/r5-cure (this patch) and trees/r5-ship (release/11.1.2's head with phone-scroll's
# cure.patch and this one, the stack that ships):
#   the round-4 critic's cells (round5/critic5.mjs, a copy of tools/critique5/probe.mjs with
#   round 2's reader: quarter, quarterexit);
#   the round-3 critic's (round5/critic4.mjs, the same for tools/critique4/probe.mjs: stale,
#   stalexit, mid, middrop, rm, keyed);
#   round 3's probe (steady at five rates, inframe, ticker, badge, rest, exit, exitreduced,
#   exitlong; then exit, exitreduced, exitlong and squeeze on r5-ship, and squeeze on
#   r5-base and r5-cure);
#   round 2's (cpu, long, reverse, insert; cpu is Chromium's 4x CPU throttle, WebKit as the
#   machine is); round 4's (hoverfade, moved, swapglyph); and this round's (pulse, bloom).
# Superseded by run.sh: under the machine's load this single call ran too slowly for its guard
# timeout, so it was stopped after its first probe (critic5's JSON) and run.sh ran the rest.
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=r5-base,r5-cure
cd "$REC"
node tools/round5/critic5.mjs "$E" "$R/critic5-$E.json" "$T" quarter,quarterexit > "$R/log-critic5-$E.txt" 2>&1; echo "critic5 exit $?"
node tools/round5/critic4.mjs "$E" "$R/critic4-$E.json" "$T" stale,stalexit,mid,middrop,rm,keyed > "$R/log-critic4-$E.txt" 2>&1; echo "critic4 exit $?"
node tools/round3/probe.mjs "$E" "$R/round3-$E.json" "$T" steady,inframe,ticker,badge,rest,exit,exitreduced,exitlong > "$R/log-round3-$E.txt" 2>&1; echo "round3 exit $?"
node tools/round3/probe.mjs "$E" "$R/ship-$E.json" r5-ship exit,exitreduced,exitlong,squeeze > "$R/log-ship-$E.txt" 2>&1; echo "ship exit $?"
node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" "$T" squeeze > "$R/log-squeeze-$E.txt" 2>&1; echo "squeeze exit $?"
node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long,reverse,insert > "$R/log-round2-$E.txt" 2>&1; echo "round2 exit $?"
node tools/round4/probe.mjs "$E" "$R/round4-$E.json" "$T" hoverfade,moved,swapglyph > "$R/log-round4-$E.txt" 2>&1; echo "round4 exit $?"
node tools/round5/probe.mjs "$E" "$R/round5-$E.json" r5-base,r5-r4,r5-cure pulse,bloom > "$R/log-round5-$E.txt" 2>&1; echo "round5 exit $?"
