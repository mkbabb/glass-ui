#!/usr/bin/env bash
# fade-on.sh (round 17, after round 16's) <tree> <out> [diff]: the cure's fade test file (trees/b17-cure) run over
# <tree>'s source, copied in for the one run and removed after, with [diff] applied to the tree's work tree first
# (and reversed after); under guarded --light.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T="$L/trees/$1"; OUT="$2"; DIFF="${3:-}"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree: $T"; exit 1; }
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
COPY="$T/${FADE%.test.ts}-r17.test.ts"
cp "$L/trees/b17-cure/$FADE" "$COPY"
[ -n "$DIFF" ] && git -C "$T" apply "$DIFF"
trap 'rm -f "$COPY"; [ -n "$DIFF" ] && git -C "$T" apply -R "$DIFF"' EXIT
cd "$T"
set +e
{ ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FADE%.test.ts}-r17.test.ts" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received|expected' | head -40; echo "rc=${PIPESTATUS[0]}"; } > "$OUT"
cat "$OUT"
