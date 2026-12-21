#!/usr/bin/env bash
# drop.sh <reason> <path>...: delete the critic's own builds and trees under land-1140-3/trees/
# (trees/c2 and trees/c2-*) once their readings are taken, each with a line in
# ~/.dev-logs/disk-reclaim/DELETED.tsv (date, path, bytes, kind, reason). Refuses any other path.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
why="$1"; shift
for p in "$@"; do
  case "$p" in "$L/trees/c2/"?* | "$L/trees/c2-"?* | "$L/trees/c2") ;; *) echo "refused: $p"; exit 2 ;; esac
  [ -e "$p" ] || { echo "absent: $p"; continue; }
  bytes=$(( $(du -sk "$p" | cut -f1) * 1024 ))
  rm -r "$p"
  printf '%s\t%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$bytes" "build-output" "glass 11.4.0 landing part 3, critic round 2: $why" >> "$LOG"
  echo "deleted $p ($bytes B)"
done
