#!/usr/bin/env bash
# engine-p.sh <chromium|webkit> (round 10): the rim's cells again with the painted read
# (tools/r10/painted/, each frame read after its animation-frame callbacks, style and layout), to
# readings/r10/painted/. The animation-frame read (engine.sh) runs before the fade's own callback in
# each frame, so it sees an animation the fade sets each frame at the page's time, not the fade's.
# Run under guarded (WebKit with --exclusive webkit). Trees as engine.sh.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r10/painted
R=$L/readings/r10/painted
E="$1"
mkdir -p "$R"
for f in b10-base b10-r9 b10-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
ALL=b10-base,b10-r9,b10-cure; TWO=b10-r9,b10-cure
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 $TWO
run rj8-refold2  RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
run rj8-refold3  RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 $TWO
run rj8-refold7  RJ_REFOLD=7 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold7.json" rj8 $TWO
run rj8-jump2f   RJ_REFOLD=4 RJ_JUMP2F=2 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-jump2f.json" rj8 $TWO
run rj8-jump2    RJ_REFOLD=4 RJ_JUMP2=30 REPS=3 node probe.mjs "$E" "$R/$E-rj8-jump2.json" rj8 $TWO
run rj8-j2after3 RJ_REFOLD=2 RJ_JUMP2F=3 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-j2after3.json" rj8 $TWO
run rj8-j2after4 RJ_REFOLD=2 RJ_JUMP2F=4 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-j2after4.json" rj8 $TWO
run rj8-busy     RJ_REFOLD=4 RJ_JUMP2F=1 RJ_BUSY=40 REPS=3 node probe-jb.mjs "$E" "$R/$E-rj8-busy.json" rj8 $TWO
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold $TWO
echo "$(date +%T) $E done"
