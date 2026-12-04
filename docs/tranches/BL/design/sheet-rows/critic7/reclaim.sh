#!/usr/bin/env bash
# reclaim.sh <name...>: removes the round-7 critic's trees under trees/ (critic7, critic7g,
# critic7-dist, .c7-vite-*), once each, and logs a line per tree in
# ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the path, the size, the reason. A removal that
# fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in critic7|critic7g|critic7-dist|.c7-vite-*) ;; *) echo "refused: $name is not this critic's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    critic7) why="sheet-rows round 7 critic: a git archive of release/11.2.0 (b172fbfed) with the cut's branches, its own git root, node_modules a link; readings taken (critic7/readings)";;
    critic7g) why="sheet-rows round 7 critic: a clone of trees/critic7 for the exits gate, node_modules a link; readings taken (critic7/readings/gate)";;
    critic7-dist) why="sheet-rows round 7 critic: witness-page builds of trees/critic7 branches; readings taken (critic7/readings)";;
    *) why="sheet-rows round 7 critic: a private Vite cache for one gate branch; readings taken (critic7/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
