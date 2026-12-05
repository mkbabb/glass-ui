#!/usr/bin/env bash
# engine.sh (the round-17 critic) <chromium|webkit> <part>: one part of my browser reads, to readings/critic-r17/.
# Trees: cr17-base (b172fbfed, no GM-12), cr17-r16 (round 16's cure.patch, c141ea8c) and cr17-cure (this round's
# cure.patch, d9774934). Reduce Motion throughout.
#   v       probe-c17v.mjs (mine): a site's own `style` on the dock (`box-shadow`) and on a persistent seat (`filter`)
#           through Vue bindings, plain and `!important`, light and dark; a fold, then an open (the three trees);
#   write   the round-16 critic's probe-c16w.mjs: the page writes the seat's own filter in the fold's own task, its
#           first frame and its fourth (direct, tfilter; the three trees), and in the first frame with the dock opened
#           again in it (direct; cr17-r16, cr17-cure);
#   shadow  the round-16 critic's probe-c16s.mjs: a box-shadow the page writes into the open root's style, then a fold
#           (the three trees);
#   rf      the round-16 critic's probe-c16.mjs: opened again in the fold's first frame (tfilter, tall), and folded
#           again one frame after (tfilter); cr17-r16, cr17-cure;
#   c14     the round-14 critic's probe-c14.mjs (held clock, pixels): contents, tfilter, light and dark; cr17-cure.
#   alt     cr17-alt (cr17-cure with readings/critic-r17/alt.diff: the root's shadow stands down by an attribute and a
#           rule, never written into the root's style) beside cr17-cure: probe-c17v.mjs (ring, ring-dark, ring-imp,
#           seat), probe-c16s.mjs, probe-c16w.mjs (written in the first frame: direct, tfilter), and the lane's
#           tools/r14/probe-veil.mjs three frames after the fold (the shadow's step at the fade's end), 1 read.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r17
E="$1"; PART="$2"
TWO=cr17-r16,cr17-cure
THREE=cr17-base,cr17-r16,cr17-cure
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
v)
  cd "$L/tools/critic-r17" || exit 1
  run v node probe-c17v.mjs "$E" "$R/$E-v.json" $THREE ring,ring-dark,ring-imp,seat,seat-imp ;;
write)
  cd "$L/tools/critic-r16" || exit 1
  for w in 0 1 4; do run write$w WRITE_AT=$w node probe-c16w.mjs "$E" "$R/$E-write$w.json" $THREE direct,tfilter; done
  run write1-rf WRITE_AT=1 REFOLD=1 node probe-c16w.mjs "$E" "$R/$E-write1-rf.json" $TWO direct ;;
shadow)
  cd "$L/tools/critic-r16" || exit 1
  run shadow node probe-c16s.mjs "$E" "$R/$E-shadow.json" $THREE ;;
rf)
  cd "$L/tools/critic-r16" || exit 1
  run rf1 REFOLD=1 node probe-c16.mjs "$E" "$R/$E-rf1.json" $TWO tfilter,tall
  run rf1rc1 REFOLD=1 RECLOSE=1 node probe-c16.mjs "$E" "$R/$E-rf1rc1.json" $TWO tfilter ;;
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" cr17-cure contents,tfilter
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" cr17-cure contents,tfilter ;;
alt)
  cd "$L/tools/critic-r17" || exit 1
  run alt-v node probe-c17v.mjs "$E" "$R/$E-alt-v.json" cr17-cure,cr17-alt ring,ring-dark,ring-imp,seat
  cd "$L/tools/critic-r16" || exit 1
  run alt-shadow node probe-c16s.mjs "$E" "$R/$E-alt-shadow.json" cr17-cure,cr17-alt
  run alt-write1 WRITE_AT=1 node probe-c16w.mjs "$E" "$R/$E-alt-write1.json" cr17-alt direct,tfilter
  cd "$L/tools/r14" || exit 1
  run alt-veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-alt-veil-after3.json" cr17-cure,cr17-alt ;;
*) echo "no part $PART"; exit 2 ;;
esac
