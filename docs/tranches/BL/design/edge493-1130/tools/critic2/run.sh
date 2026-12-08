#!/usr/bin/env bash
# run.sh <chromium|webkit> [nobuild]: critic round 2, INSIDE one guarded run (WebKit: --exclusive webkit).
# Pages (built pages served by vite preview): v11.2.2 on 5761, v11.1.4 on 5762, release/11.3.0's
# head with the row and the CHANGELOG entry (am1130c) on 5763, plant B on 5764.
# Specs: v11.2.2's own (the 11.0.2 test) on v1122, v1114 and h1130; the row's (row2) on v1122,
# v1114 and plantB; am1130c's on h1130 (the edge test and the end-knob test).
set -uo pipefail
source "$(dirname "$0")/lib.sh"
E="$1"; NB="${2:-}"
PIDS=()
trap 'for p in "${PIDS[@]}"; do kill "$p" 2>/dev/null; done' EXIT
if [ -z "$NB" ]; then
  build v11.2.2 v1122 || exit 1
  build v11.1.4 v1114 || exit 1
  build am1130c h1130 || exit 1
  build plantB plantB || exit 1
fi
serve v1122 5761 && PIDS+=("$SERVE_PID") || exit 1
serve v1114 5762 && PIDS+=("$SERVE_PID") || exit 1
serve h1130 5763 && PIDS+=("$SERVE_PID") || exit 1
serve plantB 5764 && PIDS+=("$SERVE_PID") || exit 1
O=http://127.0.0.1
if [ "$E" = webkit ]; then PROJECTS="webkit webkit-2311"; ENG="webkit webkit-2311"; else PROJECTS="chromium-headless-new coarse-touch"; ENG="chromium"; fi
git -C "$T" checkout -q -f v11.2.2
for P in $PROJECTS; do for pg in v1122:5761 v1114:5762 h1130:5763; do spec "$P" "$O:${pg#*:}" "$EDGE" "$L/orig.$P.${pg%%:*}"; done; done
git -C "$T" checkout -q -f row2
for P in $PROJECTS; do for pg in v1122:5761 v1114:5762 plantB:5764; do spec "$P" "$O:${pg#*:}" "$EDGE" "$L/row.$P.${pg%%:*}"; done; done
git -C "$T" checkout -q -f am1130c
for P in $PROJECTS; do spec "$P" "$O:5763" "$EDGE" "$L/land.$P.h1130"; spec "$P" "$O:5763" "$KNOBS" "$L/knobs.$P.h1130"; done
for e in $ENG; do
  node "$D/tools/critic/probe.mjs" "$e" "h1130@$O:5763" "plantB@$O:5764" "v11.1.4@$O:5762" > "$L/probe.$e.jsonl" 2> "$L/probe.$e.err"
  echo "-- probe.$e rc=$?: $(wc -l < "$L/probe.$e.jsonl") lines"
done
