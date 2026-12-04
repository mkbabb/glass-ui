#!/usr/bin/env bash
# reclaim.sh <name...>: removes this round's trees under trees/ (names sr6* or .sr6-vite-*),
# once each, and logs a line per tree in ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the
# path, the size, the reason. A removal that fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in sr6|sr6g|sr6-dist|sr6-rl|.sr6-vite-*) ;; *) echo "refused: $name is not this round's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    sr6) why="sheet-rows round 6 build seat: a git archive of release/11.2.0 (908a3d985, then b172fbfed laid over it) with MB-08's branches, its own git root, node_modules a link; patches written to rows/ and cure.patch, readings taken (r6/readings)";;
    sr6g) why="sheet-rows round 6: a clone of trees/sr6 for the exits gate, node_modules a link; readings taken (r6/readings/gate)";;
    sr6-dist|sr6-rl) why="sheet-rows round 6: witness-page or leave-page builds of trees/sr6 branches; readings taken (r6/readings)";;
    *) why="sheet-rows round 6: a private Vite cache for one gate branch; readings taken (r6/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
