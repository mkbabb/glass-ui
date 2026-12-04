#!/usr/bin/env bash
# engine-e.sh <chromium|webkit>: round 9's third pass, on the cure as it stands (b9-cure rebuilt after
# the hand-off took up an animation its copy drew running though it has ended since, and then after
# each frame of the fade noted the animations a region begins while its copy shows), each read to
# readings/r9/c3/. engine-c.sh's cells, then engine-d.sh's busy-page cells (round 8's row with it, as their control). Run under guarded (WebKit with --exclusive webkit). The controls (b9-base, b9-r8)
# are the first pass's, in readings/r9/. The cells are engine.sh's, with late reopens added: eight
# and nine frames into the fold in Chromium, six to eight in WebKit, after the rim's 120 ms glide
# has ended on the page's clock and before the fade's copy at the old box is gone.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9
R=$L/readings/r9/c3
E="$1"
[ -f "$L/trees/b9-cure/slim-dist-r6/index.html" ] || { echo "no build: b9-cure"; exit 3; }
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rj8-site           RJ_REFOLD=2 RJ_PAUSED=1 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 b9-cure
run rj8-site-noreopen  RJ_PAUSED=1 REPS=1 node probe-p.mjs "$E" "$R/$E-rj8-site-noreopen.json" rj8 b9-cure
run rj8-refold2        RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 b9-cure
run rj8-refold3        RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 b9-cure
if [ "$E" = webkit ]; then LATE="6 7 8"; else LATE="7 8 9"; fi
for n in $LATE; do
run rj8-refold$n       RJ_REFOLD=$n REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold$n.json" rj8 b9-cure
done
run rj8-jump2          RJ_REFOLD=4 RJ_JUMP2=30 REPS=3 node probe.mjs "$E" "$R/$E-rj8-jump2.json" rj8 b9-cure
run rj8-jump2f         RJ_REFOLD=4 RJ_JUMP2F=2 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-jump2f.json" rj8 b9-cure
run rj8-reclose        RJ_REFOLD=2 RJ_REREFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-reclose.json" rj8 b9-cure
run rj8-dark           SCHEME=dark RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-dark.json" rj8 b9-cure
run fold-refold        REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold b9-cure
run fold-kfade         REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade b9-cure
run burn50             RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=2 RJ_BURN=50 REPS=3 node probe-burn.mjs "$E" "$R/$E-burn50.json" rjump b9-cure
bash $C/engine-d.sh "$E" "$R" b9-r8,b9-cure
echo "$(date +%T) $E done"
