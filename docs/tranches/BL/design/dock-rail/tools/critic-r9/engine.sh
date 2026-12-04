#!/usr/bin/env bash
# engine.sh <chromium|webkit>: the round-9 critic's browser reads for one engine, one browser at a time
# (each probe launches one and closes it in finally), each to readings/critic-r9/. Run under guarded
# (WebKit with --exclusive webkit). Trees: cr9-base (49cc730ea), cr9-r8 (round 8's rows/GM-12.patch on
# it), cr9-cure (cure.patch on it). Reduce Motion throughout; fourier's dock shape (pdock, fold=1).
#   site-css / site-fin / site-pause (probe-s.mjs): a site's own animations in the persistent seats
#     through a fold and a reopen n frames in (see probe-s.mjs).
#   rj8-site: the round-8 critic's paused and 600 ms animations, a reopen two frames in.
#   rj8-refold2, -refold7: the rim's hand-off.
#   rj8-j2after3, -j2after4 (probe-j.mjs): the second jump, back to 30 %, one and two frames after a
#     reopen two frames in, while the fade runs.
#   rj8-jump2f: the second jump two frames after the fold, a reopen four frames in.
#   rj8-busy: the builder's busy page, a second jump one frame after the fold, a reopen four in.
#   fold-refold, fold, kfade: the fade as round 8 left it.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r9
R=$L/readings/critic-r9
E="$1"
for f in cr9-base cr9-r8 cr9-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 cr9-base,cr9-r8,cr9-cure
run site-fin     RJ_SITE=fin RJ_REFOLD=6 REPS=2 node probe-s.mjs "$E" "$R/$E-site-fin.json" rj8 cr9-base,cr9-r8,cr9-cure
run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 cr9-base,cr9-r8,cr9-cure
run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 cr9-r8,cr9-cure
run rj8-refold2  RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 cr9-cure
run rj8-refold7  RJ_REFOLD=7 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold7.json" rj8 cr9-r8,cr9-cure
run rj8-j2after3 RJ_REFOLD=2 RJ_JUMP2F=3 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-j2after3.json" rj8 cr9-r8,cr9-cure
run rj8-j2after4 RJ_REFOLD=2 RJ_JUMP2F=4 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-j2after4.json" rj8 cr9-r8,cr9-cure
run rj8-jump2f   RJ_REFOLD=4 RJ_JUMP2F=2 REPS=2 node probe-j.mjs "$E" "$R/$E-rj8-jump2f.json" rj8 cr9-cure
run rj8-busy     RJ_REFOLD=4 RJ_JUMP2F=1 RJ_BUSY=40 REPS=2 node probe-jb.mjs "$E" "$R/$E-rj8-busy.json" rj8 cr9-r8,cr9-cure
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold cr9-cure
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade cr9-cure
echo "$(date +%T) $E done"
