#!/usr/bin/env bash
# unit.sh <tree> <out-stem> <files...>: vitest in trees/<tree>, two workers, to critic/readings/<out-stem>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
T="$L/trees/$1"; mkdir -p "$L/critic/readings"; OUT="$L/critic/readings/$2.txt"; shift 2
test -d "$T/.git" || { echo "no tree $T"; exit 2; }
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; grep -E "✓|✗|×|FAIL|Test Files|Tests |^rc=" "$OUT" | tail -25
