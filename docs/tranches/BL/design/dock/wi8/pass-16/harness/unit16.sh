#!/usr/bin/env bash
# unit16.sh <chromium|webkit> <base|prev|tip> <log> <test files...>: the browser unit files in trees/t16 (its base/ holds ff630cb33's src), one guarded run.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; E="$1" B="$2" N="$3"; shift 3
G=(~/.claude/guard/guarded --cpu-cores 0 --timeout 20 --); [ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 15 --); [ "${SIT16:-}" = 1 ] && G=(env)
D="$P/trees/t16"; [ "$B" != tip ] && D="$D/$B"; cd "$D" && GLASS_BROWSER="$E" "${G[@]}" node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism "$@" > "$P/readings/logs/$N-$B.$E.txt" 2>&1; echo "$N-$B.$E rc=$?"; grep -E "Tests |Test Files" "$P/readings/logs/$N-$B.$E.txt"
