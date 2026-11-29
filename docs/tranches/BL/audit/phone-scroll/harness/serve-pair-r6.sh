#!/usr/bin/env bash
# serve-pair-r6.sh: sourced by the sixth pass's batches (round 4 of the cure). Starts
# `vite preview` of trees/r6-plain on 5481 and trees/r6-cure on 5482 as children of the
# batch (so the guard that runs the batch owns them), waits for both ports, and stops
# both by PID when the batch exits.
T="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/trees"
./serve.sh "$T/r6-plain" 5481 > logs/r6/serve-5481.log 2>&1 &
SERVE_PLAIN=$!
./serve.sh "$T/r6-cure" 5482 > logs/r6/serve-5482.log 2>&1 &
SERVE_CURE=$!
trap 'kill $SERVE_PLAIN $SERVE_CURE 2>/dev/null; wait $SERVE_PLAIN $SERVE_CURE 2>/dev/null' EXIT
for port in 5481 5482; do
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
# A port another seat holds makes `--strictPort` exit: never read someone else's server.
sleep 1
kill -0 $SERVE_PLAIN 2>/dev/null && kill -0 $SERVE_CURE 2>/dev/null || { echo "a server did not start (port taken?)" >&2; exit 3; }
