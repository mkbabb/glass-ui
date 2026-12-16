#!/usr/bin/env bash
# browser.sh: the WebKit leg, run INSIDE one guarded run under --exclusive webkit. Each build
# in turn: one browser, a context per cell. Lines go to logs/cells.<engine>.{txt,json} and
# logs/look.<engine>.{txt,json}.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/critic-r2
L=$C/logs
for engine in webkit webkit-2287 webkit-2336 webkit-2359 webkit-2370; do
  echo "$(date '+%F %T') cells $engine start" >> "$L/runs.log"
  node "$C/cells.mjs" "$engine" "$L/cells.$engine.json" > "$L/cells.$engine.txt" 2>&1 \
    || echo "cells rc=$?" >> "$L/cells.$engine.txt"
  echo "$(date '+%F %T') cells $engine done: $(grep -c '^CRASH' "$L/cells.$engine.txt") crash, $(grep -c '^alive' "$L/cells.$engine.txt") alive" >> "$L/runs.log"
done
for engine in webkit-2336 webkit-2359; do
  echo "$(date '+%F %T') look $engine start" >> "$L/runs.log"
  node "$C/cells.mjs" "$engine" "$L/look.$engine.json" look > "$L/look.$engine.txt" 2>&1 \
    || echo "look rc=$?" >> "$L/look.$engine.txt"
  echo "$(date '+%F %T') look $engine done: $(grep -c '^CRASH' "$L/look.$engine.txt") crash, $(grep -c '^alive' "$L/look.$engine.txt") alive" >> "$L/runs.log"
done
