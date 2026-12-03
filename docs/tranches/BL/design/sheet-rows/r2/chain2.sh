#!/usr/bin/env bash
# chain2.sh: after chain.sh has ended (its WebKit step was stopped while it waited for the
# lock, so the Chromium steps ran first): every WebKit step in one hold of the WebKit lock
# (r2/webkit.sh), then r2/post.sh (bytes, typecheck, units). One run at a time; a refused or
# stopped run is logged with its exit and not retried. Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure2
while kill -0 "${1:-0}" 2>/dev/null; do sleep 15; done
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
step webkit2 "$G" --exclusive webkit --timeout 90 -- bash "$R2/webkit.sh"
step post bash "$R2/post.sh"
echo "$(date +%T) chain2 done" >> "$LOG"
