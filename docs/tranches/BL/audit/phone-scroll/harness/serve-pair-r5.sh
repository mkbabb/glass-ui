#!/usr/bin/env bash
# serve-pair-r5.sh: sourced by the fifth round's batches (round 3 of the cure). Starts
# `vite preview` of trees/r3-plain on 5471 and trees/r3-cure on 5472 as children of the
# batch (so the guard that runs the batch owns them), waits for both ports, and stops
# both by PID when the batch exits.
T="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/trees"
./serve.sh "$T/r3-plain" 5471 > logs/r5/serve-5471.log 2>&1 &
SERVE_PLAIN=$!
./serve.sh "$T/r3-cure" 5472 > logs/r5/serve-5472.log 2>&1 &
SERVE_CURE=$!
trap 'kill $SERVE_PLAIN $SERVE_CURE 2>/dev/null; wait $SERVE_PLAIN $SERVE_CURE 2>/dev/null' EXIT
for port in 5471 5472; do
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
# A port another seat holds makes `--strictPort` exit: never read someone else's server.
sleep 1
kill -0 $SERVE_PLAIN 2>/dev/null && kill -0 $SERVE_CURE 2>/dev/null || { echo "a server did not start (port taken?)" >&2; exit 3; }
