#!/usr/bin/env bash
# chain6.sh: the resumed round (after the 2026-12-03 zone reboot), on base2 (release/11.2.0 at
# 88bb811f3 with phone-register's cure.patch) and cure5 (cure4 with the open slide's clock
# started at the time of the frame that first paints the box). The witness page and the leave
# page built at cure5; the exits gate's rise cell alone in chromium-phone, cure5 and base2 in
# turns; then every WebKit step in one hold of the lock (r2/webkit6.sh); then the Chromium gate's
# sheet cells in turns, the Chromium films and the leave cells at cure5; then r2/post5.sh.
# One run at a time; a refused or stopped run is logged with its exit and not retried.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure5
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
echo "$(date +%T) chain6 start" >> "$LOG"
step build5 "$G" --timeout 30 -- bash "$R2/build.sh" cure5
step rl-build5 "$G" --timeout 30 -- bash "$R2/build-rl.sh" cure5
for pair in cure5:d5 base2:d5 cure5:d6; do
    step "diag-${pair#*:}-${pair%%:*}" "$G" --timeout 20 -- bash "$R2/diag.sh" "${pair%%:*}" chromium-phone "${pair#*:}"
done
step webkit6 "$G" --exclusive webkit --timeout 90 -- bash "$R2/webkit6.sh"
for tag in t4 t5 t6; do
    for b in cure5 base2; do
        step "c-gate-$tag-$b" "$G" --timeout 20 -- bash "$R2/gate.sh" "$b" chromium-phone "$tag"
    done
done
step c-film5 "$G" --timeout 30 -- bash "$R2/run.sh" chromium 4846 c-film5 ha,grab,hold,closeat cure5
step c-rev5 "$G" --timeout 20 -- bash "$R2/run.sh" chromium 4847 c-rev5 rev base2,cure5
step c-rl-cure5 "$G" --timeout 30 -- bash "$R2/run-rl.sh" cure5 chromium lf,wait,kwait,x
step post bash "$R2/post5.sh"
echo "$(date +%T) chain6 done" >> "$LOG"
