#!/usr/bin/env bash
# unit.sh <tree> <out-stem> [files...]: vitest in <tree> on the given files (default: the
# keepalive test), two workers, to readings/<out-stem>.txt. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
T="$L/trees/$1"; OUT="$L/readings/$2.txt"; shift 2
FILES=("$@"); [ ${#FILES[@]} -eq 0 ] && FILES=(tests/components/custom/dock/GlassDock.press-keepalive.test.ts)
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FILES[@]}" > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; tail -12 "$OUT"
