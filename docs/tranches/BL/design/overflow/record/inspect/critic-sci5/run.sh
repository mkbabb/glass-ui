#!/usr/bin/env bash
# run.sh <engine> <outdir> <probe>...: previews the tree's dist-base, dist-v8 and dist-v9 on
# 5681-5683 as children of this (guarded) call, runs each probe in turn (one browser at a
# time) into <outdir>/<probe name>.<engine>.json, and stops the previews on exit.
# TREE defaults to ../../../trees/critic-sci-e.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/critic-sci-e}"
ENGINE="$1"; OUTDIR="$(cd "$2" && pwd)"; shift 2
PROBES=(); for p in "$@"; do PROBES+=("$(cd "$(dirname "$p")" && pwd)/$(basename "$p")"); done
cd "$TREE"
for p in 5681 5682 5683; do if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:$p/"; then echo "port $p is served"; exit 2; fi; done
PIDS=()
for b in base:5681 v8:5682 v9:5683; do
  d=dist-${b%%:*}; p=${b#*:}
  node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$d" --host 127.0.0.1 --port "$p" --strictPort > "$TREE/serve-$p.log" 2>&1 &
  PIDS+=($!)
done
trap 'kill "${PIDS[@]}" 2>/dev/null; wait "${PIDS[@]}" 2>/dev/null' EXIT
for p in 5681 5682 5683; do for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:$p/crit5.html" && break; sleep 0.25; done; done
for probe in "${PROBES[@]}"; do
  name="$(basename "$probe" .mjs)"
  node "$probe" "$ENGINE" "$OUTDIR/$name.$ENGINE.json" base=http://127.0.0.1:5681 v8=http://127.0.0.1:5682 v9=http://127.0.0.1:5683 > "$OUTDIR/$name.$ENGINE.log" 2>&1
  echo "$name exit $?"
done
