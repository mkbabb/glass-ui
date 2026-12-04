#!/usr/bin/env bash
# engine-d.sh <chromium|webkit> <outdir> <trees>: the busy-page cells (probe-jb.mjs), a page drawing
# fewer than 30 frames a second from the fold (40 ms of script in every frame for 600 ms). With a
# second jump, back to 30 %, one frame after the fold, and the dock opened again four and five frames
# in: by then both of the rim's glides have ended on the page's clock while the fade's copy at the old
# box still shows. And the same with one jump, as a control. Run under guarded (WebKit with
# --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9
E="$1"; R="$2"; TREES="$3"
mkdir -p "$R"
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rj8-busy-jump2f-4  RJ_REFOLD=4 RJ_JUMP2F=1 RJ_BUSY=40 REPS=3 node probe-jb.mjs "$E" "$R/$E-rj8-busy-jump2f-4.json" rj8 "$TREES"
run rj8-busy-jump2f-5  RJ_REFOLD=5 RJ_JUMP2F=1 RJ_BUSY=40 REPS=3 node probe-jb.mjs "$E" "$R/$E-rj8-busy-jump2f-5.json" rj8 "$TREES"
run rj8-busy-4         RJ_REFOLD=4 RJ_BUSY=40 REPS=2 node probe-jb.mjs "$E" "$R/$E-rj8-busy-4.json" rj8 "$TREES"
echo "$(date +%T) $E done"
