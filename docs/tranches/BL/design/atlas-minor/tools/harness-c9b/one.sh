#!/usr/bin/env bash
# one.sh <tree> <log-tag> <suite...|types|types-test> (critic, round 9, second round): vitest with
# two workers in one tree, or vue-tsc over tsconfig.src.json (or tsconfig.test.json). Writes
# logs-c9b/<tag>.log and prints one line.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; TAG="$2"; shift 2; L="$I/tools/logs-c9b"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" || exit 2
case "$1" in
types | types-test)
    cfg=tsconfig.src.json; [ "$1" = types-test ] && cfg=tsconfig.test.json
    node node_modules/vue-tsc/bin/vue-tsc.js -p "$cfg" --noEmit > "$L/$TAG.log" 2>&1
    echo "$TAG $cfg rc=$? $(grep -c 'error TS' "$L/$TAG.log") errors"
    exit 0 ;;
esac
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$L/$TAG.log" 2>&1
echo "$TAG rc=$? $(grep -E '^\s+Tests ' "$L/$TAG.log" | tail -1 | tr -s ' ')"
