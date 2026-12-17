#!/bin/bash
# w.sh <seconds>: the seat's foreground wait; ends early on a refusal, an unread item or a finished queue.
L=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/logs/m12m-q.log
n0=$(( $(wc -l < "$L") + 1 )); end=$((SECONDS + ${1:-540}))
until [ $SECONDS -ge $end ] || tail -n +"$n0" "$L" | grep -qE "REFUSED|NOT READ|Traceback|spool empty"; do sleep 15; done
tail -n +"$n0" "$L" | grep -E "NOT READ|REFUSED|turn|empty|Traceback" | cut -c1-150; echo "read since: $(tail -n +"$n0" "$L" | grep -c 'read rc')"; tail -1 "$L" | cut -c1-140; ls "$(dirname "$L")/../harness/m12m/q/run1"/*.item 2>/dev/null | wc -l; date +%T; tail -1 ~/.claude/guard/log/zone.log | cut -c12-40
