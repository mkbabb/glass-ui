#!/usr/bin/env bash
# chain.sh "<engine> <part>"...: the round-8 critic's browser runs, one guarded run after another, WebKit
# under the machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r8/chain.log
for ep in "$@"; do
    set -- $ep; E=$1; P=$2
    ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start $E $P" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 45 -- bash $L/tools/critic-r8/engine.sh "$E" "$P" > "$L/readings/critic-r8/$E-$P.log" 2>&1
    echo "$(date +%T) end $E $P rc=$?" >> "$LOG"
done
