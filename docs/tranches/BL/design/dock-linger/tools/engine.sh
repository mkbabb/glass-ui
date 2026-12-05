#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part>: one part of the round's browser reads, to readings/.
#   cure    the cure tree (base): sweep, d4800, rest, focus, escape, outside; light and dark; full and reduce
#   base    the same cells on b0 (release/11.2.0 b172fbfed, MB-08, atlas-minor's rows; no cure)
#   minute  d60000 (a minute inside) on both trees, light, full motion
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E="$1"; P="$2"; R=$L/readings
case "$P" in
cure)   node $L/tools/probe.mjs "$E" "$R/$E-cure.json" base ;;
base)   node $L/tools/probe.mjs "$E" "$R/$E-base.json" b0 ;;
minute) node $L/tools/probe.mjs "$E" "$R/$E-minute.json" b0,base d60000 light full ;;
*) echo "unknown part $P"; exit 2 ;;
esac
echo "rc=$?"
