#!/usr/bin/env bash
# reclaim.sh <name...>: removes the round-9 critic's trees under trees/ (critic9, critic9g,
# critic9-dist, .c9-vite-*), once each, and logs a line per tree in
# ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the path, the size, the reason. A removal that
# fails or is refused is logged NOT DELETED and left; it is not tried again.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in critic9|critic9g|critic9-dist|.c9-vite-*) ;; *) echo "refused: $name is not the round-9 critic's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    critic9) why="sheet-rows round-9 critic: a git archive of release/11.2.0 (b172fbfed) with branches rel, mb6, mb9, its own git root, node_modules a link; readings taken (critic9/readings)";;
    critic9g) why="sheet-rows round-9 critic: a clone of trees/critic9 for the exits gate, node_modules a link; readings taken (critic9/readings/gate)";;
    critic9-dist) why="sheet-rows round-9 critic: witness-page builds at rel, mb6, mb9; readings taken (critic9/readings)";;
    *) why="sheet-rows round-9 critic: a private Vite cache for the gate on mb9; readings taken (critic9/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
