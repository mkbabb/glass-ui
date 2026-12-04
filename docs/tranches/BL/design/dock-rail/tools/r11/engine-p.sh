#!/usr/bin/env bash
# engine-p.sh <chromium|webkit> (round 11): the painted read (each frame read after its animation-frame
# callbacks, style and layout, by a ResizeObserver on a 1 px beacon), to readings/r11/painted/. The
# probes as they stand: the round-10 critic's probe-x.mjs (tools/critic-r10) and round 10's painted
# probes (tools/r10/painted). Trees: b11-base (release/11.2.0 at 908a3d985), b11-r10 (round 10's GM-12 on
# it), b11-cure (this round's). Reduce Motion; fourier's dock shape (pdock, fold=1); a ring at 30 % jumps
# to the end in the scroll that folds the dock; the dock opened again two frames in unless named.
#   x-<seek|restart|rev>-lead: the page seeks to 0, cancels and plays, or reverses its own 3000 ms
#     animation (run 800 ms before the jump) on the trailing seat two frames after the reopen;
#   x-<seek|restart|rev>: the same with a 600 ms one begun with the jump;
#   site-css, site-css30, site-pause, site-fin, rj8-site: the site's own animations, as in round 10;
#   rj8-refold2, rj8-refold3: the rim's hand-off; fold-refold, fold-kfade: the fade with no page animation.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
X=$L/tools/critic-r10; P=$L/tools/r10/painted
R=$L/readings/r11/painted
E="$1"; PART="${2:-all}"
mkdir -p "$R"
for f in b11-base b11-r10 b11-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=b11-base,b11-r10,b11-cure; TWO=b11-r10,b11-cure
FIN=6; [ "$E" = chromium ] && FIN=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
if [ "$PART" != rest ]; then
cd "$X" || exit 1
for m in seek restart rev; do
  run x-$m-lead RJ_SITE=$m RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-x.mjs "$E" "$R/$E-x-$m-lead.json" rj8 $ALL
  run x-$m      RJ_SITE=$m RJ_REFOLD=2 REPS=2 node probe-x.mjs "$E" "$R/$E-x-$m.json" rj8 $ALL
done
fi
if [ "$PART" != x ]; then
cd "$P" || exit 1
run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
run site-css30   RJ_SITE=css RJ_HOLD=30 RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css30.json" rj8 $ALL
run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
run site-fin     RJ_SITE=fin RJ_REFOLD=$FIN REPS=2 node probe-s.mjs "$E" "$R/$E-site-fin.json" rj8 $ALL
run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 $TWO
run rj8-refold2  RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
run rj8-refold3  RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 $TWO
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold $TWO
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade $TWO
fi
echo "$(date +%T) $E done"
