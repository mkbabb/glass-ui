#!/usr/bin/env bash
# cells.sh <leg> <project>...: the reduce spec's still cell on trees/critic-r2, one Playwright
# process per project, each under the guard (WebKit under --exclusive webkit), on a private
# Vite cache and a free port.
#   base  the cure's spec file over b172fbfed's source (it must fail at the desktop forms)
#   cure  the cure as committed
#   alt   the critic's sketch (branch alt), with the cure's spec
# Checkouts only as git -C <tree>, after the path check. The two untracked wrappers are copied
# in for the run and removed after it.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
T=$D/trees/critic-r2
R=$D/readings/critic-r2
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
G=$HOME/.claude/guard/guarded
SPEC=tests-visual/release-11-1-1-reduce.spec.ts
leg=$1; shift
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
case $leg in
  base) git -C "$T" checkout -q base; git -C "$T" show "cure:$SPEC" > "$T/$SPEC" ;;
  cure) git -C "$T" checkout -q cure ;;
  alt) git -C "$T" checkout -q alt ;;
  *) echo "unknown leg $leg"; exit 2 ;;
esac
cp "$W/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$W/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
cleanup() {
  rm -f "$T/.rel-vite.config.ts" "$T/tests-visual/.rel-exits.config.ts"
  git -C "$T" checkout -q -- "$SPEC"
  git -C "$T" checkout -q cure
}
trap cleanup EXIT
mkdir -p "$D/trees/c2vite-cells-$leg"
for project in "$@"; do
  port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  log=$R/x-$leg-$project.log
  cmd=(env "GLASS_REL_VITE_CACHE=$D/trees/c2vite-cells-$leg" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$R/x-$leg-$project.json" npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "still")
  t0=$(date +%T)
  case $project in
    webkit-*) if (cd "$T/tests-visual" && "$G" --exclusive webkit --timeout 20 -- "${cmd[@]}") > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
    *) if (cd "$T/tests-visual" && "$G" --timeout 20 -- "${cmd[@]}") > "$log" 2>&1; then rc=0; else rc=$?; fi ;;
  esac
  tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$log" | tr -s ' ' | tr '\n' ';')
  echo "$leg $project start=$t0 end=$(date +%T) rc=$rc load=$(sysctl -n vm.loadavg | awk '{print $2}') $tally" | tee -a "$R/x-summary.txt"
done
