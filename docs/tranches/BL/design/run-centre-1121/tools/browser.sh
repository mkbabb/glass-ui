#!/usr/bin/env bash
# browser.sh <engine> <out.log> [--red]: the run-centre browser test in trees/c1 under
# vitest.browser.config.ts (GLASS_BROWSER=<engine>). With --red, run.css is first taken back to
# the base's (tag `base`, release/11.2.1) and put back after. Run inside a guarded call.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
ENGINE="$1"; OUT="$2"; RED="${3:-}"
F=src/components/dock/styles/run.css
KEEP=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/bred.XXXXXX)
cp "$T/$F" "$KEEP/run.css"
restore() { cp "$KEEP/run.css" "$T/$F"; }
trap restore EXIT
[ "$RED" = "--red" ] && git -C "$T" show "${REDTAG:-base2}:$F" > "$T/$F"
cd "$T" && GLASS_BROWSER="$ENGINE" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/components/custom/dock/run-centre.browser.test.ts > "$OUT" 2>&1 || true
grep -E 'Test Files|Tests |FAIL|✓|×' "$OUT" | head -30
