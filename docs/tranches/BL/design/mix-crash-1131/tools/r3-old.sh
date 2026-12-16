#!/usr/bin/env bash
# r3-old.sh <engine>... : tools/r3-old-edges.html in each engine, one browser at a time.
# Run INSIDE one guarded run (WebKit engines under --exclusive webkit).
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
L=$D/logs
for engine in "$@"; do
  echo "$(date '+%F %T') r3 old $engine start" >> "$L/runs.log"
  node "$D/tools/r3-old.mjs" "$engine" "$L/r3-old.$engine.json" > "$L/r3-old.$engine.txt" 2>&1 \
    || echo "r3-old rc=$?" >> "$L/r3-old.$engine.txt"
  echo "$(date '+%F %T') r3 old $engine done: $(grep -c '^CRASH' "$L/r3-old.$engine.txt" || true) crash, $(grep -c '^alive' "$L/r3-old.$engine.txt" || true) alive" >> "$L/runs.log"
done
