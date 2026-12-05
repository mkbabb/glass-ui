#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tree[,tree]> <set>: the build seat's probe (tools/probe.mjs), one run,
# to critic/readings/r2c-<engine>-<set>-<trees>.json and .log. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
E="$1"; T="$2"; S="$3"; STEM="$L/critic/readings/r2c-$E-${S//,/-}-${T//,/-}"
node $L/tools/probe.mjs "$E" "$STEM.json" "$T" "$S" > "$STEM.log" 2>&1
rc=$?; echo "rc=$rc" >> "$STEM.log"; echo "$STEM rc=$rc"; tail -2 "$STEM.log"
