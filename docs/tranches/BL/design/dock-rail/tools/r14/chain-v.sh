#!/usr/bin/env bash
# chain-v.sh (round 14, B3, from 15:3x): after veil-build.sh, the static veil and the fade's own cells again on the
# final cure. WebKit first, each its own short run under the machine's WebKit lock, then Chromium's the same way:
#   vcap   the capsule lane's critic-r3 `veil` cell (tools/r14/veilcap/probe.mjs; the dock alone, Reduce Motion,
#          held at the end of its row, an expand and a fold on Playwright's held clock, 16 ms a frame; a band's
#          mean luminance in the open plate's trailing end each frame) at 390 and 1440, light and dark, live and
#          static backdrop, on b14-base (the release), b14-pre (this round's row as written at 14:55) and
#          b14-cure, to readings/r14/<engine>-vcap.json;
#   final  the fold (light and dark) and daraksha's veil (60 ms before, three frames after) on b14-pre and
#          b14-cure, 2 reads each, the painted read, to readings/r14/<engine>-final-*.json.
# A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
R=$L/readings/r14
LOG=$R/chain.log
until grep -q "veil builds done" "$R/veil-build.log" 2>/dev/null; do sleep 5; done
vcap() { cd "$L/tools/r14/veilcap" && node probe.mjs "$1" "$R/$1-vcap.json" veil 390,1440 light,dark; echo "rc=$?"; }
final() {
  cd "$L/tools/r14/painted" || exit 1
  REPS=2 node probe.mjs "$1" "$R/$1-final-fold.json" fold b14-pre,b14-cure; echo "rc=$?"
  SCHEME=dark REPS=2 node probe.mjs "$1" "$R/$1-final-fold-dark.json" fold b14-pre,b14-cure; echo "rc=$?"
  cd "$L/tools/r14" || exit 1
  REPS=2 node probe-veil.mjs "$1" "$R/$1-final-veil-before.json" b14-pre,b14-cure; echo "rc=$?"
  VEIL_AFTER=3 REPS=2 node probe-veil.mjs "$1" "$R/$1-final-veil-after3.json" b14-pre,b14-cure; echo "rc=$?"
}
export -f vcap final; export L R
for E in webkit chromium; do
  X=""; [ "$E" = webkit ] && X="--exclusive webkit"
  for part in vcap final; do
    echo "$(date +%T) queue $E $part" >> "$LOG"
    $G $X --timeout 20 -- bash -c "$part $E" > "$R/$E-$part.log" 2>&1; echo "$(date +%T) $E $part rc=$?" >> "$LOG"
  done
done
echo "$(date +%T) chain-v done" >> "$LOG"
