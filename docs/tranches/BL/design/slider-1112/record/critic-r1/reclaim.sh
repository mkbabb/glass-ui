#!/usr/bin/env bash
# reclaim.sh: delete the critic's own trees once their readings are taken; one DELETED.tsv line each.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees
LOG=$HOME/.dev-logs/disk-reclaim/DELETED.tsv
mkdir -p "$(dirname "$LOG")"
for d in crit-20 crit-12 crit-dist; do
  p=$T/$d
  [ -d "$p" ] || { echo "absent: $p"; continue; }
  [ "$(cd "$p" && pwd -P)" = "$p" ] || { echo "path mismatch: $p"; continue; }
  size=$(du -sh "$p" | cut -f1)
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M')" "$p" "$size" "slider lane critic round 1: own tree, readings taken (node_modules a link)" >> "$LOG"
    echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M')" "$p" "$size" "NOT deleted: removal refused; slider lane critic round 1 own tree, left in place" >> "$LOG"
    echo "not deleted $p ($size)"
  fi
done
