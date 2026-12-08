#!/usr/bin/env bash
# serve11.sh <dist-dir name> <port> -- <cmd...>: run INSIDE a guarded run (MEASURE-11, the second resume). Serves
# .m10-tip/<dist-dir> by vite preview on <port> as a child of this run (stopped on exit), waits for it, then runs <cmd>
# from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
DIST="$1"; PORT="$2"; shift 3
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
cd "$H" && "$@"
