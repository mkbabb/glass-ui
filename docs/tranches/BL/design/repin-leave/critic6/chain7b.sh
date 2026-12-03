#!/usr/bin/env bash
# chain7b.sh: atlas's route wait (probe7w.mjs) on 11.1.3 and on 11.1.3 with the merged form,
# in Chromium, one guarded run each, asking for a slot only once this seat is free.
set -u
cd "$(dirname "$0")" || exit 1
T=$(cd ../trees && pwd)
free() { while [ -d .seat ]; do sleep 5; done; }
g() { free; ~/.claude/guard/guarded --timeout 20 -- ./seat.sh ./run7.sh "$@" >> logs/ch7b-run.log 2>&1 || echo "$(date +%T) $3 exit $?" >> logs/ch7b-run.log; }
g $T/k6-r113 chromium r113 w7:wait
g $T/k6-r113c chromium r113c w7:wait
echo "$(date +%T) chain7b done" >> logs/ch7b-run.log
