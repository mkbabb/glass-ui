#!/usr/bin/env bash
# read.sh <tree> <outdir> <form> <reps>: run INSIDE orch5b.sh's `guarded --exclusive webkit` run. Serves <tree>/<outdir>
# with vite preview on 5597 (its pid kept, killed on exit), reads roattr10's unfold cell <reps> times in webkit-touch.
set -u
H="$(cd "$(dirname "$0")/../.." && pwd)"; L="$H/../logs"; T="$1"; OUT="$2"; F="$3"; REPS="$4"
(cd "$T" && ROLOOP_OUT="$OUT" exec node node_modules/vite/bin/vite.js preview --config m11m-roloop.config.ts --host 127.0.0.1 --port 5597 --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 http://127.0.0.1:5597/tests-visual/ro-loop/ro-harness.html && break; sleep 0.5; done
echo "$(date '+%F %T') roattr $F reps $REPS on the build's preview (5597), start load $(sysctl -n vm.loadavg)" >> "$L/m11m-orch5.log"
cd "$H" && node m10/ro/roattr10.mjs http://127.0.0.1:5597 "$L/m11m-roattr-$F.json" "$REPS" webkit-touch >> "$L/m11m-orch5.log" 2>&1
