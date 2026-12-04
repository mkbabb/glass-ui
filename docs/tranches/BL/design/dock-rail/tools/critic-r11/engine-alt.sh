#!/usr/bin/env bash
# engine-alt.sh <chromium|webkit> (the round-11 critic): the ruling's residual on the cure and on my
# alternative (trees/cr11-alt: the cure, with a page's running animation run on in the region's copy on the
# page's clock, its start time copied, rather than held at the fold; readings/critic-r11/alt-running-copy.diff).
# hold cells as engine.sh, the rim's hand-off and the site's CSS cell, to readings/critic-r11/alt-*.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
P=$L/tools/r10/painted; H=$L/tools/r11; M=$L/tools/critic-r11
R=$L/readings/critic-r11
E="$1"
for f in cr11-cure cr11-alt; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
TWO=cr11-cure,cr11-alt
LATE=6; [ "$E" = chromium ] && LATE=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
cd "$H" || exit 1
run alt-x-hold-lead RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-alt-x-hold-lead.json" rj8 $TWO
run alt-x-hold-late RJ_SITE=hold RJ_REFOLD=$LATE RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-alt-x-hold-late.json" rj8 $TWO
cd "$M" || exit 1
run alt-x-hold-busy4 RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=4 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xb.mjs "$E" "$R/$E-alt-x-hold-busy4.json" rj8 $TWO
cd "$P" || exit 1
run alt-rj8-refold2 RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-alt-rj8-refold2.json" rj8 $TWO
run alt-site-css RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-alt-site-css.json" rj8 $TWO
echo "$(date +%T) $E alt done"
