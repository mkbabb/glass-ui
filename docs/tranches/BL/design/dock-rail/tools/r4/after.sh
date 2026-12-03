#!/usr/bin/env bash
# after.sh: once the Chromium chain has ended (its log's rc= line), the whole unit suites on
# the cure and on atlas's line with the ports, then the WebKit cells, one guarded run at a
# time, WebKit's under the webkit lock. (The suites go first: another lane held the lock.)
# Logs to readings/r4/chain-suites.log and chain-webkit*.log.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
T="$HERE/../../trees"
G="$HOME/.claude/guard/guarded"
cd "$HERE" || exit 1
until grep -q "^rc=" "$R/chain-chromium.log" 2>/dev/null; do sleep 5; done
{
    "$G" --timeout 40 -- bash "$HERE/../suites.sh" "$T/r5-cure" r5-cure; echo "cure rc=$?"
    "$G" --timeout 40 -- bash "$HERE/../suites.sh" "$T/r5-o29" r5-o29-ports; echo "o29 rc=$?"
} > "$R/chain-suites.log" 2>&1
echo "rc=done" >> "$R/chain-suites.log"
"$G" --exclusive webkit --timeout 40 -- bash "$HERE/webkit-c.sh" > "$R/chain-webkit-c.log" 2>&1; echo "rc=$?" >> "$R/chain-webkit-c.log"
"$G" --exclusive webkit --timeout 50 -- bash "$HERE/webkit-seat.sh" > "$R/chain-webkit-seat.log" 2>&1; echo "rc=$?" >> "$R/chain-webkit-seat.log"
