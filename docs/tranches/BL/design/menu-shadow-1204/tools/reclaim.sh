#!/usr/bin/env bash
# reclaim.sh <tree>...: deletes this round's trees under trees/ once their readings are taken,
# a line for each in ~/.dev-logs/disk-reclaim/DELETED.tsv (date, path, size, reason; REASON
# overrides the default).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
for name in "$@"; do
  T="$L/trees/$name"
  [ -d "$T" ] || { echo "no tree: $T"; continue; }
  case "$T" in "$L/trees/"?*) ;; *) echo "refused: $T"; exit 1;; esac
  [ -L "$T/node_modules" ] || [ ! -e "$T/node_modules" ] || { echo "node_modules is not a link in $T; left"; continue; }
  size=$(du -sh "$T" 2>/dev/null | cut -f1)
  rm -rf "$T"
  printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$T" "$size" "${REASON:-menu-shadow-1204 build round 1: an archive of release/11.2.0 (docs/ left out) as its own git root, with the trigger-press test; readings taken (readings/); remade by tools/tree.sh; node_modules a link, never installed into}" >> "$LOG"
  echo "deleted $T ($size)"
done
