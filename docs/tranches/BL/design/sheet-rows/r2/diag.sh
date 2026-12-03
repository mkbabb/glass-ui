#!/usr/bin/env bash
# r2/diag.sh <label> <project> <tag>: the exits gate's rise cell alone (-g "rises into place")
# on trees/sr at branch <label>, as r2/gate.sh runs it (a private Vite cache, its own demo
# server), with Playwright's json reporter beside the list one, so every tap the cell took is
# kept whether it passes or not. Log: r2/readings/gate/diag-<tag>-<label>-<project>.log and
# .json. The tree ends on HOME_BRANCH (cure2).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; LABEL="$1"; PROJECT="$2"; TAG="$3"
REC="$SR/r2/readings/gate"; mkdir -p "$REC"
LOG="$REC/diag-$TAG-$LABEL-$PROJECT.log"
[ -f "$P/.rel-vite.config.ts" ] && [ -f "$P/tests-visual/.rel-exits.config.ts" ] || { echo "no private cache files in $P" >&2; exit 2; }
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
trap 't "$P" checkout -q "${HOME_BRANCH:-cure2}"' EXIT
t "$P" checkout -q "$LABEL"
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
export GLASS_REL_VITE_CACHE="$TREES/.vite-cache-$LABEL"
export PLAYWRIGHT_JSON_OUTPUT_NAME="$REC/diag-$TAG-$LABEL-$PROJECT.json"
echo "== $(date +%T) $TAG $LABEL ($(t "$P" rev-parse --short HEAD)) $PROJECT rise cell, port $port" | tee "$LOG"
STATUS=0
(cd "$P/tests-visual" && npx playwright test -c .rel-exits.config.ts --project="$PROJECT" --workers=1 -g "rises into place" --reporter=list,json) >> "$LOG" 2>&1 || STATUS=$?
echo "$(date +%T) $TAG $LABEL $PROJECT: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')"
exit $STATUS
