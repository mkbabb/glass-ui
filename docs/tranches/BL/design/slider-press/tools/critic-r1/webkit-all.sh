#!/usr/bin/env bash
# webkit-all.sh: every Playwright WebKit run of the critic in one hold of the webkit lock.
# Run as: guarded --exclusive webkit --timeout 40 -- webkit-all.sh
#   1. the still cell, the cure's spec over b172fbfed's source, webkit-desktop (must fail)
#   2. the still cell on the cure, webkit-desktop and webkit-phone (must pass)
#   3. the critic's probe on the built base and cure
# Checkouts only as git -C <tree>, after the path check.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/critic-r1
R=$D/readings/critic-r1
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
SPEC=tests-visual/release-11-1-1-reduce.spec.ts
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
cleanup() {
  rm -f "$T/.rel-vite.config.ts" "$T/tests-visual/.rel-exits.config.ts"
  git -C "$T" checkout -q -- "$SPEC" 2>/dev/null || true
  git -C "$T" checkout -q cure
}
trap cleanup EXIT
cell() {
  local leg=$1 project=$2
  local port; port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  mkdir -p "$D/trees/cvite-cells-$leg"
  local t0; t0=$(date +%T)
  ( cd "$T/tests-visual" && env "GLASS_REL_VITE_CACHE=$D/trees/cvite-cells-$leg" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$R/x-$leg-$project.json" npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "still" ) > "$R/x-$leg-$project.log" 2>&1
  local rc=$?
  local tally; tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$R/x-$leg-$project.log" | tr -s ' ' | tr '\n' ';')
  echo "$leg $project start=$t0 end=$(date +%T) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally (one webkit lock hold)" | tee -a "$R/x-summary.txt"
}
cp "$W/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$W/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
git -C "$T" checkout -q base
git -C "$T" show "cure:$SPEC" > "$T/$SPEC"
cell base webkit-desktop
git -C "$T" checkout -q -- "$SPEC"
git -C "$T" checkout -q cure
cell cure webkit-desktop
cell cure webkit-phone
rm -f "$T/.rel-vite.config.ts" "$T/tests-visual/.rel-exits.config.ts"
"$D/tools/critic-r1/run.sh" webkit "$R/w-probe.json" base,cure ink,seam,vert,range,disabled,right,tint > "$R/w-probe.log" 2>&1
echo "probe rc=$?"
