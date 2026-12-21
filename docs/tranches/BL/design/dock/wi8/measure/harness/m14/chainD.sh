#!/usr/bin/env bash
# chainD.sh: MEASURE-14 part H.4 and H.3, RU-389, RU-393 and RU-395's causes and cells, one guarded run at a time:
# CAPSULE-RADIUS's painting declaration (m14/capwhy14.mjs on wdist-s13, both engines); the toggle's face on its own
# ramp (m9/ink9.mjs over nav, chrome and rail on four grounds, five lightness steps, Chromium with the flags; WebKit at
# today's step, printed); the site's theme button (m14/themebtn14.mjs, both engines); 2311's e+d chain with RU-395's three
# places out (m14/mix14.sh). VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
for E in chromium webkit; do r capwhy $E $T - 0 -- node m14/capwhy14.mjs $E $T/wdist-s13 $L/capwhy.$E.json > $L/capwhy.$E.txt 2>&1; done
for k in 0 1 2 3 4; do r tog$k chromium $T dist-s13 5645 -- node m9/ink9.mjs 5645 m14-tog$k --engine chromium --pages nav,chrome,rail --grounds field,flat,grid,daraksha --css m14/toggle/step$k.css --label tog$k > $L/tog$k.chromium.txt 2>&1; done
r tog0 webkit $T dist-s13 5645 -- node m9/ink9.mjs 5645 m14-tog0 --engine webkit --pages nav,chrome,rail --grounds field,flat --css m14/toggle/step0.css --label tog0 > $L/tog0.webkit.txt 2>&1
for E in chromium webkit; do r themebtn $E $T dist-s13 5645 -- node m14/themebtn14.mjs 5645 $L/themebtn.$E.json --engine $E > $L/themebtn.$E.txt 2>&1; done
r mix-ru395 wk2311 $T - 0 -- bash m14/mix14.sh ru395-out > $L/mix-ru395.txt 2>&1
echo done > $L/chainD.done
