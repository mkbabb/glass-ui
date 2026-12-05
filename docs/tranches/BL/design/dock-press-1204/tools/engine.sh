#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tree[,tree]> <set>: one part of the round's browser reads, to
# readings/<engine>-<set>-<trees>.json and .log. Run under guarded (WebKit with
# --exclusive webkit). The r2 sets run tools/probe-r2.mjs.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
E="$1"; T="$2"; S="$3"; STEM="$L/readings/$E-$S-${T//,/-}"
P=probe.mjs; case "$S" in r2*) P=probe-r2.mjs;; esac
node $L/tools/$P "$E" "$STEM.json" "$T" "$S" > "$STEM.log" 2>&1
rc=$?; echo "rc=$rc" >> "$STEM.log"; echo "$STEM rc=$rc"
