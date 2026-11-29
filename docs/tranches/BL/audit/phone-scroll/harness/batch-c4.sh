#!/usr/bin/env bash
# batch-c4.sh <engine> <lane> [script]: the round-4 critic's reads. Starts `vite preview` of
# trees/k4-plain on 5491 and trees/k4-cure on 5492 as children of this batch, runs
# <script> (default critic-r4.mjs) <engine> <port> <out> <lane> on both, and stops both
# servers by PID on exit. Under the guard:
#   guarded [--exclusive webkit] --timeout 20 -- ./batch-c4.sh <engine> <lane> [script]
set -uo pipefail
cd "$(dirname "$0")"
E="$1"; L="$2"; S="${3:-critic-r4.mjs}"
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
N="${S%.mjs}"
node "$S" "$E" 5491 "data/k4/$N-$L-$E-plain.json" "$L" > "logs/k4/$N-$L-$E-plain.log" 2>&1
node "$S" "$E" 5492 "data/k4/$N-$L-$E-cure.json" "$L" > "logs/k4/$N-$L-$E-cure.log" 2>&1
echo done
