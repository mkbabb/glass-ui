#!/usr/bin/env bash
# run.sh <chromium|webkit> [nobuild]: critic round 1, INSIDE one guarded run (WebKit: --exclusive webkit).
# Pages: v11.2.2 (also the row's page; the row changes no src) on 5751, v11.1.4 on 5752,
# release/11.3.0's head with the row on 5753. Specs: the tree's own spec at v11.2.2 (orig),
# then at the row (row), then at am1130 (land).
set -uo pipefail
source "$(dirname "$0")/lib.sh"
E="$1"; NB="${2:-}"
PIDS=()
trap 'for p in "${PIDS[@]}"; do kill "$p" 2>/dev/null; done' EXIT
if [ -z "$NB" ]; then
  build v11.2.2 v1122 || exit 1
  build v11.1.4 v1114 || exit 1
  build am1130 h1130 || exit 1
fi
serve v1122 5751 && PIDS+=("$SERVE_PID") || exit 1
serve v1114 5752 && PIDS+=("$SERVE_PID") || exit 1
serve h1130 5753 && PIDS+=("$SERVE_PID") || exit 1
if [ "$E" = webkit ]; then PROJECTS="webkit webkit-2311"; else PROJECTS="chromium-headless-new coarse-touch"; fi
git -C "$T" checkout -q -f v11.2.2
for P in $PROJECTS; do spec "$P" 5751 "$L/orig.$P.v1122"; spec "$P" 5752 "$L/orig.$P.v1114"; done
git -C "$T" checkout -q -f row
for P in $PROJECTS; do spec "$P" 5751 "$L/row.$P.v1122"; spec "$P" 5752 "$L/row.$P.v1114"; done
git -C "$T" checkout -q -f am1130
for P in $PROJECTS; do spec "$P" 5753 "$L/land.$P.h1130"; done
if [ "$E" = webkit ]; then ENG="webkit webkit-2311"; else ENG="chromium"; fi
for e in $ENG; do
  node "$D/tools/critic/probe.mjs" "$e" "v11.2.2@http://127.0.0.1:5751" "v11.1.4@http://127.0.0.1:5752" "h1130@http://127.0.0.1:5753" > "$L/probe.$e.jsonl" 2> "$L/probe.$e.err"
  echo "-- probe.$e rc=$?: $(wc -l < "$L/probe.$e.jsonl") lines"
done
