#!/bin/bash
# batch.sh <chromium|webkit>: the critic's round-3 browser reads, one engine, one browser at a
# time, under this seat's lock (lockf), each probe's log and JSON under critic/r3/.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r3
test -d "$R"
cd "$R"
E="$1"
echo "$(date +%T) $E batch start" >> "$R/runs.txt"
/usr/bin/lockf -k "$R/seat.lock" node holdpress.mjs "$E" "$R/hold-$E.json" > "$R/hold-$E.log" 2>&1 && echo "$(date +%T) $E holdpress rc 0" >> "$R/runs.txt" || echo "$(date +%T) $E holdpress rc $?" >> "$R/runs.txt"
/usr/bin/lockf -k "$R/seat.lock" node longpress.mjs "$E" "$R/long-$E.json" > "$R/long-$E.log" 2>&1 && echo "$(date +%T) $E longpress rc 0" >> "$R/runs.txt" || echo "$(date +%T) $E longpress rc $?" >> "$R/runs.txt"
echo "$(date +%T) $E batch end" >> "$R/runs.txt"
