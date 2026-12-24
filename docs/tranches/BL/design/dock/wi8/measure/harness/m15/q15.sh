#!/usr/bin/env bash
# q15.sh <spool-dir>: runs the spool's *.job files in name order, one at a time, each a bash script run from harness/m15; a
# finished job is renamed .done (or .rc<N>). A run a sleep touched (exit 86) is taken again. New jobs may be added while it
# runs; it ends when none is left. A guarded refusal (exit 75 or a REFUSED line, never a queue wait) stops the lane.
set -uo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; S="$1"; cd "$H"
while :; do
  j=$(ls "$S"/*.job 2>/dev/null | head -1); [ -n "$j" ] || break
  bash "$j" > "$j.out" 2>&1; rc=$?
  if grep -q "\[guarded\] REFUSED" "$j.out"; then echo "$(date '+%F %T') REFUSED at $(basename "$j")" >> "$S/lane.log"; grep REFUSED "$j.out" >> "$S/lane.log"; exit 75; fi
  [ $rc = 86 ] && continue
  [ $rc = 0 ] && mv "$j" "$j.done" || mv "$j" "$j.rc$rc"; echo "$(date '+%F %T') $(basename "$j") rc=$rc" >> "$S/lane.log"
done
echo "$(date '+%F %T') lane empty" >> "$S/lane.log"
