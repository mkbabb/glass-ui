#!/usr/bin/env bash
# run.sh <engine> <outdir> <probe>...: previews the tree's dist-base, dist-v8 and dist-v9 on
# 5651-5653 as children of this (guarded) call, runs each probe in turn (one browser at a
# time), writing <outdir>/<probe name>.<engine>.json, and stops the previews on exit.
# A probe is ../v8/probe.mjs, ../v8/probe-v8.mjs, the critic's probe-sci4.mjs or probe-v9.mjs.
# TREE defaults to ../../../trees/v9.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/v9}"
ENGINE="$1"; OUTDIR="$(cd "$2" && pwd)"; shift 2
cd "$TREE"
for p in 5651 5652 5653; do if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:$p/"; then echo "port $p is served"; exit 2; fi; done
PIDS=()
for b in base:5651 v8:5652 v9:5653; do
  d=dist-${b%%:*}; p=${b#*:}
  node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$d" --host 127.0.0.1 --port "$p" --strictPort > "$TREE/serve-$p.log" 2>&1 &
  PIDS+=($!)
done
trap 'kill "${PIDS[@]}" 2>/dev/null; wait "${PIDS[@]}" 2>/dev/null' EXIT
for p in 5651 5652 5653; do for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:$p/sci9.html" && break; sleep 0.25; done; done
for probe in "$@"; do
  name="$(basename "$probe" .mjs)"
  node "$probe" "$ENGINE" "$OUTDIR/$name.$ENGINE.json" base=http://127.0.0.1:5651 v8=http://127.0.0.1:5652 v9=http://127.0.0.1:5653 > "$OUTDIR/$name.$ENGINE.log" 2>&1
  echo "$name exit $?"
done
