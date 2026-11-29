#!/usr/bin/env bash
# ch.sh: the round-3 critic's Chromium cells on both trees, one guarded run per suite, each
# taking the seat (seat.sh) so the WebKit run waits at most one suite.
cd "$(dirname "$0")"
for S in sticky sbox stale scroll move tab steal2 sheetsteal kbd mdlgk sheetpop; do
  ~/.claude/guard/guarded --timeout 20 -- ./seat.sh ./run.sh chromium "$S" >> logs/ch-run.log 2>&1
  echo "$(date +%T) $S exit $?" >> logs/ch-run.log
done
date +%T > logs/ch-done
