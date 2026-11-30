#!/usr/bin/env bash
# batch-k7.sh <engine> <script> <args...>: round 7 of the cure. Serves the trees named in
# K7_TREES ("name:dir:port ...", default: plain = release/11.1.1 at 82d8691c8 as it is,
# cure = it with cure.patch, c1112 = release/11.1.2 at c61bad04b with cure.patch, slide =
# release/11.1.1 with cure.patch and slide.patch) by `vite preview` as children of this
# batch, runs `node <script> <engine> <port> <out> <args...>` on each in turn, and stops
# the servers by PID on exit. Under the guard.
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; S="$2"; shift 2
T="$(cd .. && pwd)/trees"
mkdir -p data/k7 logs/k7
TREES="${K7_TREES:-plain:k7-plain:5791 cure:k7-cure:5792 c1112:k7-1112:5793 slide:k7-slide:5794}"
PIDS=()
for spec in $TREES; do
    IFS=: read -r name dir port <<<"$spec"
    ./serve.sh "$T/$dir" "$port" > "logs/k7/serve-$port.log" 2>&1 &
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
    out="data/k7/$N-$TAG-$E-$tree.json"
    t0=$(date +%s)
    node "$S" "$E" "$port" "$out" "$@" > "logs/k7/$N-$TAG-$E-$tree.log" 2>&1
    echo "$N $TAG $E $tree rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
