#!/usr/bin/env bash
# reclaim.sh <tree>...: deletes this round's trees under trees/ once their readings are taken,
# a line for each in ~/.dev-logs/disk-reclaim/DELETED.tsv (timestamp, path, size, class, why).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
for name in "$@"; do
  T="$L/trees/$name"
  [ -d "$T" ] || { echo "no tree: $T"; continue; }
  case "$T" in "$L/trees/"?*) ;; *) echo "refused: $T"; exit 1;; esac
  [ -L "$T/node_modules" ] || [ ! -e "$T/node_modules" ] || { echo "node_modules is not a link in $T; left"; continue; }
  size=$(du -sh "$T" 2>/dev/null | cut -f1)
  why="dock-press-1204 build round ${ROUND:-2}: an archive of a release commit (docs/ left out), its own git root, with the witness page build; readings taken (readings/); remade by tools/tree.sh and tools/slim/build.sh; node_modules a link, never installed into"
  rm -rf "$T"
  printf '%s\t%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$T" "$size" "$why" "regenerable from git and the round's tools" >> "$LOG"
  echo "deleted $T ($size)"
done
