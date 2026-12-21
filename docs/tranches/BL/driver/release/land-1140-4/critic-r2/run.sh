#!/usr/bin/env bash
# usage: run.sh <branch> <kind: unit|cells> <project> <label> [grep]
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/trees/critic-r2
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/critic-r2
test -d "$T/.git"
branch=$1 kind=$2 project=$3 label=$4 grep=${5:-r2 ·}
git -C "$T" checkout -q "$branch"
echo "== $label branch=$branch $(git -C "$T" rev-parse --short HEAD) kind=$kind project=$project start=$(date +%H:%M:%S) load=$(sysctl -n vm.loadavg)" | tee -a "$R/runs.log"
export CRITIC_VITE_CACHE="$T/.cache/vite-$branch-$kind"
rc=0
if [[ $kind == unit ]]; then
  cd "$T" && { ~/.claude/guard/guarded --light --timeout 10 -- npx vitest run --config .critic-vitest.config.ts --maxWorkers=2 tests/components/select/sheet-plate.test.ts > "$R/$label.log" 2>&1 || rc=$?; }
  echo "   rc=$rc end=$(date +%H:%M:%S) $(grep -E 'Tests +[0-9]' "$R/$label.log" | tr -s ' ')" | tee -a "$R/runs.log"
else
  port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();})')
  export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL=http://localhost:$port
  export CRITIC_OUT="$T/.cache/out-$label" CRITIC_JSON="$R/$label.json"
  case $project in webkit-*) G=(~/.claude/guard/guarded --exclusive webkit --timeout 20 --) ;; *) G=(~/.claude/guard/guarded --timeout 20 --) ;; esac
  cd "$T" && { "${G[@]}" npx playwright test -c tests-visual/.critic-exits.config.ts --project="$project" --workers=1 -g "$grep" > "$R/$label.log" 2>&1 || rc=$?; }
  echo "   rc=$rc end=$(date +%H:%M:%S) $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' "$R/$label.log" | tr -s ' ' | tr '\n' ';')" | tee -a "$R/runs.log"
fi
