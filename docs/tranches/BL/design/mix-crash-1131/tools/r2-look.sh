#!/usr/bin/env bash
# r2-look.sh: safari-look.html in each engine, one after another. Run INSIDE one guarded run
# under --exclusive webkit. Each engine's lines go to logs/r2-look.<engine>.{txt,json}.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
L=$D/logs
for engine in chromium webkit webkit-2287 webkit-2370 webkit-2388; do
  echo "$(date '+%F %T') r2 look $engine start" >> "$L/runs.log"
  node "$D/tools/r2-look.mjs" "$engine" "$L/r2-look.$engine.json" > "$L/r2-look.$engine.txt" 2>&1 \
    || echo "r2-look rc=$?" >> "$L/r2-look.$engine.txt"
  echo "$(date '+%F %T') r2 look $engine done: $(grep -c '^CRASH' "$L/r2-look.$engine.txt" || true) crash, $(grep -c '^alive' "$L/r2-look.$engine.txt" || true) alive" >> "$L/runs.log"
done
