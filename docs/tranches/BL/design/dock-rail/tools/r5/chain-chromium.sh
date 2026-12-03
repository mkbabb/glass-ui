#!/usr/bin/env bash
# chain-chromium.sh: round 5's Chromium runs, one at a time, each through the guard.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r5"
G="$HOME/.claude/guard/guarded"
for part in a b; do
    echo "$(date +%H:%M:%S) chromium $part queued" >> "$R/chain-chromium.log"
    "$G" --timeout 40 -- bash "$HERE/seat.sh" bash "$HERE/engine.sh" chromium "$part" >> "$R/chain-chromium.log" 2>&1
    echo "$(date +%H:%M:%S) chromium $part rc=$?" >> "$R/chain-chromium.log"
done
