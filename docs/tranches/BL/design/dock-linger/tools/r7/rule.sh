#!/usr/bin/env bash
# rule.sh <tree> <log>: the rule file and the round-6 critic's park cases (k6-park.test.ts), with
# vitest on two workers in <tree>. On a tree that lacks them they are copied in from the cure's
# tree (r6) and the round-6 critic's tools, and removed after. Run under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"
test -d "$TREE/src"; test -L "$TREE/node_modules"
D=tests/components/custom/dock
copied=()
for f in GlassDock.linger.test.ts k6-park.test.ts; do
  src=$L/trees/r6/$D/$f; [ "$f" = k6-park.test.ts ] && src=$L/tools/critic-r6/k6-park.test.ts
  if [ "$TREE" != "$L/trees/r6" ] || [ ! -e "$TREE/$D/$f" ]; then
    if [ -e "$TREE/$D/$f" ] && [ "$TREE" != "$L/trees/r6" ]; then cp "$TREE/$D/$f" "$TREE/$D/$f.keep"; fi
    cp "$src" "$TREE/$D/$f"; copied+=("$f")
  fi
done
cd "$TREE" && node node_modules/vitest/vitest.mjs run "$D/GlassDock.linger.test.ts" "$D/k6-park.test.ts" --maxWorkers=2 > "$LOG" 2>&1 || true
for f in ${copied[@]+"${copied[@]}"}; do
  if [ -e "$TREE/$D/$f.keep" ]; then mv "$TREE/$D/$f.keep" "$TREE/$D/$f"; else rm -f "$TREE/$D/$f"; fi
done
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E 'Test Files|Tests ' | head -3
