#!/usr/bin/env bash
# batch-c8.sh <engine> <script> <args...>: the round-8 critic's batch (batch-k8.sh's). Serves the trees
# named in C8_TREES ("name:dir:port ...", default: plain = release/11.1.1 at 82d8691c8 as it
# is, cure = it with cure.patch) by `vite preview` as children of this batch, runs
# `node <script> <engine> <port> <out> <args...>` on each in turn, and stops the servers by
# PID on exit. Under the guard.
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; S="$2"; shift 2
T="$(cd .. && pwd)/trees"
mkdir -p data/c8 logs/c8
TREES="${C8_TREES:-plain:c8-plain:6181 cure:c8-cure:6182}"
PIDS=()
for spec in $TREES; do
    IFS=: read -r name dir port <<<"$spec"
    ./serve.sh "$T/$dir" "$port" > "logs/c8/serve-$port.log" 2>&1 &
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
    out="data/c8/$N-$TAG-$E-$tree.json"
    t0=$(date +%s)
    node "$S" "$E" "$port" "$out" "$@" > "logs/c8/$N-$TAG-$E-$tree.log" 2>&1
    echo "$N $TAG $E $tree rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
