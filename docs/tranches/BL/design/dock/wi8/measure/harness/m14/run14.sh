#!/usr/bin/env bash
# run14.sh <label> <chromium|webkit|gpu|wk2311> <tree> <dist|-> <port> -- <cmd...>: MEASURE-14 part H. One browser run
# inside one guarded run: <tree>/<dist> served by vite preview on <port> (m12/serve12.sh, a child of the run, stopped on
# exit; `-` serves nothing) and <cmd> run from the harness directory. Chromium is the headless shell with the GPU and
# ANGLE flags (m14/gpu.cjs preloaded into every node of the run, RU-381), --cpu-cores 0; `gpu` is the cost cell's lane
# (its own flags kept by the preload); WebKit 2287 (and `wk2311`) under --exclusive webkit. The start load goes to
# logs/m10-load.log by m10/at10.sh (over 36 does not count). The sleep rule (RU-403): kern.sleeptime and kern.waketime
# are read before and after; if either moved, the run is printed VOID with its span and exits 86, and the caller takes it
# again. Log: logs/m14/q.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m14"; LAB="$1"; ENG="$2"; T="$3"; DIST="$4"; PORT="$5"; shift 6
G=~/.claude/guard/guarded; mkdir -p "$L"
case "$ENG" in webkit|wk2311) FLAGS=(--exclusive webkit --timeout 60);; *) FLAGS=(--cpu-cores 0 --timeout 60);; esac
sw() { echo "$(sysctl -n kern.sleeptime | sed 's/.*sec = \([0-9]*\),.*/\1/') $(sysctl -n kern.waketime | sed 's/.*sec = \([0-9]*\),.*/\1/')"; }
before="$(sw)"; t0=$(date +%s)
echo "$(date '+%F %T') $LAB.$ENG queued ($T ${DIST} :$PORT) load $(sysctl -n vm.loadavg) sleep/wake $before" >> "$L/q.log"
export NODE_OPTIONS="--require $H/m14/gpu.cjs" PYTHONDONTWRITEBYTECODE=1 GPU14_LOG="$L/renderer.log"
if [ "$DIST" = "-" ]; then
  $G "${FLAGS[@]}" -- bash "$H/m10/at10.sh" "m14-$LAB.$ENG" bash -c 'cd "$0" && exec "$@"' "$H" "$@"
else
  $G "${FLAGS[@]}" -- bash "$H/m10/at10.sh" "m14-$LAB.$ENG" bash "$H/m12/serve12.sh" "$T" "$DIST" "$PORT" -- "$@"
fi
rc=$?; after="$(sw)"; dt=$(( $(date +%s) - t0 ))
if [ "$before" != "$after" ]; then echo "$(date '+%F %T') $LAB.$ENG VOID: a sleep or a wake in its span ($before -> $after, $dt s); taken again" >> "$L/q.log"; exit 86; fi
echo "$(date '+%F %T') $LAB.$ENG rc=$rc ($dt s)" >> "$L/q.log"; exit $rc
