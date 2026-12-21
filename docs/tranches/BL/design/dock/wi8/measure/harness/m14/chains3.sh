#!/usr/bin/env bash
# chains3.sh: MEASURE-14 part H: waits for chains2.sh (G and H), then runs I. Log: logs/m14/chains.log.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; L=../logs/m14
while [ ! -e $L/chains2.done ]; do sleep 20; done
echo "$(date '+%F %T') chain I starts" >> $L/chains.log; bash m14/chainI.sh >> $L/chains.log 2>&1; echo "$(date '+%F %T') chain I ends rc=$?" >> $L/chains.log
echo done > $L/chains3.done
