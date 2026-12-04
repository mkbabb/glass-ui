#!/usr/bin/env bash
# reclaim.sh <name...>: removes this round's trees under trees/ (names sr4* or .sr4-vite-*),
# once each, and logs a line per tree in ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the
# path, the size, the reason. A removal that fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in sr4|sr4g|sr4-dist|sr4-rl|sr4-dts|.sr4-vite-*) ;; *) echo "refused: $name is not this round's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    sr4) why="sheet-rows round 4 build seat: a git archive of release/11.2.0 (49cc730ea, then 237e9fa69 as rel2) with MB-08's branches, its own git root, node_modules a link; patches written to rows/, readings taken (r4/readings)";;
    sr4g) why="sheet-rows round 4: a clone of trees/sr4 for the exits gate, node_modules a link; readings taken (r4/readings/gate)";;
    sr4-dist|sr4-rl|sr4-dts) why="sheet-rows round 4: page, leave-page or declaration builds of trees/sr4 branches; readings taken (r4/readings)";;
    *) why="sheet-rows round 4: a private Vite cache for one gate branch; readings taken (r4/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
