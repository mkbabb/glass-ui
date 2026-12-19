#!/usr/bin/env bash
# drop.sh <reason> <path>...: delete each of the landing critic's own trees under trees/, with a
# line in ~/.dev-logs/disk-reclaim/DELETED.tsv (date, path, size, reason).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; LOG=$HOME/.dev-logs/disk-reclaim/DELETED.tsv
reason="$1"; shift
for p in "$@"; do
  case "$p" in "$L/trees/"*) ;; *) echo "not under trees/: $p"; exit 2 ;; esac
  [ -e "$p" ] || [ -L "$p" ] || { echo "gone: $p"; continue; }
  size=$(du -sh "$p" 2>/dev/null | cut -f1 | tr -d ' ')
  rm -rf "$p"
  printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$p" "$size" "$reason" >> "$LOG"
  echo "dropped $p ($size)"
done
