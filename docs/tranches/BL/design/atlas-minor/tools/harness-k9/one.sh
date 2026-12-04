#!/usr/bin/env bash
# one.sh <tree> <log-tag> <suite...|types> (critic, round 9): vitest with two workers in one tree,
# or vue-tsc over tsconfig.src.json. Writes logs-k9/<tag>.log and prints one line.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; TAG="$2"; shift 2; L="$I/tools/logs-k9"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" || exit 2
if [ "$1" = types ]; then
    node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit > "$L/$TAG.log" 2>&1
    echo "types $D rc=$? $(grep -c 'error TS' "$L/$TAG.log") errors"
    exit 0
fi
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$L/$TAG.log" 2>&1
echo "$TAG rc=$? $(grep -E '^\s+Tests ' "$L/$TAG.log" | tail -1 | tr -s ' ')"
