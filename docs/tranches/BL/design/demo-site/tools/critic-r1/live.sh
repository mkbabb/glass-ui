#!/bin/bash
# live.sh <tree> <port> <engine>: the tree's own scripts/check-live.mjs against a guarded vite
# preview of its built demo, with dist-demo/_headers emulated; the preview stopped on exit.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/critic-r1/$1; PORT=$2; ENGINE=$3
test -d "$TREE/dist-demo"
OUT=$LANE/readings/critic-r1/live
mkdir -p "$OUT"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 20 -- npx vite preview --config demo/vite.demo-dist.config.ts --port "$PORT" --strictPort > "$OUT/preview-$1-$ENGINE.log" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; wait $PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
EX=(); [ "$ENGINE" = webkit ] && EX=(--exclusive webkit)
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 15 -- node scripts/check-live.mjs "http://localhost:$PORT" --browser "$ENGINE" --emulate-headers dist-demo/_headers > "$OUT/$1-$ENGINE.txt" 2>&1 || echo "exit $?" >> "$OUT/$1-$ENGINE.txt"
grep -v '^\[guarded\] WARNING' "$OUT/$1-$ENGINE.txt" | tail -15
