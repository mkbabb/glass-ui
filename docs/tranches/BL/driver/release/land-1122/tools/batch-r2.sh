#!/usr/bin/env bash
# batch-r2.sh <chromium|webkit> [parts]: round 2's browser reads for one engine, run inside one
# guarded call (WebKit under `guarded --exclusive webkit`) through seat.sh; logs in readings/r2.
#   press    run-press.browser.test.ts with the glide case moved to a seat before both current
#            seats: on the release worktree's head (3 runs in Chromium, 6 in WebKit), and over
#            the row as its lane cut it (row1) and 11.2.1 (v1121) in trees/t (tests-on.sh; TAGS
#            overrides the two; a round-1 log of the same name is kept as *-r1.log);
#   head     the release worktree's whole browser suite (--maxWorkers=1);
#   part4    the 11.2.1 exits gate's part 4 in this engine's two projects, through the
#            private-cache wrappers, Playwright called directly.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
W=/Users/mkbabb/Programming/.glass-release-1122
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
O=$L/readings/r2
E="$1"
PARTS="${2:-press,head,part4}"
mkdir -p "$O"
[ -d "$W/src" ] || exit 1
cd "$L/tools" || exit 1
say() { echo "$(date '+%H:%M:%S') $*"; }
has() { [[ ",$PARTS," == *,$1,* ]]; }
F=tests/components/custom/dock/run-press.browser.test.ts
if has press; then
  N=3; [ "$E" = webkit ] && N=6
  for i in $(seq 1 "$N"); do
    (cd "$W" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 "$F" > "$O/$E-head-run-press-$i.log" 2>&1) || true
    say "run-press $E head $i: $(grep -E '^ +Tests ' "$O/$E-head-run-press-$i.log" | tr -s ' ')"
  done
  for TAG in ${TAGS:-row1 v1121}; do
    R=$L/readings/tests/$E-$TAG-run-press.log
    [ -f "$R" ] && mv "$R" "${R%.log}-r1.log"
    ./tests-on.sh "$E" "$TAG" "$F"
    mv "$R" "$O/$E-$TAG-run-press.log"
  done
fi
if has head; then
  say "head browser suite $E at $(git -C "$W" rev-parse --short HEAD)"
  (cd "$W" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 > "$O/$E-head-browser.log" 2>&1) || true
  echo "  $(grep -E '^ +(Test Files|Tests) ' "$O/$E-head-browser.log" | tr -s ' ' | tr '\n' ' ')"
fi
if has part4; then
  P4=$HOME/.dev-logs/glass-1122/part4-r2
  mkdir -p "$P4/vite-cache"
  if [ -d "$W/tests-visual" ]; then
    cp "$C/rel-vite.config.ts" "$W/.rel-vite.config.ts"
    cp "$C/rel-exits.config.ts" "$W/tests-visual/.rel-exits.config.ts"
    export GLASS_REL_VITE_CACHE="$P4/vite-cache" GLASS_UI_DEMO_OWN=1
    for project in "$E-phone" "$E-desktop"; do
      port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
      export GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
      say "part 4 · $project · port $port at $(git -C "$W" rev-parse --short HEAD)"
      (cd "$W/tests-visual" && PLAYWRIGHT_JSON_OUTPUT_NAME="$P4/$project-4.json" npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "(site|fade|fold|mark|press|still) · " --reporter=list,json > "$P4/$project-4.log" 2>&1)
      echo "  rc $? · $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' "$P4/$project-4.log" | tr -s ' ' | tr '\n' ' ')"
    done
    rm -f "$W/.rel-vite.config.ts" "$W/tests-visual/.rel-exits.config.ts"
  fi
fi
say "done $E"
