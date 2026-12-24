#!/usr/bin/env bash
# qstat.sh [seconds]: MEASURE-14 part M, the queue's state (no browser): wait up to <seconds> (default 0), then print the
# item running, how many are left and done, and every NOT READ, VOID, refusal, over-36 or STOP line since the last call.
H="$(cd "$(dirname "$0")/.." && pwd)"; Q="$H/m14m/q/${QRUN:-run2}"; LOG="$H/../logs/m14m/q.log"; MARK="$H/../logs/m14m/.qstat.mark"
sleep "${1:-0}"
n0=$(cat "$MARK" 2>/dev/null || echo 0); n1=$(wc -l < "$LOG" | tr -d ' ')
echo "$(date '+%T') left $(ls "$Q"/*.item 2>/dev/null | wc -l | tr -d ' ') done $(ls "$Q"/done 2>/dev/null | wc -l | tr -d ' ') load $(sysctl -n vm.loadavg | awk '{print $2}') disk $(df -g /Users | tail -1 | awk '{print $4}')G $( [ -e ~/.claude/guard/DISK-LOW ] && echo DISK-LOW)"
grep -E " run [0-9] " "$LOG" | tail -1 | cut -c1-150
sed -n "$((n0+1)),${n1}p" "$LOG" | grep -E "NOT READ|VOID|REFUSED|over 36|STOP|DISK|full wake" | cut -c1-200; sed -n "$((n0+1)),${n1}p" "$LOG" | grep -c "WebKit lock is held" | sed "s/^/WebKit-lock deferrals: /"
echo "$n1" > "$MARK"
r=$(grep -E " run [0-9] " "$LOG" | tail -1); t=$(echo "$r" | cut -c1-19); [ -n "$t" ] && echo "running for $(( ($(date +%s) - $(date -j -f '%Y-%m-%d %H:%M:%S' "$t" +%s)) / 60 )) min: $(echo "$r" | grep -oE '[0-9]{4}-[a-z0-9-]+\.item')"
