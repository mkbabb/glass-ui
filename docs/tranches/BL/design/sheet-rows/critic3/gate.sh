#!/usr/bin/env bash
# gate.sh <project> <tag> <label...>: the exits gate's sheet cells (release-11-1-1.spec.ts,
# -g "sheet · ") on trees/critic3 at each branch in turn, through a private Vite cache
# (trees/.c3-vite-<label>; driver/private-vite-cache's two files copied in, untracked), on
# its own demo server on a free port. One worker, no retries. The tree ends on rel.
#   guarded --timeout 40 -- bash critic3/gate.sh chromium-phone c1 rel mb08
#   guarded --exclusive webkit --timeout 40 -- bash critic3/gate.sh webkit-phone w1 mb08 rel
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
PROJECT="$1"; TAG="$2"; shift 2
REC="$C3/readings/gate"; mkdir -p "$REC"
PVC="$BL/driver/private-vite-cache"
cp "$PVC/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$PVC/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
finish() { rm -f "$T/.rel-vite.config.ts" "$T/tests-visual/.rel-exits.config.ts"; rm -rf "$T/test-results" "$T/tests-visual/test-results"; t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
for LABEL in "$@"; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; t "$T" status --short >&2; exit 9; }
    t "$T" checkout -q "$LABEL"
    LOG="$REC/$TAG-$LABEL-$PROJECT.log"
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
    export GLASS_REL_VITE_CACHE="$TREES/.c3-vite-$LABEL"
    export PLAYWRIGHT_JSON_OUTPUT_NAME="${LOG%.log}.json"
    echo "== $(date +%T) $TAG $LABEL ($(t "$T" rev-parse --short HEAD)) $PROJECT port $port" | tee "$LOG"
    (cd "$T/tests-visual" && npx playwright test -c .rel-exits.config.ts "release-11-1-1\.spec\.ts$" --project="$PROJECT" --workers=1 --retries=0 -g "sheet · " --reporter=list,json) >> "$LOG" 2>&1 || true
    echo "$(date +%T) $TAG $LABEL $PROJECT: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')" | tee -a "$C3/readings/gate.log"
done
