#!/usr/bin/env bash
# units.sh: each row's new cells on its branch and over rel's source, plus the critic's attack
# cells on rel, each row and the cure; then the sheet, dialog, _shared folders on the cure.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
T=$R/trees/k1
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gg() { git -C "$T" "$@"; }
K=tests/components/sheet/k-attack.test.ts
finish() { rm -f "$T/$K"; gg checkout -q -f rel; gg clean -q -f -- tests >/dev/null; gg status --short | head -3; }
trap finish EXIT
vt() { ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests |AssertionError" | grep -v "^ *✓ .*k-attack" | tail -60 ) || true; }
fileof() { case $1 in wheel) echo tests/components/sheet/sheet-wheel.test.ts;; armed) echo tests/components/sheet/sheet-armed-lost.test.ts;; handover) echo tests/components/sheet/sheet-handover.test.ts;; offscrim) echo tests/components/sheet/sheet-off-scrim.test.ts;; esac; }
for b in wheel armed handover offscrim; do
  f=$(fileof "$b")
  gg checkout -q -f "$b"; cp "$R/critic/r1/k-attack.test.ts" "$T/$K"
  echo "== $(date +%T) $f + attack on $b"; vt "$f" "$K"
  rm -f "$T/$K"; gg checkout -q -f rel
  gg show "$b:$f" > "$T/$f"
  echo "== $(date +%T) $f over rel's source"; vt "$f"
  gg checkout -q -f rel; gg clean -q -f -- tests >/dev/null
done
cp "$R/critic/r1/k-attack.test.ts" "$T/$K"
echo "== $(date +%T) attack on rel"; vt "$K"
rm -f "$T/$K"
for b in three cure; do
  gg checkout -q -f "$b"; cp "$R/critic/r1/k-attack.test.ts" "$T/$K"
  echo "== $(date +%T) attack on $b"; vt "$K"
  rm -f "$T/$K"
done
gg checkout -q -f cure
echo "== $(date +%T) sheet dialog _shared select slider + public-surface on cure"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/_shared tests/components/select tests/components/slider tests/public-surface.spec.ts 2>&1 | grep -E "×|FAIL|Test Files|Tests " | tail -30 ) || true
echo "== $(date +%T) done"
