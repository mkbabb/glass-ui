#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tree[,tree]> <set>: the critic's round-2 reads to
# readings/critic-r2/<engine>-<set>-<trees>.json and .log. Run under guarded (WebKit with
# --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
E="$1"; T="$2"; S="$3"; STEM="$L/readings/critic-r2/$E-$S-${T//,/-}"
node $L/tools/critic-r2/probe.mjs "$E" "$STEM.json" "$T" "$S" > "$STEM.log" 2>&1
rc=$?; echo "rc=$rc" >> "$STEM.log"; echo "$STEM rc=$rc"
