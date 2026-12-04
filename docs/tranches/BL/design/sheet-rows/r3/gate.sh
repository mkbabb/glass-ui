#!/usr/bin/env bash
# gate.sh <project> <tag> <label...>: the exits gate's sheet cells (release-11-1-1.spec.ts,
# -g "sheet · ") on trees/sr3g at each branch, in turn, through the private Vite cache (the
# cache trees/.sr3-vite-<label>), on its own demo server on a free port. One worker, no
# retries. The tree ends on rel. Logs: r3/readings/gate/<tag>-<label>-<project>.log, .json.
#   guarded --timeout 40 -- bash r3/seat.sh bash r3/gate.sh chromium-phone t1 rel mb3
#   guarded --exclusive webkit --timeout 40 -- bash r3/seat.sh bash r3/gate.sh webkit-phone t1 rel mb3
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
G="$TREES/sr3g"; PROJECT="$1"; TAG="$2"; shift 2
REC="$R3/readings/gate"; mkdir -p "$REC"
[ -f "$G/.rel-vite.config.ts" ] && [ -f "$G/tests-visual/.rel-exits.config.ts" ] || { echo "no private cache files in $G" >&2; exit 2; }
trap 't "$G" checkout -q rel' EXIT
for LABEL in "$@"; do
    [ -z "$(t "$G" status --porcelain)" ] || { echo "refused: $G is not clean" >&2; exit 9; }
    t "$G" checkout -q "$LABEL"
    LOG="$REC/$TAG-$LABEL-$PROJECT.log"
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
    export GLASS_REL_VITE_CACHE="$TREES/.sr3-vite-$LABEL"
    export PLAYWRIGHT_JSON_OUTPUT_NAME="${LOG%.log}.json"
    echo "== $(date +%T) $TAG $LABEL ($(t "$G" rev-parse --short HEAD)) $PROJECT port $port" | tee "$LOG"
    (cd "$G/tests-visual" && npx playwright test -c .rel-exits.config.ts "release-11-1-1\.spec\.ts$" --project="$PROJECT" --workers=1 --retries=0 -g "sheet · " --reporter=list,json) >> "$LOG" 2>&1 || true
    echo "$(date +%T) $TAG $LABEL $PROJECT: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')" | tee -a "$R3/readings/chain.log"
done
