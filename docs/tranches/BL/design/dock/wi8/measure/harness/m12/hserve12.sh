#!/usr/bin/env bash
# hserve12.sh <tree-dir> <hdist name> <port> -- <cmd...>: MEASURE-12 part H, the resume. Run INSIDE a guarded run. Serves
# <tree>/<hdist> (m12/build12.sh's harness-pages build) by vite preview on <port> as a child of this run (stopped on
# exit), waits for it, then runs <cmd> from the harness directory. m12/serve12.sh for the harness pages.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; DIST="$2"; PORT="$3"; shift 4
cp "$H/m12/vite.hpages.config.ts" "$T/m12-hpages.config.ts"
(cd "$T" && HP_OUT="$DIST" exec node node_modules/vite/bin/vite.js preview --config m12-hpages.config.ts --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
cd "$H" && "$@"
