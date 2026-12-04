#!/usr/bin/env bash
# one.sh <tree> <log-tag> <suite|types> (round 9): one unit file in one tree, vitest with two
# workers, for a `guarded --light` call; `types` runs vue-tsc over tsconfig.src.json instead.
# Writes logs-r9/<tag>.log and prints one line.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; TAG="$2"; S="$3"; L="$I/tools/logs-r9"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" || exit 2
if [ "$S" = types ] || [ "$S" = types-test ]; then
    cfg=tsconfig.src.json; [ "$S" = types-test ] && cfg=tsconfig.test.json
    node node_modules/vue-tsc/bin/vue-tsc.js -p $cfg --noEmit > "$L/$TAG.log" 2>&1
    echo "$S $1 rc=$? $(grep -c 'error TS' "$L/$TAG.log") errors"
    exit 0
fi
node node_modules/vitest/vitest.mjs run --maxWorkers=2 $S > "$L/$TAG.log" 2>&1
echo "$1 $S rc=$? $(grep -E '^\s+Tests ' "$L/$TAG.log" | tail -1 | tr -s ' ')"
