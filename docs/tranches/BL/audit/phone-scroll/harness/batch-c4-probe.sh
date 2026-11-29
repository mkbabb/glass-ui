#!/usr/bin/env bash
# batch-c4-probe.sh <probe-lane> <cells> <WxH> <tag>: the round-4 critic's re-read of the
# record's probe.mjs on trees/k4-plain (5491) and trees/k4-cure (5492). Starts both
# `vite preview` servers as children of this batch and stops them by PID on exit.
#   guarded [--exclusive webkit] --timeout 30 -- ./batch-c4-probe.sh chromium "select:4" 390x844 a
set -uo pipefail
cd "$(dirname "$0")"
L="$1"; C="$2"; S="$3"; G="$4"
T="$(cd .. && pwd)/trees"
mkdir -p data/k4 logs/k4
./serve.sh "$T/k4-plain" 5491 > logs/k4/serve-5491.log 2>&1 &
P1=$!
./serve.sh "$T/k4-cure" 5492 > logs/k4/serve-5492.log 2>&1 &
P2=$!
trap 'kill $P1 $P2 2>/dev/null; wait $P1 $P2 2>/dev/null' EXIT
for port in 5491 5492; do
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
sleep 1
kill -0 $P1 2>/dev/null && kill -0 $P2 2>/dev/null || { echo "a server did not start" >&2; exit 3; }
node probe.mjs "$L" 5491 "data/k4/probe-$L-$G-plain.json" "$C" "$S" > "logs/k4/probe-$L-$G-plain.log" 2>&1
node probe.mjs "$L" 5492 "data/k4/probe-$L-$G-cure.json" "$C" "$S" > "logs/k4/probe-$L-$G-cure.log" 2>&1
echo done
