#!/usr/bin/env bash
# rule.sh <tree> <log> [extra test]...: the round-8 critic's unit read. Copies the cure's rule
# file (from trees/k8, as GlassDock.linger8.test.ts), the round-6 critic's park cases, the
# round-7 critic's four cases and any extra files into <tree>'s dock test folder, runs vitest
# with two workers, and moves the copies back out to tools/critic-r8/.out, so no tracked file
# of the tree changes. Run under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"
test -d "$TREE/src"; test -L "$TREE/node_modules"
D=tests/components/custom/dock
O=$L/tools/critic-r8/.out
mkdir -p "$O"
cp "$L/trees/k8/$D/GlassDock.linger.test.ts" "$TREE/$D/GlassDock.linger8.test.ts"
cp "$L/tools/critic-r6/k6-park.test.ts" "$L/tools/critic-r7/k7-adv.test.ts" "$TREE/$D/"
moved=(GlassDock.linger8.test.ts k6-park.test.ts k7-adv.test.ts)
FILES=("$D/GlassDock.linger8.test.ts" "$D/k6-park.test.ts" "$D/k7-adv.test.ts")
for f in "${@:3}"; do cp "$f" "$TREE/$D/"; moved+=("$(basename "$f")"); FILES+=("$D/$(basename "$f")"); done
( cd "$TREE" && node node_modules/vitest/vitest.mjs run "${FILES[@]}" --maxWorkers=2 --reporter=verbose > "$LOG" 2>&1 ) || true
for f in "${moved[@]}"; do mv -f "$TREE/$D/$f" "$O/$f.moved"; done
git -C "$TREE" status --short | head -5
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E 'Test Files|Tests ' | head -3
