#!/usr/bin/env bash
# cells.sh <branch>:<test file>[,<test file>] ...: each row's unit cells on its branch, then the
# same files over rel's source (the red check), two workers. The tree ends on rel, clean.
#   guarded --light -- bash tools/cells.sh wheel:tests/components/sheet/sheet-wheel.test.ts ...
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f rel; t "$T" clean -q -f -- tests >/dev/null; t "$T" status --short | head -3; }
trap finish EXIT
for spec in "$@"; do
  b=${spec%%:*}; files=${spec#*:}; files=${files//,/ }
  t "$T" checkout -q -f "$b"
  echo "== $(date +%T) $files on $b ($(t "$T" rev-parse --short HEAD))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $files 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests |AssertionError|Expected|Received" | tail -40 ) || true
  t "$T" checkout -q -f rel
  for f in $files; do t "$T" checkout -q "$b" -- "$f"; done
  echo "== $(date +%T) $files from $b over rel's source"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $files 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests " | tail -40 ) || true
  t "$T" checkout -q -f rel
  t "$T" clean -q -f -- tests >/dev/null
done
echo "== $(date +%T) done"
