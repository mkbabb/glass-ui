#!/usr/bin/env bash
# pub16.sh <name> <config> <projects> [spec...]: published specs of tests-visual over the cured source in trees/t16, workers 1, no retries, its own
# dev server, one guarded run. Log: readings/logs/pub-<name>.txt.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"; HH=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/harness
N="$1" C="$2"; PR=(); for p in ${3//,/ }; do PR+=("--project=$p"); done; shift 3; o="$P/readings/logs/pub-$N.txt"
NODE_OPTIONS="--require $HH/m15/gpu15.cjs" GPU14_LOG="$P/readings/logs/renderer.log" GLASS_UI_DEMO_URL=http://127.0.0.1:5596 ~/.claude/guard/guarded --cpu-cores 0 --timeout 75 -- bash "$HH/m13m/dev13m.sh" "$T" 5596 -- bash -c 'cd "$0" && node node_modules/@playwright/test/cli.js test -c "tests-visual/$1" "${@:2}" --workers=1 --retries=0 --reporter=list --output="$0/.pw-out-pub"' "$T" "$C" "$@" "${PR[@]}" > "$o" 2>&1
echo "$N: $(grep -E '^ +[0-9]+ (passed|failed|skipped)' "$o" | tr '\n' ' ')"
