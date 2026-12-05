#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tree[,tree]> <set>: one probe run to readings/<engine>-<set>-<trees>.json
# and .log. Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
E="$1"; T="$2"; S="$3"; STEM="$L/readings/${PREFIX:-}$E-${S//,/-}-${T//,/-}"
node $L/tools/probe.mjs "$E" "$STEM.json" "$T" "$S" > "$STEM.log" 2>&1
rc=$?; echo "rc=$rc" >> "$STEM.log"; echo "$STEM rc=$rc"; tail -2 "$STEM.log"
