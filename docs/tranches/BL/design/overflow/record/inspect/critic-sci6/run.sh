#!/usr/bin/env bash
# run.sh <engine> <outdir> <probe>...: previews the tree's dist-base, dist-v8 and dist-v10 on
# 5701-5703 as children of this (guarded) call, runs each probe in turn (one browser at a
# time) into <outdir>/<probe name>.<engine>.json with its log, and stops the previews on exit.
# TREE defaults to ../../../trees/critic-sci-f.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/critic-sci-f}"
ENGINE="$1"; OUTDIR="$(cd "$2" && pwd)"; shift 2
PROBES=(); for p in "$@"; do PROBES+=("$(cd "$(dirname "$p")" && pwd)/$(basename "$p")"); done
cd "$TREE"
for p in 5701 5702 5703; do if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:$p/"; then echo "port $p is served"; exit 2; fi; done
PIDS=()
for b in base:5701 v8:5702 v10:5703; do
  d=dist-${b%%:*}; p=${b#*:}
  node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$d" --host 127.0.0.1 --port "$p" --strictPort > "$TREE/serve-$p.log" 2>&1 &
  PIDS+=($!)
done
trap 'kill "${PIDS[@]}" 2>/dev/null; wait "${PIDS[@]}" 2>/dev/null' EXIT
for p in 5701 5702 5703; do for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:$p/crit6.html" && break; sleep 0.25; done; done
for probe in "${PROBES[@]}"; do
  name="$(basename "$probe" .mjs)"
  node "$probe" "$ENGINE" "$OUTDIR/$name.$ENGINE.json" base=http://127.0.0.1:5701 v8=http://127.0.0.1:5702 v10=http://127.0.0.1:5703 > "$OUTDIR/$name.$ENGINE.log" 2>&1
  echo "$name exit $?"
done
