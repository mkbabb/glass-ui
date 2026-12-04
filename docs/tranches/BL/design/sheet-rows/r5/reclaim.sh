#!/usr/bin/env bash
# reclaim.sh <name...>: removes this round's trees under trees/ (names sr5* or .sr5-vite-*),
# once each, and logs a line per tree in ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the
# path, the size, the reason. A removal that fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in sr5|sr5g|sr5-dist|sr5-rl|.sr5-vite-*) ;; *) echo "refused: $name is not this round's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    sr5) why="sheet-rows round 5 build seat: a git archive of release/11.2.0 (908a3d985) with MB-08's branches, its own git root, node_modules a link; patches written to rows/, readings taken (r5/readings)";;
    sr5g) why="sheet-rows round 5: a clone of trees/sr5 for the exits gate, node_modules a link; readings taken (r5/readings/gate)";;
    sr5-dist|sr5-rl) why="sheet-rows round 5: page, leave-page or declaration builds of trees/sr5 branches; readings taken (r5/readings)";;
    *) why="sheet-rows round 5: a private Vite cache for one gate branch; readings taken (r5/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
