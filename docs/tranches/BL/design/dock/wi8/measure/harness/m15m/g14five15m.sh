#!/usr/bin/env bash
# g14five15m.sh <round>: MEASURE-15 part M, RU-446's five and five for the one test G-14 counted (release-11-1-1.spec.ts:86, a dock
# Select's outside close, chromium-phone): one round on this build's clean tree, then on v11.4.0's. Runs inside a guarded run.
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L="$H/../logs/m15m/g14five"; mkdir -p "$L"
for p in tip:.m15-m15 pub:.m15-1140; do lab=${p%%:*}; t="$W/${p#*:}"; o="$L/$lab.r$1"
  env NODE_OPTIONS="--require $H/m15/gpu15.cjs" GPU14_LOG="$L/renderer.log" GLASS_UI_DEMO_URL=http://127.0.0.1:5594 PLAYWRIGHT_JSON_OUTPUT_NAME="$o.json" bash "$H/m13m/dev13m.sh" "$t" 5594 -- bash -c 'cd "$0" && node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-1-1.config.ts release-11-1-1.spec.ts -g "a dock Select leaves in the form it opened in" --project=chromium-phone --workers=1 --retries=0 --reporter=list,json --output="$0/.pw-out"' "$t" > "$o.log" 2>&1
  echo "$lab r$1 load $(sysctl -n vm.loadavg | cut -c3-7): $(grep -E '^ +[0-9]+ (passed|failed|skipped)' "$o.log" | tr '\n' ' ')"
done
