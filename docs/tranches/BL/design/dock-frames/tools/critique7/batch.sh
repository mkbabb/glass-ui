#!/usr/bin/env bash
# batch.sh <engine>: the round-6 critic's browser runs for one engine, in sequence, one browser
# at a time, inside one guarded call (WebKit under --exclusive webkit), on trees/c8-base
# (v11.1.1), trees/c8-cure (this patch) and trees/c8-ship (release/11.1.2's head with
# phone-scroll's cure.patch and this patch, each applied with git apply):
#   the round-4 critic's cells (round 5's copy, tools/round5/critic5.mjs: quarter, quarterexit);
#   the round-3 critic's (round 5's copy, tools/round5/critic4.mjs: stale, stalexit, mid,
#   middrop, rm, keyed);
#   round 3's probe (steady, inframe, ticker, badge, rest);
#   the round-5 critic's copy of it (tools/critique6/probe.mjs: exit, exitreduced, exitlong,
#   exitsteady), on all three trees;
#   the squeeze on all three trees;
#   round 2's (cpu, long, reverse, insert: cpu is Chromium's 4x CPU throttle, WebKit as the
#   machine is);
#   round 4's (hoverfade, moved, swapglyph) and round 5's (pulse, bloom);
#   this critic's `foreign` (tools/critique7/probe.mjs): glass spring curves on clocks that are
#   not their own, as consumers and two glass rules write them.
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=c8-base,c8-cure
A=c8-base,c8-cure,c8-ship
cd "$REC"
run() { local name="$1"; shift; echo "$(date +%H:%M:%S) $name start"; "$@" > "$R/log-$name-$E.txt" 2>&1; echo "$(date +%H:%M:%S) $name exit $?"; }
run critic5 node tools/round5/critic5.mjs "$E" "$R/critic5-$E.json" "$T" quarter,quarterexit
run critic4 node tools/round5/critic4.mjs "$E" "$R/critic4-$E.json" "$T" stale,stalexit,mid,middrop,rm,keyed
run round3 node tools/round3/probe.mjs "$E" "$R/round3-$E.json" "$T" steady,inframe,ticker,badge,rest
run exits node tools/critique6/probe.mjs "$E" "$R/exits-$E.json" "$A" exit,exitreduced,exitlong,exitsteady
run squeeze node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" "$A" squeeze
run round2 node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long,reverse,insert
run round4 node tools/round4/probe.mjs "$E" "$R/round4-$E.json" "$T" hoverfade,moved,swapglyph
run round5 node tools/round5/probe.mjs "$E" "$R/round5-$E.json" "$T" pulse,bloom
run foreign node tools/critique7/probe.mjs "$E" "$R/foreign-$E.json" "$T"
