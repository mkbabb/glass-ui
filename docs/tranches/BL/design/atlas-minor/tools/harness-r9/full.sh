#!/usr/bin/env bash
# full.sh <tree> <tag> (round 9): the whole unit suite in one tree, vitest with two workers, for one
# guarded call. It marks ch-step while it runs, so this seat's WebKit chain, once it holds the lock,
# waits for it (one heavy run per seat at a time). Writes logs-r9/<tag>.log and .json.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; L="$I/tools/logs-r9"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
cd "$D" || exit 2
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default --reporter=json --outputFile.json="$L/$2.json" > "$L/$2.log" 2>&1
echo "$1 full rc=$? $(grep -E '^\s+(Test Files|Tests) ' "$L/$2.log" | tr -s ' ' | tr '\n' ' ')"
