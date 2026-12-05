#!/usr/bin/env bash
# unit.sh <tree> <out-stem> [files...]: vitest in trees/<tree>, two workers, the keepalive
# file by default, to readings/critic-r2/<out-stem>.txt. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
T="$L/trees/$1"; OUT="$L/readings/critic-r2/$2.txt"; shift 2
FILES=("$@"); [ ${#FILES[@]} -eq 0 ] && FILES=(tests/components/custom/dock/GlassDock.press-keepalive.test.ts)
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FILES[@]}" > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; grep -E "✓|×|FAIL|Tests |rc=" "$OUT" | head -20
