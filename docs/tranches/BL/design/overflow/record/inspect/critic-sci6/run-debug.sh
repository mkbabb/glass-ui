#!/usr/bin/env bash
# run-debug.sh <engine> <dist> <script> <out.log>: previews the tree's <dist> on 5704 as a child of
# this (guarded) call, runs <script> <engine> <url> into <out.log>, and stops the preview on exit.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/critic-sci-f}"
ENGINE="$1"; DIST="$2"; SCRIPT="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"; OUT="$4"
cd "$TREE"
if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:5704/"; then echo "port 5704 is served"; exit 2; fi
node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port 5704 --strictPort > "$TREE/serve-5704.log" 2>&1 &
P=$!
trap 'kill $P 2>/dev/null; wait $P 2>/dev/null' EXIT
for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:5704/crit6.html" && break; sleep 0.25; done
node "$SCRIPT" "$ENGINE" http://127.0.0.1:5704 > "$OUT" 2>&1
echo "exit $?"
