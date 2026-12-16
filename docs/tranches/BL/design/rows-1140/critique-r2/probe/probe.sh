#!/usr/bin/env bash
# probe.sh <tree> <ref>: the round 2 critic's logic probes on <ref> of a lane tree.
# Assembles tests/components/deck/critic-r2.test.ts from the cure's test harness preamble
# and critic-r2.block.ts, runs it, and removes it. Run under the guard (--light).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$1"; REF="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
git -C "$T" checkout -q "$REF"
OUT="$T/tests/components/deck/critic-r2.test.ts"
git -C "$T" show cure:tests/components/deck/snap-travel.test.ts | sed -n 1,143p > "$OUT"
cat "$HERE/critic-r2.block.ts" >> "$OUT"
cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=1 tests/components/deck/critic-r2.test.ts 2>&1 | grep -E "✓|✗|×|Test Files|Tests |AssertionError|expected" || true
rm "$OUT"
