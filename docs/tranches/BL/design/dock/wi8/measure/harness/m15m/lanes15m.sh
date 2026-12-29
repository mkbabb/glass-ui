#!/usr/bin/env bash
# lanes15m.sh: MEASURE-15 part M, both lanes of the queue (q15mm.py LANE=main, wkhold15m.sh) until each has nothing left. Waits for
# an earlier runner to end first. A sleep-voided item checks the measure tree is still the tip's.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; S=m15m/q/run1
while pgrep -f "m15m/q15mm.py $S" >/dev/null; do sleep 3; done
rm -f "$S/STOP" m15m/q/wk.want; touch "$S/END"
export Q14_CHECK="CLEAN_REF=42c321015 python3 -I pm/clean.py $(cd ../../../../../../../../.. && pwd)/.s13-tree"
bash m15m/wkhold15m.sh $S "${1:-40}" >> ../logs/m15m/wkhold.log 2>&1 & w=$!
LANE=main python3 -I m15m/q15mm.py $S >> ../logs/m15m/q.out 2>&1
wait $w
echo "lanes ended $(date '+%F %T')"
