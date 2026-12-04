#!/usr/bin/env bash
# engine.sh <chromium|webkit> (round 10, after the round-9 critic's tools/critic-r9/engine.sh): this
# round's browser reads for one engine, one probe (one browser) at a time, each to readings/r10/. Run
# under guarded (WebKit with --exclusive webkit). Trees: b10-base (release/11.2.0 at 49cc730ea), b10-r9
# (round 9's rows/GM-12.patch on it), b10-cure (this round's GM-12). Reduce Motion throughout; fourier's
# dock shape (pdock, fold=1); a ring at 30 % jumps to the end in the scroll that folds the dock.
#   site-css (probe-s.mjs): a CSS loop and a once-through in the persistent seats, a reopen two frames
#     in; the page's stylesheet pauses both 400 ms after the reopen (the critic's cell), and, in
#     site-css30, 30 ms after it, while the fade runs.
#   site-pause: a 600 ms Web Animation the page pauses two frames after a reopen two frames in.
#   site-fin: a 60 ms one that has ended before the reopen (6 frames in WebKit, 12 in Chromium).
#   rj8-site (probe-p.mjs): the round-8 critic's paused and 600 ms animations, a reopen two frames in.
#   rj8-refold2, 3, 7: the rim's hand-off. rj8-jump2f, rj8-jump2: a second jump before the reopen.
#   rj8-j2after3, 4: a second jump just after a reopen two frames in. rj8-busy: the busy page.
#   fold-refold, fold-kfade: the fade with no page animation.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r10
R=$L/readings/r10
E="$1"
for f in b10-base b10-r9 b10-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
ALL=b10-base,b10-r9,b10-cure; TWO=b10-r9,b10-cure
FIN=6; [ "$E" = chromium ] && FIN=12
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
run site-css30   RJ_SITE=css RJ_HOLD=30 RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css30.json" rj8 $ALL
run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
run site-fin     RJ_SITE=fin RJ_REFOLD=$FIN REPS=2 node probe-s.mjs "$E" "$R/$E-site-fin.json" rj8 $ALL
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
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade $TWO
echo "$(date +%T) $E done"
