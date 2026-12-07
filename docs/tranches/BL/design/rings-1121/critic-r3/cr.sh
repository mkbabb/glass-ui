#!/usr/bin/env bash
# cr.sh: the round 3 critic's Chromium reads, one guarded run at a time. Before each run it waits while
# this seat's WebKit hold (wk.sh) is reading, so the seat never has two browser runs at once.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
C=$L/critic-r3
cd "$C" || exit 1
R=$C/readings
G=~/.claude/guard/guarded
idle() { while grep -q '^[0-9:]* c3' $R/wk.log 2>/dev/null && ! grep -q 'done$' $R/wk.log; do sleep 10; done; }
run() { idle; echo "$(date +%T) $*"; $G --timeout 15 -- "$@" 2>&1 | grep -v ARMED | tail -2; }
run node c3probe.mjs chromium $R/c3-chromium.json light,dark 0
R3_PAIR=1 run node seat-r3-probe.mjs chromium $R/seat-r3-chromium-reduced-pair.json light,dark 1 ha
run node seat-r2-probe.mjs chromium $R/seat-r2-chromium.json light,dark 0 0
run node seat-r2-probe.mjs chromium $R/seat-r2-chromium-reduced.json light,dark 1 0
run node seat-r2-probe.mjs chromium $R/seat-r2-chromium-forced.json light,dark 0 1
echo "$(date +%T) done"
# Added after the first c3 read: the on toggle's hover and held cells read the ground before the words'
# colour had finished its tween, so c3 is read again with the corrected cell.
run node c3probe.mjs chromium $R/c3-chromium-2.json light,dark 0
echo "$(date +%T) done2"
