#!/usr/bin/env bash
# fade-on.sh (round 15) <tree> <out>: the cure's fade test file (trees/b15-cure) run over <tree>'s source, copied in
# for the one run and removed after; under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T="$L/trees/$1"; OUT="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree: $T"; exit 1; }
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
COPY="$T/${FADE%.test.ts}-r15.test.ts"
cp "$L/trees/b15-cure/$FADE" "$COPY"
trap 'rm -f "$COPY"' EXIT
cd "$T"
set +e
{ ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FADE%.test.ts}-r15.test.ts" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -40; echo "rc=${PIPESTATUS[0]}"; } > "$OUT"
cat "$OUT"
