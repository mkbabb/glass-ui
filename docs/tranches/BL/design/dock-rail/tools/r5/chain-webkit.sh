#!/usr/bin/env bash
# chain-webkit.sh: round 5's WebKit runs, one at a time, each through the guard's webkit lock.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r5"
G="$HOME/.claude/guard/guarded"
for part in a b; do
    echo "$(date +%H:%M:%S) webkit $part queued" >> "$R/chain-webkit.log"
    "$G" --exclusive webkit --timeout 40 -- bash "$HERE/seat.sh" bash "$HERE/engine.sh" webkit "$part" >> "$R/chain-webkit.log" 2>&1
    echo "$(date +%H:%M:%S) webkit $part rc=$?" >> "$R/chain-webkit.log"
done
