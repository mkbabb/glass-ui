#!/usr/bin/env bash
# batch.sh <engine>: the critic's browser runs for one engine, in sequence, one browser at a time,
# inside one guarded call (WebKit under --exclusive webkit), on trees/c5-base and trees/c5-cure.
#   chromium: the critic's prm, stale and stalexit cells again (probe2; the first call ran the rest), round 3's probe, and
#             round 2's cpu cell (4x CPU throttle).
#   webkit:   every critic cell, then round 3's probe.
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
T=c5-base,c5-cure
cd "$REC"
if [ "$E" = chromium ]; then
  node tools/critique4/probe.mjs "$E" "$R/probe2-$E.json" "$T" prm,prmoff,stale,stalexit > "$R/log-probe2-$E.txt" 2>&1; echo "probe2 exit $?"
else
  node tools/critique4/probe.mjs "$E" "$R/probe-$E.json" "$T" prm,prmoff,stale,stalexit,mid,middrop,rm,keyed > "$R/log-probe-$E.txt" 2>&1; echo "probe exit $?"
fi
node tools/round3/probe.mjs "$E" "$R/round3-probe-$E.json" "$T" steady,inframe,ticker,badge,rest,exit,exitreduced,exitlong,squeeze > "$R/log-round3-$E.txt" 2>&1; echo "round3 exit $?"
if [ "$E" = chromium ]; then
  node tools/round2/probe.mjs "$E" "$R/round2-cpu-$E.json" "$T" cpu > "$R/log-round2-cpu-$E.txt" 2>&1; echo "round2 cpu exit $?"
fi
