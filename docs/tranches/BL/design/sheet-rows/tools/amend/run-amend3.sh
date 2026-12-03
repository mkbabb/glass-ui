#!/usr/bin/env bash
# run-amend3.sh: the shadow-root unit cell back to its first form (amend-inroot.sh), the unit
# reads again (unit-wheel.sh), and the `sideshadow` wheel cells read again with the probe's
# scroller lookup fixed (the first read took the root's <style> for its list), on base, cure0
# and cure in both engines. Each behind the seat's lock; WebKit takes its lock first.
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
step amend-inroot bash "$T/seat.sh" bash "$T/amend/amend-inroot.sh"
step unit-wheel3 bash "$T/seat.sh" "$G" --light --timeout 15 -- bash "$T/amend/unit-wheel.sh"
export KINDS=sideshadow,side
step shadow-chromium bash "$T/seat.sh" "$G" --timeout 15 -- bash "$T/run-sr.sh" chromium 4602 sr3-shadow-chromium wheel "wheel=base,cure0,cure"
step shadow-webkit "$G" --exclusive webkit --timeout 15 -- bash "$T/seat.sh" bash "$T/run-sr.sh" webkit 4603 sr3-shadow-webkit wheel "wheel=base,cure0,cure"
