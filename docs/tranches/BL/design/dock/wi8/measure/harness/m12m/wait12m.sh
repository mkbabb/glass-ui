#!/bin/bash
# wait12m.sh <seconds> [<pattern that ends the wait early>]: MEASURE-12 part M, the seat's foreground wait on the queue.
# Prints the queue's problem lines since the wait began, the last two reads and the running item.
L=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/logs/m12m-q.log
n0=$(( $(wc -l < "$L") + 1 )); end=$((SECONDS + ${1:-570})); pat="${2:-^$^}"
until [ $SECONDS -ge $end ] || tail -n +"$n0" "$L" | grep -qE "REFUSED|STOP|Traceback|spool (empty|down)|$pat"; do sleep 20; done
tail -n +"$n0" "$L" | grep -E "NOT READ|REFUSED|STOP|DID NOT|spool|Traceback|$pat" | cut -c1-170
grep -E "read rc" "$L" | tail -2 | cut -c1-110; tail -1 "$L" | cut -c1-150; date +%T
