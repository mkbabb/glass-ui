#!/usr/bin/env bash
# engine.sh <chromium|webkit> (the round-10 critic): one engine's reads, one probe (one browser) at a
# time, each to readings/critic-r10/. Run under guarded (WebKit under --exclusive webkit). Trees:
# cr10-base (release/11.2.0 at 908a3d985), cr10-r9 (round 9's GM-12 on it), cr10-cure (round 10's).
# Reduce Motion throughout; fourier's dock shape (pdock, fold=1), a ring at 30 % that jumps to the end
# in the scroll that folds the dock, the dock opened again two frames in, unless named.
#   x-rev, x-seek, x-restart (probe-x.mjs, painted): the page reverses, seeks to 0, or cancels and plays
#     its own 600 ms animation on the trailing seat two frames after the reopen, while the fade runs.
#   site-css, site-css30, site-pause, site-fin (the builder's painted probe-s.mjs): its cells, again.
#   rj8-site (painted probe-p.mjs), rj8-refold2, rj8-refold3 (painted probe.mjs), rj8-j2after3
#     (painted probe-j.mjs): the builder's rim hand-off cells, again.
#   fold-refold, fold-kfade, fold-dark (tools/r10/probe.mjs), chev: the fade with no page animation,
#     in light and dark, and the dock Select's chevron in an unmarked and a marked run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r10; P=$L/tools/r10/painted; B=$L/tools/r10
R=$L/readings/critic-r10
E="$1"
for f in cr10-base cr10-r9 cr10-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=cr10-base,cr10-r9,cr10-cure; TWO=cr10-r9,cr10-cure
FIN=6; [ "$E" = chromium ] && FIN=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
cd "$C" || exit 1
run x-rev      RJ_SITE=rev RJ_REFOLD=2 REPS=2 node probe-x.mjs "$E" "$R/$E-x-rev.json" rj8 $ALL
run x-seek     RJ_SITE=seek RJ_REFOLD=2 REPS=2 node probe-x.mjs "$E" "$R/$E-x-seek.json" rj8 $ALL
run x-restart  RJ_SITE=restart RJ_REFOLD=2 REPS=2 node probe-x.mjs "$E" "$R/$E-x-restart.json" rj8 $ALL
cd "$P" || exit 1
run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
run site-css30   RJ_SITE=css RJ_HOLD=30 RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css30.json" rj8 $ALL
run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
run site-fin     RJ_SITE=fin RJ_REFOLD=$FIN REPS=2 node probe-s.mjs "$E" "$R/$E-site-fin.json" rj8 $ALL
run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 $TWO
run rj8-refold2  RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
run rj8-refold3  RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 $TWO
run rj8-j2after3 RJ_REFOLD=2 RJ_JUMP2F=3 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-j2after3.json" rj8 $TWO
cd "$B" || exit 1
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold $TWO
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade $ALL
run fold-dark    SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold,kfade $TWO
run chev         node probe.mjs "$E" "$R/$E-chev.json" chev $ALL
echo "$(date +%T) $E done"
