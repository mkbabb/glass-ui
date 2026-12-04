#!/usr/bin/env bash
# tsc.sh <tree> <out.txt>: vue-tsc --noEmit on the source and on the tests config.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
cd "$tree"
{ echo "== src"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1 | tail -20; echo "exit ${PIPESTATUS[0]}";
  echo "== tests"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -E 'error TS' | sort | uniq | head -40; } > "$out" 2>&1 || true
cat "$out" | head -60
