#!/usr/bin/env bash
# chain5.sh: the round on the moved base (release/11.2.0 at 88bb811f3 with phone-register's
# cure.patch: base2; the rows on it: cure4). The witness page built at both; Chromium films;
# the exits gate's sheet cells in chromium-phone in turns; then every WebKit step in one hold
# of the WebKit lock (r2/webkit.sh); then r2/post.sh. One run at a time; a refused or stopped
# run is logged with its exit and not retried. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure4
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
step build4 "$G" --timeout 30 -- bash "$R2/build.sh" base2,cure4
step c-film4 "$G" --timeout 30 -- bash "$R2/run.sh" chromium 4838 c-film4 ha,grab,hold,closeat base2,cure4
step c-tap4 "$G" --timeout 20 -- bash "$R2/run-tap.sh" chromium 4839 c-tap4 base2,cure4 120,190,250 10
for tag in t1 t2 t3; do
    for b in base2 cure4; do
        step "c-gate-$tag-$b" "$G" --timeout 20 -- bash "$R2/gate.sh" "$b" chromium-phone "$tag"
    done
done
step webkit "$G" --exclusive webkit --timeout 90 -- bash "$R2/webkit.sh"
step post bash "$R2/post.sh"
echo "$(date +%T) chain5 done" >> "$LOG"
