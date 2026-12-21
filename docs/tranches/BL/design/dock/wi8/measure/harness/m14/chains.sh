#!/usr/bin/env bash
# chains.sh: MEASURE-14 part H, the seat's browser chains in order, one at a time (each chain runs one guarded run at a
# time): it waits for chain A (RU-382) to finish, then runs B to F. Log: logs/m14/chains.log.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; L=../logs/m14
while [ ! -e $L/chainA.done ]; do sleep 20; done
for c in B C D E F G; do echo "$(date '+%F %T') chain $c starts" >> $L/chains.log; bash m14/chain$c.sh >> $L/chains.log 2>&1; echo "$(date '+%F %T') chain $c ends rc=$?" >> $L/chains.log; done
echo done > $L/chains.done
