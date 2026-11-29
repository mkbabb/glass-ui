#!/usr/bin/env bash
# run.sh <engine> <step>...: round 5's browser runs, one guarded call per step, in sequence
# (WebKit under --exclusive webkit). A step is one line of batch.sh: critic5, critic4, round3,
# ship, squeeze, round2, round4, round5. A refused or stopped step is logged and the next one
# runs; nothing is retried.
set -u
E="$1"; shift
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
G="$HOME/.claude/guard/guarded --timeout 60"
[ "$E" = webkit ] && G="$HOME/.claude/guard/guarded --exclusive webkit --timeout 60"
T=r5-base,r5-cure
cd "$REC"
for s in "$@"; do
  case "$s" in
    critic5) cmd=(node tools/round5/critic5.mjs "$E" "$R/critic5-$E.json" "$T" quarter,quarterexit) ;;
    critic4) cmd=(node tools/round5/critic4.mjs "$E" "$R/critic4-$E.json" "$T" stale,stalexit,mid,middrop,rm,keyed) ;;
    round3) cmd=(node tools/round3/probe.mjs "$E" "$R/round3-$E.json" "$T" steady,inframe,ticker,badge,rest,exit,exitreduced,exitlong) ;;
    ship) cmd=(node tools/round3/probe.mjs "$E" "$R/ship-$E.json" r5-ship exit,exitreduced,exitlong,squeeze) ;;
    squeeze) cmd=(node tools/round3/probe.mjs "$E" "$R/squeeze-$E.json" "$T" squeeze) ;;
    round2) cmd=(node tools/round2/probe.mjs "$E" "$R/round2-$E.json" "$T" cpu,long,reverse,insert) ;;
    round4) cmd=(node tools/round4/probe.mjs "$E" "$R/round4-$E.json" "$T" hoverfade,moved,swapglyph) ;;
    round5) cmd=(node tools/round5/probe.mjs "$E" "$R/round5-$E.json" r5-base,r5-r4,r5-cure pulse,bloom) ;;
    *) echo "unknown step $s"; continue ;;
  esac
  echo "$(date +%H:%M:%S) $s start"
  $G -- "${cmd[@]}" > "$R/log-$s-$E.txt" 2>&1
  echo "$(date +%H:%M:%S) $s exit $?"
done
