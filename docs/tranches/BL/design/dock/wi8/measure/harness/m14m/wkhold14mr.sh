#!/usr/bin/env bash
# wkhold14mr.sh <spool> [minutes]: MEASURE-14 part M resumed. The spool's WebKit items in sittings of one machine-wide WebKit
# lock each (default 40 min, the lock given up between sittings so other seats' WebKit runs take their turn): the outer guarded
# run holds the lock, q14mm.py runs the items one at a time with WK_HELD=1 (plantrun14mm.sh then guards each leg plainly, as
# under wkbatch11m.py). Nothing holds power (RU-403). A refusal writes the spool's STOP and ends the loop.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; S="$1"; M="${2:-40}"
while ls "$S"/*.item >/dev/null 2>&1 && [ ! -e "$S/STOP" ]; do
  ~/.claude/guard/guarded --exclusive webkit --timeout 88 -- sh -c "WK_HELD=1 Q14_UNTIL=\$((\$(date +%s) + $M * 60)) exec python3 -I m14m/q14mm.py $S"; rc=$?
  echo "$(date '+%F %T') sitting ended rc=$rc"; [ $rc = 75 ] && [ ! -e ~/.claude/guard/DISK-LOW ] && { echo "refused at $(date '+%F %T')" > "$S/STOP"; break; }
  sleep 20
done
