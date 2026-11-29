#!/usr/bin/env bash
# batch-r8.sh <engine> <script> <args...>: round 6 of the cure. Serves the trees named in
# R8_TREES ("name:dir:port ...", default all four: plain = release/11.1.1 at 82d8691c8 as it
# is, r5 = it with round 5's patch, cure = it with this round's, c1112 = release/11.1.2 at
# 952126cf2 with this round's) by `vite preview` as children of this batch, runs
# `node <script> <engine> <port> <out> <args...>` on each, one after another, and stops the
# servers by PID on exit. Under the guard:
#   guarded [--exclusive webkit] --timeout 90 -- ./batch-r8.sh <engine> <script> [args...]
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; S="$2"; shift 2
T="$(cd .. && pwd)/trees"
mkdir -p data/r8 logs/r8
TREES="${R8_TREES:-plain:b6-plain:5591 r5:b6-r5:5592 cure:b6-cure:5593 c1112:b6-1112:5594}"
PIDS=()
for spec in $TREES; do
    IFS=: read -r name dir port <<<"$spec"
    ./serve.sh "$T/$dir" "$port" > "logs/r8/serve-$port.log" 2>&1 &
    PIDS+=($!)
done
trap 'kill "${PIDS[@]}" 2>/dev/null; wait "${PIDS[@]}" 2>/dev/null' EXIT
for spec in $TREES; do
    port="${spec##*:}"
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
sleep 1
for pid in "${PIDS[@]}"; do kill -0 "$pid" 2>/dev/null || { echo "a server did not start (port taken?)" >&2; exit 3; }; done
N="${S%.mjs}"
TAG="$(echo "$*" | tr ' ,' '--')"
TAG="${TAG:-all}"
for spec in $TREES; do
    tree="${spec%%:*}"; port="${spec##*:}"
    out="data/r8/$N-$TAG-$E-$tree.json"
    t0=$(date +%s)
    node "$S" "$E" "$port" "$out" "$@" > "logs/r8/$N-$TAG-$E-$tree.log" 2>&1
    echo "$N $TAG $E $tree rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
