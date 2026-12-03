#!/usr/bin/env bash
# after5.sh: the rim's cells again (engine5.sh) in Chromium, then in WebKit, then the seat's
# WebKit cells (webkit-seat.sh), one guarded run at a time, WebKit's under the webkit lock.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
G="$HOME/.claude/guard/guarded"
cd "$HERE" || exit 1
"$G" --timeout 30 -- bash "$HERE/engine5.sh" chromium seat > "$R/chain5-chromium.log" 2>&1; echo "rc=$?" >> "$R/chain5-chromium.log"
"$G" --exclusive webkit --timeout 30 -- bash "$HERE/engine5.sh" webkit > "$R/chain5-webkit.log" 2>&1; echo "rc=$?" >> "$R/chain5-webkit.log"
"$G" --exclusive webkit --timeout 50 -- bash "$HERE/webkit-seat.sh" > "$R/chain-webkit-seat.log" 2>&1; echo "rc=$?" >> "$R/chain-webkit-seat.log"
