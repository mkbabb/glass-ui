#!/usr/bin/env bash
# engine-h.sh <chromium|webkit> (round 11): the page's own animation left alone through a change back
# (probe-xh.mjs, RJ_SITE=hold, painted read), to readings/r11/painted/: a 3000 ms animation run 800 ms
# before the jump, the dock opened again two and seven frames into the fold, and a 600 ms one begun with
# the jump, opened again two frames in; and the 3000 ms one opened again late in the fade (x-hold-late: 12
# frames in Chromium, 6 in WebKit, as site-fin). engine-h.sh <engine> late runs that cell alone. Trees as engine-p.sh. Run under guarded (WebKit with
# --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r11/painted
E="$1"
mkdir -p "$R"
for f in b11-base b11-r10 b11-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=b11-base,b11-r10,b11-cure
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
cd "$L/tools/r11" || exit 1
LATE=6; [ "$E" = chromium ] && LATE=12
if [ "${2:-all}" != late ]; then
run x-hold-lead   RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $ALL
run x-hold-lead7  RJ_SITE=hold RJ_REFOLD=7 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead7.json" rj8 $ALL
run x-hold        RJ_SITE=hold RJ_REFOLD=2 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold.json" rj8 $ALL
fi
run x-hold-late   RJ_SITE=hold RJ_REFOLD=$LATE RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-late.json" rj8 $ALL
echo "$(date +%T) $E done"
