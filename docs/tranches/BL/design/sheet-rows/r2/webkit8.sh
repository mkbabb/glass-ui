#!/usr/bin/env bash
# webkit8.sh <step>...: WebKit steps of the resumed round, run inside one short hold of the WebKit
# lock (r2/chain8w.sh calls it under guarded --exclusive webkit, a few steps a hold, since the lock
# is contended). Steps: gate:<label>:<tag> (the exits gate's sheet cells in webkit-phone), film
# (ha, grab, hold, closeat, rev and head at cure7, and hold, closeat and head at base2; the round-1
# critic's WebKit reads of the base,
# critic1/readings/all-webkit.json, grab-webkit.json and rest-webkit.json, stand for the base,
# whose sheet is base2's to the line), rl (the leave cells at cure7; round 1's WebKit reads of the
# base, readings/mb08/base-webkit-*, stand for the base). This seat runs one heavy run at a time:
# the block marks itself, then waits for a running Chromium step of r2/chain7c.sh to end.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure7
BUSY="$R2/readings/.chromium-busy"; WK="$R2/readings/.webkit-busy"
touch "$WK"; trap 'rm -f "$WK"' EXIT
while [ -e "$BUSY" ]; do sleep 5; done
echo "$(date +%T) wk hold: $*" >> "$LOG"
step() { local name="$1"; shift; echo "$(date +%T) start wk-$name" >> "$LOG"
    "$@" >> "$R2/readings/step-wk-$name.log" 2>&1; local s=$?; echo "$(date +%T) end wk-$name: exit $s" >> "$LOG"; }
for s in "$@"; do
    case "$s" in
        gate:*:*) l="${s#gate:}"; label="${l%%:*}"; tag="${l#*:}"
                  step "gate-$tag-$label" bash "$R2/gate.sh" "$label" webkit-phone "$tag" ;;
        film) step film7 bash "$R2/run.sh" webkit 4843 w-film7 ha,grab,hold,closeat,rev,head cure7
              # hold, closeat and head are this round's cells, so the critic's WebKit films have no base for them
              step film7b bash "$R2/run.sh" webkit 4844 w-film7b hold,closeat,head base2 ;;
        rl) step rl-cure7 bash "$R2/run-rl.sh" cure7 webkit lf,wait,kwait,x ;;
        *) echo "$(date +%T) wk: unknown step $s" >> "$LOG" ;;
    esac
done
