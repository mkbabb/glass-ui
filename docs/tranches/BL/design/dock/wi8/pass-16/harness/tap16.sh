#!/usr/bin/env bash
# tap16.sh <base|tip> <projects> <rounds>: release-11-1-1.spec.ts's tests that close by a press outside, on the cured source, with the
# spec as ff630cb33 has it (base) or with its point read from the list (tip). One guarded run, its own dev server.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; HH="$W/docs/tranches/BL/design/dock/wi8/measure/harness"
if [ "$1" = base ]; then git -C "$W" show ff630cb33:tests-visual/release-11-1-1.spec.ts > "$T/tests-visual/release-11-1-1.spec.ts"; else cp "$W/tests-visual/release-11-1-1.spec.ts" "$T/tests-visual/"; fi
PR=(); for p in ${2//,/ }; do PR+=("--project=$p"); done; o="$P/readings/logs/tap-$1.${2//,/+}.txt"
G=(~/.claude/guard/guarded --cpu-cores 0 --timeout 20 --); case "$2" in webkit*) G=(~/.claude/guard/guarded --exclusive webkit --timeout 13 --);; esac
NODE_OPTIONS="--require $HH/m15/gpu15.cjs" GPU14_LOG="$P/readings/logs/renderer.log" GLASS_UI_DEMO_URL=http://127.0.0.1:5594 "${G[@]}" bash "$HH/m13m/dev13m.sh" "$T" 5594 -- bash -c 'cd "$0" && node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-1-1.config.ts release-11-1-1.spec.ts -g outside "$@" --workers=1 --retries=0 --reporter=list --output="$0/.pw-out"' "$T" --repeat-each="$3" "${PR[@]}" > "$o" 2>&1
echo "tap-$1 $2: $(grep -E '^ +[0-9]+ (passed|failed|skipped)' "$o" | tr '\n' ' ')"
