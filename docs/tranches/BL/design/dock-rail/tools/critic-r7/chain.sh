#!/usr/bin/env bash
# chain.sh: the round-7 critic's browser runs, one guarded run after another: Chromium A and B,
# then WebKit A and B under the machine's WebKit lock. A refused or stopped run is logged and
# the chain goes on to the next; nothing is retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r7/chain.log
for ep in "chromium A" "chromium B" "webkit A" "webkit B"; do
    set -- $ep
    ex=(); [ "$1" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start $1 $2" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 40 -- bash $L/tools/critic-r7/engine.sh "$1" "$2" > "$L/readings/critic-r7/$1-$2.log" 2>&1
    echo "$(date +%T) end $1 $2 rc=$?" >> "$LOG"
done
