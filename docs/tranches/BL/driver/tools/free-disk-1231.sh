#!/bin/bash
# For the owner to run; no session runs it. With no argument it only lists. With "go" it deletes and logs each path.
# Every path is glass-ui's own copy, made by a finished run and makeable again. An open or freshly written one is skipped.
set -u
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
LOG=/Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv
P=()
for k in h1142 h1150 h1200 k1142 k1150 k1200; do P+=("$BL/design/sheet-writes/critic/$k/docs"); done
P+=("$BL/design/upkeep-minor/trees/site" "/private/tmp/claude-504/s/988127592248/scratchpad/g/tree")
for c in 05R8dA 1nGgsK 3ATWCD 6xlRJs 7tee4K a2pucm GrpNAc IsheMr K9Ga8t kcaMDQ lsaOI3 Pog24s PuD2qF Q7Sad4 shnZP4 SIMwf0 vrE5YS WHp5kf YZHbOM; do P+=("/Users/mkbabb/Programming/glass-ui-consumer-$c"); done
open=$(lsof -nP -Fn 2>/dev/null)
for p in "${P[@]}"; do
  [ -d "$p" ] && [ ! -L "$p" ] || continue
  if grep -qF "n$p/" <<<"$open"; then echo "SKIP, open: $p"; continue; fi
  if [ -n "$(find "$p" -maxdepth 2 -mmin -60 -print -quit)" ]; then echo "SKIP, written in the last hour: $p"; continue; fi
  if [ "${1:-}" = go ]; then
    s=$(du -xsh "$p" | cut -f1); rm -rf -- "$p" && { printf '%s\t%s\t%s\t%s\n' "$(date '+%F %H:%M')" "$p" "$s" "glass-ui: finished test copy, removed by the owner's command" >> "$LOG"; echo "deleted $s $p"; }
  else echo "would delete $(du -xsh "$p" | cut -f1) $p"; fi
done
df -h /System/Volumes/Data | tail -1
