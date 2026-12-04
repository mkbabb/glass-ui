#!/usr/bin/env bash
# engine-f.sh <chromium|webkit> (round 11): the frame read (each frame read in an animation-frame callback
# registered before the change), to readings/r11/. Round 10's probes as they stand (tools/r10). Trees and
# cells as engine-p.sh, but for probe-x, which has the painted read only. Run under guarded (WebKit with
# --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r10
R=$L/readings/r11
E="$1"
for f in b11-base b11-r10 b11-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=b11-base,b11-r10,b11-cure; TWO=b11-r10,b11-cure
FIN=6; [ "$E" = chromium ] && FIN=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
cd "$C" || exit 1
run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
run site-fin     RJ_SITE=fin RJ_REFOLD=$FIN REPS=2 node probe-s.mjs "$E" "$R/$E-site-fin.json" rj8 $ALL
run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 $TWO
run rj8-refold2  RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
run rj8-refold3  RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 $TWO
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold $TWO
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade $TWO
echo "$(date +%T) $E done"
