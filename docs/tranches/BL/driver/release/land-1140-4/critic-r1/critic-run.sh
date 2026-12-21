#!/usr/bin/env bash
# usage: .critic-run.sh <branch> <project> <label> <grep>
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/critic
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/critic-r1
test -d "$T/.git"
branch=$1 project=$2 label=$3 grep=$4
git -C "$T" checkout -q "$branch"
echo "== $label branch=$branch $(git -C "$T" rev-parse --short HEAD) project=$project start=$(date +%H:%M:%S) load=$(sysctl -n vm.loadavg)" | tee -a "$R/runs.log"
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();})')
export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL=http://localhost:$port
export CRITIC_VITE_CACHE="$T/.cache/vite-$branch" CRITIC_OUT="$T/.cache/out-$label" CRITIC_JSON="$R/$label.json"
case $project in webkit-*) G=(~/.claude/guard/guarded --exclusive webkit --timeout 30 --) ;; *) G=(~/.claude/guard/guarded --timeout 30 --) ;; esac
cd "$T" && { "${G[@]}" npx playwright test -c tests-visual/.critic-exits.config.ts --project="$project" --workers=1 -g "$grep" > "$R/$label.log" 2>&1; rc=$?; } || rc=$?
echo "   rc=$rc end=$(date +%H:%M:%S) $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' "$R/$label.log" | tr -s ' ' | tr '\n' ';')" | tee -a "$R/runs.log"
