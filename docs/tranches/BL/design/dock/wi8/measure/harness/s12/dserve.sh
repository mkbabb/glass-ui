#!/usr/bin/env bash
# s12/dserve.sh (m12/dserve12.sh on .s12-tree): <port> -- <cmd...>: MEASURE-12 part H, the resume. Run INSIDE a guarded run. The current tree's vite dev
# server (.m10-tip, VITE_DOCK_HOLD=1, src read live; the server G-14's specs run against) on <port>, a child of this run
# stopped on exit; waits for it and warms the two harness pages, then runs <cmd> from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; T="${S12_TREE:-/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s12-tree}"; PORT="$1"; shift 2
(cd "$T" && VITE_DOCK_HOLD=1 BROWSER=none exec node node_modules/vite/bin/vite.js --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 1; done
for u in tests-visual/release-11-1-1/reduce-harness.html tests-visual/release-11-1-1/exits-harness.html; do curl -sf -o /dev/null -m 180 "http://127.0.0.1:$PORT/$u"; done
cd "$H" && "$@"
