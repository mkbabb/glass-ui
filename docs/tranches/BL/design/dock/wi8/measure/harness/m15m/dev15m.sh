#!/usr/bin/env bash
# dev15m.sh <tree> <port> -- <cmd...>: MEASURE-15 part M. m13m/dev13m.sh with the tree's own Vite cache (the trees share one
# node_modules by a link, so the default cache would be shared too): the tree's dev server, VITE_DOCK_HOLD=1, on
# 127.0.0.1:<port>, inside the caller's guarded run and stopped on exit; then <cmd> from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; D="$1"; PORT="$2"; shift 3
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$D/.m15m-vite.config.ts"
(cd "$D" && GLASS_REL_VITE_CACHE="$D/.vite-m15m" VITE_DOCK_HOLD=1 BROWSER=none exec node node_modules/vite/bin/vite.js --config .m15m-vite.config.ts --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
for u in ${DEV_WARM-"?c=dock-wi8&cell=w-std" "?c=dock-comp&page=nav&ground=field"}; do curl -sf -o /dev/null -m 180 "http://127.0.0.1:$PORT/$u"; done
cd "$H" && "$@"
