#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (copied from the release seat's rel-final/g.sh, the log path changed):
# g.sh <guarded args>... calls ~/.claude/guard/guarded with the same arguments. If the guard
# refuses the run (exit 75) while the disk watch's flag (~/.claude/guard/DISK-LOW) is up, it waits
# for the flag to clear (read every 30 s), then runs the same call again. A refusal with no disk
# flag (the kernel zone) exits 75 at once, which stops the seat. Each wait and rerun is logged in
# readings/disk-waits.log.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings
G=$HOME/.claude/guard/guarded
FLAG=$HOME/.claude/guard/DISK-LOW
while :; do
    if "$G" "$@"; then rc=0; else rc=$?; fi
    if [ "$rc" -ne 75 ]; then exit "$rc"; fi
    if [ ! -f "$FLAG" ]; then
        echo "$(date '+%Y-%m-%d %H:%M:%S') REFUSED with no disk flag (zone?): $*" >> "$L/disk-waits.log"
        exit 75
    fi
    echo "$(date '+%Y-%m-%d %H:%M:%S') refused, disk flag up ($(head -1 "$FLAG" || true)); waiting: $*" >> "$L/disk-waits.log"
    while [ -f "$FLAG" ]; do sleep 30; done
    echo "$(date '+%Y-%m-%d %H:%M:%S') disk flag cleared; running again: $*" >> "$L/disk-waits.log"
done
