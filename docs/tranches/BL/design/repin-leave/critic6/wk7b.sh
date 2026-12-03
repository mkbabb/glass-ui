#!/usr/bin/env bash
# wk7b.sh: atlas's route wait (probe7w.mjs) in WebKit on 11.1.3 with the merged form and on
# 11.1.3. Takes this seat first, then asks for the WebKit lock, so the lock is never held
# idle behind the seat (the seat may wait for the lock instead).
set -u
cd "$(dirname "$0")" || exit 1
T=$(cd ../trees && pwd)
free() { while [ -d .seat ]; do sleep 5; done; }
free
./seat.sh ~/.claude/guard/guarded --exclusive webkit --timeout 20 -- bash -c "./run7.sh $T/k6-r113c webkit r113c w7:wait; ./run7.sh $T/k6-r113 webkit r113 w7:wait" >> logs/wk7b-run.log 2>&1
echo "$(date +%T) wk7b exit $?" >> logs/wk7b-run.log
