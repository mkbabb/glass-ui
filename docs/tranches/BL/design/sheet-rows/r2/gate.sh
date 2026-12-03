#!/usr/bin/env bash
# r2/gate.sh (round 2, from r2/gate.sh) <label> <project> <tag> [grep]: the exits gate's sheet cells
# (tests-visual/release-11-1-1.spec.ts, -g "sheet · ") on trees/sr at branch <label>, through
# the private Vite cache (driver/private-vite-cache: the two files are in the tree, untracked,
# and the cache is trees/.vite-cache-<label>), on its own demo server on a free port. The tree
# ends on HOME_BRANCH. Log: r2/readings/gate/<tag>-<label>-<project>.log, and .json (every tap kept).
#   guarded --timeout 40 -- tools/seat.sh r2/gate.sh base chromium-phone t1
#   guarded --exclusive webkit --timeout 40 -- tools/seat.sh r2/gate.sh base webkit-phone t1
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; LABEL="$1"; PROJECT="$2"; TAG="$3"; GREP="${4:-sheet · }"
REC="$SR/r2/readings/gate"; mkdir -p "$REC"
LOG="$REC/$TAG-$LABEL-$PROJECT.log"
[ -f "$P/.rel-vite.config.ts" ] && [ -f "$P/tests-visual/.rel-exits.config.ts" ] || { echo "no private cache files in $P" >&2; exit 2; }
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
trap 't "$P" checkout -q "${HOME_BRANCH:-cure4}"' EXIT
t "$P" checkout -q "$LABEL"
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
export GLASS_REL_VITE_CACHE="$TREES/.vite-cache-$LABEL"
echo "== $(date +%T) $TAG $LABEL ($(t "$P" rev-parse --short HEAD)) $PROJECT -g \"$GREP\" port $port" | tee "$LOG"
STATUS=0
export PLAYWRIGHT_JSON_OUTPUT_NAME="${LOG%.log}.json"
(cd "$P/tests-visual" && npx playwright test -c .rel-exits.config.ts --project="$PROJECT" --workers=1 -g "$GREP" --reporter=list,json) >> "$LOG" 2>&1 || STATUS=$?
echo "$(date +%T) $TAG $LABEL $PROJECT: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')"
exit $STATUS
