#!/usr/bin/env bash
# chains2.sh: MEASURE-14 part H, the second half of the seat's chains: waits for chains.sh (B to F) to finish, then runs
# G and H, one guarded run at a time. Log: logs/m14/chains.log.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; L=../logs/m14
while [ ! -e $L/chains.done ]; do sleep 20; done
for c in G H; do echo "$(date '+%F %T') chain $c starts" >> $L/chains.log; bash m14/chain$c.sh >> $L/chains.log 2>&1; echo "$(date '+%F %T') chain $c ends rc=$?" >> $L/chains.log; done
echo done > $L/chains2.done
