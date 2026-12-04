#!/usr/bin/env bash
# reclaim.sh <name...>: removes the round-5 critic's trees under trees/ (critic5, critic5g,
# critic5-dist, .c5-vite-*), once each, and logs a line per tree in
# ~/.dev-logs/disk-reclaim/DELETED.tsv: the date, the path, the size, the reason. A removal that
# fails is logged NOT DELETED and left.
set -euo pipefail
TREES="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees"
LOG="$HOME/.dev-logs/disk-reclaim/DELETED.tsv"
for name in "$@"; do
  case "$name" in critic5|critic5g|critic5-dist|.c5-vite-*) ;; *) echo "refused: $name is not the round-5 critic's" >&2; continue ;; esac
  p="$TREES/$name"; [ -e "$p" ] || { echo "absent: $p"; continue; }
  size=$(du -sh "$p" | cut -f1 | tr -d " ")
  case "$name" in
    critic5) why="sheet-rows round-5 critic: a git archive of release/11.2.0 at 908a3d985 with MB-08's cuts as branches, its own git root, node_modules a link; readings taken (critic5/readings)";;
    critic5g) why="sheet-rows round-5 critic: a clone of trees/critic5 for the exits gate, node_modules a link; readings taken (critic5/readings/gate)";;
    critic5-dist) why="sheet-rows round-5 critic: the witness page built at each branch; readings taken (critic5/readings)";;
    *) why="sheet-rows round-5 critic: a private Vite cache for one gate branch; readings taken (critic5/readings/gate)";;
  esac
  if rm -rf "$p" 2>/dev/null && [ ! -e "$p" ]; then
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "$why" >> "$LOG"; echo "deleted $p ($size)"
  else
    printf '%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$p" "$size" "NOT DELETED: the removal failed or was refused; $why; safe to remove" >> "$LOG"; echo "NOT DELETED $p ($size)"
  fi
done
