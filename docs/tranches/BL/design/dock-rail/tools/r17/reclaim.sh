#!/usr/bin/env bash
# reclaim.sh (round 17, a copy of round 16's) <name>...: delete this seat's own trees under trees/ (never a critic's `cr*`), each an archive
# with its readings taken, and log each in ~/.dev-logs/disk-reclaim/DELETED.tsv. trees/ is ignored by the main
# checkout (design/.gitignore: */trees/) and holds no tracked file.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/trees
LOG=~/.dev-logs/disk-reclaim/DELETED.tsv
for n in "$@"; do
  case "$n" in cr*|*/*|.*|"") echo "skip $n"; continue;; esac
  d="$T/$n"
  [ -d "$d" ] || { echo "no $d"; continue; }
  size=$(du -sh "$d" | cut -f1)
  rm -rf -- "${T:?}/${n:?}"
  if [ -e "$d" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$d" "$size" "NOT DELETED (dock-rail build round 17: rm -rf left it in place): a build tree of this lane (an archive of a release or atlas line, docs/ left out, node_modules a symlink); readings taken; can go with no loss" >> "$LOG"
    echo "left $d"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$d" "$size" "dock-rail build seat (rounds 1 to 17): a build tree of this lane (an archive of a release or atlas line, docs/ left out, node_modules a symlink, or a scratch copy); its readings taken in its round's readings/; tree deleted" >> "$LOG"
    echo "deleted $d ($size)"
  fi
done
