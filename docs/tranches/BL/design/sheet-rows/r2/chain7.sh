#!/usr/bin/env bash
# chain7.sh: the resumed round (after the 2026-12-03 zone reboot), on base2 (release/11.2.0 at
# 88bb811f3 with phone-register's cure.patch) and cure7 (cure4 with the open slide shown a 60 Hz
# frame into its path on the frame that first paints the box; its witness page is built, and its
# rise cell read in Chromium beside the base's, d8). The leave page built at cure7; every WebKit
# step in one hold of the lock (r2/webkit7.sh); then the Chromium gate's sheet cells, the cure and
# the base in turns; the Chromium films and the leave cells at cure7; then r2/post7.sh.
# One run at a time; a refused or stopped run is logged with its exit and not retried.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure7
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
echo "$(date +%T) chain7 start" >> "$LOG"
step rl-build7 "$G" --timeout 30 -- bash "$R2/build-rl.sh" cure7
step webkit7 "$G" --exclusive webkit --timeout 90 -- bash "$R2/webkit7.sh"
for tag in t4 t5 t6; do
    for b in cure7 base2; do
        step "c-gate-$tag-$b" "$G" --timeout 20 -- bash "$R2/gate.sh" "$b" chromium-phone "$tag"
    done
done
step c-film7 "$G" --timeout 30 -- bash "$R2/run.sh" chromium 4846 c-film7 ha,grab,hold,closeat cure7
step c-rev7 "$G" --timeout 20 -- bash "$R2/run.sh" chromium 4847 c-rev7 rev base2,cure7
step c-rl-cure7 "$G" --timeout 30 -- bash "$R2/run-rl.sh" cure7 chromium lf,wait,kwait,x
step post bash "$R2/post7.sh"
echo "$(date +%T) chain7 done" >> "$LOG"
