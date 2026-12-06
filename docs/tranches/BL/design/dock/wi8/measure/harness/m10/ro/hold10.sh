#!/usr/bin/env bash
# hold10.sh <base> <tag> [reps] [cells] [hold_ms]: MEASURE-10 part H1 (RU-123). audit/ro-loop/hold.sh with its base set
# to this branch's preview (the ruling's one touch), run on probe10.mjs (Playwright WebKit 2287, each error frame's forcer
# kept) and only the rows the ruling names: noop-barshape-card (the witness) and baseline-nohold and baseline (printed).
# ROWS=... picks rows by name. Out: measure/logs/m10-ro/hold-<tag>-<stamp>/. Run it under the WebKit lock:
#   ~/.claude/guard/guarded --exclusive webkit --timeout 60 -- m10/ro/hold10.sh http://127.0.0.1:5591 tip
set -u
cd "$(dirname "$0")"
BASE="$1"; TAG="$2"
REPS="${3:-3}"
CELLS="${4:-1440:light,390:dark}"
HOLD="PresetEditor:${5:-1500}"
ROWS="${ROWS:-baseline-nohold baseline noop-barshape-card}"
OUT="../../../logs/m10-ro/hold-$TAG-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$OUT"
echo "$(date '+%F %T') hold10 $TAG base $BASE reps $REPS cells $CELLS rows [$ROWS] load $(sysctl -n vm.loadavg)" | tee -a "$OUT/summary.txt"
run() { local name="$1"; shift; case " $ROWS " in *" $name "*) ;; *) return 0;; esac
  node probe10.mjs --browser "${ENGINE:-webkit}" --base "$BASE" --reps "$REPS" --cells "$CELLS" --out "$OUT/$name.json" "$@" 2>&1 | tee -a "$OUT/summary.txt"; }
run baseline-nohold --label "baseline, no hold"
run baseline --hold-css "$HOLD" --label "baseline"
run noop-barshape-card --hold-css "$HOLD" --swap "useBarShape:noop" --swap "storyTile:noop" --label "useBarShape and the card fit observer = nothing"
echo "out: $OUT" | tee -a "$OUT/summary.txt"
