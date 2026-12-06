#!/usr/bin/env bash
# rule.sh <tree> <log> [extra test]...: round 8's rule file (from trees/k7h, copied in as
# GlassDock.linger8.test.ts), the round-6 critic's park cases and any extra files, vitest
# with two workers in <tree>. The copies are moved back out to tools/r8/.out after, so no
# tracked file of the tree changes. Run under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"
test -d "$TREE/src"; test -L "$TREE/node_modules"
D=tests/components/custom/dock
mkdir -p "$L/tools/r8/.out"
cp "$L/trees/k7h/$D/GlassDock.linger.test.ts" "$L/tools/r8/.out/GlassDock.linger8.test.ts"
moved=(GlassDock.linger8.test.ts k6-park.test.ts)
cp "$L/tools/r8/.out/GlassDock.linger8.test.ts" "$TREE/$D/"
cp "$L/tools/critic-r6/k6-park.test.ts" "$TREE/$D/"
FILES=("$D/GlassDock.linger8.test.ts" "$D/k6-park.test.ts")
for f in "${@:3}"; do cp "$f" "$TREE/$D/"; moved+=("$(basename "$f")"); FILES+=("$D/$(basename "$f")"); done
( cd "$TREE" && node node_modules/vitest/vitest.mjs run "${FILES[@]}" --maxWorkers=2 > "$LOG" 2>&1 ) || true
for f in "${moved[@]}"; do mv -f "$TREE/$D/$f" "$L/tools/r8/.out/$f.moved"; done
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E 'Test Files|Tests ' | head -3
