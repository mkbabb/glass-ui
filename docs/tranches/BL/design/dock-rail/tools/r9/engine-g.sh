#!/usr/bin/env bash
# engine-g.sh <chromium|webkit>: round 8's row and the cure side by side in one run, so both read
# under the same machine load: the site's own animations, reopens two and three frames in, the
# timer's second jump, the fold with a reopen and keyframes' shape. Each to readings/r9/c3/side/.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9
R=$L/readings/r9/c3/side
E="$1"
mkdir -p "$R"
for f in b9-r8 b9-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rj8-site     RJ_REFOLD=2 RJ_PAUSED=1 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 b9-r8,b9-cure
run rj8-refold2  RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 b9-r8,b9-cure
run rj8-refold3  RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 b9-r8,b9-cure
run rj8-jump2    RJ_REFOLD=4 RJ_JUMP2=30 REPS=3 node probe.mjs "$E" "$R/$E-rj8-jump2.json" rj8 b9-r8,b9-cure
run fold-refold  REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold b9-r8,b9-cure
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade b9-r8,b9-cure
echo "$(date +%T) $E done"
