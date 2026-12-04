#!/usr/bin/env bash
# red.sh <tests-branch> <source-branch> <file>: <file> as <tests-branch> has it, over
# <source-branch>'s tree. The tree ends on rel, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
TB="$1"; SB="$2"; F="$3"; shift 3
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f rel; t "$T" status --short | head -3; }
trap finish EXIT
t "$T" checkout -q "$SB"
t "$T" checkout -q "$TB" -- "$F"
echo "== $(date +%T) $F from $TB over $SB ($(t "$T" rev-parse --short "$SB"))"
cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F" "$@" 2>&1 | grep -E "✓|✗|×|FAIL|Test Files|Tests |AssertionError" | tail -40 || true
