#!/usr/bin/env bash
# tsc.sh <tree> <out>: the src type-check of a tree, under guarded --light.
set -euo pipefail
T="$1"; OUT="$2"
test -f "$T/tsconfig.src.json"
cd "$T"
set +e
~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$OUT.raw" 2>&1
rc=$?
set -e
{ grep -v ARMED "$OUT.raw" || true; } | tail -8 > "$OUT"; rm -f "$OUT.raw"
echo "rc=$rc" >> "$OUT"
cat "$OUT"
