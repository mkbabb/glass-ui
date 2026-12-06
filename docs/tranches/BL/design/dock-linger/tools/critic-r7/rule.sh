#!/usr/bin/env bash
# rule.sh <tree> <log>: the cure's rule file (from trees/k7) and the round-6 critic's park cases,
# vitest with two workers in <tree>. Files the tree lacks are copied in and moved back out to
# the critic's scratch folder after. Run under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TREE="$1"; LOG="$2"
test -d "$TREE/src"; test -L "$TREE/node_modules"
D=tests/components/custom/dock
moved=()
if [ ! -e "$TREE/$D/GlassDock.linger.test.ts" ]; then cp "$L/trees/k7/$D/GlassDock.linger.test.ts" "$TREE/$D/"; moved+=(GlassDock.linger.test.ts); fi
cp "$L/tools/critic-r6/k6-park.test.ts" "$TREE/$D/"; moved+=(k6-park.test.ts)
EXTRA=()
for f in "${@:3}"; do cp "$f" "$TREE/$D/"; moved+=("$(basename "$f")"); EXTRA+=("$D/$(basename "$f")"); done
cd "$TREE" && node node_modules/vitest/vitest.mjs run "$D/GlassDock.linger.test.ts" "$D/k6-park.test.ts" ${EXTRA[@]+"${EXTRA[@]}"} --maxWorkers=2 > "$LOG" 2>&1 || true
mkdir -p "$L/tools/critic-r7/.out"
for f in "${moved[@]}"; do mv -f "$TREE/$D/$f" "$L/tools/critic-r7/.out/$f"; done
sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E 'Test Files|Tests ' | head -3
