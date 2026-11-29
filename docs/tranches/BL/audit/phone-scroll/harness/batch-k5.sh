#!/usr/bin/env bash
# batch-k5.sh <engine> <script> <args...>: the round-5 critic's batch. Serves trees/k5-plain
# (release/11.1.1 at 82d8691c8) on 5581 and trees/k5-cure (it with cure.patch) on 5582 as
# children of this batch, runs `node <script> <engine> <port> <out> <args...>` on each, and
# stops both servers by PID on exit. K5_TREES="name:dir:port ..." serves other trees (the
# 11.1.2 tree: "plain:k5-plain:5581 c1112:k5-1112:5583"). Under the guard:
#   guarded [--exclusive webkit] --timeout 60 -- ./batch-k5.sh <engine> <script> [args...]
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; S="$2"; shift 2
T="$(cd .. && pwd)/trees"
mkdir -p data/k5 logs/k5
TREES="${K5_TREES:-plain:k5-plain:5581 cure:k5-cure:5582}"
PIDS=()
for spec in $TREES; do
    IFS=: read -r name dir port <<<"$spec"
    ./serve.sh "$T/$dir" "$port" > "logs/k5/serve-$port.log" 2>&1 &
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
    out="data/k5/$N-$TAG-$E-$tree.json"
    node "$S" "$E" "$port" "$out" "$@" > "logs/k5/$N-$TAG-$E-$tree.log" 2>&1
    echo "$N $TAG $E $tree rc=$? $(date +%T)"
done
