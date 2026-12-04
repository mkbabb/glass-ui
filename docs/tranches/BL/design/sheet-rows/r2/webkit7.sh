#!/usr/bin/env bash
# webkit7.sh: every WebKit step of the resumed round in one hold of the WebKit lock (run by
# chain7.sh under guarded --exclusive webkit), kept short because the lock is contended: the
# exits gate's sheet cells in webkit-phone, the cure and the base in turns; then the films (ha,
# grab, hold, closeat, rev) and the head cells at cure7 only (the round-1 critic's WebKit reads of
# the base, critic1/readings/all-webkit.json, grab-webkit.json and rest-webkit.json, stand for the
# base: base2's sheet is the first base's to the line); then the leave cells at cure7 (round 1's
# WebKit reads of the base, readings/mb08/base-webkit-*, stand for the base). A step that fails is
# logged and the next runs. Log lines: r2/readings/chain.log (wk-).
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure7
# One heavy run at a time for this seat: while the WebKit lock was awaited, the Chromium steps ran
# beside it (r2/chain7c.sh); this block marks itself, then waits for a running Chromium step.
BUSY="$R2/readings/.chromium-busy"; WK="$R2/readings/.webkit-busy"
touch "$WK"; trap 'rm -f "$WK"' EXIT
while [ -e "$BUSY" ]; do sleep 5; done
echo "$(date +%T) wk block holds the lock" >> "$LOG"
step() { local name="$1"; shift; echo "$(date +%T) start wk-$name" >> "$LOG"
    "$@" >> "$R2/readings/step-wk-$name.log" 2>&1; local s=$?; echo "$(date +%T) end wk-$name: exit $s" >> "$LOG"; }
for pair in cure7:t1 base2:t1 cure7:t2 base2:t2 cure7:t3; do
    step "gate-${pair#*:}-${pair%%:*}" bash "$R2/gate.sh" "${pair%%:*}" webkit-phone "${pair#*:}"
done
step film7 bash "$R2/run.sh" webkit 4843 w-film7 ha,grab,hold,closeat,rev,head cure7
step rl-cure7 bash "$R2/run-rl.sh" cure7 webkit lf,wait,kwait,x
