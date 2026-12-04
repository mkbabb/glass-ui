#!/usr/bin/env bash
# engine.sh <chromium|webkit>: round 9's browser reads for one engine, one browser at a time (each
# probe launches one and closes it in finally), each to readings/r9/. Run it under guarded (WebKit
# with --exclusive webkit). Trees: b9-base (release/11.2.0 at 49cc730ea), b9-r8 (round 8's GM-12
# row on it), b9-cure (this round's GM-12 on it). The probes are the round-8 critic's.
#   rj8: a ring at 30 % jumps to the end in the scroll that folds the dock, Reduce Motion, and the
#   dock is opened again n frames in (RJ_REFOLD); a close again two frames after the reopen
#   (RJ_REREFOLD=2); a second jump back to 30 % before a reopen four frames in, from a 30 ms timer
#   (RJ_JUMP2=30) or two frames after the fold (probe-j.mjs, RJ_JUMP2F=2); dark at n = 2; and a
#   reopen seven frames in, after the rim's 120 ms glide has ended on the page's clock.
#   rj8-site (probe-p.mjs): the site's own animations in the trailing persistent seat, one paused by
#   the page at 300 of 1000 ms and one running 600 ms, through a reopen two frames in, and with none.
#   regressions on the cure: the fold with a reopen two frames in, the fold, keyframes' shape.
#   burn50 (probe-burn.mjs, round 8's): the reopen two frames into the fold with 50 ms of script in the
#   reopen's own task (a busy page), round 8's row and the cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9
R=$L/readings/r9
E="$1"
for f in b9-base b9-r8 b9-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rj8-site           RJ_REFOLD=2 RJ_PAUSED=1 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 b9-r8,b9-cure
run rj8-site-noreopen  RJ_PAUSED=1 REPS=1 node probe-p.mjs "$E" "$R/$E-rj8-site-noreopen.json" rj8 b9-cure
run rj8-refold2        RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 b9-base,b9-r8,b9-cure
run rj8-refold3        RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 b9-r8,b9-cure
run rj8-jump2          RJ_REFOLD=4 RJ_JUMP2=30 REPS=3 node probe.mjs "$E" "$R/$E-rj8-jump2.json" rj8 b9-r8,b9-cure
run rj8-jump2f         RJ_REFOLD=4 RJ_JUMP2F=2 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-jump2f.json" rj8 b9-r8,b9-cure
run rj8-refold7        RJ_REFOLD=7 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold7.json" rj8 b9-r8,b9-cure
run rj8-reclose        RJ_REFOLD=2 RJ_REREFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-reclose.json" rj8 b9-cure
run rj8-dark           SCHEME=dark RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-dark.json" rj8 b9-cure
run fold-refold        REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold b9-cure
run fold-kfade         REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade b9-cure
run burn50           RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=2 RJ_BURN=50 REPS=3 node probe-burn.mjs "$E" "$R/$E-burn50.json" rjump b9-r8,b9-cure
echo "$(date +%T) $E done"
