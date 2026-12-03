#!/usr/bin/env bash
# chain4.sh: cure3 (cure2 with the hold at the page thread's time): the sheet and dialog units,
# the witness page built, the tap probe in Chromium on cure, cure2 and cure3, then the exits
# gate's rise cell on cure3 twice in chromium-phone. One run at a time. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"; P="$SR/trees/sr"
export HOME_BRANCH=cure3
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
step unit-cure3 bash -c "cd '$P' && '$G' --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog > '$R2/readings/unit-sheet-dialog-cure3.log' 2>&1"
step build-cure3 "$G" --timeout 20 -- bash "$R2/build.sh" cure3
step c-tap "$G" --timeout 20 -- bash "$R2/run-tap.sh" chromium 4836 c-tap cure,cure2,cure3 120,190,250 10
step diag-d1-cure3 "$G" --timeout 20 -- bash "$R2/diag.sh" cure3 chromium-phone d1
step diag-d2-cure3 "$G" --timeout 20 -- bash "$R2/diag.sh" cure3 chromium-phone d2
echo "$(date +%T) chain4 done" >> "$LOG"
