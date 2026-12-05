#!/usr/bin/env bash
# run.sh <tree> <engine> <out-stem> [vitest files...]: browser tests in trees/<tree> under
# <engine> (chromium|webkit) to critic-r1/readings/<out-stem>.txt. Run under guarded;
# WebKit with --exclusive webkit. Critic round 1.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
T="$L/trees/$1"; E="$2"; OUT="$L/critic-r1/readings/$3.txt"; shift 3
FILES=("$@"); [ ${#FILES[@]} -eq 0 ] && FILES=(tests/components/_shared/trigger-press.browser.test.ts)
test -d "$T" || { echo "no tree $T"; exit 2; }
cd "$T" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --reporter=verbose "${FILES[@]}" > "$OUT" 2>&1
rc=$?; echo "rc=$rc" >> "$OUT"; grep -E 'Tests |Test Files|✓|×|FAIL|rc=' "$OUT" | tail -45
