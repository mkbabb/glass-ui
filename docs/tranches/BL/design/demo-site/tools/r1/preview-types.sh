#!/bin/bash
# preview-types.sh <tree> <port>: the built demo under a guarded `vite preview`, the icon
# paths' served status and type read with curl, check-served run once, the preview stopped.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/$1
PORT=$2
OUT=$LANE/readings/r1/preview-$1.txt
test -d "$TREE/dist-demo"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 10 -- npx vite preview --config demo/vite.demo-dist.config.ts --port "$PORT" --strictPort > "$LANE/readings/r1/preview-$1.log" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; wait $PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
{
  for p in /icons/favicon.svg /icons/apple-touch-icon.png /icons/manifest.webmanifest /icons/nope.png /favicon.svg /favicon.ico /dock/nav; do
    curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download} B  $p\n" "http://localhost:$PORT$p"
  done
  node scripts/check-served.mjs "http://localhost:$PORT/" --tries 1 2>&1 || echo "check-served exit $?"
} > "$OUT"
cat "$OUT"
