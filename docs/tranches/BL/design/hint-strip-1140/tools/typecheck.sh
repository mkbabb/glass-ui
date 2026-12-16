#!/usr/bin/env bash
# typecheck.sh <ref> <out-stem>: vue-tsc over src/ and demo/, then over tests/, at <ref> in
# the lane's tree, with the stack's pinned packages' types. Writes readings/<out-stem>.txt.
# Run under the guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
T="$L/trees/t"
test -d "$T/.git" || { echo "no tree $T"; exit 2; }
git -C "$T" checkout -q "$1" || exit 2
cd "$T" || exit 2
{
    echo "== src and demo"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$L/tools/tsconfig.stack.json"; echo "rc=$?"
    echo "== tests"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$L/tools/tsconfig.test.stack.json"; echo "rc=$?"
} > "$L/readings/$2.txt" 2>&1
grep -c "error TS" "$L/readings/$2.txt"; grep "^rc=\|^==" "$L/readings/$2.txt"
