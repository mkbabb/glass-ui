#!/usr/bin/env bash
# batch.sh <chromium|webkit> [parts]: the landing's witness batch for one engine, inside ONE guarded
# call (WebKit under `guarded --exclusive webkit`), one browser at a time, into readings/batch1:
#   probes   probe.mjs theme, theme-x, focus, fade, fade-fold on 11.2.1 (v1121) and the fix
#            (FIX: wip1, or wip2, the head's src); fade-x on the fix;
#   critics  the centring lane's press-glide scene (critic4, a press while the run glides, the
#            glide begun by a click and by aria-current) and its hold scene (critic3, a press
#            held 80 and 120 ms on a cut seat, on the page and in a shadow root) on 11.2.1, the
#            row (row1, the lane's commit) and the fix;
#   tests    the head's browser tests over 11.2.1, the row, the fix and the fix with its focus
#            reach taken out (nofocus);
#   head     the release worktree's whole browser suite (`test:browser`, --maxWorkers=1).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
O=$L/readings/batch1
E="$1"
PARTS="${2:-probes,critics,tests,head}"
# The fix's tag in trees/t: wip1 (the Chromium batch), wip2 (the release head's src).
FIX="${FIX:-wip1}"
mkdir -p "$O"
cd "$L/tools" || exit 1
say() { echo "$(date '+%H:%M:%S') $*"; }
if [[ ",$PARTS," == *,probes,* ]]; then
  for s in theme theme-x focus fade fade-fold; do
    say "probe $s $E"
    node probe.mjs "$E" "$s" v1121,$FIX "$O/$E-$s.json" > "$O/$E-$s.log" 2>&1 || echo "exit $?"
    echo "  v1121 $(grep -c ' v1121 .* GREEN' "$O/$E-$s.log") green $(grep -c ' v1121 .* RED' "$O/$E-$s.log") red; $FIX $(grep -c " $FIX .* GREEN" "$O/$E-$s.log") green $(grep -c " $FIX .* RED" "$O/$E-$s.log") red; errors $(grep -c ' ERROR' "$O/$E-$s.log")"
  done
  say "probe fade-x $E"
  node probe.mjs "$E" fade-x $FIX "$O/$E-fade-x.json" > "$O/$E-fade-x.log" 2>&1 || echo "exit $?"
  echo "  $FIX $(grep -c GREEN "$O/$E-fade-x.log") green $(grep -c RED "$O/$E-fade-x.log") red"
fi
if [[ ",$PARTS," == *,critics,* ]]; then
  for how in click cur; do
    say "pressglide $how $E"
    TREES=v1121,row1,$FIX PG_A=5 PG_HOW=$how PG_WAITS=150,200,250,300 SCENES=pressglide node critic4-land.mjs "$E" "$O/$E-pressglide-$how.json" dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-pressglide-$how.log" 2>&1 || echo "exit $?"
  done
  for ms in 120 80; do
    say "hold $ms $E"
    TREES=v1121,row1,$FIX SCENES=hold MOUNTS=0,1 HOLD_MS=$ms node critic3-land.mjs "$E" "$O/$E-hold-$ms.json" light-390-fine-full,light-390-fine-reduce,dark-1440-fine-full,dark-1440-fine-reduce > "$O/$E-hold-$ms.log" 2>&1 || echo "exit $?"
  done
fi
if [[ ",$PARTS," == *,tests,* ]]; then
  say "tests $E"
  D=tests/components/custom/dock
  ./tests-on.sh "$E" v1121 $D/dock-host.browser.test.ts
  ./tests-on.sh "$E" row1 $D/run-press.browser.test.ts
  ./tests-on.sh "$E" nofocus $D/run-press.browser.test.ts
  ./tests-on.sh "$E" $FIX $D/run-press.browser.test.ts $D/run-centre.browser.test.ts tests/composables/motion/exit-clock.browser.test.ts $D/dock-host.browser.test.ts
fi
if [[ ",$PARTS," == *,head,* ]]; then
  say "head browser suite $E"
  (cd /Users/mkbabb/Programming/.glass-release-1122 && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 > "$O/$E-head-browser.log" 2>&1) || true
  echo "  $(grep -E '^ +(Test Files|Tests) ' "$O/$E-head-browser.log" | tr -s ' ' | tr '\n' ' ')"
fi
say "done $E"
