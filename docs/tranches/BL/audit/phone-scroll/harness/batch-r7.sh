#!/usr/bin/env bash
# batch-r7.sh <engine> <script> <lane-or-args...>: round 5 of the cure. Starts `vite preview`
# of trees/r6-plain (release/11.1.1 at 82d8691c8, the plain tree) on 5571 and trees/r7-cure
# on 5572 as children of this batch, runs `node <script> <engine> <port> <out> <args...>` on
# each, and stops both servers by PID on exit. For exits.mjs the args are its cell list
# (empty for all); for witness-r7.mjs a lane and an optional `gpu`. Under the guard:
#   guarded [--exclusive webkit] --timeout 60 -- ./batch-r7.sh <engine> <script> [args...]
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; S="$2"; shift 2
T="$(cd .. && pwd)/trees"
mkdir -p data/r7 logs/r7
./serve.sh "$T/r6-plain" 5571 > logs/r7/serve-5571.log 2>&1 &
P1=$!
./serve.sh "$T/r7-cure" 5572 > logs/r7/serve-5572.log 2>&1 &
P2=$!
trap 'kill $P1 $P2 2>/dev/null; wait $P1 $P2 2>/dev/null' EXIT
for port in 5571 5572; do
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
sleep 1
kill -0 $P1 2>/dev/null && kill -0 $P2 2>/dev/null || { echo "a server did not start (port taken?)" >&2; exit 3; }
N="${S%.mjs}"
TAG="$(echo "$*" | tr ' ,' '--')"
TAG="${TAG:-all}"
for pair in plain:5571 cure:5572; do
    tree="${pair%%:*}"; port="${pair##*:}"
    out="data/r7/$N-$TAG-$E-$tree.json"
    node "$S" "$E" "$port" "$out" "$@" > "logs/r7/$N-$TAG-$E-$tree.log" 2>&1
    echo "$N $TAG $E $tree rc=$? $(date +%T)"
done
