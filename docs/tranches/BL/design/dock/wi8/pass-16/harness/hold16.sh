#!/usr/bin/env bash
# hold16.sh <a|b|c|d|e>: one WebKit 2287 sitting of 13 minutes or less, one lock, each run its own browser. a: the browser unit files over
# ff630cb33 and over the cure, then gaggle's bar and gregg's dock; b: the seat changes after a move of the page, and gregg's dock again; c: a's unit files and b's
# first run once more, after the test's page and the recorder changed; d (round 2): the place file
# over the cure, round 1's source and ff630cb33's, and beside16.mjs over the cure; e (round 2): the sites' forms and the other browser unit files over the cure.
# f (round 3): the place file over the cure and round 2's source, and round 3's own tests over ff630cb33; g (round 3): the seat changes with the mended
# recorder, and the other browser unit files.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; cd "$P/harness" || exit 9
if [ "${SIT16:-}" != 1 ]; then bash wait16.sh; exec ~/.claude/guard/guarded --exclusive webkit --cpu-cores 0 --timeout 13 -- env SIT16=1 bash "$0" "$@"; fi
echo "hold $1 $(date '+%F %T')"; D=tests/components/custom/dock; F=($D/dock-place.browser.test.ts $D/run-status.browser.test.ts)
if [ "$1" = a ]; then
  bash unit16.sh webkit tip place "${F[@]}"; bash unit16.sh webkit base place "${F[@]}"
  bash run16.sh webkit tip gregg --cells gregg; bash run16.sh webkit tip gag --cells gag
elif [ "$1" = c ]; then
  bash unit16.sh webkit tip place "${F[@]}"; bash unit16.sh webkit base place "${F[@]}"; bash run16.sh webkit tip seats --cells films,seats,swap
elif [ "$1" = d ]; then
  bash unit16.sh webkit tip r2-place $F; bash beside16.sh webkit tip; for b in prev base; do bash unit16.sh webkit $b r2-place $F; done
elif [ "$1" = f ]; then
  bash unit16.sh webkit tip r3-place $F; bash unit16.sh webkit prev r3-place $F; bash unit16.sh webkit base r3-place-new $F -t "its host places|eases"
elif [ "$1" = g ]; then
  bash run16.sh webkit tip r3-seats --cells films,seats,swap
  bash unit16.sh webkit tip r3-others $D/run-status.browser.test.ts $D/run-centre.browser.test.ts $D/run-press.browser.test.ts $D/dock-host.browser.test.ts
elif [ "$1" = e ]; then
  for c in gag gregg; do bash run16.sh webkit tip r2-$c --cells $c; done; bash run16.sh webkit tip r2-seats --cells films,seats,swap
  bash unit16.sh webkit tip r2-others $D/run-status.browser.test.ts $D/run-centre.browser.test.ts $D/run-press.browser.test.ts $D/dock-host.browser.test.ts
else
  bash run16.sh webkit tip seats --cells films,seats,swap; bash run16.sh webkit base seats --cells films --w 1440 --move above,stick
  bash run16.sh webkit tip gregg2 --cells gregg
fi
echo "end $1 $(date '+%F %T')"
