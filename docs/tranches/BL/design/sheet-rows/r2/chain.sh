#!/usr/bin/env bash
# chain.sh: this round's browser runs, one at a time, each under the guard (the WebKit block
# under --exclusive webkit). A failing step is logged and the next runs. A refused or stopped
# run is logged with its exit and not retried. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure2
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
step build "$G" --timeout 30 -- bash "$R2/build.sh" base,cure,cure2
step c-film "$G" --timeout 40 -- bash "$R2/run.sh" chromium 4831 c-film ha,grab,rev,hold,closeat base,cure,cure2
step rl-build "$G" --timeout 30 -- bash "$R2/build-rl.sh" "base cure2"
step webkit "$G" --exclusive webkit --timeout 90 -- bash "$R2/webkit.sh"
step c-head "$G" --timeout 20 -- bash "$R2/run.sh" chromium 4832 c-head head,touch base,cure2
for tag in t1 t2 t3; do
    for b in base cure2; do
        step "c-gate-$tag-$b" "$G" --timeout 20 -- bash "$R2/gate.sh" "$b" chromium-phone "$tag"
    done
done
step c-rl-base "$G" --timeout 30 -- bash "$R2/run-rl.sh" base chromium lf,wait,kwait,x
step c-rl-cure2 "$G" --timeout 30 -- bash "$R2/run-rl.sh" cure2 chromium lf,wait,kwait,x
echo "$(date +%T) chain done" >> "$LOG"
