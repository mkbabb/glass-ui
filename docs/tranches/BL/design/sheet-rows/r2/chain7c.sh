#!/usr/bin/env bash
# chain7c.sh: the Chromium steps of chain7, run while chain7's WebKit block waits for the WebKit
# lock. Each step yields to the WebKit block: it marks itself busy, and waits while the WebKit block
# is marked (r2/webkit7.sh marks itself before it runs and waits for a running Chromium step), so
# this seat runs one heavy run at a time. Tags t7 to t9 and the 7c names keep these readings apart
# from any chain7 writes after its WebKit block. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
BUSY="$R2/readings/.chromium-busy"; WK="$R2/readings/.webkit-busy"
export HOME_BRANCH=cure7
trap 'rm -f "$BUSY"' EXIT
step() { local name="$1"; shift
    while :; do touch "$BUSY"; [ -e "$WK" ] || break; rm -f "$BUSY"; sleep 10; done
    echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?
    rm -f "$BUSY"; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
echo "$(date +%T) chain7c start" >> "$LOG"
for tag in t7 t8 t9; do
    for b in cure7 base2; do
        step "c-gate-$tag-$b" "$G" --timeout 20 -- bash "$R2/gate.sh" "$b" chromium-phone "$tag"
    done
done
step c-film7c "$G" --timeout 30 -- bash "$R2/run.sh" chromium 4856 c-film7c ha,grab,hold,closeat cure7
step c-rev7c "$G" --timeout 20 -- bash "$R2/run.sh" chromium 4857 c-rev7c rev base2,cure7
step c-rl7c "$G" --timeout 30 -- bash "$R2/run-rl.sh" cure7 chromium lf,wait,kwait,x
step post7c bash "$R2/post7.sh"
echo "$(date +%T) chain7c done" >> "$LOG"
