#!/usr/bin/env bash
# wkhold15m.sh <spool> [minutes]: MEASURE-15 part M, m14m/wkhold14mr.sh for q15mm.py's wk lane: sittings of one machine-wide
# WebKit lock each (default 40 min), given up between them so other seats take their turn; the main lane goes on meanwhile and
# yields while a sitting runs. A refusal writes the spool's STOP. Ends when no WebKit item is left.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; S="$1"; M="${2:-40}"
left() { grep -lE "^webkit|PLANT_ENGINES=webkit.*plantrun15mm|mix15m|orch5c15m|g14snap15m" "$S"/*.item 2>/dev/null | head -1; }
while [ -n "$(left)" ] && [ ! -e "$S/STOP" ]; do
  ~/.claude/guard/guarded --exclusive webkit --timeout 88 --cpu-cores 0 -- sh -c "LANE=wk Q14_UNTIL=\$((\$(date +%s) + $M * 60)) exec python3 -I m15m/q15mm.py $S"; rc=$?
  rm -f m15m/q/wk.want; echo "$(date '+%F %T') sitting ended rc=$rc"; [ $rc = 75 ] && [ ! -e ~/.claude/guard/DISK-LOW ] && { echo "refused at $(date '+%F %T')" > "$S/STOP"; break; }
  sleep 20
done
