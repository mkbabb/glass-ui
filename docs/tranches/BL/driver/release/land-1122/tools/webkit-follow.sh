#!/usr/bin/env bash
# webkit-follow.sh: the WebKit cells the fix batch lost (2026-12-08 00:12), in one guarded call
# under the engine's lock, through seat.sh: the end rule's long-form cells after a load timed out
# and wedged the browser (ends.mjs now goes on in a new browser), and the fade's Reduce Motion
# cells in a shadow root, whose first cell never opened on the hover.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
O=$L/readings/batch2
cd "$L/tools" || exit 1
say() { echo "$(date '+%H:%M:%S') $*"; }
say "ends webkit flush, the lost cells"
node ends.mjs webkit flush "$O/webkit-ends-flush-2.json" "form=long,dpr=2|form=long,scheme=dark|form=long,width=2560" > "$O/webkit-ends-flush-2.log" 2>&1 || echo "exit $?"
echo "  $(grep -c ' GREEN' "$O/webkit-ends-flush-2.log") green $(grep -c ' RED' "$O/webkit-ends-flush-2.log") red $(grep -c ' ERROR' "$O/webkit-ends-flush-2.log") errors"
say "probe fade webkit flush, Reduce Motion in a shadow root"
node probe.mjs webkit fade flush "$O/webkit-fade-flush-2.json" "motion=reduce,shadow=1" > "$O/webkit-fade-flush-2.log" 2>&1 || echo "exit $?"
echo "  $(grep -c ' GREEN' "$O/webkit-fade-flush-2.log") green $(grep -c ' RED' "$O/webkit-fade-flush-2.log") red"
say "done"
