#!/usr/bin/env bash
# reclaim.sh <tree>...: deletes critic round 2's trees under trees/ once their readings
# are taken, a line each in ~/.dev-logs/disk-reclaim/DELETED.tsv (date, path, size, reason).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
for name in "$@"; do
  T="$L/trees/$name"
  [ -d "$T" ] || { echo "no tree: $T"; continue; }
  case "$T" in "$L/trees/"?*) ;; *) echo "refused: $T"; exit 1;; esac
  if [ -e "$T/node_modules" ] && [ ! -L "$T/node_modules" ]; then echo "node_modules is not a link in $T; left"; continue; fi
  size=$(du -sh "$T" 2>/dev/null | cut -f1)
  rm -rf "$T"
  printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$T" "$size" "menu-shadow-1204 critic round 2: an archive of release/11.2.0 at 90cb12268 (docs/ left out) as its own git root; readings taken (critic-r2/readings/); remade by critic-r2/tools/tree.sh; node_modules a link or absent, never installed into" >> "$LOG"
  echo "deleted $T ($size)"
done
