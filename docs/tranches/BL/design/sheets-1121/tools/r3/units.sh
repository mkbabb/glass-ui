#!/usr/bin/env bash
# units.sh <source branches,comma>: cure3's five row test files, the critic's round-2
# k-attack2.test.ts as it is, and its laid-out copy (tools/r3/k-attack2-laid.test.ts), run over
# each source branch's src, two workers. The tree ends on rel, clean.
#   guarded --timeout 20 -- bash tools/r3/units.sh rel,handover,h3,three,cure,cure3
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
D=tests/components/sheet
FILES="$D/sheet-wheel.test.ts $D/sheet-armed-lost.test.ts tests/components/dialog/ModalOverlay.test.ts $D/sheet-handover.test.ts $D/sheet-floor-reopen.test.ts $D/k-attack2.test.ts $D/k-attack2-laid.test.ts"
[ -z "$(s "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { s "$T" checkout -q -f rel; s "$T" clean -q -f -- tests >/dev/null; s "$T" status --short | head -3; }
trap finish EXIT
for b in ${1//,/ }; do
  s "$T" checkout -q -f "$b"
  for f in $FILES; do
    case "$(basename "$f")" in
      k-attack2.test.ts) cp "$REC/critic/r2/k-attack2.test.ts" "$T/$f" ;;
      k-attack2-laid.test.ts) cp "$R3/k-attack2-laid.test.ts" "$T/$f" ;;
      *) s "$T" show "cure3:$f" > "$T/$f" ;;
    esac
  done
  echo "== $(date +%T) cure3's row tests, k-attack2 and k-attack2-laid over $b's source ($(s "$T" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests " | sed -E 's/ [0-9]+ms$//' | grep -v "^ FAIL" | tail -90 ) || true
  s "$T" checkout -q -f "$b"; s "$T" clean -q -f -- tests >/dev/null
done
echo "== $(date +%T) done"
