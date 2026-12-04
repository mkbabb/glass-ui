#!/usr/bin/env bash
# reclaim.sh <name...>: removes round 9's trees under trees/ (sr9, sr9g, sr9-dist, sr9-rl,
# .sr9-vite-*), once each, and logs a line per tree in ~/.dev-logs/disk-reclaim/DELETED.tsv: the
# date, the path, the size, the reason. A removal that fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in sr9|sr9g|sr9-dist|sr9-rl|.sr9-vite-*) ;; *) echo "refused: $name is not round 9's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    sr9) why="sheet-rows round 9 build seat: a git archive of release/11.2.0 (b172fbfed) with branches rel, mb, mb9, its own git root, node_modules a link; readings taken (r9/readings), the cut kept as cure.patch";;
    sr9g) why="sheet-rows round 9 build seat: a clone of trees/sr9 for the exits gate, node_modules a link; readings taken (r9/readings/gate)";;
    sr9-dist) why="sheet-rows round 9 build seat: witness-page builds of trees/sr9 at rel, mb, mb9; readings taken (r9/readings)";;
    sr9-rl) why="sheet-rows round 9 build seat: the leave pages built at mb9; readings taken (r9/readings/rl)";;
    *) why="sheet-rows round 9 build seat: a private Vite cache for one gate branch; readings taken (r9/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
