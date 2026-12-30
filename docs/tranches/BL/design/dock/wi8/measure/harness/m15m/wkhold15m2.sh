#!/usr/bin/env bash
# wkhold15m2.sh <spool> [minutes]: MEASURE-15 part M, wkhold15m.sh with one fault mended: while the disk flag (DISK-LOW) is up it
# waits for it to clear and asks the guard for nothing. The first form asked again every 20 s from 14:35 to 15:18 on 29 December.
# Any refusal while the flag is down writes the spool's STOP. Ends when no WebKit item is left or STOP is there.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; S="$1"; M="${2:-40}"
left() { ls "$S"/*.item 2>/dev/null | head -1; }
while [ -n "$(left)" ] && [ ! -e "$S/STOP" ]; do
  while [ -e ~/.claude/guard/DISK-LOW ] && [ ! -e "$S/STOP" ]; do sleep 30; done
  [ -e "$S/STOP" ] && break
  ~/.claude/guard/guarded --exclusive webkit --timeout 88 --cpu-cores 0 -- sh -c "LANE=wk Q14_UNTIL=\$((\$(date +%s) + $M * 60)) exec python3 -I m15m/q15mm.py $S"; rc=$?
  rm -f m15m/q/wk.want; echo "$(date '+%F %T') sitting ended rc=$rc"
  [ $rc = 75 ] && [ ! -e ~/.claude/guard/DISK-LOW ] && { echo "refused at $(date '+%F %T')" > "$S/STOP"; break; }
  sleep 20
done
