#!/usr/bin/env bash
# reclaim.sh <why> <tree>...: deletes this seat's trees under trees/ once their readings are
# taken, a line for each in ~/.dev-logs/disk-reclaim/DELETED.tsv (date, path, size, reason).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
WHY="$1"; shift
for name in "$@"; do
  T="$L/trees/$name"
  [ -d "$T" ] || { echo "no tree: $T"; continue; }
  case "$T" in "$L/trees/"?*) ;; *) echo "refused: $T"; exit 1;; esac
  [ -L "$T/node_modules" ] || [ ! -e "$T/node_modules" ] || { echo "node_modules is not a link in $T; left"; continue; }
  size=$(du -sh "$T" 2>/dev/null | cut -f1)
  rm -rf "$T"
  printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$T" "$size" "run-mark-1205 build seat: $WHY; an archive of a release commit (docs/ left out), its own git root, node_modules a link; regenerable by tools/tree.sh" >> "$LOG"
  echo "deleted $T ($size)"
done
