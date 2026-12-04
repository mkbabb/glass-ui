#!/usr/bin/env bash
# red.sh <branch-with-tests> <source-branch> <test file> [name filter]: runs <test file> as it
# stands on <branch-with-tests> over use.ts and travel.ts from <source-branch>, then puts the
# tree back on <branch-with-tests>, clean.
#   guarded --light --timeout 10 -- bash r4/red.sh mb4 mb3 tests/components/sheet/sheet-travel.test.ts
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
B="$1"; SRC="$2"; F="$3"; NAME="${4:-}"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
finish() { t "$T" checkout -q "$B" -- src; t "$T" status --short | head -3; }
trap finish EXIT
t "$T" checkout -q "$SRC" -- src/components/sheet/detents/use.ts src/components/sheet/detents/travel.ts
echo "== $F from $B over use.ts and travel.ts from $SRC"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F" ${NAME:+-t "$NAME"} 2>&1 | grep -E '✓|✗|×|FAIL|AssertionError|expected|Tests |Test Files' | head -40
