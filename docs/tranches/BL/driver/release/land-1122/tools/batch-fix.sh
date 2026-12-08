#!/usr/bin/env bash
# batch-fix.sh <chromium|webkit> [parts]: the fix's side of the witness cells and the reads the end
# rule needs, for one engine, inside one guarded call (WebKit under `guarded --exclusive webkit`),
# one browser at a time, run through seat.sh; into readings/batch2:
#   ends     ends.mjs on the head's src (flush, every cell) and on the branch before the end rule
#            (room: in Chromium every cell, in WebKit the light cells at a ratio of 1);
#   probes   probe.mjs theme, theme-x, focus, fade, fade-fold and fade-x on the head's src;
#   critics  the press-glide scene (critic4) and the hold scene (critic3) on the head's src;
#   tests    the head's browser tests over 11.2.1 and the room tree (dock-host), the row as its
#            lane cut it (row1) and the fix with its focus reach taken out (nofocus) (run-press);
#   head     the release worktree's whole browser suite (--maxWorkers=1);
#   part4    the 11.2.1 exits gate's part 4 in this engine's two projects, through the
#            private-cache wrappers, Playwright called directly (this call holds the guard and,
#            in WebKit, the engine's lock).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
W=/Users/mkbabb/Programming/.glass-release-1122
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
O=$L/readings/batch2
E="$1"
PARTS="${2:-ends,probes,critics,tests,head,part4}"
FIX=flush
mkdir -p "$O"
cd "$L/tools" || exit 1
say() { echo "$(date '+%H:%M:%S') $*"; }
has() { [[ ",$PARTS," == *,$1,* ]]; }
if has ends; then
  say "ends $E $FIX"
  node ends.mjs "$E" $FIX "$O/$E-ends-$FIX.json" > "$O/$E-ends-$FIX.log" 2>&1 || echo "exit $?"
  echo "  $FIX $(grep -c ' GREEN' "$O/$E-ends-$FIX.log") green $(grep -c ' RED' "$O/$E-ends-$FIX.log") red $(grep -c ' ERROR' "$O/$E-ends-$FIX.log") errors"
  ROOM_CELLS=""
  [ "$E" = webkit ] && ROOM_CELLS="scheme=light,dpr=1"
  say "ends $E room ${ROOM_CELLS:-all}"
  node ends.mjs "$E" room "$O/$E-ends-room.json" $ROOM_CELLS > "$O/$E-ends-room.log" 2>&1 || echo "exit $?"
  echo "  room $(grep -c ' GREEN' "$O/$E-ends-room.log") green $(grep -c ' RED' "$O/$E-ends-room.log") red $(grep -c ' ERROR' "$O/$E-ends-room.log") errors"
fi
if has probes; then
  for s in theme theme-x focus fade fade-fold fade-x; do
    say "probe $s $E $FIX"
    node probe.mjs "$E" "$s" $FIX "$O/$E-$s-$FIX.json" > "$O/$E-$s-$FIX.log" 2>&1 || echo "exit $?"
    echo "  $FIX $(grep -c ' GREEN' "$O/$E-$s-$FIX.log") green $(grep -c ' RED' "$O/$E-$s-$FIX.log") red; errors $(grep -c ' ERROR' "$O/$E-$s-$FIX.log")"
  done
fi
if has critics; then
  for how in click cur; do
    say "pressglide $how $E $FIX"
    TREES=$FIX PG_A=5 PG_HOW=$how PG_WAITS=150,200,250,300 SCENES=pressglide node critic4-land.mjs "$E" "$O/$E-pressglide-$how-$FIX.json" dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-pressglide-$how-$FIX.log" 2>&1 || echo "exit $?"
  done
  for ms in 120 80; do
    say "hold $ms $E $FIX"
    TREES=$FIX SCENES=hold MOUNTS=0,1 HOLD_MS=$ms node critic3-land.mjs "$E" "$O/$E-hold-$ms-$FIX.json" light-390-fine-full,light-390-fine-reduce,dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-hold-$ms-$FIX.log" 2>&1 || echo "exit $?"
  done
fi
if has tests; then
  say "tests $E"
  D=tests/components/custom/dock
  ./tests-on.sh "$E" v1121 $D/dock-host.browser.test.ts
  ./tests-on.sh "$E" room $D/dock-host.browser.test.ts
  ./tests-on.sh "$E" row1 $D/run-press.browser.test.ts
  ./tests-on.sh "$E" nofocus $D/run-press.browser.test.ts
fi
if has head; then
  say "head browser suite $E at $(git -C "$W" rev-parse --short HEAD)"
  (cd "$W" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 > "$O/$E-head-browser.log" 2>&1) || true
  echo "  $(grep -E '^ +(Test Files|Tests) ' "$O/$E-head-browser.log" | tr -s ' ' | tr '\n' ' ')"
fi
if has part4; then
  P4=$HOME/.dev-logs/glass-1122/part4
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
