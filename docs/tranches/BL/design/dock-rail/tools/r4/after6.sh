#!/usr/bin/env bash
# after6.sh: the whole unit suites again on the cure and the port (the rim's rule changed
# since the first run), then the rim's WebKit cells (engine5.sh) and the seat's WebKit cells
# (webkit-seat.sh), one guarded run at a time, WebKit's under the webkit lock. (The lock is
# taken by whoever asks first when it frees, so the suites lose nothing by going first.)
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
T="$HERE/../../trees"
G="$HOME/.claude/guard/guarded"
cd "$HERE" || exit 1
{
    "$G" --timeout 40 -- bash "$HERE/../suites.sh" "$T/r5-cure" r5-cure; echo "cure rc=$?"
    "$G" --timeout 40 -- bash "$HERE/../suites.sh" "$T/r5-o29" r5-o29-ports; echo "o29 rc=$?"
} > "$R/chain-suites.log" 2>&1
echo "rc=done" >> "$R/chain-suites.log"
"$G" --exclusive webkit --timeout 30 -- bash "$HERE/engine5.sh" webkit > "$R/chain5-webkit.log" 2>&1; echo "rc=$?" >> "$R/chain5-webkit.log"
"$G" --exclusive webkit --timeout 50 -- bash "$HERE/webkit-seat.sh" > "$R/chain-webkit-seat.log" 2>&1; echo "rc=$?" >> "$R/chain-webkit-seat.log"
