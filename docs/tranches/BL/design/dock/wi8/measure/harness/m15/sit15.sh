#!/usr/bin/env bash
# sit15.sh <spool-dir> <minutes>: one sitting on the machine's WebKit lock, inside one `guarded --exclusive webkit` run. Runs the
# spool's jobs in name order, one browser at a time, until none is left or <minutes> have gone, then gives the lock back; a
# finished job is renamed .done (or .rc<N>), a run a sleep touched (86) is taken again.
set -uo pipefail
cd "$(dirname "$0")"; S="$1"; end=$(( $(date +%s) + $2 * 60 )); export SIT15=1
while [ "$(date +%s)" -lt "$end" ]; do
  j=$(ls "$S"/*.job 2>/dev/null | head -1); [ -n "$j" ] || break
  bash "$j" > "$j.out" 2>&1; rc=$?; [ $rc = 86 ] && continue
  [ $rc = 0 ] && mv "$j" "$j.done" || mv "$j" "$j.rc$rc"; echo "$(date '+%F %T') $(basename "$j") rc=$rc" >> "$S/lane.log"
done
exit 0
