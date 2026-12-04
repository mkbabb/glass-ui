#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (the round-11 critic): the painted read of round 11's claims on my trees,
# to readings/critic-r11/. Trees: cr11-base (release/11.2.0 at 908a3d985), cr11-r10 (round 10's GM-12 on it),
# cr11-cure (round 11's). Reduce Motion; fourier's dock shape (pdock, fold=1); a ring at 30 % jumps to the
# end in the scroll that folds the dock; the dock opened again two frames in unless named. The probes as
# they stand: the round-10 critic's probe-x.mjs, the builder's probe-xh.mjs, round 10's painted probes, and
# my probe-xb.mjs (probe-xh with RJ_BUSY). Parts:
#   x      x-seek-lead, x-restart-lead, x-rev-lead (probe-x.mjs);
#   hold   x-hold-lead, x-hold-late (probe-xh.mjs), x-hold-busy (probe-xb.mjs, RJ_BUSY=40) and
#          x-hold-busy4 (the reopen four frames in);
#   rest   rj8-refold2 (the rim's hand-off), site-css, site-pause, fold-dark (the fold in dark).
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
X=$L/tools/critic-r10; P=$L/tools/r10/painted; H=$L/tools/r11; M=$L/tools/critic-r11
R=$L/readings/critic-r11
E="$1"; PART="$2"
for f in cr11-base cr11-r10 cr11-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=cr11-base,cr11-r10,cr11-cure; TWO=cr11-r10,cr11-cure
LATE=6; [ "$E" = chromium ] && LATE=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
x)
  cd "$X" || exit 1
  for m in seek restart rev; do
    run x-$m-lead RJ_SITE=$m RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-x.mjs "$E" "$R/$E-x-$m-lead.json" rj8 $ALL
  done ;;
hold)
  cd "$H" || exit 1
  run x-hold-lead RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $ALL
  run x-hold-late RJ_SITE=hold RJ_REFOLD=$LATE RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-late.json" rj8 $ALL
  cd "$M" || exit 1
  run x-hold-busy RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xb.mjs "$E" "$R/$E-x-hold-busy.json" rj8 $TWO
  run x-hold-busy4 RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=4 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xb.mjs "$E" "$R/$E-x-hold-busy4.json" rj8 $TWO ;;
rest)
  cd "$P" || exit 1
  run rj8-refold2 RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
  run site-css    RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
  run site-pause  RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
  run fold-dark   SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO ;;
esac
echo "$(date +%T) $E $PART done"
