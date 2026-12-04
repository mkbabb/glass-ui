#!/usr/bin/env bash
# chain8w.sh: the resumed round's WebKit steps as short holds of the WebKit lock, one after
# another (r2/webkit8.sh), in place of chain7's one long hold: the exits gate's sheet cells in
# webkit-phone, cure7 and the base in turns (two holds of a pair, then cure7 once more), then the
# films and head cells at cure7, then the leave cells at cure7. A run that is refused or stopped
# is logged with its exit and not retried. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
hold() { local name="$1" min="$2"; shift 2; echo "$(date +%T) queue $name" >> "$LOG"
    "$G" --exclusive webkit --timeout "$min" -- bash "$R2/webkit8.sh" "$@" >> "$R2/readings/step-$name.log" 2>&1
    echo "$(date +%T) end $name: exit $?" >> "$LOG"; }
cd "$SR"
echo "$(date +%T) chain8w start" >> "$LOG"
hold wk8-gate1 20 gate:cure7:t1 gate:base2:t1
hold wk8-gate2 20 gate:cure7:t2 gate:base2:t2
hold wk8-gate3 15 gate:cure7:t3
hold wk8-film 30 film
hold wk8-rl 30 rl
echo "$(date +%T) chain8w done" >> "$LOG"
