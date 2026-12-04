#!/usr/bin/env bash
# cells.sh <leg> <project>...: the reduce spec's still cell on trees/r2, one project at a time,
# each on its own Vite cache and a free port, run under the guard by the caller (a WebKit
# project under --exclusive webkit).
#   base  the cure's spec file on the base tree (b172fbfed's src): it must fail at the
#         desktop forms
#   cure  the cure tree as committed
# The two untracked wrappers (driver/private-vite-cache) are copied in for the run and
# removed after it. Checkouts only as git -C <tree>, after the path check.
# Writes readings/r2/x-<leg>-<project>.{log,json} and a line in readings/r2/x-summary.txt.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/r2
R=$D/readings/r2
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
SPEC=tests-visual/release-11-1-1-reduce.spec.ts
leg=$1; shift
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
cleanup() {
  rm -f "${T:?}/.rel-vite.config.ts" "${T:?}/tests-visual/.rel-exits.config.ts"
  git -C "$T" checkout -q -- "$SPEC" 2>/dev/null || true
  git -C "$T" checkout -q cure
}
trap cleanup EXIT
case $leg in
  base) git -C "$T" checkout -q base; git -C "$T" show "cure:$SPEC" > "$T/$SPEC" ;;
  cure) git -C "$T" checkout -q cure ;;
  *) echo "unknown leg $leg"; exit 2 ;;
esac
cp "$W/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$W/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
mkdir -p "$D/trees/r2vite-cells-$leg"
for project in "$@"; do
  port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  log=$R/x-$leg-$project.log
  t0=$(date +%T)
  ( cd "$T/tests-visual" && env "GLASS_REL_VITE_CACHE=$D/trees/r2vite-cells-$leg" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$R/x-$leg-$project.json" npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "still" ) > "$log" 2>&1
  rc=$?
  tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$log" | tr -s ' ' | tr '\n' ';')
  echo "$leg $project start=$t0 end=$(date +%T) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally" | tee -a "$R/x-summary.txt"
done
