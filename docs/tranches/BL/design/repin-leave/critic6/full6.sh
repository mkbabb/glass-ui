#!/usr/bin/env bash
# full6.sh <tree>...: each tree's whole unit suite (its vitest.config.ts, happy-dom, the
# browser tests excluded), two workers, a JSON report per tree in critic6/logs, to read which
# tests fail on the landing form and not on its base. Run under the guard, through seat.sh.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)" || exit 1
for tree in "$@"; do
  name=$(basename "$tree")
  (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$HERE/logs/full-$name.json") > "$HERE/logs/full-$name.log" 2>&1
  echo "$name exit $?"
done
