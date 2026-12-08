#!/usr/bin/env bash
# runs.sh <engine> <a|b> [cure-tag]: one batch of the round-2 witness, run inside ONE guarded call
# (WebKit under `guarded --exclusive webkit`). Batch a: probe2.mjs (the critique's cells), then
# the repo's browser test on the cure and on the base's run.css. Batch b: probe.mjs (the round-1
# matrix: open, mount, move, key, swipe, touch, wheelglide, reopen, fit, vert, rtl). One
# browser at a time; base2 against the cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/c1
ENGINE="$1"; BATCH="$2"; CURE="${3:-r2-4}"
[ -d "$T/.git" ] || exit 1
mkdir -p "$L/readings/r2"
cd "$L" || exit 1
if [ "$BATCH" = a ]; then
  CTX=light-390-fine-full,dark-390-coarse-full,light-360-fine-reduce,dark-375-coarse-full,dark-1440-fine-full,light-1440-fine-reduce
  [ "$ENGINE" = webkit ] && CTX=light-390-fine-full,dark-390-coarse-full,light-360-fine-reduce,dark-375-fine-full,dark-1440-fine-full,light-1440-fine-reduce
  TREES="base2,$CURE" node tools/r2/probe2.mjs "$ENGINE" "readings/r2/$ENGINE-probe2.json" "$CTX" > "readings/r2/$ENGINE-probe2.log" 2>&1 || echo "probe2 exit $?"
  # The toolbar's shape on the row before its last step (r2-3), where it opened in the middle.
  SCENES=wrap TREES=r2-3 node tools/r2/probe2.mjs "$ENGINE" "readings/r2/$ENGINE-wrap-r2-3.json" "${CTX%%,dark-1440*}" > "readings/r2/$ENGINE-wrap-r2-3.log" 2>&1 || echo "wrap exit $?"
  bash "$L/tools/browser.sh" "$ENGINE" "$L/readings/r2/browser-$ENGINE-cure.log"
  bash "$L/tools/browser.sh" "$ENGINE" "$L/readings/r2/browser-$ENGINE-base.log" --red
else
  CTX=light-1440-fine-full,dark-390-coarse-full,light-390-coarse-reduce,dark-1440-fine-reduce
  TREES="base2,$CURE" node tools/probe.mjs "$ENGINE" "readings/r2/$ENGINE-probe.json" "$CTX" > "readings/r2/$ENGINE-probe.log" 2>&1 || echo "probe exit $?"
fi
