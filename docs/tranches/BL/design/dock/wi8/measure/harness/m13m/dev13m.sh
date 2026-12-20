#!/usr/bin/env bash
# dev13m.sh <tree> <port> -- <cmd...>: MEASURE-13 part M. Run INSIDE a guarded run: the tree's Vite dev server with
# VITE_DOCK_HOLD=1 (m10/serve10.sh's `plant` kind: it reads src live, the carrier's marks on) on 127.0.0.1:<port>, a
# child of this run stopped on exit; it waits for the server and warms the two pages the cells read, then runs <cmd>
# from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; D="$1"; PORT="$2"; shift 3
(cd "$D" && VITE_DOCK_HOLD=1 BROWSER=none exec node node_modules/vite/bin/vite.js --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
for u in "?c=dock-wi8&cell=w-std" "?c=dock-comp&page=nav&ground=field"; do curl -sf -o /dev/null -m 180 "http://127.0.0.1:$PORT/$u"; done
cd "$H" && "$@"
