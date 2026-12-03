#!/usr/bin/env bash
# webkit-seat.sh: the seat's WebKit cells (engine.sh's last three), then the fold on scroll
# read three more times on the cure (the round-3 critic's one frame with the seats at full
# strength in both places). Run it under guarded --exclusive webkit.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
cd "$HERE" || exit 1
node probe.mjs webkit "$R/webkit.json" rim,dock r4-base,r5-cure; echo "webkit seat exit $?"
ONLY=quick node probe.mjs webkit "$R/webkit-quick.json" dock r5-cure; echo "webkit quick exit $?"
node probe.mjs webkit "$R/webkit-o29.json" rim o29-base,r5-o29; echo "webkit o29 exit $?"
for i in 1 2 3; do ONLY=pfold node probe.mjs webkit "$R/webkit-pfold-$i.json" dock r5-cure; echo "webkit pfold $i exit $?"; done
