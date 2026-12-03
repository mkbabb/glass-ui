#!/usr/bin/env bash
# gate.sh "<label:tag> ..." <project>: the exits gate's sheet cells
# (tests-visual/release-11-1-1.spec.ts -g "sheet · ") on trees/critic1 at each branch, in the
# order given, through a private Vite cache per branch (driver/private-vite-cache's two files,
# untracked in the tree). One worker, no retries. Logs: critic1/readings/gate-<tag>-<label>-<project>.log
# The tree ends on base.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1/lib.sh"
PROJECT="$2"
PV="$BL/driver/private-vite-cache"
cp "$PV/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cp "$PV/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
trap 't "$T" checkout -q base' EXIT
for pair in $1; do
    LABEL="${pair%%:*}"; TAG="${pair#*:}"
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$LABEL"
    LOG="$C1/readings/gate-$TAG-$LABEL-$PROJECT.log"
    port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
    export GLASS_REL_VITE_CACHE="$TREES/critic1-vite-$LABEL"
    echo "== $(date +%T) $TAG $LABEL ($(t "$T" rev-parse --short HEAD)) $PROJECT port $port" | tee "$LOG"
    STATUS=0
    (cd "$T/tests-visual" && npx playwright test -c .rel-exits.config.ts --project="$PROJECT" --workers=1 --retries=0 -g "sheet · ") >> "$LOG" 2>&1 || STATUS=$?
    echo "$(date +%T) $TAG $LABEL $PROJECT exit $STATUS: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')"
done
