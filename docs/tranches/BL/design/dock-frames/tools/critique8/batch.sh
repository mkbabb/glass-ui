#!/usr/bin/env bash
# batch.sh <engine>: the round-7 critic's browser runs for one engine, in sequence, one browser at
# a time, inside one guarded call (WebKit under --exclusive webkit), on trees/c9-base (v11.1.1),
# trees/c9-cure (this patch) and trees/c9-ship (release/11.1.2's head, 697e7b750, with
# phone-scroll's cure.patch and cure-release-11.1.2.patch):
#   round 7's probe (tools/round7/probe.mjs: ghost, vt, turn, cascade) on all three trees;
#   this critic's (tools/critique8/probe.mjs: the four lines under load, and the ghost's removal
#   with no flight);
#   the dock's first frames under load, from the earlier rounds' probes: round 2's cpu and long,
#   the round-3 critic's stale and mid (round 5's copy), the round-4 critic's quarter.
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=c9-base,c9-cure
A=c9-base,c9-cure,c9-ship
cd "$REC"
run() { local name="$1"; shift; echo "$(date +%H:%M:%S) $name start"; "$@" > "$R/log-$name-$E.txt" 2>&1; echo "$(date +%H:%M:%S) $name exit $?"; }
run round7 node tools/round7/probe.mjs "$E" "$R/round7-$E.json" "$A"
run load node tools/critique8/probe.mjs "$E" "$R/load-$E.json" "$T"
run round2 node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long
run critic4 node tools/round5/critic4.mjs "$E" "$R/critic4-$E.json" "$T" stale,mid
run critic5 node tools/round5/critic5.mjs "$E" "$R/critic5-$E.json" "$T" quarter
